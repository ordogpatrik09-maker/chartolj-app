// full_regression.js
// Teljes regressziós ellenőrzés a Chartolj! app index.html fájljára.
// Kötelező minden módosítás után lefuttatni (lásd a scheduled task leírását):
// ellenőrzi, hogy a tartalmi adatstruktúrák (leckék, modulok, szószedet)
// változatlanok maradtak, és hogy minden inline <script> blokk szintaktikailag
// hibátlan.
//
// Használat:  node full_regression.js
// Kilépési kód 0 = minden ellenőrzés OK ("ok": true a JSON kimenetben),
// kilépési kód 1 = legalább egy ellenőrzés hibás.

const fs = require('fs');
const path = require('path');

const INDEX_PATH = path.join(__dirname, 'index.html');
// A tananyag (LESSONS_DATA) külön fájlban van (lessons-data.js) — az
// ellenőrzések szempontjából az index.html-hez fűzve kezeljük.
const LESSONS_PATH = path.join(__dirname, 'lessons-data.js');
const html = fs.readFileSync(INDEX_PATH, 'utf-8') + (fs.existsSync(LESSONS_PATH) ? '\n' + fs.readFileSync(LESSONS_PATH, 'utf-8') : '');

function extractBalanced(src, startMarker, openChar, closeChar) {
    const startIdx = src.indexOf(startMarker);
    if (startIdx === -1) throw new Error(`Marker not found: ${startMarker}`);
    const exprStart = src.indexOf(openChar, startIdx);
    let depth = 0, inStr = false, strChar = '', esc = false;
    for (let i = exprStart; i < src.length; i++) {
        const c = src[i];
        if (inStr) {
            if (esc) { esc = false; }
            else if (c === '\\') { esc = true; }
            else if (c === strChar) { inStr = false; }
        } else {
            if (c === '"' || c === "'" || c === '`') { inStr = true; strChar = c; }
            else if (c === openChar) depth++;
            else if (c === closeChar) {
                depth--;
                if (depth === 0) return src.slice(exprStart, i + 1);
            }
        }
    }
    throw new Error(`Unbalanced structure for marker: ${startMarker}`);
}

// HTML tag-egyensúly ellenőrző (lásd a 8. check-et lejjebb): egy lecke-kártya
// vagy kvíz-szöveg mezőben (cards[].t/.b, qs[].q/.e, HU és EN egyaránt)
// előforduló el nem záródó (pl. elfelejtett </strong>) vagy eltévedt záró
// (pl. kettőzött </p></p>) inline HTML tag NEM dob JS-hibát és NEM bukik el
// egyik meglévő ellenőrzésen sem (azok a cím/törzsszöveg MEGLÉTÉT nézik, a
// bennük lévő jelölés ÉPSÉGÉT nem) — a böngészőben viszont csendben, de
// LÁTHATÓAN elrontja a formázást: a nyitott stílus (szín/félkövér) átszivárog
// a kártya/kérdés hátralévő részébe vagy akár a következő DOM-elemekbe is.
function checkTagBalance(text, fieldPath, issues) {
    const VOID_TAGS = new Set(['br', 'img', 'hr', 'input']);
    const tagRe = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/g;
    const stack = [];
    let m;
    while ((m = tagRe.exec(text))) {
        const full = m[0];
        const name = m[1].toLowerCase();
        if (VOID_TAGS.has(name)) continue;
        if (full.startsWith('</')) {
            if (stack.length === 0 || stack[stack.length - 1] !== name) {
                issues.push(`${fieldPath}: váratlan záró </${name}> (kontextus: "...${text.slice(Math.max(0, m.index - 25), m.index + 25)}...")`);
                return;
            }
            stack.pop();
        } else if (!full.endsWith('/>')) {
            stack.push(name);
        }
    }
    if (stack.length > 0) {
        issues.push(`${fieldPath}: le nem zárt tag(ek): ${stack.join(', ')}`);
    }
}

const results = [];
function check(name, fn) {
    try {
        const detail = fn();
        results.push({ name, ok: true, detail });
    } catch (e) {
        results.push({ name, ok: false, error: e.message });
    }
}

// 1) LESSONS_DATA — 552 lecke, 7 modul (0-6), minden leckének van cím és modul.
check('lessons_data_count_and_modules', () => {
    const src = extractBalanced(html, 'const LESSONS_DATA = ', '[', ']');
    const data = new Function('return ' + src)();
    if (!Array.isArray(data)) throw new Error('LESSONS_DATA nem tömb');
    if (data.length !== 552) throw new Error(`Várt 552 lecke, kapott ${data.length}`);
    const modules = new Set(data.map(l => l.m));
    const expectedModules = new Set([0, 1, 2, 3, 4, 5, 6]);
    if (modules.size !== 7 || [...expectedModules].some(m => !modules.has(m))) {
        throw new Error(`Várt 7 modul (0-6), kapott: ${[...modules].sort().join(',')}`);
    }
    data.forEach((l, i) => {
        if (!l.t || typeof l.t !== 'string') throw new Error(`Lecke #${i} hiányzó cím`);
        if (typeof l.m !== 'number') throw new Error(`Lecke #${i} hiányzó modul`);
    });
    return { lessonCount: data.length, moduleCount: modules.size };
});

// 2) ACADEMY_MODULES — pontosan 7 modul definíció.
check('academy_modules_count', () => {
    const src = extractBalanced(html, 'const ACADEMY_MODULES = ', '[', ']');
    const data = new Function('return ' + src)();
    if (!Array.isArray(data)) throw new Error('ACADEMY_MODULES nem tömb');
    if (data.length !== 7) throw new Error(`Várt 7 modul, kapott ${data.length}`);
    return { moduleCount: data.length };
});

// 3) GLOSSARY_TERMS — 94 szószedet-tétel.
// JAVÍTÁS (2026-11-06): korábban 98 tétel volt, de ebből 2 pár valódi
// duplikátum ("Kelly Kritérium"/"Kelly-kritérium" és kétszer "Profit
// Factor", eltérő, részben inkonzisztens definíciókkal) — ezeket egy-egy
// összevont, teljesebb definícióra egyesítettük, ezért a várt szám
// szándékosan 98-ról 96-ra csökkent (nem regresszió).
// JAVÍTÁS (2026-11-12): a fenti tisztítás után is megmaradt még 2 pár
// valódi duplikátum ("Revenge Trading (Bosszú-kereskedés)"/"Revenge
// trading" és "Seed Phrase (Helyreállító Kifejezés)"/"Seed phrase") —
// ezeket a normalizáló regex NEM kapta el, mert az egyik tag nevében
// zárójeles magyar alcím volt, ami a két normalizált alakot
// különbözővé tette, miközben a definíciók valójában ugyanazt a
// fogalmat írták le kétszer. Ezeket is egy-egy összevont, teljesebb
// definícióra egyesítettük (96→94, szintén nem regresszió), ÉS a
// normalizálást kiterjesztettük a zárójeles rész levágására, hogy ez a
// hibaosztály a jövőben automatikusan elkapható legyen.
// JAVÍTÁS (2026-11-20): a Bitcoin Dominancia & Altcoin-Rotáció
// Kalkulátorhoz (504-es lecke, btcdom-modal) tartozó fogalomnak eddig
// NEM volt szószedet-tétele, holott minden más önálló kalkulátorral
// rendelkező fő fogalomnak van — ez tartalmi hiányosság volt, nem
// duplikátum-tisztítás, ezért a várt szám szándékosan 94-ről 95-re NŐTT
// (ez sem regresszió).
// JAVÍTÁS (2026-11-21, felhasználói kérésre VISSZAVONVA): a korábbi
// javítás 6 tételt (Mass Index, Denomination Effect, RVI, Path
// Dependency, Volatility Ratio Indikátor, Trend Exhaustion Index) adott
// hozzá a Szószedethez. A felhasználó ezeket ("Legyél szörszálhasogató,
// mik a fölösleges dolgok az appban") kifejezetten fölöslegesnek,
// túl-niche-nek ítélte, és kérte a kalkulátorokkal/leckékkel együtt
// (btcdom-modal, option-strategy-modal, stb.) való eltávolításukat —
// ezért a várt szám szándékosan VISSZACSÖKKENT 101-ről 95-re (nem
// regresszió, hanem egy korábbi bővítés tudatos visszavonása).
// MEGJEGYZÉS (2026-12-12): ellenőriztem — a felsorolt 6 szószedet-tétel
// (Mass Index, Denomination Effect, RVI, Path Dependency, Volatility
// Ratio, Trend Exhaustion) továbbra sincs a Szószedetben (ez helyes,
// összhangban a fenti visszavonással), VISZONT a hozzájuk tartozó 6
// kalkulátor-modal (massindex-modal, rvi-modal, volratio-modal,
// trendexhaustion-modal, denomeffect-modal, pathdep-modal) és a hozzájuk
// tartozó 6 lecke jelenleg MÉGIS léteznek az index.html-ben/LESSONS_DATA-
// ban — ellentmondásban a fenti megjegyzés "a kalkulátorokkal/leckékkel
// együtt" eltávolítási kérésével. Ez vagy azt jelenti, hogy a felhasználó
// döntése valójában csak a Szószedet-bejegyzésekre vonatkozott (és a
// kalkulátorok/leckék szándékosan megmaradtak), vagy egy korábbi körben
// elmaradt a teljes végrehajtás. Mivel ez 552 lecke újraindexelését
// (LESSON_TOOL_MAP, LESSON_DRILL_MAP, EN/DE fordítások, vizsgakérdés-
// bank) érintené — visszafordíthatatlan, nagy kockázatú, és a döntés
// maga félreérthető —, NEM nyúltam hozzá automatikusan; ezt a
// felhasználónak kell tisztáznia/jóváhagynia.
// JAVÍTÁS (2026-12-12): a Bróker API Rate Limit Tervező Kalkulátorhoz
// (348/389-es lecke, apiratelimit-modal) tartozó "API Rate Limit"
// fogalomnak eddig NEM volt szószedet-tétele, pedig a lecke első kártyája
// explicit, önálló definícióként vezeti be ("A rate limit egy technikai
// korlát..."), és van hozzá önálló, formula-alapú kalkulátor (nem
// checklist/önteszt jellegű eszköz) — ugyanaz a hiányosság-osztály, mint
// a fenti Netting vs Hedge Fiók esetében. Ez tartalmi hiányosság volt,
// nem duplikátum-tisztítás, ezért a várt szám szándékosan 96-ról 97-re
// NŐTT (ez sem regresszió).
check('glossary_terms_count', () => {
    const src = extractBalanced(html, 'const GLOSSARY_TERMS = ', '[', ']');
    const data = new Function('return ' + src)();
    if (!Array.isArray(data)) throw new Error('GLOSSARY_TERMS nem tömb');
    if (data.length !== 97) throw new Error(`Várt 97 szószedet-tétel, kapott ${data.length}`);
    const terms = data.map(t => t.term.toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9áéíóöőúüű]+/g, ''));
    const dupes = terms.filter((t, i) => terms.indexOf(t) !== i);
    if (dupes.length > 0) throw new Error(`Duplikált szószedet-tétel(ek): ${[...new Set(dupes)].join(', ')}`);
    return { glossaryCount: data.length };
});

// 4) Minden inline <script> blokk szintaktikailag hibátlan (new Function).
check('inline_scripts_syntax', () => {
    const scripts = [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
    if (scripts.length === 0) throw new Error('Nem található inline <script> blokk');
    let errors = [];
    scripts.forEach((s, i) => {
        try { new Function(s); } catch (e) { errors.push(`blokk #${i}: ${e.message}`); }
    });
    if (errors.length > 0) throw new Error(errors.join(' | '));
    return { scriptBlockCount: scripts.length };
});

// 5) Minden onclick="funcName(...)" hivatkozásnak van function definíciója
//    (kiszűri azokat a "funkció"-kat, amik valójában JS kulcsszavak, pl. if/for).
check('onclick_handlers_have_definitions', () => {
    const JS_KEYWORDS = new Set(['if', 'for', 'while', 'switch', 'function', 'return']);
    const calls = new Set([...html.matchAll(/onclick="([a-zA-Z_][a-zA-Z0-9_]*)\(/g)].map(m => m[1]));
    const defs = new Set([...html.matchAll(/function\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g)].map(m => m[1]));
    const missing = [...calls].filter(c => !defs.has(c) && !JS_KEYWORDS.has(c));
    if (missing.length > 0) throw new Error(`Hiányzó függvény-definíciók: ${missing.join(', ')}`);
    return { onclickHandlerCount: calls.size };
});

// 6) Minden "...-modal" id-vel rendelkező HTML blokknak van megfelelő
//    openToolModal/closeToolModal hivatkozása valahol a fájlban (nincs
//    teljesen árva, soha meg nem nyitható modal).
check('modals_are_reachable', () => {
    const modalIds = [...new Set([...html.matchAll(/id="([a-zA-Z0-9-]*-modal)"/g)].map(m => m[1]))];
    const orphans = modalIds.filter(id => !html.includes(`openToolModal('${id}')`) && !html.includes(`'${id}'`));
    if (orphans.length > 0) throw new Error(`Elérhetetlen modalok: ${orphans.join(', ')}`);
    return { modalCount: modalIds.length };
});

// 7) Minden lecke "cards" és "qs" tömbje strukturálisan ép: minden kártyának
//    van cím és törzsszöveg, minden kvízkérdésnek van szövege, legalább 2,
//    egymástól eltérő opciója, a helyes válasz indexe az opciók tartományán
//    belül van, és van magyarázó szövege.
check('lessons_cards_and_quiz_integrity', () => {
    const src = extractBalanced(html, 'const LESSONS_DATA = ', '[', ']');
    const data = new Function('return ' + src)();
    const issues = [];
    data.forEach((l, li) => {
        if (!Array.isArray(l.cards) || l.cards.length === 0) {
            issues.push(`Lecke #${li} (${l.t}): nincs kártya`);
        } else {
            l.cards.forEach((c, ci) => {
                if (!c.t || !c.b) issues.push(`Lecke #${li} (${l.t}) kártya #${ci}: hiányzó cím/törzsszöveg`);
            });
        }
        if (!Array.isArray(l.qs) || l.qs.length === 0) {
            issues.push(`Lecke #${li} (${l.t}): nincs kvízkérdés`);
        } else {
            l.qs.forEach((q, qi) => {
                if (!q.q) issues.push(`Lecke #${li} (${l.t}) kérdés #${qi}: hiányzó kérdésszöveg`);
                if (!Array.isArray(q.o) || q.o.length < 2) {
                    issues.push(`Lecke #${li} (${l.t}) kérdés #${qi}: kevesebb mint 2 opció`);
                } else {
                    const norm = q.o.map(x => String(x).trim().toLowerCase());
                    const dupeIdx = norm.findIndex((x, i) => norm.indexOf(x) !== i);
                    if (dupeIdx !== -1) issues.push(`Lecke #${li} (${l.t}) kérdés #${qi}: duplikált válaszopció`);
                    if (typeof q.a !== 'number' || q.a < 0 || q.a >= q.o.length) {
                        issues.push(`Lecke #${li} (${l.t}) kérdés #${qi}: érvénytelen helyes-válasz index (a=${q.a}, opciók=${q.o.length})`);
                    }
                }
                if (!q.e) issues.push(`Lecke #${li} (${l.t}) kérdés #${qi}: hiányzó magyarázat`);
            });
        }
    });
    if (issues.length > 0) throw new Error(issues.slice(0, 20).join(' | ') + (issues.length > 20 ? ` | (+${issues.length - 20} további)` : ''));
    return { lessonsChecked: data.length };
});

// 8) HTML tag-egyensúly minden lecke-szövegmezőben (HU: cards[].t/.b,
//    qs[].q/.e) ÉS minden angol fordítás-fájl (lessons-en/mN.js) ugyanezen
//    mezőiben — lásd a checkTagBalance() fenti indoklását. Ez a hibaosztály
//    eddig néma volt: a 7-es check csak a mező MEGLÉTÉT nézi, a 10-es (EN
//    fordítás-integritás) csak a kártya-/kvízszám egyezését, egyik sem a
//    jelölés belső épségét.
check('lesson_html_tag_balance', () => {
    const src = extractBalanced(html, 'const LESSONS_DATA = ', '[', ']');
    const lessons = new Function('return ' + src)();
    const issues = [];
    let fieldsChecked = 0;
    lessons.forEach((l, li) => {
        (l.cards || []).forEach((c, ci) => {
            if (c.t) { checkTagBalance(c.t, `Lecke #${li} (${l.t}) kártya #${ci} cím`, issues); fieldsChecked++; }
            if (c.b) { checkTagBalance(c.b, `Lecke #${li} (${l.t}) kártya #${ci} törzs`, issues); fieldsChecked++; }
        });
        (l.qs || []).forEach((q, qi) => {
            if (q.q) { checkTagBalance(q.q, `Lecke #${li} (${l.t}) kérdés #${qi}`, issues); fieldsChecked++; }
            if (q.e) { checkTagBalance(q.e, `Lecke #${li} (${l.t}) kérdés #${qi} magyarázat`, issues); fieldsChecked++; }
        });
    });

    const filesMatch = html.match(/const LESSONS_EN_FILES = (\{[^}]*\});/);
    let enFilesChecked = 0;
    if (filesMatch) {
        const filesMap = new Function('return ' + filesMatch[1])();
        Object.keys(filesMap).forEach(moduleKey => {
            const relPath = filesMap[moduleKey];
            const filePath = path.join(__dirname, relPath);
            if (!fs.existsSync(filePath)) return; // a 10-es check ezt már jelzi
            let en;
            try {
                en = new Function('window', fs.readFileSync(filePath, 'utf-8') + '\nreturn window.LESSONS_EN;')({});
            } catch (e) { return; } // a 10-es check ezt már jelzi
            if (!en || typeof en !== 'object') return;
            enFilesChecked++;
            Object.keys(en).forEach(k => {
                const t = en[k];
                const tag = `${relPath} #${k}`;
                (t.cards || []).forEach((c, ci) => {
                    if (c.t) { checkTagBalance(c.t, `${tag} kártya #${ci} cím`, issues); fieldsChecked++; }
                    if (c.b) { checkTagBalance(c.b, `${tag} kártya #${ci} törzs`, issues); fieldsChecked++; }
                });
                (t.qs || []).forEach((q, qi) => {
                    if (q.q) { checkTagBalance(q.q, `${tag} kérdés #${qi}`, issues); fieldsChecked++; }
                    if (q.e) { checkTagBalance(q.e, `${tag} kérdés #${qi} magyarázat`, issues); fieldsChecked++; }
                });
            });
        });
    }

    if (issues.length > 0) throw new Error(issues.slice(0, 20).join(' | ') + (issues.length > 20 ? ` | (+${issues.length - 20} további)` : ''));
    return { fieldsChecked, lessonsChecked: lessons.length, enFilesChecked };
});

// 9) A LESSON_TOOL_MAP minden "tool" hivatkozása vagy egy valóban létező
//    "...-modal" id-re mutat, vagy egy ismert chart-overlay/rajzeszköz
//    kulcsszóra (rsi/bollinger/ema/trendline/fibonacci), amit a
//    tryToolFromLesson() külön ágon kezel. A DIRECT_MODAL_TOOLS tömb minden
//    eleme is valóban létező modal id kell legyen — egy elgépelt/törölt id
//    itt néma hibát okozna (a "Próbáld ki élesben" gomb nem nyitna semmit).
check('lesson_tool_map_integrity', () => {
    const modalIds = new Set([...html.matchAll(/id="([a-zA-Z0-9-]*-modal)"/g)].map(m => m[1]));
    const chartToggleTools = new Set(['rsi', 'bollinger', 'ema', 'trendline', 'fibonacci']);
    // 'trade-risk-live' egy szándékos sentinel (nem egy valódi modal id) —
    // a tryToolFromLesson() külön ágon kezeli: bezárja az Academy-t, megnyitja
    // a mobil kereskedési jegyet, és rákapcsol a TP/SL mezőkre (lásd a
    // Pozícióméret/RR kalkulátor-modalok eltávolítását, amik helyett ez a
    // már létező, élő kereskedési-jegy kalkulátorra irányít át).
    // 'oco-practice' ugyanaz a mintázat az OCO (One-Cancels-Other) leckéhez
    // (#169): nincs önálló "kalkulátor" modalja, mert az OCO gyakorlati
    // eszköze maga a szimulátor élő OCO-pár-létrehozása (promptLinkOco()) —
    // a tryToolFromLesson() ezt az ágat is külön kezeli: megnyitja a
    // kereskedési jegyet, limit módba vált, és egy értesítésben elmagyarázza
    // a következő (két függő megbízás összekötésének) lépését.
    // 'trade-journal-modal' is valóban létező modal id (akárcsak 'alerts-modal'),
    // de nem a generikus openToolModal()-on keresztül nyílik, hanem saját
    // nyitó függvénye van (openTradeJournalDashboard()), ami rögtön renderel is
    // a felhasználó saját, lezárt demó-pozícióiból — ezért ez is külön ágon
    // fut a tryToolFromLesson()-ben, nem a DIRECT_MODAL_TOOLS-on keresztül.
    const sentinelTools = new Set(['alerts-modal', 'trade-risk-live', 'oco-practice', 'trade-journal-modal']);

    const dmtMatch = html.match(/const DIRECT_MODAL_TOOLS = (\[[^\]]*\]);/);
    if (!dmtMatch) throw new Error('DIRECT_MODAL_TOOLS tömb nem található');
    const directModalTools = new Function('return ' + dmtMatch[1])();
    const badDirect = directModalTools.filter(t => !modalIds.has(t));
    if (badDirect.length > 0) throw new Error(`DIRECT_MODAL_TOOLS érvénytelen (nem létező modal) hivatkozás(ok): ${badDirect.join(', ')}`);

    const mapSrc = extractBalanced(html, 'const LESSON_TOOL_MAP = ', '{', '}');
    const map = new Function('return ' + mapSrc)();
    const issues = [];
    Object.keys(map).forEach(k => {
        const idx = parseInt(k, 10);
        if (!(idx >= 0 && idx <= 551)) issues.push(`Lecke-index tartományon kívül: ${k}`);
        const tool = map[k].tool;
        const valid = modalIds.has(tool) || chartToggleTools.has(tool) || sentinelTools.has(tool);
        if (!valid) { issues.push(`Lecke #${k}: érvénytelen tool hivatkozás "${tool}"`); return; }
        if (!sentinelTools.has(tool) && !chartToggleTools.has(tool) && !directModalTools.includes(tool)) {
            issues.push(`Lecke #${k}: tool "${tool}" sem a DIRECT_MODAL_TOOLS-ban, sem chart-toggle nem — a tryToolFromLesson()-ben lekezeletlen maradna`);
        }
    });
    if (issues.length > 0) throw new Error(issues.join(' | '));
    return { mappedLessons: Object.keys(map).length, directModalToolCount: directModalTools.length };
});

// 10) Angol lecke-fordítások (lessons-en/mN.js, lásd "bbcf0f6" commit) —
//    ezt a full_regression.js korábban NEM ellenőrizte, pedig pontosan
//    ugyanaz a "néma, futásidőben derülne ki" kockázati osztály, mint a
//    LESSON_TOOL_MAP-nál (7-es/8-as ellenőrzés): egy jövőbeli modul
//    fordításánál elgépelt lecke-index, modul-eltérés, vagy az opciók
//    számának/sorrendjének eltérése a kvízt törné el némán (rossz opciót
//    mutatna angolul, vagy a kvíz-logika indexelne tévesen), csak akkor
//    derülne ki, ha valaki kézzel végignézi angolul az adott leckét.
//    Minden LESSONS_EN_FILES-ben felsorolt fájlra ellenőrzi: létezik és
//    szintaktikailag hibátlan; minden benne szereplő lecke-index a
//    LESSONS_DATA tartományán belül van és a hozzá tartozó modulszámhoz
//    tartozik; a "cards" tömb nem üres és minden elemének van címe/törzse;
//    ha a magyar eredetinek van "qs" kvíze, az angol "qs" hossza és minden
//    kérdés opció-száma megegyezik vele (ez a tényleges futásidejű
//    feltétel az applyLessonLang()-ban — eltérésnél az a lecke némán
//    visszaesik magyarra, ami önmagában nem hiba, de jelzi az elmaradt/
//    hibás fordítást).
// 11) Kvíz-minőség: a helyes válasz pozíciója ne legyen kiszámítható (a
//     tárolt adatban is egyenletes — a kvíz ugyan keveri, de pl. a régi
//     certifikációs vizsga nem keverte), ne legyen két azonos kérdésszöveg,
//     egy kérdésen belül ne ismétlődjön opció, és a több kérdésben is
//     újrahasznosított "töltelék" rossz válaszok száma csak csökkenhet.
const REPEATED_DISTRACTOR_BASELINE = 0; // csökkenő racsni — javításkor ezt is lejjebb kell venni
check('quiz_quality', () => {
    const lessons = new Function('return ' + extractBalanced(html, 'const LESSONS_DATA = ', '[', ']'))();
    const issues = []; const pos = {}; let n = 0; const qText = new Map(); const optUse = new Map();
    lessons.forEach((l, li) => {
        const qs = l.qs || [];
        if (qs.length >= 3 && new Set(qs.map(q => q.a)).size === 1) issues.push(`#${li}: minden kérdés helyes válasza ugyanazon a pozíción van`);
        qs.forEach((q, qi) => {
            n++; pos[q.a] = (pos[q.a] || 0) + 1;
            if (!(q.a >= 0 && q.a < q.o.length)) issues.push(`#${li}:${qi}: érvénytelen helyes-válasz index`);
            const k = q.q.trim().toLowerCase(); if (qText.has(k)) issues.push(`#${li}:${qi}: ismétlődő kérdés (${qText.get(k)})`); else qText.set(k, li + ':' + qi);
            const os = q.o.map(o => o.trim().toLowerCase()); if (new Set(os).size !== os.length) issues.push(`#${li}:${qi}: ismétlődő opció a kérdésen belül`);
            os.forEach(o => optUse.set(o, (optUse.get(o) || 0) + 1));
        });
    });
    Object.keys(pos).forEach(p => { if (pos[p] / n > 0.35) issues.push(`a(z) ${p}. pozíción van a helyes válaszok ${(pos[p] / n * 100).toFixed(0)}%-a`); });
    let repeated = 0; optUse.forEach(c => { if (c > 1) repeated += c - 1; });
    if (repeated > REPEATED_DISTRACTOR_BASELINE) issues.push(`újrahasznosított opciók száma nőtt: ${repeated} > ${REPEATED_DISTRACTOR_BASELINE}`);
    // Az angol fordításokban is legyen minden opció és kérdés egyedi.
    const enWin = {}; let enOpts = 0; const enSeen = new Map(), enQ = new Map();
    (fs.existsSync(path.join(__dirname, 'lessons-en')) ? fs.readdirSync(path.join(__dirname, 'lessons-en')) : []).forEach(f => {
        try { new Function('window', fs.readFileSync(path.join(__dirname, 'lessons-en', f), 'utf-8'))(enWin); } catch (e) {}
    });
    Object.keys(enWin.LESSONS_EN || {}).forEach(k => (enWin.LESSONS_EN[k].qs || []).forEach((q, qi) => {
        const qk = String(q.q).trim().toLowerCase(); if (enQ.has(qk)) issues.push(`EN #${k}:${qi}: ismétlődő kérdés (${enQ.get(qk)})`); else enQ.set(qk, k + ':' + qi);
        (q.o || []).forEach((o, oi) => { enOpts++; const ok = String(o).trim().toLowerCase(); if (enSeen.has(ok)) issues.push(`EN #${k}:${qi}:${oi}: ismétlődő opció (${enSeen.get(ok)})`); else enSeen.set(ok, k + ':' + qi + ':' + oi); });
    }));
    if (issues.length) throw new Error(issues.slice(0, 20).join(' | '));
    return { questions: n, answerPositions: pos, repeatedOptions: repeated, enOptionsChecked: enOpts };
});

check('lessons_en_translation_integrity', () => {
    const filesMatch = html.match(/const LESSONS_EN_FILES = (\{[^}]*\});/);
    if (!filesMatch) throw new Error('LESSONS_EN_FILES konstans nem található');
    const filesMap = new Function('return ' + filesMatch[1])();

    const lessonsSrc = extractBalanced(html, 'const LESSONS_DATA = ', '[', ']');
    const lessons = new Function('return ' + lessonsSrc)();

    const issues = [];
    let totalTranslated = 0;

    Object.keys(filesMap).forEach(moduleKey => {
        const moduleNum = parseInt(moduleKey, 10);
        const relPath = filesMap[moduleKey];
        const filePath = path.join(__dirname, relPath);
        if (!fs.existsSync(filePath)) { issues.push(`${relPath}: fájl nem található`); return; }
        const src = fs.readFileSync(filePath, 'utf-8');

        let en;
        try {
            en = new Function('window', src + '\nreturn window.LESSONS_EN;')({});
        } catch (e) {
            issues.push(`${relPath}: szintaxishiba (${e.message})`); return;
        }
        if (!en || typeof en !== 'object') { issues.push(`${relPath}: nem ad vissza LESSONS_EN objektumot`); return; }

        Object.keys(en).forEach(k => {
            const idx = parseInt(k, 10);
            const tag = `${relPath} #${k}`;
            if (!(idx >= 0 && idx <= 551)) { issues.push(`${tag}: lecke-index tartományon kívül`); return; }
            const l = lessons[idx];
            if (!l) { issues.push(`${tag}: nincs ilyen lecke a LESSONS_DATA-ban`); return; }
            if (l.m !== moduleNum) { issues.push(`${tag}: a lecke modulja (${l.m}) nem egyezik a fordítási fájl moduljával (${moduleNum})`); return; }
            totalTranslated++;
            const t = en[k];
            if (!t.t || !t.s) issues.push(`${tag}: hiányzó cím/alcím`);
            if (!Array.isArray(t.cards) || t.cards.length === 0) {
                issues.push(`${tag}: nincs fordított kártya`);
            } else {
                if (t.cards.length !== l.cards.length) issues.push(`${tag}: kártyaszám eltér (hu=${l.cards.length}, en=${t.cards.length})`);
                t.cards.forEach((c, ci) => { if (!c.t || !c.b) issues.push(`${tag} kártya #${ci}: hiányzó cím/törzsszöveg`); });
            }
            if (Array.isArray(l.qs) && l.qs.length > 0) {
                if (!Array.isArray(t.qs) || t.qs.length !== l.qs.length) {
                    issues.push(`${tag}: kvízhossz eltér (hu=${l.qs.length}, en=${Array.isArray(t.qs) ? t.qs.length : 0}) — applyLessonLang() emiatt némán visszaesik magyarra`);
                } else {
                    t.qs.forEach((q, qi) => {
                        if (!q.q || !q.e) issues.push(`${tag} kérdés #${qi}: hiányzó kérdésszöveg/magyarázat`);
                        if (!Array.isArray(q.o) || q.o.length === 0) issues.push(`${tag} kérdés #${qi}: nincs opció`);
                        else if (q.o.length !== l.qs[qi].o.length) issues.push(`${tag} kérdés #${qi}: opciószám eltér (hu=${l.qs[qi].o.length}, en=${q.o.length}) — applyLessonLang() ilyenkor a magyar opciókat tartja meg`);
                    });
                }
            }
        });
    });

    if (issues.length > 0) throw new Error(issues.slice(0, 20).join(' | ') + (issues.length > 20 ? ` | (+${issues.length - 20} további)` : ''));
    return { fileCount: Object.keys(filesMap).length, translatedLessons: totalTranslated };
});

// 12) Német lecke-fordítások (lessons-de/mN.js, window.LESSONS_DE) —
//     ugyanazok a feltételek, mint az angolnál: modul-egyezés, kártya-/kvíz-/
//     opciószám, HTML tag-egyensúly, SVG-szám, és minden kérdés/opció egyedi.
check('lessons_de_translation_integrity', () => {
    const filesMatch = html.match(/const LESSONS_DE_FILES = (\{[^}]*\});/);
    if (!filesMatch) throw new Error('LESSONS_DE_FILES konstans nem található');
    const filesMap = new Function('return ' + filesMatch[1])();
    const lessons = new Function('return ' + extractBalanced(html, 'const LESSONS_DATA = ', '[', ']'))();
    const issues = []; let total = 0; const seenQ = new Map(), seenO = new Map();
    Object.keys(filesMap).forEach(mk => {
        const rel = filesMap[mk], fp = path.join(__dirname, rel);
        if (!fs.existsSync(fp)) { issues.push(`${rel}: fájl nem található`); return; }
        let de; try { de = new Function('window', fs.readFileSync(fp, 'utf-8') + '\nreturn window.LESSONS_DE;')({}); } catch (e) { issues.push(`${rel}: szintaxishiba (${e.message})`); return; }
        if (!de || typeof de !== 'object') { issues.push(`${rel}: nem ad vissza LESSONS_DE objektumot`); return; }
        Object.keys(de).forEach(k => {
            const l = lessons[+k], t = de[k], tag = `${rel} #${k}`;
            if (!l) { issues.push(`${tag}: nincs ilyen lecke`); return; }
            if (l.m !== +mk) { issues.push(`${tag}: modul eltér`); return; }
            total++;
            if (!t.t || !t.s) issues.push(`${tag}: hiányzó cím/alcím`);
            if (!Array.isArray(t.cards) || t.cards.length !== l.cards.length) issues.push(`${tag}: kártyaszám eltér`);
            else t.cards.forEach((c, ci) => {
                if (!c.t || !c.b) issues.push(`${tag} kártya #${ci}: hiányzó szöveg`);
                checkTagBalance(c.b || '', `${tag} kártya #${ci}`, issues);
                const svg = x => (String(x).match(/<svg/g) || []).length;
                if (svg(c.b) !== svg(l.cards[ci].b)) issues.push(`${tag} kártya #${ci}: SVG-szám eltér`);
            });
            if (!Array.isArray(t.qs) || t.qs.length !== (l.qs || []).length) { issues.push(`${tag}: kvízhossz eltér`); return; }
            t.qs.forEach((q, qi) => {
                if (!q.q || !q.e || !Array.isArray(q.o) || q.o.length !== l.qs[qi].o.length) { issues.push(`${tag} kérdés #${qi}: hiányos vagy opciószám eltér`); return; }
                const qk = q.q.trim().toLowerCase(); if (seenQ.has(qk)) issues.push(`DE #${k}:${qi}: ismétlődő kérdés (${seenQ.get(qk)})`); else seenQ.set(qk, k + ':' + qi);
                q.o.forEach((o, oi) => { const ok = String(o).trim().toLowerCase(); if (seenO.has(ok)) issues.push(`DE #${k}:${qi}:${oi}: ismétlődő opció (${seenO.get(ok)})`); else seenO.set(ok, k + ':' + qi + ':' + oi); });
            });
        });
    });
    if (issues.length) throw new Error(issues.slice(0, 20).join(' | ') + (issues.length > 20 ? ` | (+${issues.length - 20} további)` : ''));
    return { translatedLessons: total };
});

const overallOk = results.every(r => r.ok);
console.log(JSON.stringify({ ok: overallOk, results }, null, 2));
process.exit(overallOk ? 0 : 1);
