// negzero_leak_sweep.js
//
// Automatizált, Playwright-Chromium alapú sweep, ami MINDEN kalkulátor-modalt
// a valós felhasználói útvonalon nyit meg (openToolModal(), ugyanaz a
// harness-módszertan, mint a modal_numeric_safety_sweep.js-ben), majd egy
// SPECIFIKUS, a korábbi körökben kézzel, egyesével felfedezett és javított
// hibaosztályt keres rendszerszintűen, automatizáltan, AZ ÖSSZES modalon:
//
//   a "negatív nulla" szivárgás — amikor egy kis negatív, de a megjelenített
//   tizedesjegy-pontosságon NULLÁRA kerekedő érték (pl. -0.0012) natív
//   `.toFixed()`/`.toLocaleString()`-del "-0.00"-t (vagy "-0%", "-0,00 Ft",
//   "-$0.00" stb.) ad, miközben egy KÜLÖN, a kerekítés ELŐTTI értéket vizsgáló
//   `>= 0`/`> 0` előjel-ellenőrzés emellé NEM rak kompenzáló "+"-t — az
//   eredmény egy önmagában értelmetlen, önálló "-" előjel egy nulla érték
//   előtt. Ez PONTOSAN az a hibaosztály, amit a `zeroSafeRound()` /
//   `fmtSignedFixed()` segédfüggvények (lásd index.html, kb. a 17898. sor
//   környékén, a "rendszerszintű kör" kommentekben: Portfólió-Kombináló, M2
//   Pénzkínálat, a Haladó Backtest-elemző család, Rebalance-kalkulátor stb.)
//   korábban SOK, de — ahogy ez a sweep megerősíti — NEM MINDEN helyen
//   javítottak.
//
// MIÉRT KÜLÖN SCRIPT és nem a modal_numeric_safety_sweep.js bővítése:
// az a sweep egy FIX "LEAK_RE" mintát keres (NaN/undefined/Infinity/nyers
// tudományos jelölés) — a "-0.00" mintázat NEM illik bele ugyanabba az
// egyszerű reguláris kifejezésbe, mert egy NAIV "-0[.,]0+" minta rengeteg
// HAMIS POZITÍVOT adna (pl. "-0.5"-ben a "-0" rész is illeszkedne egy
// naiv mintára). Ezért ez a script NEM egyetlen regex-szel dönt, hanem
// minden "negatívnak kinéző" számtoken-t (az opcionális '$', devizajel,
// '%' és magyar (vessző-tizedes) VAGY angol (pont-tizedes) elválasztó
// figyelembevételével) kiparanszol, és PROGRAMOZOTTAN ellenőrzi, hogy a
// benne lévő ÖSSZES számjegy '0'-e — csak akkor hibajelzés, ha IGEN
// (tehát "-0.00"/"−0,00 Ft"/"-0%" hibajelzés, "-0.50"/"-10.00" NEM az).
//
// Mutációs stratégia az előidézéshez: minden numerikus mezőnél, aminek van
// nem-nulla kezdőértéke, kipróbáljuk a `-|érték| * epsilon` (epsilon = 1e-6,
// 1e-9, 1e-12) beállítást — ez egy VALÓDI, szigorúan negatív, de a
// legtöbb kalkulátor tizedesjegy-pontosságán (2-6 tizedesjegy) biztosan
// nullára kerekedő értéket ad, FÜGGETLENÜL az eredeti érték előjelétől.
// A szövegdobozoknál (textarea, pl. hozamsorozatok) ugyanezt az epsilon-
// skálázást alkalmazzuk minden sorra egyszerre (így az összeg/átlag is
// tipikusan egy nullához közeli negatív szám lesz).
//
// Használat:  node negzero_leak_sweep.js
// Kilépési kód 0 = nincs talált negatív-nulla szivárgás, 1 = van.
//
// Szándékosan kihagyott modalok: ugyanaz a lista, ugyanazzal az indoklással,
// mint a modal_numeric_safety_sweep.js-ben (canvas-animációt/hosszú
// véletlenszám-szimulációt igénylő modalok és nem-kalkulátor modalok).
const { chromium } = require('playwright');
const path = require('path');

const INDEX_PATH = path.join(__dirname, 'index.html');
const INDEX_URL = 'file://' + INDEX_PATH;

const SKIP_SUBSTR = [
    'monte', 'backtest', 'replay', 'pairs', 'leverage-backtest', 'strategy-builder',
    'chart-', 'drawing', 'admin', 'auth-modal', 'onboarding', 'badges', 'changelog',
    'settings-modal', 'portfoliocombiner', 'weightopt'
];

const EPSILONS = [1e-6, 1e-9, 1e-12];

// Egy "negatívnak kinéző" számtoken: opcionális '$' bármelyik oldalon, a
// '-' vagy a unicode mínusz (U+2212), opcionális szóköz, a számjegyek és
// elválasztók (pont ÉS vessző is, mert a Ft-összegek 'hu-HU' locale-t
// kapnak), opcionális '%' vagy ' Ft' utótag.
const NEG_TOKEN_RE = /\$?\s?[-−]\s?\$?\s?\d[\d.,\s]*\d|\$?\s?[-−]\s?\$?\s?\d/g;

function isAllZeroDigits(token) {
    const digits = token.replace(/[^0-9]/g, '');
    if (!digits) return false;
    return /^0+$/.test(digits);
}

function findNegZeroLeaks(text) {
    const matches = text.match(NEG_TOKEN_RE) || [];
    const leaks = [];
    for (const m of matches) {
        if (isAllZeroDigits(m)) {
            // kontextus a jobb azonosíthatósághoz
            const idx = text.indexOf(m);
            const context = text.slice(Math.max(0, idx - 25), idx + m.length + 10);
            leaks.push(`[${m}] ` + context.replace(/\s+/g, ' ').trim());
        }
    }
    return leaks;
}

async function applyAndCheck(page, modalId, fnName, action) {
    return page.evaluate(({ modalId, fnName, action }) => {
        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.value = val;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        };
        const snapshot = (action.ids || []).map(id => {
            const el = document.getElementById(id);
            return el ? el.value : null;
        });
        if (action.type === 'set-single') {
            setVal(action.ids[0], action.value);
        } else if (action.type === 'textarea') {
            setVal(action.ids[0], action.value);
        }

        let threw = null;
        try { window[fnName](); } catch (e) { threw = e.message; }
        const modalEl = document.getElementById(modalId);
        const text = modalEl ? modalEl.innerText : '';

        (action.ids || []).forEach((id, i) => { if (snapshot[i] !== null) setVal(id, snapshot[i]); });

        return { threw, text };
    }, { modalId, fnName, action });
}

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 420, height: 900 } });
    page.on('dialog', d => d.dismiss().catch(() => {}));
    await page.goto(INDEX_URL);
    await page.waitForTimeout(1200);

    const modalIds = await page.evaluate(() => {
        return [...new Set([...document.documentElement.outerHTML.matchAll(/id="([a-zA-Z0-9-]*-modal)"/g)].map(m => m[1]))];
    });

    const findings = [];
    const errors = [];
    let tested = 0;

    for (const modalId of modalIds) {
        if (SKIP_SUBSTR.some(s => modalId.includes(s))) continue;

        const info = await page.evaluate((modalId) => {
            const modal = document.getElementById(modalId);
            if (!modal) return null;
            const buttons = [...modal.querySelectorAll('button[onclick]')];
            const candidates = buttons.filter(b => !/closeToolModal/.test(b.getAttribute('onclick')));
            if (candidates.length === 0) return { noButton: true };
            let btn = candidates.find(b => /^(calc|run|evaluate|compute)/i.test(b.getAttribute('onclick'))) || candidates[0];
            const onclick = btn.getAttribute('onclick');
            const fnMatch = onclick.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\(/);
            const fnName = fnMatch ? fnMatch[1] : null;
            const textareas = [...modal.querySelectorAll('textarea')].map(t => ({ id: t.id, value: t.value })).filter(x => x.id);
            const numberInputs = [...modal.querySelectorAll('input[type="number"]')].map(inp => ({ id: inp.id, value: inp.value, min: inp.min, max: inp.max })).filter(x => x.id && x.value !== '' && !Number.isNaN(parseFloat(x.value)) && parseFloat(x.value) !== 0);
            return { fnName, textareas, numberInputs };
        }, modalId);

        if (!info || info.noButton || !info.fnName) continue;
        tested++;

        try {
            await page.evaluate((id) => { if (typeof openToolModal === 'function') openToolModal(id); }, modalId);
            await page.waitForTimeout(30);

            const check = async (phase, action) => {
                const result = await applyAndCheck(page, modalId, info.fnName, action);
                if (result.threw) { errors.push({ modalId, fn: info.fnName, phase, error: result.threw }); return; }
                const leaks = findNegZeroLeaks(result.text);
                if (leaks.length) { findings.push({ modalId, fn: info.fnName, phase, leaks: [...new Set(leaks)] }); }
            };

            // Minden numerikus mezőnél: tiny negatív epsilon-szorzó, az eredeti
            // érték előjelétől függetlenül (|érték| * -epsilon).
            for (const inp of info.numberInputs) {
                const minNum = inp.min === '' ? -Infinity : parseFloat(inp.min);
                const v = parseFloat(inp.value);
                for (const eps of EPSILONS) {
                    const tiny = -Math.abs(v) * eps;
                    if (tiny < minNum) continue; // ne sértsük a mező saját min-korlátját
                    await check(`eps${eps}:${inp.id}`, { type: 'set-single', ids: [inp.id], value: String(tiny) });
                }
            }

            // Szövegdobozoknál (hozamsorozatok stb.): minden sor ugyanazzal a
            // tiny negatív epsilon-szorzóval (az első sor skálájához mérve).
            for (const ta of info.textareas) {
                if (!ta.value || (ta.value.indexOf(',') === -1 && ta.value.indexOf('\n') === -1)) continue;
                const lines = ta.value.split('\n').filter(l => l.trim());
                if (lines.length === 0) continue;
                const firstRow = lines[0].trim();
                const nums = firstRow.split(',').map(s => parseFloat(s));
                if (nums.some(n => Number.isNaN(n))) continue;
                for (const eps of EPSILONS) {
                    const tinyRow = nums.map(n => -Math.abs(n) * eps).join(',');
                    const scaledValue = Array.from({ length: Math.max(lines.length, 5) }, () => tinyRow).join('\n');
                    await check(`eps${eps}:${ta.id}`, { type: 'textarea', ids: [ta.id], value: scaledValue });
                }
            }

            // visszaállítás (utolsó futtatás az eredeti értékekkel) + bezárás
            await page.evaluate((fn) => { try { window[fn](); } catch (e) {} }, info.fnName);
            await page.evaluate((id) => { if (typeof closeToolModal === 'function') closeToolModal(id); }, modalId);
        } catch (e) {
            errors.push({ modalId, fn: info.fnName, phase: 'outer', error: e.message });
        }
    }

    const ok = findings.length === 0 && errors.length === 0;
    console.log(JSON.stringify({ ok, modalsTotal: modalIds.length, tested, findingsCount: findings.length, findings, errors }, null, 2));
    await browser.close();
    process.exit(ok ? 0 : 1);
})();
