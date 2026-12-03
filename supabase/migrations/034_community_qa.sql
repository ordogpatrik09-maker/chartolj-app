-- =====================================================================
-- 034_community_qa.sql — Közösségi kérdés-válasz + moderáció (ÚJ, ADDITÍV)
-- =====================================================================
-- Meglévő táblához / RPC-hez NEM nyúl. Minden írás/olvasás SECURITY DEFINER
-- RPC-n keresztül megy; a táblákon RLS be van kapcsolva, közvetlen policy
-- nincs (így a kliens semmit nem olvas/ír a függvényeken kívül).
--   • Olvasás: bárki (vendég is), csak a 'visible' tartalom.
--   • Írás: csak bejelentkezett felhasználó, napi korláttal.
--   • Jelentés: 3 különböző jelentő után a tartalom automatikusan rejtett,
--     amíg az admin felül nem bírálja.
--   • Admin: ugyanaz a szerveroldali JWT e-mail ellenőrzés, mint 020/033.
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.qa_questions (
    id          bigserial PRIMARY KEY,
    user_id     uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    author_name text NOT NULL,
    lesson_idx  integer CHECK (lesson_idx IS NULL OR lesson_idx BETWEEN 0 AND 5000),
    title       text NOT NULL CHECK (length(title) BETWEEN 5 AND 140),
    body        text NOT NULL CHECK (length(body) BETWEEN 1 AND 2000),
    status      text NOT NULL DEFAULT 'visible' CHECK (status IN ('visible', 'hidden', 'removed')),
    created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_qa_q_created ON public.qa_questions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_qa_q_lesson ON public.qa_questions (lesson_idx);
CREATE INDEX IF NOT EXISTS idx_qa_q_user ON public.qa_questions (user_id, created_at);

CREATE TABLE IF NOT EXISTS public.qa_answers (
    id          bigserial PRIMARY KEY,
    question_id bigint NOT NULL REFERENCES public.qa_questions(id) ON DELETE CASCADE,
    user_id     uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    author_name text NOT NULL,
    body        text NOT NULL CHECK (length(body) BETWEEN 1 AND 2000),
    status      text NOT NULL DEFAULT 'visible' CHECK (status IN ('visible', 'hidden', 'removed')),
    created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_qa_a_q ON public.qa_answers (question_id, created_at);
CREATE INDEX IF NOT EXISTS idx_qa_a_user ON public.qa_answers (user_id, created_at);

CREATE TABLE IF NOT EXISTS public.qa_reports (
    id          bigserial PRIMARY KEY,
    kind        text NOT NULL CHECK (kind IN ('q', 'a')),
    target_id   bigint NOT NULL,
    reporter    uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    reason      text CHECK (reason IS NULL OR length(reason) <= 300),
    resolved    boolean NOT NULL DEFAULT false,
    created_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (kind, target_id, reporter)
);

ALTER TABLE public.qa_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.qa_answers   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.qa_reports   ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.qa_is_admin()
RETURNS boolean LANGUAGE sql STABLE SET search_path = public AS $$
    SELECT lower(coalesce(auth.jwt() ->> 'email', '')) IN ('patrik66@gmail.com');
$$;

CREATE OR REPLACE FUNCTION public.qa_author_name()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(nullif(left(trim(p.display_name), 40), ''), 'Tanuló') FROM public.profiles p WHERE p.id = auth.uid()
    UNION ALL SELECT 'Tanuló' LIMIT 1;
$$;

-- Lista: legfrissebb elöl, opcionális lecke-szűrővel
CREATE OR REPLACE FUNCTION public.get_qa_questions(p_lesson integer DEFAULT NULL, p_limit integer DEFAULT 50)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT coalesce(jsonb_agg(x ORDER BY (x->>'created_at') DESC), '[]'::jsonb) FROM (
        SELECT jsonb_build_object('id', q.id, 'title', q.title, 'author', q.author_name, 'lesson_idx', q.lesson_idx,
                   'created_at', q.created_at, 'mine', q.user_id = auth.uid(),
                   'answers', (SELECT count(*) FROM public.qa_answers a WHERE a.question_id = q.id AND a.status = 'visible')) AS x
        FROM public.qa_questions q
        WHERE q.status = 'visible' AND (p_lesson IS NULL OR q.lesson_idx = p_lesson)
        ORDER BY q.created_at DESC
        LIMIT least(greatest(coalesce(p_limit, 50), 1), 100)
    ) s;
$$;

CREATE OR REPLACE FUNCTION public.get_qa_thread(p_question bigint)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT jsonb_build_object('id', q.id, 'title', q.title, 'body', q.body, 'author', q.author_name, 'lesson_idx', q.lesson_idx,
               'created_at', q.created_at, 'mine', q.user_id = auth.uid(),
               'answers', coalesce((SELECT jsonb_agg(jsonb_build_object('id', a.id, 'body', a.body, 'author', a.author_name,
                                     'created_at', a.created_at, 'mine', a.user_id = auth.uid()) ORDER BY a.created_at)
                                   FROM public.qa_answers a WHERE a.question_id = q.id AND a.status = 'visible'), '[]'::jsonb))
    FROM public.qa_questions q WHERE q.id = p_question AND q.status = 'visible';
$$;

CREATE OR REPLACE FUNCTION public.post_qa_question(p_title text, p_body text, p_lesson integer DEFAULT NULL)
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id bigint;
BEGIN
    IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Bejelentkezés szükséges.' USING ERRCODE = '42501'; END IF;
    IF (SELECT count(*) FROM public.qa_questions WHERE user_id = auth.uid() AND created_at > now() - interval '24 hours') >= 5 THEN
        RAISE EXCEPTION 'Napi kérdés-korlát elérve (5).' USING ERRCODE = 'P0001';
    END IF;
    INSERT INTO public.qa_questions (user_id, author_name, lesson_idx, title, body)
    VALUES (auth.uid(), public.qa_author_name(), p_lesson, trim(p_title), trim(p_body)) RETURNING id INTO v_id;
    RETURN v_id;
END; $$;

CREATE OR REPLACE FUNCTION public.post_qa_answer(p_question bigint, p_body text)
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id bigint;
BEGIN
    IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Bejelentkezés szükséges.' USING ERRCODE = '42501'; END IF;
    IF NOT EXISTS (SELECT 1 FROM public.qa_questions WHERE id = p_question AND status = 'visible') THEN
        RAISE EXCEPTION 'A kérdés nem található.' USING ERRCODE = 'P0002';
    END IF;
    IF (SELECT count(*) FROM public.qa_answers WHERE user_id = auth.uid() AND created_at > now() - interval '24 hours') >= 30 THEN
        RAISE EXCEPTION 'Napi válasz-korlát elérve (30).' USING ERRCODE = 'P0001';
    END IF;
    INSERT INTO public.qa_answers (question_id, user_id, author_name, body)
    VALUES (p_question, auth.uid(), public.qa_author_name(), trim(p_body)) RETURNING id INTO v_id;
    RETURN v_id;
END; $$;

-- Saját tartalom törlése (soft delete), vagy admin törlése
CREATE OR REPLACE FUNCTION public.delete_qa_item(p_kind text, p_id bigint)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Bejelentkezés szükséges.' USING ERRCODE = '42501'; END IF;
    IF p_kind = 'q' THEN
        UPDATE public.qa_questions SET status = 'removed' WHERE id = p_id AND (user_id = auth.uid() OR public.qa_is_admin());
    ELSIF p_kind = 'a' THEN
        UPDATE public.qa_answers SET status = 'removed' WHERE id = p_id AND (user_id = auth.uid() OR public.qa_is_admin());
    ELSE RETURN false; END IF;
    RETURN FOUND;
END; $$;

-- Jelentés: 3 különböző jelentőnél automatikus elrejtés
CREATE OR REPLACE FUNCTION public.report_qa_item(p_kind text, p_id bigint, p_reason text DEFAULT NULL)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n integer;
BEGIN
    IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Bejelentkezés szükséges.' USING ERRCODE = '42501'; END IF;
    IF p_kind NOT IN ('q', 'a') THEN RETURN false; END IF;
    INSERT INTO public.qa_reports (kind, target_id, reporter, reason)
    VALUES (p_kind, p_id, auth.uid(), nullif(left(trim(coalesce(p_reason, '')), 300), ''))
    ON CONFLICT (kind, target_id, reporter) DO NOTHING;
    SELECT count(*) INTO n FROM public.qa_reports WHERE kind = p_kind AND target_id = p_id AND NOT resolved;
    IF n >= 3 THEN
        IF p_kind = 'q' THEN UPDATE public.qa_questions SET status = 'hidden' WHERE id = p_id AND status = 'visible';
        ELSE UPDATE public.qa_answers SET status = 'hidden' WHERE id = p_id AND status = 'visible'; END IF;
    END IF;
    RETURN true;
END; $$;

-- Admin: jelentett / rejtett tartalom listája
CREATE OR REPLACE FUNCTION public.admin_qa_queue()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public.qa_is_admin() THEN RAISE EXCEPTION 'Nincs jogosultság ehhez a művelethez.' USING ERRCODE = '42501'; END IF;
    RETURN coalesce((SELECT jsonb_agg(x ORDER BY (x->>'reports')::int DESC) FROM (
        SELECT jsonb_build_object('kind', 'q', 'id', q.id, 'text', q.title || ' — ' || left(q.body, 300), 'author', q.author_name, 'status', q.status,
                   'reports', (SELECT count(*) FROM public.qa_reports r WHERE r.kind = 'q' AND r.target_id = q.id AND NOT r.resolved)) AS x
        FROM public.qa_questions q
        WHERE q.status = 'hidden' OR EXISTS (SELECT 1 FROM public.qa_reports r WHERE r.kind = 'q' AND r.target_id = q.id AND NOT r.resolved)
        UNION ALL
        SELECT jsonb_build_object('kind', 'a', 'id', a.id, 'text', left(a.body, 300), 'author', a.author_name, 'status', a.status,
                   'reports', (SELECT count(*) FROM public.qa_reports r WHERE r.kind = 'a' AND r.target_id = a.id AND NOT r.resolved))
        FROM public.qa_answers a
        WHERE a.status = 'hidden' OR EXISTS (SELECT 1 FROM public.qa_reports r WHERE r.kind = 'a' AND r.target_id = a.id AND NOT r.resolved)
        LIMIT 100) s), '[]'::jsonb);
END; $$;

-- Admin döntés: 'visible' (visszaállít) vagy 'removed' (eltávolít); a jelentések lezárulnak
CREATE OR REPLACE FUNCTION public.admin_qa_decide(p_kind text, p_id bigint, p_status text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
    IF NOT public.qa_is_admin() THEN RAISE EXCEPTION 'Nincs jogosultság ehhez a művelethez.' USING ERRCODE = '42501'; END IF;
    IF p_status NOT IN ('visible', 'removed') THEN RETURN false; END IF;
    IF p_kind = 'q' THEN UPDATE public.qa_questions SET status = p_status WHERE id = p_id;
    ELSIF p_kind = 'a' THEN UPDATE public.qa_answers SET status = p_status WHERE id = p_id;
    ELSE RETURN false; END IF;
    UPDATE public.qa_reports SET resolved = true WHERE kind = p_kind AND target_id = p_id;
    RETURN true;
END; $$;

DO $$
DECLARE f text;
BEGIN
    FOREACH f IN ARRAY ARRAY['get_qa_questions(integer, integer)', 'get_qa_thread(bigint)'] LOOP
        EXECUTE format('REVOKE EXECUTE ON FUNCTION public.%s FROM PUBLIC', f);
        EXECUTE format('GRANT EXECUTE ON FUNCTION public.%s TO anon, authenticated', f);
    END LOOP;
    FOREACH f IN ARRAY ARRAY['post_qa_question(text, text, integer)', 'post_qa_answer(bigint, text)', 'delete_qa_item(text, bigint)',
                             'report_qa_item(text, bigint, text)', 'admin_qa_queue()', 'admin_qa_decide(text, bigint, text)',
                             'qa_is_admin()', 'qa_author_name()'] LOOP
        EXECUTE format('REVOKE EXECUTE ON FUNCTION public.%s FROM PUBLIC', f);
        EXECUTE format('REVOKE EXECUTE ON FUNCTION public.%s FROM anon', f);
        EXECUTE format('GRANT EXECUTE ON FUNCTION public.%s TO authenticated', f);
    END LOOP;
END $$;
