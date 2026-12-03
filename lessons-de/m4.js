// Chartolj! — deutsche Lektionsübersetzungen, Modul 4.
// Teilweise ergänzt; Schlüssel = LESSONS_DATA-Index. Optionen in derselben Reihenfolge wie im Original.
window.LESSONS_DE = window.LESSONS_DE || {};

// ---- Teil 1: Lektionen 500–532 ----
Object.assign(window.LESSONS_DE, {
 "500": {
  "t": "Orderflow und das Spiel hinter dem Orderbuch",
  "s": "Was hinter den Kerzen passiert: Orderbuch, Spread, Market Maker",
  "cards": [
   {
    "t": "Was ist Orderflow?",
    "b": "<p><strong style=\"color:#A855F7\">Orderflow</strong> ist der fortlaufende Strom von Kauf- und Verkaufsaufträgen, der am Markt eintrifft. Jede Kerze, die du siehst, ist eigentlich das Ergebnis Tausender einzelner Aufträge (Market- und Limit-Orders) — die Kerze zeigt nur das ENDERGEBNIS, nicht wie es zustande kam.</p>"
   },
   {
    "t": "Geld-Brief-Spanne (Spread)",
    "b": "<p>Der <strong style=\"color:#A855F7\">Bid</strong> (Geldkurs) ist der höchste Preis, zu dem jemand kaufen will, der <strong style=\"color:#A855F7\">Ask</strong> (Briefkurs) der niedrigste, zu dem jemand verkaufen will. Die Differenz ist der <strong style=\"color:#A855F7\">Spread</strong> — eines der besten Maße für die Liquidität eines Marktes: Je enger er ist, desto liquider (leichter handelbar) ist der Wert.</p>"
   },
   {
    "t": "Die Rolle des Market Makers",
    "b": "<p>Ein <strong style=\"color:#A855F7\">Market Maker</strong> stellt laufend Kurse auf beiden Seiten (Kauf und Verkauf) und sorgt so dafür, dass es immer einen Handelspartner gibt. Sein Gewinn stammt typischerweise aus dem Spread — viele kleine Gewinne bei großem Volumen, keine Richtungsspekulation.</p>"
   },
   {
    "t": "Das Phänomen der Stop-Jagd",
    "b": "<p>Viele Einsteiger setzen ihren Stop-Loss direkt neben runde Zahlen (z. B. 100, 50000). Größere Akteure wissen das und „drücken“ den Kurs manchmal genau auf diese Niveaus (mit einem kurzen, scharfen Ausschlag), um diese Stops auszulösen, bevor die Bewegung in die ursprüngliche Richtung weitergeht. Deshalb lohnt es sich, den Stop etwas VOR oder HINTER das runde Niveau zu setzen, nicht genau darauf.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was bedeutet der Begriff Orderflow?",
    "o": [
     "Den Dividendenkalender einer bestimmten Aktie",
     "Die offiziellen Handelszeiten einer Börse",
     "Den fortlaufenden Strom von Kauf- und Verkaufsaufträgen am Markt",
     "Einen technischen Indikator ähnlich dem RSI"
    ],
    "e": "Orderflow ist der fortlaufende Strom tatsächlich eintreffender Aufträge (Kauf/Verkauf) — daraus besteht jede Kerze."
   },
   {
    "q": "Was zeigt die Geld-Brief-Spanne aus Sicht des Orderflows?",
    "o": [
     "Eine Art Gleitender-Durchschnitt-Indikator",
     "Eine feste prozentuale Brokerprovision",
     "Die Differenz zwischen dem besten Kauf- und dem besten Verkaufspreis",
     "Die Differenz zwischen Tageshoch und Tagestief"
    ],
    "e": "Der Spread ist die Differenz zwischen bestem Bid (Kaufgebot) und bestem Ask (Verkaufsangebot) — eines der wichtigsten Liquiditätsmaße."
   },
   {
    "q": "Woher stammt der Gewinn eines Market Makers typischerweise?",
    "o": [
     "Ausschließlich aus langfristiger Richtungsspekulation",
     "Aus staatlichen Subventionen",
     "Aus dem Spread, über ein großes Transaktionsvolumen",
     "Aus Provisionen auf die Verluste der Trader"
    ],
    "e": "Ein Market Maker verdient typischerweise am Spread, nicht an Richtungsspekulation — er stellt laufend Kurse auf beiden Seiten."
   },
   {
    "q": "Warum ist es riskant, einen Stop-Loss direkt neben eine runde Zahl zu setzen?",
    "o": [
     "Weil sich dort oft die Stops anderer Trader sammeln, was größere Akteure manchmal ausnutzen",
     "Weil Broker dort eine höhere Provision verlangen",
     "Weil runde Zahlen an den meisten Börsen verboten sind",
     "Weil der Kurs dort immer stoppt und nie durchbricht"
    ],
    "e": "Um runde Zahlen sammeln sich die Stops vieler Trader — größere Akteure nutzen das manchmal mit einem kurzen, scharfen Ausschlag, bevor die Bewegung weitergeht."
   }
  ]
 },
 "501": {
  "t": "Volumenanalyse und Volume Profile",
  "s": "VWAP, Point of Control und Volumen als bestätigendes Signal",
  "cards": [
   {
    "t": "Volumen als Bestätigung",
    "b": "<p>Kursbewegung allein kann täuschen — das <strong style=\"color:#A855F7\">Volumen</strong> (gehandelte Menge) zeigt, ob ECHTE Überzeugung hinter der Bewegung steht. Ein Ausbruch mit hohem Volumen ist weit verlässlicher als derselbe Ausbruch mit geringem Volumen.</p>"
   },
   {
    "t": "VWAP — der volumengewichtete Durchschnittspreis",
    "b": "<p>Der <strong style=\"color:#A855F7\">VWAP</strong> (Volume Weighted Average Price) zeigt, zu welchem Durchschnittspreis der Wert im Tagesverlauf den Besitzer gewechselt hat, gewichtet nach Volumen. Institutionelle Trader nutzen ihn oft als Referenzpunkt: Kurs über VWAP signalisiert Stärke, Kurs darunter Schwäche im Tagesverlauf.</p>"
   },
   {
    "t": "Volume Profile und der Point of Control",
    "b": "<p>Das <strong style=\"color:#A855F7\">Volume Profile</strong> zeigt die gehandelte Menge nicht über die Zeit, sondern NACH PREISNIVEAU. Der <strong style=\"color:#A855F7\">Point of Control (POC)</strong> ist das Preisniveau mit dem MEISTEN Handel — es wirkt oft auch künftig als starke Unterstützung oder starker Widerstand.</p>"
   },
   {
    "t": "Volumendivergenz",
    "b": "<p>Erreicht der Kurs ein neues Hoch, das Volumen SINKT aber gegenüber dem vorherigen Hoch, kann das auf nachlassende Überzeugung hindeuten — immer weniger Trader „glauben“ an die Bewegung. Das kann ein frühes Warnzeichen für eine nahende Umkehr sein, noch bevor man am Kurs selbst etwas sieht.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum ist das Volumen bei der Beurteilung eines Ausbruchs wichtig?",
    "o": [
     "Weil das Volumen immer genau der Größe der Kursbewegung entspricht",
     "Weil ein Ausbruch mit hohem Volumen ein weit verlässlicheres Signal ist als einer mit geringem",
     "Weil die Börse den Handel bei geringem Volumen automatisch stoppt",
     "Weil das Volumen die Brokergebühren bestimmt"
    ],
    "e": "Das Volumen zeigt die echte Überzeugung hinter einer Bewegung — ein Ausbruch mit hohem Volumen ist viel verlässlicher als ein schwacher mit geringem Volumen."
   },
   {
    "q": "Was zeigt der VWAP?",
    "o": [
     "Eine langfristige Trendlinie",
     "Den volumengewichteten Durchschnittspreis im Tagesverlauf",
     "Den erwarteten Eröffnungskurs des nächsten Tages",
     "Das Wochenhoch"
    ],
    "e": "Der VWAP ist der volumengewichtete Durchschnittspreis — ein üblicher Referenzpunkt institutioneller Trader zur Beurteilung von Stärke/Schwäche im Tagesverlauf."
   },
   {
    "q": "Was ist der Point of Control (POC)?",
    "o": [
     "Der Durchschnitt aus Tageseröffnung und -schluss",
     "Die offizielle Aufsichtsbehörde der Börse",
     "Ein vom Broker vorgeschriebenes Pflicht-Stop-Niveau",
     "Das Preisniveau, auf dem in einem Zeitraum am meisten gehandelt wurde"
    ],
    "e": "Der POC ist das volumenstärkste Preisniveau des Volume Profile — es wirkt oft auch später als starke Unterstützung/Widerstand."
   },
   {
    "q": "Was kann es bedeuten, wenn der Kurs ein neues Hoch macht, das Volumen aber sinkt?",
    "o": [
     "Nachlassende Überzeugung, ein mögliches frühes Warnzeichen vor einer Umkehr",
     "Dass die Börse eine technische Störung festgestellt hat",
     "Dass der Trend garantiert weiterläuft",
     "Nichts — Volumen und Kurs sind immer voneinander unabhängig"
    ],
    "e": "Ein neues Hoch bei sinkendem Volumen (Volumendivergenz) kann auf nachlassende Überzeugung hindeuten — ein frühes Zeichen einer nahenden Umkehr."
   }
  ]
 },
 "502": {
  "t": "Intermarket-Zusammenhänge",
  "s": "Wie Dollar, Gold, Anleihen und Aktienmarkt zusammenhängen",
  "cards": [
   {
    "t": "Der Dollar-Index (DXY) und Gold",
    "b": "<p>Gold wird in Dollar notiert und bewegt sich daher typischerweise in <strong style=\"color:#A855F7\">umgekehrter (negativer) Korrelation</strong> zum Dollar-Index (DXY): Wird der Dollar stärker, verteuert das Gold in anderen Währungen, was die Nachfrage senken kann — und umgekehrt.</p>"
   },
   {
    "t": "Anleiherenditen und Aktienmarkt",
    "b": "<p>STEIGEN die Renditen von Staatsanleihen, wird die sichere, risikofreie Rendite gegenüber riskanten Aktien attraktiver — das setzt den Aktienmarkt oft unter DRUCK, besonders Aktien mit hohen Wachstumserwartungen (Tech).</p>"
   },
   {
    "t": "Risk-on-/Risk-off-Phasen",
    "b": "<p>Märkte bewegen sich oft gemeinsam nach einer gemeinsamen „Stimmung“: In einer <strong style=\"color:#A855F7\">Risk-on</strong>-Phase (Optimismus) steigen Aktien und Kryptowährungen, während Dollar und Staatsanleihen schwächeln; in einer <strong style=\"color:#A855F7\">Risk-off</strong>-Phase (Angst) ist es umgekehrt — Kapital flieht in „sichere Häfen“ (Dollar, Gold, Staatsanleihen).</p>"
   },
   {
    "t": "Korrelation ist keine Kausalität",
    "b": "<p>Wichtige Warnung: Dass sich zwei Werte gemeinsam bewegen (Korrelation), heißt nicht, dass der eine den anderen VERURSACHT, und Korrelationen ÄNDERN sich mit der Zeit, manchmal kehren sie sich sogar um. Intermarket-Analyse ist ein ergänzendes Entscheidungswerkzeug, keine allein ausreichende mechanische Handelsregel.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wie ist der typische Zusammenhang zwischen Dollar-Index (DXY) und Gold?",
    "o": [
     "Sie bewegen sich immer gleichgerichtet, mit perfekter positiver Korrelation",
     "Sie bewegen sich typischerweise in umgekehrter (negativer) Korrelation",
     "Der Goldpreis ist von jeder Währung völlig unabhängig",
     "Zwischen ihnen gibt es keinen erkennbaren Zusammenhang"
    ],
    "e": "Da Gold in Dollar notiert wird, bewegt es sich typischerweise umgekehrt zum Dollar-Index — ein stärkerer Dollar hält Gold meist unter Druck."
   },
   {
    "q": "Was passiert typischerweise mit dem Aktienmarkt, wenn die Renditen von Staatsanleihen plötzlich steigen?",
    "o": [
     "Der Aktienmarkt fällt automatisch und sofort auf 0",
     "Er gerät oft unter Druck, weil die risikofreie Rendite attraktiver wird",
     "Es hat überhaupt keine Wirkung auf Aktien",
     "Der Aktienmarkt steigt immer genau so stark wie die Renditen"
    ],
    "e": "Steigende Anleiherenditen machen die risikofreie Alternative attraktiver, was riskantere Werte, darunter Aktien, oft unter Druck setzt."
   },
   {
    "q": "Was bedeutet die „Risk-off“-Marktstimmung?",
    "o": [
     "Die Zinsen fallen automatisch auf null",
     "Trader flüchten massenhaft in riskante Werte (Aktien, Krypto)",
     "Kapital flieht aus Angst in als sicher geltende Werte (Dollar, Gold, Staatsanleihen)",
     "Börsen schließen offiziell für einen Tag"
    ],
    "e": "In einer Risk-off-Stimmung treibt Angst das Kapital in als sicherer geltende Werte (Dollar, Gold, Staatsanleihen), während riskante Werte schwächeln."
   },
   {
    "q": "Warum sollte man mit Intermarket-Korrelationen vorsichtig umgehen?",
    "o": [
     "Weil Korrelationen immer genau 100 % betragen und dauerhaft konstant sind",
     "Weil nur institutionelle Trader Zugang zu diesen Daten haben",
     "Weil das Gesetz ihre Nutzung für Handelsentscheidungen verbietet",
     "Weil Korrelation keine Kausalität bedeutet und sich mit der Zeit ändern oder sogar umkehren kann"
    ],
    "e": "Korrelation ist keine Kausalität und kann sich mit der Zeit ändern oder umkehren — Intermarket-Analyse ist ein ergänzendes Werkzeug, keine allein ausreichende Regel."
   }
  ]
 },
 "503": {
  "t": "Handel rund um makroökonomische Ereignisse",
  "s": "Fed-Entscheidungen, NFP, CPI — wie man sich an Nachrichten nicht die Finger verbrennt",
  "cards": [
   {
    "t": "Der Wirtschaftskalender",
    "b": "<p>Große marktbewegende Ereignisse sind vorher bekannt: <strong style=\"color:#A855F7\">Zinsentscheidungen der Fed</strong>, <strong style=\"color:#A855F7\">NFP (Non-Farm Payrolls)</strong>, <strong style=\"color:#A855F7\">CPI (Verbraucherpreisindex/Inflation)</strong>. Ihre Termine lassen sich vorab in einem Wirtschaftskalender (z. B. ForexFactory, Investing.com) prüfen — professionelle Trader wissen immer, wann das nächste große Ereignis kommt.</p>"
   },
   {
    "t": "Volatilitätsspitze um die Nachricht",
    "b": "<p>Unmittelbar um eine wichtige Datenveröffentlichung kann sich der Spread ausweiten, die Liquidität vorübergehend verschwinden und der Kurs sich binnen Sekunden unvorhersehbar um mehrere Prozent in beide Richtungen bewegen. Das ist eine der gefährlichsten Phasen für Einsteiger.</p>"
   },
   {
    "t": "„Buy the rumor, sell the news“",
    "b": "<p>Häufig bewegt sich der Kurs schon vor der Nachricht aufgrund der ERWARTUNGEN, und bei der tatsächlichen Veröffentlichung — selbst wenn sie positiv ist — dreht er in die GEGENRICHTUNG, weil der Markt das erwartete Ergebnis bereits „eingepreist“ hatte. Dieses Phänomen täuscht viele Einsteiger.</p>"
   },
   {
    "t": "Wie schützt man sich vor Nachrichtenrisiko?",
    "b": "<p>Zwei realistische Strategien: (1) <strong style=\"color:#A855F7\">draußen bleiben</strong> — einfach keine Position kurz vor/während großer Nachrichten eröffnen, oder (2) falls man doch drin ist, einen <strong style=\"color:#A855F7\">deutlich weiteren Stop-Loss</strong> verwenden, im Wissen, dass sich die normale Volatilität dann vervielfachen kann. Für die meisten Einsteiger ist die erste Option die sicherere.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der NFP?",
    "o": [
     "Eine monatliche US-Arbeitsmarktstatistik (Non-Farm Payrolls)",
     "Eine Art Kryptowährung",
     "Der Name eines technischen Chartmusters",
     "Die Abkürzung einer Brokerfirma"
    ],
    "e": "Der NFP (Non-Farm Payrolls) ist eine monatliche US-Arbeitsmarktzahl, die oft deutliche Marktvolatilität auslöst."
   },
   {
    "q": "Was ist typisch für den Markt direkt um eine wichtige Wirtschaftsdaten-Veröffentlichung?",
    "o": [
     "Börsen stoppen bei jeder Datenveröffentlichung automatisch",
     "Keinerlei Veränderung gegenüber normalen Handelsbedingungen",
     "Die Volatilität kann sprunghaft steigen, der Spread sich ausweiten und der Kurs sich unvorhersehbar bewegen",
     "Volatilität und Spread sinken typischerweise, was den Handel sicherer macht"
    ],
    "e": "Um wichtige Datenveröffentlichungen kann die Volatilität plötzlich steigen, die Liquidität sich vorübergehend verschlechtern und der Kurs sich unvorhersehbar mit großer Amplitude bewegen."
   },
   {
    "q": "Was bedeutet das Phänomen „Buy the rumor, sell the news“?",
    "o": [
     "Dass man nie und in keiner Form auf Nachrichten handeln sollte",
     "Dass sich der Markt immer genau in die zur Nachricht passende Richtung bewegt",
     "Dass der Kurs vorab auf die Erwartung reagiert und bei der tatsächlichen Nachricht in die Gegenrichtung drehen kann, weil sie schon eingepreist war",
     "Dass Nachrichten nur den Kryptomarkt betreffen"
    ],
    "e": "Der Markt preist das erwartete Ergebnis oft vorab ein; kommt die tatsächliche Nachricht — selbst eine positive —, kann der Kurs in die Gegenrichtung drehen."
   },
   {
    "q": "Was ist während großer Nachrichten der sicherste Ansatz für einen Einsteiger?",
    "o": [
     "Eine möglichst große Position eröffnen, um die Volatilität zu nutzen",
     "Immer entgegen der Richtung handeln, die die Nachricht nahelegt",
     "Den Stop-Loss abschalten, damit er den Trade nicht zu früh schließt",
     "Lieber dem unmittelbaren Nachrichtenfenster fernbleiben oder, falls schon drin, einen deutlich weiteren Stop nutzen"
    ],
    "e": "Für die meisten Einsteiger ist Draußenbleiben am sichersten — oder sie müssen der sprunghaften Volatilität mit einem entsprechend weiteren Stop Rechnung tragen."
   }
  ]
 },
 "508": {
  "t": "Marktmikrostruktur und Liquiditätspools",
  "s": "Wie große Akteure ihre wahren Absichten im Orderbuch verbergen",
  "cards": [
   {
    "t": "Was ist Marktmikrostruktur?",
    "b": "<p>Die <strong style=\"color:#A855F7\">Marktmikrostruktur</strong> untersucht, wie GENAU ein Preis auf Ebene der Kauf-/Verkaufsaufträge entsteht — nicht nur WIE sich der Kurs bewegt, sondern WARUM er sich genau so bewegt, wie es die Liquidität im Buch zulässt.</p>"
   },
   {
    "t": "Iceberg-Orders",
    "b": "<p>Eine <strong style=\"color:#A855F7\">Iceberg-Order</strong> zeigt eine große Kauf-/Verkaufsabsicht im Buch nur in kleinen, sich wiederholt nachfüllenden Stücken — damit der Markt die wahre, volle Größe nicht sieht und sich nicht gegen sie bewegt, bevor der gesamte Auftrag ausgeführt ist.</p>"
   },
   {
    "t": "Liquiditätspools im Chart",
    "b": "<p>Trader setzen ihren Stop-Loss oft nahe runden Zahlen oder früheren Hochs/Tiefs — diese dicht gehäuften Stop-Orders bilden <strong style=\"color:#A855F7\">Liquiditätspools</strong>, die größere Akteure manchmal gezielt „abräumen“, bevor sie in die eigentliche Richtung drehen.</p>"
   },
   {
    "t": "Was kann ein kleiner Trader dagegen tun?",
    "b": "<p>Den institutionellen Orderflow kann man mit Informationsvorsprung nicht schlagen, aber man kann wissen, dass offensichtliche Stop-Niveaus, an denen „alle am selben Ort“ sind, gefährlicher sind — deshalb setzen viele erfahrene Trader ihren Stop etwas WEITER weg vom offensichtlichen Niveau, wo weniger „Gedränge“ herrscht.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Zweck einer Iceberg-Order?",
    "o": [
     "Schnellere Ausführung eines Auftrags gegen hohe Gebühr",
     "Automatisch für jede Position einen Stop-Loss setzen",
     "Die wahre, volle Größe hinter kleinen, nachfüllenden Stücken verbergen",
     "Den Spread durch Market-Maker-Aktivität verringern"
    ],
    "e": "Eine Iceberg-Order verbirgt die wahre, große Größe, damit sich der Markt vor der Ausführung nicht gegen sie bewegt."
   },
   {
    "q": "Warum sind „offensichtliche“ Stop-Loss-Niveaus (z. B. runde Zahlen) gefährlich?",
    "o": [
     "Weil der Handel dort immer provisionsfrei ist",
     "Weil die Börse den Handel dort automatisch stoppt",
     "Weil sich dort die Stops vieler Trader häufen, was das Niveau zum Ziel machen kann",
     "Weil die Volatilität dort immer geringer ist"
    ],
    "e": "Dicht gehäufte Stop-Orders bilden einen Liquiditätspool, den größere Akteure manchmal gezielt „abräumen“."
   },
   {
    "q": "Was untersucht die Analyse der Marktmikrostruktur?",
    "o": [
     "Nur den Schlusskurs der Tageskerzen",
     "Das Design der Benutzeroberfläche der Handelsplattform",
     "Die Daten im Finanzbericht eines Unternehmens",
     "Wie genau ein Preis auf Ebene der Aufträge entsteht"
    ],
    "e": "Die Mikrostruktur betrachtet, wie GENAU ein Preis auf Ebene der Aufträge (Orderflow) entsteht."
   },
   {
    "q": "Was empfiehlt die Lektion, um offensichtliche Stop-Niveaus zu meiden?",
    "o": [
     "Den Stop bei Marktöffnung automatisch löschen",
     "Immer den engstmöglichen Stop verwenden",
     "Den Stop etwas weiter weg vom offensichtlichen, „überfüllten“ Niveau setzen",
     "Nie einen Stop-Loss verwenden"
    ],
    "e": "Wer den Stop etwas weiter vom offensichtlichen Niveau setzt, verringert die Chance, dass gerade sein Stop zur angepeilten Liquidität wird."
   }
  ]
 },
 "509": {
  "t": "Dark Pools und institutioneller Handel",
  "s": "Geschäfte außerhalb des öffentlichen Orderbuchs, die den Markt trotzdem bewegen",
  "cards": [
   {
    "t": "Was ist ein Dark Pool?",
    "b": "<p>Ein <strong style=\"color:#A855F7\">Dark Pool</strong> ist ein privater Handelsplatz, an dem große institutionelle Akteure MITEINANDER handeln können, AUSSERHALB des öffentlichen Orderbuchs — damit ein großvolumiges Geschäft den öffentlichen Kurs nicht sofort drastisch bewegt.</p>"
   },
   {
    "t": "Warum gibt es das?",
    "b": "<p>Wollte ein großer Fonds eine riesige Menge auf einmal im öffentlichen Buch verkaufen, würde der Kurs einbrechen, bevor die gesamte Menge verkauft wäre. Ein Dark Pool ermöglicht das diskret, mit geringerer Marktwirkung.</p>"
   },
   {
    "t": "Was bedeutet das für einen kleineren Trader?",
    "b": "<p>Das im öffentlichen Buch sichtbare Volumen zeigt NICHT die gesamte Marktaktivität — bedeutende institutionelle Bewegungen können „unsichtbar“ stattfinden. Das ist ein Grund, warum hinter einer scheinbar „volumenschwachen“ Bewegung tatsächlich ernsthafte Akteure stehen können.</p>"
   },
   {
    "t": "Eine praktische Lehre",
    "b": "<p>Da ein kleinerer Trader die Dark-Pool-Aktivität nicht direkt sehen kann, besteht die Lehre NICHT darin, sie entschlüsseln zu wollen — sondern „sichtbare“ Volumendaten mit gesunder Skepsis zu behandeln und nicht anzunehmen, dass das öffentliche Buch das ganze Bild zeigt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptzweck eines Dark Pools?",
    "o": [
     "Die Ausbildung von Einsteigern",
     "Die Durchführung illegaler Geschäfte",
     "Die vollständige Vermeidung von Börsengebühren",
     "Große institutionelle Geschäfte außerhalb des öffentlichen Buchs mit geringerer Marktwirkung abwickeln"
    ],
    "e": "Ein Dark Pool ermöglicht es, große Geschäfte diskret abzuwickeln, damit sie den öffentlichen Kurs nicht drastisch bewegen."
   },
   {
    "q": "Was zeigen die Volumendaten des öffentlichen Orderbuchs NICHT?",
    "o": [
     "Den Namen der Handelsplattform",
     "Die gesamte Marktaktivität einschließlich der Dark-Pool-Geschäfte",
     "Den Eröffnungskurs der Kerzen",
     "Die Größe des Spreads"
    ],
    "e": "Bedeutende institutionelle Aktivität in Dark Pools erscheint nicht in den Volumendaten des öffentlichen Buchs."
   },
   {
    "q": "Warum vermeiden große Fonds riesige Geschäfte im öffentlichen Buch?",
    "o": [
     "Weil das öffentliche Buch nur Privatanlegern zugänglich ist",
     "Weil das öffentliche Buch höhere Gebühren hat",
     "Weil das öffentliche Buch große Größen technisch nicht unterstützt",
     "Weil es den Kurs sofort und drastisch gegen sie bewegen würde"
    ],
    "e": "Ein riesiges öffentliches Geschäft würde den Kurs einbrechen lassen, bevor die gesamte Menge verkauft wäre."
   },
   {
    "q": "Was ist die richtige praktische Lehre aus Dark Pools für kleinere Trader?",
    "o": [
     "Vor jedem Trade versuchen, die Dark-Pool-Aktivität genau zu entschlüsseln",
     "Nur noch in Dark Pools handeln",
     "Mit gesunder Skepsis betrachten, dass das sichtbare Volumen das ganze Bild zeigt",
     "Volumendaten völlig ignorieren"
    ],
    "e": "Die Lehre ist nicht, Dark Pools zu entschlüsseln, sondern zu akzeptieren, dass die sichtbaren Daten nicht das ganze Bild sind."
   }
  ]
 },
 "510": {
  "t": "Saisonalität und Kalendereffekte",
  "s": "Wiederkehrende zeitbasierte Muster — und die Falle, die sie stellen können",
  "cards": [
   {
    "t": "Was ist Saisonalität?",
    "b": "<p><strong style=\"color:#A855F7\">Saisonalität</strong> bezeichnet wiederkehrende, an einen bestimmten Teil des Jahres/Monats/der Woche gebundene Kursmuster, die historisch häufiger auftraten, als reiner Zufall rechtfertigen würde (z. B. der „Januar-Effekt“ am Aktienmarkt).</p>"
   },
   {
    "t": "Woher kommen diese Muster?",
    "b": "<p>Hinter vielen saisonalen Effekten stehen echte, strukturelle Ursachen — z. B. institutionelles Portfolio-Rebalancing zum Jahres-/Quartalsende, steuerliche Überlegungen oder wiederkehrende Liquiditätszyklen. Andere sind dagegen nur STATISTISCHER ZUFALL, der erst im Nachhinein als „Muster“ erkannt wurde.</p>"
   },
   {
    "t": "Die größte Falle: Survivorship und Data Mining",
    "b": "<p>Untersucht man genug historische Daten aus genug Blickwinkeln, findet man GARANTIERT irgendein „Muster“ — das heißt nicht, dass es ein echter, kausaler Zusammenhang ist. Das ist der <strong style=\"color:#A855F7\">Data-Mining-Bias</strong>, eine der größten Gefahren der Saisonalität.</p>"
   },
   {
    "t": "Verantwortungsvoller Einsatz",
    "b": "<p>Saisonalität behandelt man am besten höchstens als ERGÄNZENDEN Kontext, nie als eigenständiges Handelssignal — sie kann neben einem echten technischen/fundamentalen Setup ein „Bonuspunkt“ sein, es aber nie ersetzen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Saisonalität im Trading?",
    "o": [
     "Die Tagestemperatur, die den Kurs beeinflusst",
     "Der Name eines technischen Indikators",
     "An bestimmte Kalenderzeiträume gebundene, wiederkehrende Kursmuster",
     "Der jährliche Öffnungszeitenplan der Börse"
    ],
    "e": "Saisonalität bezeichnet historisch wiederkehrende Muster, die an einen bestimmten Teil des Jahres/Monats/der Woche gebunden sind."
   },
   {
    "q": "Was ist die Gefahr des „Data-Mining-Bias“ bei der Saisonalität?",
    "o": [
     "Dass saisonale Daten teuer sind",
     "Dass es Saisonalität nur bei Krypto gibt",
     "Dass man in genug Daten aus genug Blickwinkeln immer ein zufälliges „Muster“ findet, das kein echter Zusammenhang ist",
     "Dass für die Suche nach Saisonalität zu viele Daten gespeichert werden müssen"
    ],
    "e": "In genug Daten findet man immer ein zufälliges Muster — das bedeutet nicht, dass ein echter, verlässlicher Kausalzusammenhang dahintersteht."
   },
   {
    "q": "Wie sollte man Saisonalität verantwortungsvoll nutzen?",
    "o": [
     "Nur als ergänzenden Kontext neben einem echten Setup, nie allein",
     "Nur wenn ein Influencer das saisonale Muster bestätigt",
     "Als eigenständiges, ausschließliches Handelssignal",
     "Man sollte sie nie berücksichtigen"
    ],
    "e": "Saisonalität kann höchstens ergänzender Kontext neben einem echten technischen/fundamentalen Setup sein, kein eigenständiges Signal."
   },
   {
    "q": "Was kann hinter echten saisonalen Mustern stehen?",
    "o": [
     "Nur Zufall",
     "Die Mondphasen",
     "Strukturelle Ursachen wie institutionelles Rebalancing oder steuerliche Überlegungen",
     "Der Wartungszyklus der Börsenserver"
    ],
    "e": "Manche saisonalen Muster haben echte strukturelle Ursachen wie institutionelles Rebalancing oder Steuern, viele andere sind aber nur statistischer Zufall."
   }
  ]
 },
 "511": {
  "t": "Der Einfluss des Optionsmarkts auf den Kassakurs (Gamma Exposure)",
  "s": "Wie Absicherungen am Optionsmarkt auf den Kurs des Basiswerts durchschlagen können",
  "cards": [
   {
    "t": "Was ist Gamma Exposure (GEX)?",
    "b": "<p>Verkaufen Market Maker eine große Menge Optionen, sichern sie ihr Risiko laufend per <strong style=\"color:#A855F7\">Delta-Hedging</strong> ab, indem sie den Basiswert (z. B. eine Aktie, BTC) KAUFEN/VERKAUFEN. Die <strong style=\"color:#A855F7\">Gamma Exposure</strong> misst, wie SCHNELL sie diese Absicherung anpassen müssen, wenn sich der Kurs bewegt.</p>"
   },
   {
    "t": "Positives vs. negatives Gamma-Umfeld",
    "b": "<p>In einem positiven Gamma-Umfeld DÄMPFT das Hedging der Market Maker TYPISCHERWEISE die Volatilität (sie verkaufen bei steigenden, kaufen bei fallenden Kursen). In einem negativen Gamma-Umfeld passiert das GEGENTEIL: Ihr Hedging VERSTÄRKT die Bewegung (sie kaufen bei steigenden, verkaufen bei fallenden Kursen).</p>"
   },
   {
    "t": "Der Einfluss von Optionsverfallstagen",
    "b": "<p>Ein großer gleichzeitiger Optionsverfall (z. B. monatlich/quartalsweise) kann den Absicherungsbedarf der Market Maker vorübergehend deutlich ändern — das kann erklären, warum der Markt nahe dem Verfall manchmal „seltsam festgenagelt“ an einem Preisniveau wirkt und sich NACH dem Verfall plötzlich bewegt.</p>"
   },
   {
    "t": "Was bedeutet das in der Praxis?",
    "b": "<p>Man muss die GEX nicht genau berechnen, um von diesem Wissen zu profitieren — es reicht, die Zeit um große Optionsverfallstage BEWUSST als möglicherweise volatilere oder ruhigere, weniger vorhersehbare Phase zu behandeln.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst die Gamma Exposure (GEX)?",
    "o": [
     "Die Serverkapazität der Handelsplattform",
     "Die Zahl der an der Börse notierten Unternehmen",
     "Wie schnell Market Maker ihre Absicherung anpassen müssen, wenn sich der Kurs bewegt",
     "Die Höhe der Optionsprämien"
    ],
    "e": "Die GEX misst, wie empfindlich der Absicherungsbedarf der Market Maker auf Kursbewegungen reagiert."
   },
   {
    "q": "Was ist typisch für ein negatives Gamma-Umfeld?",
    "o": [
     "Kassa- und Optionsmarkt trennen sich voneinander",
     "Das Hedging der Market Maker senkt die Volatilität",
     "Das Hedging der Market Maker verstärkt (statt dämpft) die Kursbewegung",
     "Der Optionsmarkt schließt vollständig"
    ],
    "e": "In einem negativen Gamma-Umfeld verstärkt die Absicherungsaktivität die Kursbewegung, statt sie zu dämpfen."
   },
   {
    "q": "Warum kann der Markt nahe einem Optionsverfall „seltsam festgenagelt“ wirken?",
    "o": [
     "Weil das Volumen vor dem Verfall immer auf null fällt",
     "Weil die große Menge verfallender Optionen den Absicherungsbedarf der Market Maker ändert",
     "Weil die Börse die Bewegung absichtlich einschränkt",
     "Weil dann immer Feiertag ist"
    ],
    "e": "Ein großer Optionsverfall ändert vorübergehend den Absicherungsbedarf der Market Maker, was auch den Kassakurs beeinflussen kann."
   },
   {
    "q": "Was ist die praktische Lehre zur GEX für einen durchschnittlichen Trader?",
    "o": [
     "Die GEX hat überhaupt keine praktische Bedeutung",
     "Vor jedem Trade muss die GEX genau berechnet werden",
     "Es reicht, die weniger vorhersehbare Phase um große Optionsverfallstage bewusst zu handhaben",
     "Sie ist nur für Optionshändler relevant, nie für Kassahändler"
    ],
    "e": "Eine genaue GEX-Berechnung ist nicht nötig — es reicht, die erhöhte Unsicherheit um große Optionsverfälle bewusst zu handhaben."
   }
  ]
 },
 "518": {
  "t": "DCA (Cost-Average-Effekt): Die Strategie des regelmäßigen Investierens",
  "s": "Warum investieren viele jeden Monat denselben Betrag, unabhängig vom Kurs?",
  "cards": [
   {
    "t": "Was ist DCA?",
    "b": "<p><strong style=\"color:#00D1FF\">Dollar-Cost Averaging (DCA)</strong>, auf Deutsch Cost-Average-Effekt, ist eine einfache Strategie: Statt den ganzen Betrag auf einmal anzulegen, investierst du in regelmäßigen Abständen (z. B. monatlich) denselben Betrag — egal, ob der Kurs gerade hoch oder niedrig ist.</p>"
   },
   {
    "t": "Wie senkt es den Durchschnittspreis?",
    "b": "<p>Mit demselben Betrag kaufst du bei niedrigem Kurs <strong style=\"color:#00D1FF\">mehr Anteile</strong> und bei hohem Kurs weniger. In einem volatilen, seitwärts laufenden oder unruhigen Markt senkt das automatisch den durchschnittlichen Kaufpreis gegenüber einer Einmalanlage zu einem zufälligen Zeitpunkt.</p>"
   },
   {
    "t": "Wann ist DCA NICHT besser als eine Einmalanlage?",
    "b": "<p>STEIGT der Markt dauerhaft und stetig (starker, anhaltender Bullenmarkt), schneidet es statistisch meist besser ab, den ganzen Betrag möglichst früh anzulegen — weil ein Teil des DCA erst später zu bereits höheren Kursen investiert wird. Der Vorteil von DCA liegt nicht in der Rendite, sondern in der <strong style=\"color:#00D1FF\">Verringerung von Risiko und Reue</strong>.</p>"
   },
   {
    "t": "Warum wählen viele trotzdem DCA?",
    "b": "<p>DCA ist psychologisch leichter durchzuhalten: Man muss nicht versuchen, den Markttiefpunkt zu „timen“, was praktisch fast unmöglich ist. Die Gefahr, nach einer einzigen schlecht getimten, großen Investition entmutigt aus dem Markt auszusteigen, ist geringer — das ist der Hauptgrund, warum es langfristigen, regelmäßigen Sparern oft empfohlen wird.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern der DCA-Strategie (Cost-Average-Effekt)?",
    "o": [
     "Das gesamte Kapital auf einen einzigen Wert konzentrieren, statt zu diversifizieren",
     "In regelmäßigen Abständen denselben Betrag investieren, unabhängig vom Kurs",
     "Nur investieren, wenn der Kurs im Aufwärtstrend ist",
     "Immer auf den Markttiefpunkt warten und dann alles auf einmal investieren"
    ],
    "e": "Kern von DCA ist das regelmäßige Investieren desselben Betrags, unabhängig vom aktuellen Kurs — es versucht nicht, den Markt zu timen."
   },
   {
    "q": "Wie wirkt sich DCA in einem volatilen, unruhigen Markt typischerweise auf den durchschnittlichen Kaufpreis aus?",
    "o": [
     "Keine Wirkung — der Durchschnittspreis entspricht immer einer Einmalanlage",
     "Es zählt nur am Ende der Anlage, dazwischen keine Wirkung",
     "Es kann ihn senken, weil bei niedrigem Kurs mehr und bei hohem Kurs weniger Anteile gekauft werden",
     "Es verdoppelt den Durchschnittspreis immer"
    ],
    "e": "Mit demselben Betrag kauft man bei niedrigem Kurs mehr und bei hohem Kurs weniger Anteile — das kann den durchschnittlichen Kaufpreis in einem unruhigen Markt senken."
   },
   {
    "q": "In welchem Marktumfeld schneidet eine Einmalanlage typischerweise besser ab als DCA?",
    "o": [
     "In einem dauerhaft und stetig steigenden (starken Bullen-)Markt",
     "In einem stark seitwärts laufenden, richtungslosen Markt",
     "Nie — DCA ist unter allen Marktbedingungen besser",
     "Nur wenn der Markt geschlossen ist"
    ],
    "e": "In einem dauerhaft steigenden Markt schneidet es statistisch meist besser ab, den ganzen Betrag möglichst früh anzulegen, weil ein Teil des DCA später zu höheren Kursen investiert wird."
   }
  ]
 },
 "525": {
  "t": "Portfolio-Rebalancing: Warum die Zielgewichte wiederherstellen?",
  "s": "Wie hält eine einfache, disziplinierte Gewohnheit dein Risikoniveau unter Kontrolle?",
  "cards": [
   {
    "t": "Was ist Rebalancing?",
    "b": "<p><strong style=\"color:#00D1FF\">Rebalancing</strong> bedeutet, die Gewichte der Anlagen im Portfolio regelmäßig (z. B. jährlich) auf die ursprünglich festgelegten ZIELGEWICHTE zurückzusetzen — etwas von den gut gelaufenen Anlagen verkaufen und die schwächeren nachkaufen.</p>"
   },
   {
    "t": "Warum verschiebt sich die Gewichtung von selbst?",
    "b": "<p>Wird ein Portfolio nie angefasst, nehmen die schneller wachsenden Anlagen (z. B. Aktien, Krypto) mit der Zeit einen immer GRÖSSEREN Anteil ein als ursprünglich geplant — das Risikoprofil des Portfolios verschiebt sich UNBEMERKT in die riskantere Richtung.</p>"
   },
   {
    "t": "„Den Gewinner verkaufen, den Verlierer kaufen“ — warum ist das sinnvoll?",
    "b": "<p>Rebalancing zwingt dich systematisch, beim RELATIV besser laufenden Wert etwas Gewinn mitzunehmen (teuer verkaufen) und in den relativ schwächeren zu investieren (günstig kaufen) — ein eingebauter, emotionsfreier „teuer verkaufen, günstig kaufen“-Mechanismus, im Gegensatz zum instinktiven Drang, „mehr von dem zu kaufen, was gerade gut läuft“.</p>"
   },
   {
    "t": "Hat Rebalancing einen Preis?",
    "b": "<p>Rebalancing garantiert keine höhere Rendite — übertrifft eine Anlage über Jahre DAUERHAFT die anderen, entzieht ihr regelmäßiges Rebalancing früh Kapital. Sein Hauptnutzen ist nicht die Renditemaximierung, sondern die Kontrolle des RISIKONIVEAUS — siehe den Portfolio-Simulator, in dem du beide Szenarien ausprobieren kannst.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was passiert mit einem Portfolio, das nie rebalanciert wird?",
    "o": [
     "Der Wert des Portfolios fällt immer auf null",
     "Die Gewichte bleiben automatisch immer gleich",
     "Die schneller wachsenden Anlagen nehmen einen immer größeren Anteil ein und verschieben das Risikoprofil",
     "Gar keine Wirkung, die Gewichte spielen keine Rolle"
    ],
    "e": "Ohne Rebalancing wächst mit der Zeit der Anteil der schneller wachsenden (meist riskanteren) Anlagen, und das Risikoprofil verschiebt sich unbemerkt."
   },
   {
    "q": "Warum kann man Rebalancing einen eingebauten „teuer verkaufen, günstig kaufen“-Mechanismus nennen?",
    "o": [
     "Weil es die höchstmögliche Rendite garantiert",
     "Weil es beim relativ besser laufenden Wert entnimmt (verkauft) und in den relativ schwächeren investiert (kauft)",
     "Weil dabei nie tatsächlich gekauft oder verkauft wird",
     "Weil es die schlechteste Anlage immer vollständig verkauft"
    ],
    "e": "Das Wiederherstellen der Zielgewichte entnimmt systematisch beim relativ besseren Wert und investiert in den relativ schwächeren — ein emotionsfreier, disziplinierter Mechanismus."
   },
   {
    "q": "Was ist der Hauptnutzen des Rebalancings?",
    "o": [
     "Jedes Portfoliorisiko beseitigen",
     "Es garantiert in jedem Fall eine höhere Rendite",
     "Das Risikoniveau unter Kontrolle halten, nicht die Rendite maximieren",
     "Transaktionsgebühren vollständig vermeiden"
    ],
    "e": "Das Hauptziel des Rebalancings ist, das angestrebte Risikoniveau zu halten — es garantiert keine höhere Rendite, besonders wenn eine Anlage dauerhaft besser läuft."
   }
  ]
 },
 "530": {
  "t": "Technische vs. Fundamentalanalyse: zwei verschiedene Ansätze",
  "s": "Schaust du auf die Kursbewegung oder auf den echten Wert hinter dem Unternehmen?",
  "cards": [
   {
    "t": "Was ist Technische Analyse?",
    "b": "<p>Die <strong style=\"color:#00D1FF\">Technische Analyse</strong> (auf die sich die Lektionen der App bisher konzentriert haben) untersucht nur die vergangenen Muster von Kurs UND Volumen — Trendlinien, Indikatoren, Kerzenmuster — unter der Annahme, dass alle relevanten Informationen bereits im Kurs enthalten sind.</p>"
   },
   {
    "t": "Was ist Fundamentalanalyse?",
    "b": "<p>Die <strong style=\"color:#00D1FF\">Fundamentalanalyse</strong> versucht, den WAHREN INNEREN WERT eines Unternehmens (oder Werts) zu schätzen — anhand von Finanzberichten, Umsatz, Gewinn, Branchenposition — und prüft, ob der aktuelle Kurs im Vergleich dazu unter- oder überbewertet ist.</p>"
   },
   {
    "t": "Für wen ist was?",
    "b": "<p>Ein Daytrader oder Scalper, der in Minuten bis Stunden denkt, stützt sich typischerweise auf die TECHNISCHE Analyse, weil sich Fundamentaldaten nicht binnen Minuten ändern. Ein langfristiger Anleger, der eine Position Monate bis Jahre hält, achtet viel stärker auf die FUNDAMENTALDATEN.</p>"
   },
   {
    "t": "Warum lohnt es sich, beides zu kennen?",
    "b": "<p>Viele Profis KOMBINIEREN beides: Mit Fundamentaldaten filtern sie, WELCHER Wert beobachtenswert ist (z. B. starke, wachsende Unternehmen), mit der Technischen Analyse entscheiden sie, WANN sich der Ein-/Ausstieg in eine gute Position lohnt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf konzentriert sich die Technische Analyse?",
    "o": [
     "Auf Finanzberichte und Umsatz des Unternehmens",
     "Ausschließlich auf die Biografie der Unternehmensführung",
     "Auf die vergangenen Muster von Kurs und Volumen",
     "Auf den Ruf von Kryptowährungen in sozialen Medien"
    ],
    "e": "Die Technische Analyse untersucht vergangene Daten und Muster von Kurs und Volumen, unter der Annahme, dass alle relevanten Informationen bereits im Kurs enthalten sind."
   },
   {
    "q": "Welche Frage versucht die Fundamentalanalyse zu beantworten?",
    "o": [
     "Wie hoch die tägliche Handelsgebühr ist",
     "Ob der aktuelle Kurs des Unternehmens/Werts im Vergleich zu seinem wahren inneren Wert unter- oder überbewertet ist",
     "Welcher Indikator früher ein Signal gibt",
     "Wie wahrscheinlich sich ein Kerzenmuster fortsetzt"
    ],
    "e": "Die Fundamentalanalyse schätzt den wahren inneren Wert eines Unternehmens anhand von Finanzdaten und vergleicht ihn mit dem Marktpreis."
   },
   {
    "q": "Warum stützen sich Daytrader typischerweise eher auf die Technische Analyse?",
    "o": [
     "Weil die Technische Analyse immer genauere Prognosen liefert",
     "Weil sich Fundamentaldaten täglich drastisch ändern",
     "Weil sie in Minuten bis Stunden denken und sich Fundamentaldaten in so kurzer Zeit nicht nennenswert ändern",
     "Weil Fundamentalanalyse im Daytrading verboten ist"
    ],
    "e": "Ein Daytrader arbeitet auf kurzer Zeitebene (Minuten bis Stunden), in der sich Fundamentaldaten (Umsatz, Gewinn usw.) nicht nennenswert ändern — deshalb konzentriert er sich auf Kurs- und Volumenmuster, also die Technische Analyse."
   }
  ]
 },
 "531": {
  "t": "Das KGV: die bekannteste fundamentale Kennzahl",
  "s": "Was bedeutet es, wenn eine Aktie im Verhältnis zu ihrem Gewinn „teuer“ oder „billig“ genannt wird?",
  "cards": [
   {
    "t": "Was ist das KGV?",
    "b": "<p>Das <strong style=\"color:#00D1FF\">KGV (Kurs-Gewinn-Verhältnis, englisch P/E)</strong> zeigt, das Wievielfache des jährlichen Gewinns je Aktie (EPS) der Aktienkurs beträgt. Formel: KGV = Aktienkurs ÷ EPS.</p>"
   },
   {
    "t": "Was bedeutet ein hohes oder niedriges KGV?",
    "b": "<p>Ein HOHES KGV kann signalisieren, dass der Markt starkes künftiges Wachstum vom Unternehmen erwartet (oder dass die Aktie überteuert ist). Ein NIEDRIGES KGV kann eine günstigere Bewertung anzeigen — es kann aber auch niedrig sein, weil der Markt schwache Aussichten sieht. Das KGV allein reicht NIE für eine Entscheidung.</p>"
   },
   {
    "t": "Warum innerhalb einer Branche vergleichen?",
    "b": "<p>Das KGV lohnt sich nur zwischen Unternehmen DERSELBEN Branche zu vergleichen — ein schnell wachsendes Tech-Unternehmen kann natürlicherweise ein höheres KGV „verdienen“ als ein stabiler, langsam wachsender Versorger, ohne deshalb überteuert zu sein.</p>"
   },
   {
    "t": "Was ist EPS?",
    "b": "<p><strong style=\"color:#00D1FF\">EPS (Earnings Per Share, Gewinn je Aktie)</strong> teilt den gesamten Nettogewinn des Unternehmens durch die Zahl der ausstehenden Aktien — das ist der Nenner des KGV und für sich auch eine wichtige Rentabilitätskennzahl.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wie wird das KGV berechnet?",
    "o": [
     "Aktienkurs multipliziert mit EPS",
     "Gesamte Marktkapitalisierung des Unternehmens geteilt durch das Volumen",
     "Aktienkurs geteilt durch den jährlichen Gewinn je Aktie (EPS)",
     "Dividende geteilt durch den Aktienkurs"
    ],
    "e": "Das KGV (Kurs-Gewinn-Verhältnis) teilt den Aktienkurs durch den jährlichen Gewinn je Aktie (EPS)."
   },
   {
    "q": "Warum reicht das KGV allein nicht für eine Anlageentscheidung?",
    "o": [
     "Weil das KGV nur für Kryptowährungen gilt",
     "Weil das KGV nie genau berechnet werden kann",
     "Weil ein hoher oder niedriger Wert allein nicht sagt, ob er auf Wachstumserwartungen oder Über-/Unterbewertung beruht — es braucht Kontext (z. B. Branchenvergleich)",
     "Weil das KGV bei jedem Unternehmen immer genau gleich ist"
    ],
    "e": "Die Deutung des KGV braucht Kontext — ein hohes KGV kann starke Wachstumserwartungen oder Überbewertung anzeigen, was sich nur im Vergleich mit ähnlichen Unternehmen und anderen Kennzahlen beurteilen lässt."
   },
   {
    "q": "Was bedeutet EPS (Gewinn je Aktie)?",
    "o": [
     "Den Nettogewinn des Unternehmens geteilt durch die Zahl der ausstehenden Aktien",
     "Die Gesamtsumme der Schulden des Unternehmens",
     "Das tägliche Handelsvolumen in Dollar",
     "Die gesamte Marktkapitalisierung des Unternehmens"
    ],
    "e": "EPS teilt den Nettogewinn des Unternehmens durch die Zahl der ausstehenden Aktien — eine eigenständige Rentabilitätskennzahl und zugleich der Nenner des KGV."
   }
  ]
 },
 "532": {
  "t": "Dividenden: Einkommen aus dem Halten einer Aktie",
  "s": "Wie kann eine Aktie Geld für dich erwirtschaften, ohne dass du sie verkaufst?",
  "cards": [
   {
    "t": "Was ist eine Dividende?",
    "b": "<p>Eine <strong style=\"color:#00D1FF\">Dividende</strong> ist der Teil des Unternehmensgewinns, den es REGELMÄSSIG (typischerweise vierteljährlich) als festen Betrag je Aktie an seine Aktionäre ausschüttet — neben Kurssteigerungen eine Einkommensquelle aus dem Halten einer Aktie.</p>"
   },
   {
    "t": "Was ist die Dividendenrendite?",
    "b": "<p>Die <strong style=\"color:#00D1FF\">Dividendenrendite</strong> setzt die jährliche Dividende ins Verhältnis zum aktuellen Aktienkurs (Dividendenrendite = jährliche Dividende ÷ Aktienkurs × 100 %) — sie zeigt, wie viel Prozent „Zinsen“ du jährlich auf den angelegten Betrag allein aus der Dividende erhältst, unabhängig von Kursänderungen.</p>"
   },
   {
    "t": "Warum zahlt nicht jedes Unternehmen Dividende?",
    "b": "<p>Viele schnell wachsende Unternehmen (typischerweise Tech-Firmen) zahlen KEINE Dividende — sie INVESTIEREN den Gewinn stattdessen ins Wachstum (neue Produkte, Expansion). Bei diesen Unternehmen kann ein Anleger nur mit Kurssteigerungen rechnen, nicht mit Dividenden.</p>"
   },
   {
    "t": "Die Falle einer „zu hohen“ Dividendenrendite",
    "b": "<p>Eine VERDÄCHTIG hohe Dividendenrendite ist oft keine gute Nachricht — sie ist typischerweise hoch, weil der Aktienkurs GEFALLEN ist (der Zähler bleibt gleich, der Nenner sinkt), und der Markt erwartet womöglich schon, dass das Unternehmen die Dividende künftig kürzt oder streicht. Die Dividendenrendite sollte man NIE für sich allein als „geschenktes Geld“ betrachten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist eine Dividende?",
    "o": [
     "Eine Handelsgebühr des Brokers",
     "Der Eröffnungskurs des Börsenhandels",
     "Die tägliche Schwankung eines Aktienkurses",
     "Ein Teil des Unternehmensgewinns, der regelmäßig an die Aktionäre ausgeschüttet wird"
    ],
    "e": "Eine Dividende ist ein Teil des Unternehmensgewinns, den es regelmäßig als festen Betrag je Aktie an seine Aktionäre ausschüttet."
   },
   {
    "q": "Wie wird die Dividendenrendite berechnet?",
    "o": [
     "Gesamte Marktkapitalisierung des Unternehmens geteilt durch den Kurs",
     "Jährliche Dividende geteilt durch den aktuellen Aktienkurs, in Prozent",
     "Jährliche Dividende multipliziert mit der Zahl der Aktien",
     "Das Produkt aus KGV und EPS"
    ],
    "e": "Die Dividendenrendite setzt die jährliche Dividende ins Verhältnis zum aktuellen Aktienkurs (Dividende ÷ Kurs × 100 %) und zeigt die prozentuale Rendite aus der Dividende."
   },
   {
    "q": "Warum kann eine verdächtig hohe Dividendenrendite ein Warnsignal sein?",
    "o": [
     "Weil Unternehmen mit hoher Dividendenrendite die Dividende nie tatsächlich zahlen",
     "Weil eine hohe Dividendenrendite immer illegal ist",
     "Es gibt keine solche Gefahr — eine hohe Dividendenrendite ist immer eindeutig gut",
     "Weil sie oft hoch ist, weil der Aktienkurs gefallen ist, und der Markt eine Dividendenkürzung/-streichung erwarten könnte"
    ],
    "e": "Eine verdächtig hohe Dividendenrendite entsteht oft durch einen Kursrückgang (der Nenner sinkt) — das kann darauf hindeuten, dass der Markt eine künftige Kürzung oder Streichung der Dividende erwartet."
   }
  ]
 }
});

// ---- Teil 2: Lektionen 536–551 ----
Object.assign(window.LESSONS_DE, {
 "536": {
  "t": "Zinsentscheidungen der Zentralbanken: Wie sie die Märkte beeinflussen",
  "s": "Warum bewegt eine einfache Zinsankündigung den gesamten Markt?",
  "cards": [
   {
    "t": "Was ist der Leitzins?",
    "b": "Der von einer Zentralbank (z. B. US-Fed, Europäische Zentralbank) festgelegte Referenzzins, zu dem sich Banken kurzfristig untereinander Geld leihen. Er ist der „Preis des Geldes“ für die gesamte Wirtschaft — er beeinflusst Hypotheken, Unternehmenskredite und indirekt die Bewertung jeder Anlageklasse."
   },
   {
    "t": "Zinserhöhungen: Warum fällt deshalb der Aktienmarkt?",
    "b": "Höhere Zinsen → teurere Kredite für Unternehmen → geringerer Barwert künftiger Gewinne (künftige Zahlungsströme werden mit höherem Satz abgezinst) → der theoretische „faire Wert“ von Aktien sinkt. Zudem steigen die Anleiherenditen, wodurch Anleihen gegenüber riskanteren Aktien wettbewerbsfähiger werden."
   },
   {
    "t": "Zinssenkungen: der Effekt des „billigen Geldes“",
    "b": "Niedrigere Zinsen → günstigere Kredite → bessere Wachstumserwartungen → Kapital wendet sich riskanteren Werten zu (Aktien, Krypto), weil die sichere (Anleihe-)Rendite niedrig ist. Das ist ein Grund, warum Kryptomarkt und Tech-Aktien besonders empfindlich auf die Zinspolitik reagieren."
   },
   {
    "t": "Der Markt reagiert auf die Überraschung, nicht auf die Entscheidung",
    "b": "Märkte preisen erwartete Entscheidungen vorab ein. Tut die Zentralbank genau das, was alle erwartet haben, kann die Reaktion minimal sein. Große Bewegungen entstehen, wenn die Entscheidung oder der begleitende Kommentar von den Erwartungen ABWEICHT — deshalb zählt der „Überraschungsfaktor“ mehr als die reine Zahl."
   }
  ],
  "qs": [
   {
    "q": "Was passiert typischerweise mit Aktien infolge einer Zinserhöhung?",
    "o": [
     "Es ist überhaupt keine Wirkung zu beobachten",
     "Sie steigen immer sofort und deutlich",
     "Nur Kryptowährungen reagieren darauf",
     "Sie geraten typischerweise unter Druck, weil der Barwert künftiger Gewinne sinkt und Anleihen wettbewerbsfähiger werden"
    ],
    "e": "Höhere Zinsen verteuern Kredite und erhöhen den Abzinsungssatz, was den Barwert künftiger Gewinne senkt — das setzt Aktienkurse typischerweise unter Druck, besonders in Wachstumssektoren."
   },
   {
    "q": "Warum kann die Marktreaktion auf eine Zinsentscheidung klein ausfallen, wenn sie den Erwartungen entspricht?",
    "o": [
     "Weil die Zentralbank die Entscheidung verheimlicht",
     "Weil die Märkte die erwarteten Ergebnisse schon vorab eingepreist haben und das Fehlen einer „Überraschung“ weniger neue Information bedeutet",
     "Weil Zinsentscheidungen nie eine Marktwirkung haben",
     "Weil nur der Anleihemarkt auf Zinsentscheidungen reagiert"
    ],
    "e": "Der Markt hat die Erwartungen bereits in die Kurse eingebaut — nur ein abweichendes Ergebnis (oder ein überraschender Kommentar) löst deutliche, neue Kursreaktionen aus."
   },
   {
    "q": "Warum reagieren Tech-Aktien und Krypto empfindlich auf die Zinspolitik?",
    "o": [
     "Weil die Zentralbank ihren Preis direkt reguliert",
     "Weil sie an Tagen von Zinsentscheidungen gar nicht gehandelt werden",
     "Weil sie riskantere, auf künftige Gewinne ausgerichtete Werte sind, deren Bewertung stärker vom Abzinsungssatz und von Kapitalströmen des „billigen Geldes“ abhängt",
     "Weil diese Werte einen festen Zins zahlen"
    ],
    "e": "Diese Werte werden stark über künftige (oft ferne) Gewinne bewertet und reagieren daher stärker auf Änderungen des Abzinsungssatzes und der Risikobereitschaft."
   }
  ]
 },
 "537": {
  "t": "Inverse Zinskurve: das Warnsignal für eine Rezession",
  "s": "Warum gilt das Umkippen einer einfachen Kurve als einer der verlässlichsten Rezessionsindikatoren?",
  "cards": [
   {
    "t": "Was ist die Zinskurve?",
    "b": "Die Zinskurve stellt die Renditen von Staatsanleihen unterschiedlicher Laufzeit (z. B. 3 Monate, 2 Jahre, 10 Jahre) in einem Diagramm dar. Normalerweise bieten länger laufende Anleihen höhere Renditen — das gleicht Risiko und Unsicherheit einer längeren Bindung aus."
   },
   {
    "t": "Was ist eine Inversion?",
    "b": "ÜBERSTEIGEN die Renditen kurzer Laufzeiten die langer Laufzeiten (z. B. ist die 2-jährige Rendite höher als die 10-jährige), „kippt“ die Kurve. Das zeigt, dass der Markt kurzfristig höhere Zinsen/Risiken einpreist als langfristig — entgegen der normalen Erwartung."
   },
   {
    "t": "Warum signalisiert sie eine Rezession?",
    "b": "Die Inversion spiegelt typischerweise die Markterwartung wider, dass die Zentralbank in naher Zukunft die Zinsen senkt (als Reaktion auf eine sich abschwächende Wirtschaft) — deshalb fallen die langfristigen Renditen unter die kurzfristigen. Historisch (in den USA, über mehrere Jahrzehnte) ging die Inversion der US-Zinskurve fast jeder Rezession voraus."
   },
   {
    "t": "Wichtige Warnung: Das Timing ist unsicher",
    "b": "Zwischen Inversion und tatsächlichem Rezessionsbeginn können 6–24 Monate vergehen — das ist KEIN sofortiges Handelssignal. Für einen Trader ist es eher ein Makrokontext: eine Warnung, vorsichtig zu sein und das Engagement in zyklischen Sektoren zu überprüfen, kein sofortiger Befehl „alles verkaufen“."
   }
  ],
  "qs": [
   {
    "q": "Was bedeutet eine inverse Zinskurve?",
    "o": [
     "Alle Anleiherenditen sind gleichermaßen null",
     "Die Renditen kurzer Laufzeiten sind höher als die langer",
     "Der Anleihemarkt hat vollständig geschlossen",
     "Die Renditen langer Laufzeiten sind höher als die kurzer"
    ],
    "e": "Bei einer Inversion übersteigt die kurzfristige Rendite die langfristige — eine Umkehr des Normalzustands (lang > kurz)."
   },
   {
    "q": "Warum gilt eine inverse Zinskurve als Rezessionssignal?",
    "o": [
     "Weil die Inversion das BIP sofort senkt",
     "Weil es nur eine zufällige Korrelation ohne Erklärung ist",
     "Weil die Regierung es so verordnet",
     "Weil sie historisch den meisten Rezessionen vorausging und die Markterwartung von Zinssenkungen widerspiegelt"
    ],
    "e": "Die Inversion zeigt, dass der Markt eine schwächere Wirtschaft und künftige Zinssenkungen erwartet — dieses Muster ging Rezessionen historisch verlässlich voraus."
   },
   {
    "q": "Warum sollte man eine Inversion nicht als sofortiges Handelssignal behandeln?",
    "o": [
     "Weil zwischen dem Signal und dem tatsächlichen Rezessionsbeginn bis zu 6–24 Monate liegen können",
     "Weil sich die Zinskurve mehrmals täglich ändert",
     "Weil die Inversion nie ein genauer Indikator war",
     "Weil die Theorie nur für US-Anleihen gilt"
    ],
    "e": "Historische Daten zeigen eine deutliche, unsichere Verzögerung zwischen dem Auftreten der Inversion und dem tatsächlichen Rezessionsbeginn — sie ist daher eher langfristiger Kontext als sofortiger Auslöser."
   }
  ]
 },
 "540": {
  "t": "Besteuerung von Kapitalerträgen in Ungarn: Grundlagen der Einkommensteuer (SZJA)",
  "s": "Wie viel Steuer fällt auf Börsengewinne ohne langfristiges Investmentkonto (TBSZ) an?",
  "cards": [
   {
    "t": "Die Standardregel: 15 % Einkommensteuer",
    "b": "In Ungarn unterliegen Börsengewinne von Privatpersonen (Aktien, ETFs, Forex, Krypto) standardmäßig 15 % Einkommensteuer (SZJA). Wichtig: Das gilt für den GEWINN, nicht für den gesamten abgehobenen Betrag — die Rückzahlung des eingesetzten Kapitals wird nicht besteuert, nur der Gewinnanteil."
   },
   {
    "t": "Verrechnung von Gewinnen und Verlusten",
    "b": "Innerhalb eines Steuerjahres (und unter bestimmten Bedingungen in den zwei Folgejahren) können Gewinne und Verluste aus Börsengeschäften verrechnet werden — gewinnst du bei einer Position und verlierst bei einer anderen, wird nur das NETTOERGEBNIS besteuert. Ein wichtiger Anreiz für genaue Aufzeichnungen und das Aufbewahren von Belegen."
   },
   {
    "t": "Das TBSZ als Instrument der Steuerbefreiung (Erinnerung)",
    "b": "Das langfristige Investmentkonto (TBSZ) bietet bei 5-jähriger Haltedauer 0 % Einkommensteuer auf die darin erzielten Gewinne (siehe TBSZ-Rechner und die zugehörige Lektion im Tab „Ungarischer Markt“) — deshalb halten viele ungarische Anleger langfristige Positionen im TBSZ, während kurzfristiger/spekulativer Handel auf einem normalen, steuerpflichtigen Konto bleibt."
   },
   {
    "t": "Wichtig: keine Steuerberatung",
    "b": "Steuerregeln können sich ändern, und individuelle Umstände (z. B. Sonderregeln für Kryptohandel, Nutzung eines ausländischen Brokers, in manchen Fällen Sozialbeitragssteuer) können anders behandelt werden. Frag zu deiner konkreten Situation immer einen Buchhalter oder Steuerberater — diese Lektion bietet nur allgemeine Informationen."
   }
  ],
  "qs": [
   {
    "q": "Wie hoch ist in Ungarn der Standard-Einkommensteuersatz auf Börsen-Kapitalerträge ohne TBSZ?",
    "o": [
     "33 %",
     "25 %",
     "0 %",
     "15 %"
    ],
    "e": "Börsen-Kapitalerträge von Privatpersonen unterliegen ohne TBSZ standardmäßig 15 % Einkommensteuer."
   },
   {
    "q": "Gilt die Einkommensteuer für den gesamten abgehobenen Betrag oder nur für den Gewinn?",
    "o": [
     "Nur für den realisierten Gewinn — die Rückzahlung des eingesetzten Kapitals ist steuerfrei",
     "Für den gesamten abgehobenen Betrag einschließlich des eingesetzten Kapitals",
     "Nur für Dividenden, nie für Kapitalerträge",
     "In jedem Fall eine feste Gebühr, unabhängig vom Ergebnis"
    ],
    "e": "Die Steuer gilt für den realisierten Gewinn — für die Rückzahlung des eingesetzten Kapitals besteht keine Steuerpflicht, nur für den Gewinn."
   },
   {
    "q": "Was bietet eine 5-jährige Haltedauer im TBSZ bei der Kapitalertragsteuer?",
    "o": [
     "Steuerbefreiung nur für Dividenden, nie für Kapitalerträge",
     "Eine automatische Steuererstattung auch auf anderen Konten",
     "Einen verdoppelten Steuersatz",
     "0 % Einkommensteuer auf die im Konto erzielten Gewinne"
    ],
    "e": "Das TBSZ ist eines der wichtigsten ungarischen Steueroptimierungsinstrumente: Nach 5 Jahren Haltedauer unterliegen die im Konto erzielten Kapitalerträge (und Dividenden) 0 % Einkommensteuer."
   }
  ]
 },
 "542": {
  "t": "Pairs Trading: eine marktneutrale Strategie",
  "s": "Wie kann man Gewinn machen, ohne die Marktrichtung zu erraten?",
  "cards": [
   {
    "t": "Die Grundidee des Pairs Trading",
    "b": "Pairs Trading beobachtet zwei historisch gemeinsam laufende (stark korrelierte) Werte (z. B. zwei Aktien ähnlicher Branche). Entfernt sich die Preisdifferenz (Spread) zwischen ihnen deutlich von ihrem üblichen Niveau, geht der Trader gleichzeitig LONG im relativ günstigeren und SHORT im relativ teureren Wert — in der Wette, dass der Spread zu seinem Mittelwert zurückkehrt."
   },
   {
    "t": "Warum „marktneutral“?",
    "b": "Da gleichzeitig eine Long- und eine Short-Position bestehen, heben sich die beiden Positionen weitgehend auf, wenn der GESAMTE Markt fällt oder steigt — Gewinn/Verlust hängt vor allem von der Bewegung der beiden Werte ZUEINANDER ab, nicht von der allgemeinen Marktrichtung. Das macht die Strategie in unsicheren oder seitwärts laufenden Märkten attraktiv."
   },
   {
    "t": "Die Bedeutung der Kointegration",
    "b": "Es reicht nicht, dass die Kursbewegungen zweier Werte in der Vergangenheit korrelierten — bei der Auswahl eines Paares ist wichtig, dass der Zusammenhang auch fundamental begründet ist (z. B. gleiche Branche, ähnliches Geschäftsmodell). Eine rein zufällige, statistische Korrelation („Scheinkorrelation“) kann jederzeit zerbrechen, und der Spread kehrt womöglich nie zurück — das ist das größte Risiko der Strategie."
   },
   {
    "t": "Praktische Herausforderungen",
    "b": "Pairs Trading erfordert doppelte Transaktionsgebühren, höhere Spread-Kosten und eine komplexere Positionsgrößenbestimmung (die beiden Beine müssen dollar- oder betaneutral sein). Die Short-Position verursacht zudem Leihgebühren und ein theoretisch unbegrenztes Verlustrisiko — deshalb ist das eher eine fortgeschrittene als eine Einsteigerstrategie."
   }
  ],
  "qs": [
   {
    "q": "Was ist die grundlegende Vorgehensweise beim Pairs Trading?",
    "o": [
     "Die doppelte Größe desselben Werts kaufen",
     "Gleichzeitig zwei völlig unabhängige Werte kaufen",
     "Bei beliebigen Werten nur Short-Positionen eröffnen",
     "Gleichzeitig long im relativ günstigeren und short im relativ teureren, historisch korrelierten Wert gehen"
    ],
    "e": "Kern der Strategie ist die Wette darauf, dass der Spread zwischen den beiden korrelierten Werten zu seinem Mittelwert zurückkehrt, nicht auf die absolute Richtung eines der beiden."
   },
   {
    "q": "Warum nennt man Pairs Trading „marktneutral“?",
    "o": [
     "Weil man damit nie verlieren kann",
     "Weil es kein Kapital erfordert",
     "Weil es nur mit Staatsanleihen möglich ist",
     "Weil die gleichzeitige Long- und Short-Position den Einfluss der allgemeinen Marktrichtung weitgehend aufhebt und vor allem die Bewegung des Spreads zählt"
    ],
    "e": "Long- und Short-Position zusammen neutralisieren weitgehend den Einfluss der allgemeinen Marktrichtung — Gewinn/Verlust hängt vor allem von der Bewegung der beiden Werte zueinander ab."
   },
   {
    "q": "Was ist eines der größten Risiken des Pairs Trading?",
    "o": [
     "Dass die Strategie nur mit Krypto funktioniert",
     "Dass die Korrelation zwischen den beiden Werten nur Zufall war und der Spread nie zu seinem Mittelwert zurückkehrt",
     "Dass man zu lange auf Gewinn warten muss",
     "Dass es überhaupt keine Analyse erfordert"
    ],
    "e": "Ist der Zusammenhang zwischen den beiden Werten nicht fundamental begründet, sondern nur eine zufällige statistische Korrelation, kann der Spread auseinanderlaufen, ohne je zurückzukehren — daran kann die Strategie scheitern."
   }
  ]
 },
 "543": {
  "t": "Overfitting und Walk-Forward-Test: die Backtesting-Falle",
  "s": "Warum schneidet eine im Backtest scheinbar perfekte Strategie live oft katastrophal ab?",
  "cards": [
   {
    "t": "Was ist Overfitting?",
    "b": "Overfitting (Überanpassung) liegt vor, wenn die Parameter einer Strategie (z. B. EMA-Periode, RSI-Niveau) so lange an einen bestimmten historischen Datensatz angepasst werden, bis sie fast perfekt zu genau diesen Daten passt — samt ihrem zufälligen Rauschen, nicht nur den echten, wiederkehrenden Mustern. Ergebnis: eine Strategie, die die VERGANGENHEIT auswendig gelernt hat, statt die echte Logik des Marktes."
   },
   {
    "t": "Das Warnzeichen: zu viele Parameter",
    "b": "Je mehr frei einstellbare Parameter eine Strategie hat (Einstieg, Ausstieg, Filter, Timing), desto leichter findet man auf einem bestimmten historischen Abschnitt zufällig eine „perfekte“ Kombination — einfach wegen der vielen Möglichkeiten, nicht weil die Strategie einen echten Vorteil birgt. Einfachere Strategien mit weniger Parametern sind meist robuster."
   },
   {
    "t": "Was ist ein Walk-Forward-Test?",
    "b": "Der Walk-Forward-Test schützt vor Overfitting, indem er die historischen Daten in aufeinanderfolgende Zeitabschnitte teilt: Die Strategie wird auf einem Abschnitt „optimiert“ (In-Sample) und dann auf dem NÄCHSTEN, noch nicht gesehenen Abschnitt getestet (Out-of-Sample) — und dieser Vorgang rollt über den gesamten Datensatz. Wir vertrauen der Strategie nur, wenn sie auch in den Out-of-Sample-Abschnitten beständig abschneidet."
   },
   {
    "t": "Die Grundregel: zurückgehaltene Daten (Out-of-Sample)",
    "b": "Die einfachste Abwehr: Optimiere die Strategie NIE auf allen verfügbaren Daten. Halte immer einen Teil zurück (z. B. die letzten 20–30 %), den du bei der Entwicklung nie angesehen hast, und teste erst ganz AM ENDE einmal darauf — schneidet sie auch dort gut ab, ist das ein weit stärkerer Beleg als das In-Sample-Ergebnis."
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern des Overfittings beim Backtesting?",
    "o": [
     "Die Parameter werden so lange an einen Datensatz angepasst, bis sie sogar das zufällige Rauschen abbilden, nicht nur das echte Muster",
     "Backtest-Ergebnisse sind immer zu pessimistisch",
     "Die Strategie läuft auf dem Computer zu schnell",
     "Die Strategie verwendet zu wenige Daten"
    ],
    "e": "Beim Overfitting passt sich die Strategie den zufälligen Eigenheiten (Rauschen) der historischen Daten an, nicht einem echten, wiederkehrenden Marktmuster — sie lässt sich daher schlecht auf neue Daten übertragen."
   },
   {
    "q": "Wozu dient der Walk-Forward-Test?",
    "o": [
     "Um zu prüfen, ob die Strategie auch auf „ungesehenen“, nicht zur Optimierung genutzten Datenabschnitten beständig abschneidet",
     "Um die Positionsgröße automatisch festzulegen",
     "Um Transaktionsgebühren zu berechnen",
     "Um die Geschwindigkeit der Strategie zu messen"
    ],
    "e": "Der Walk-Forward-Test teilt die Daten in aufeinanderfolgende In-Sample- (optimierte) und Out-of-Sample- (noch nicht gesehene) Abschnitte, um ein realistischeres Bild der künftigen Leistung zu geben."
   },
   {
    "q": "Warum sind Strategien mit weniger Parametern meist robuster?",
    "o": [
     "Weil sie überhaupt keine Tests erfordern",
     "Weil die meisten Broker nur diese zulassen",
     "Weil es weniger Freiheitsgrade für zufällige Anpassung gibt und das Overfitting-Risiko daher kleiner ist",
     "Weil sie immer eine höhere Rendite bringen"
    ],
    "e": "Je mehr Parameter eine Strategie hat, desto mehr Raum bleibt für zufällige, datenspezifische Anpassung — einfachere Regeln mit weniger Parametern sind dafür weniger anfällig."
   }
  ]
 },
 "545": {
  "t": "Gold und sichere Häfen in Krisenzeiten",
  "s": "Warum wenden sich Anleger seit Jahrtausenden in Marktturbulenzen dem Gold zu?",
  "cards": [
   {
    "t": "Was macht einen Wert zum „sicheren Hafen“?",
    "b": "Ein sicherer Hafen zeigt in Stressphasen typischerweise eine geringe oder negative Korrelation mit riskanten Werten (Aktien, Krypto) — wenn Anleger in Panik geraten und aus dem Risiko fliehen („Risk-off“-Stimmung), steigt die Nachfrage nach diesen Werten (und oft ihr Preis), während riskante Werte fallen."
   },
   {
    "t": "Die jahrtausendealte Rolle des Goldes",
    "b": "Wegen seines begrenzten Angebots, seiner physischen Beständigkeit und seiner Unabhängigkeit von Regierungen/dem Bankensystem ist Gold traditionell der bekannteste sichere Hafen. Es schneidet typischerweise in einem Umfeld hoher Inflation gut ab (da es sich nicht wie Fiatgeld „drucken“ lässt) sowie bei geopolitischer Unsicherheit."
   },
   {
    "t": "Eine wichtige Nuance: nicht perfekt und nicht immer wirksam",
    "b": "Gold kann kurzfristig ebenfalls volatil sein, zahlt keine Zinsen/Dividenden (die „Opportunitätskosten“ sind bei steigenden Zinsen ein echter Faktor) und reagiert nicht in jeder Krise gleich — etwa in einer plötzlichen, extremen Liquiditätskrise (wie im März 2020) kann auch der Goldpreis vorübergehend fallen, weil Anleger alles in Bargeld umwandeln."
   },
   {
    "t": "Weitere „sichere Häfen“ und ihre Grenzen",
    "b": "US-Staatsanleihen und bestimmte starke Währungen (z. B. Schweizer Franken, japanischer Yen) sind ebenfalls traditionelle Häfen. In der Krypto-Community wird Bitcoin manchmal „digitales Gold“ genannt, hat sich aber historisch (bisher) in Krisen eher wie ein riskanter Risk-on-Wert verhalten, nicht wie ein klassischer Hafen — eine wichtige, oft missverstandene Unterscheidung."
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet allgemein einen sicheren Hafen?",
    "o": [
     "Hohe Korrelation mit riskanten Werten in Stressphasen",
     "Eine garantierte, feste Jahresrendite unter allen Umständen",
     "Es kann nur ein staatlich ausgegebener Wert sein",
     "Geringe oder negative Korrelation mit riskanten Werten in Stressphasen, wenn Anleger aus dem Risiko fliehen"
    ],
    "e": "Sichere Häfen schneiden typischerweise genau dann gut (oder zumindest stabil) ab, wenn riskante Werte fallen — ihre Korrelation mit diesen ist in Krisen also gering oder negativ."
   },
   {
    "q": "Warum ist Gold nicht in jeder Situation ein perfekter sicherer Hafen?",
    "o": [
     "Weil Gold in einer Krise immer an Wert verliert",
     "Weil es in einer extremen Liquiditätskrise (z. B. März 2020) ebenfalls vorübergehend fiel, da alles in Bargeld umgewandelt wurde, und es keine Zinsen/Dividenden zahlt",
     "Weil Gold nur als Schmuck verwendet werden kann",
     "Weil der Goldpreis fest und reguliert ist und sich nie ändert"
    ],
    "e": "Bei extremen, plötzlichen Liquiditätsschocks fiel selbst Gold vorübergehend, weil Marktteilnehmer alles in Bargeld umwandeln wollten — zudem erwirtschaftet Gold kein laufendes Einkommen, was echte Opportunitätskosten bedeutet."
   },
   {
    "q": "Wie hat sich Bitcoin entgegen dem Etikett „digitales Gold“ in den meisten Marktkrisen historisch verhalten?",
    "o": [
     "Es zeigte in Krisen nie Volatilität",
     "Es verhielt sich immer genau wie physisches Gold",
     "Es war jederzeit völlig unabhängig vom Aktienmarkt",
     "Es verhielt sich eher wie ein riskanter „Risk-on“-Wert, nicht wie ein klassischer sicherer Hafen"
    ],
    "e": "Obwohl Bitcoin wegen seines begrenzten Angebots oft „digitales Gold“ genannt wird, bewegte es sich in Krisen bisher eher wie ein Risk-on-Wert zusammen mit dem Aktienmarkt, nicht wie ein klassischer sicherer Hafen."
   }
  ]
 },
 "546": {
  "t": "Gehebelte und inverse ETFs: die versteckte Falle (Volatility Decay)",
  "s": "Warum kann man mit einem 2x-Hebel-ETF Geld verlieren, selbst wenn der zugrunde liegende Index am Ende wieder am Ausgangspunkt steht?",
  "cards": [
   {
    "t": "Was ist ein gehebelter ETF?",
    "b": "Ein 2x- oder 3x-Hebel-ETF soll das Doppelte/Dreifache der TAGESRENDITE des zugrunde liegenden Index liefern (z. B. +1 % beim S&P 500 heute → der 3x-ETF strebt etwa +3 % an). Wichtig: Diese Vervielfachung erfolgt TÄGLICH (tägliche Neuanpassung, „Daily Reset“), nicht über die gesamte Haltedauer."
   },
   {
    "t": "Was ist ein inverser (Short-)ETF?",
    "b": "Ein inverser ETF strebt das Gegenteil der TAGESRENDITE des Index an (z. B. −1 % beim Index → etwa +1 % beim inversen ETF) — ohne dass der Anleger tatsächlich eine Short-Position oder ein Margin-Konto eröffnen muss. Es gibt auch gehebelte inverse Varianten (z. B. −2x, −3x)."
   },
   {
    "t": "Die Falle des Volatility Decay",
    "b": "Da die Vervielfachung TÄGLICH relativ zum jeweiligen Schlusswert erfolgt, kann der WERT des Hebel-ETF in einem seitwärts laufenden, aber volatilen Markt LANGFRISTIG SINKEN, selbst wenn der Index am Ende wieder am Ausgangspunkt steht. Zahlenbeispiel: Fällt der Index an einem Tag um 10 % und steigt am nächsten um 11,11 % (zurück auf das Ausgangsniveau), bewegt sich ein 2x-ETF um −20 % und dann +22,22 % — das ist NICHT 0 %, sondern ein Nettoverlust (0,8 × 1,2222 ≈ 0,978, also etwa −2,2 %)."
   },
   {
    "t": "Für wen ist das (und für wen nicht)?",
    "b": "Die Emittenten haben gehebelte/inverse ETFs ausdrücklich für INTRADAY-Spekulation und taktische Absicherung entwickelt — NICHT für langfristiges „Kaufen und Halten“. Je volatiler der Markt und je länger die Haltedauer, desto stärker verzerrt der Volatility Decay. Für ein langfristiges Engagement ist ein einfacher (1x-)Index-ETF meist das deutlich geeignetere Instrument."
   }
  ],
  "qs": [
   {
    "q": "Worauf bezieht sich der Multiplikator eines Hebel-ETF (z. B. 2x, 3x)?",
    "o": [
     "Auf jeden vom Anleger gewählten Zeitraum",
     "Auf die TAGESRENDITE des zugrunde liegenden Index, täglich neu angepasst",
     "Nur auf die Dividende, nicht auf den Kurs",
     "Auf die Rendite der gesamten Haltedauer, egal wie lange man hält"
    ],
    "e": "Hebel-ETFs zielen mit einem Multiplikator auf die TAGESRENDITE (nicht die langfristige) des Index und passen sich täglich neu an — das verursacht die langfristige Verzerrung."
   },
   {
    "q": "Was ist das Phänomen „Volatility Decay“?",
    "o": [
     "Ein Hebel-ETF liefert auch langfristig immer genau das Vielfache des Index",
     "Es tritt nur bei inversen ETFs auf, nie bei gehebelten",
     "In einem seitwärts laufenden, volatilen Markt kann der Wert eines Hebel-ETF wegen der täglichen Neuanpassung langfristig sinken, selbst wenn der Index auf sein Ausgangsniveau zurückkehrt",
     "Die Verwaltungsgebühr des ETF steigt jedes Jahr"
    ],
    "e": "Wegen der täglichen Neuanpassung kann ein Hebel-ETF in einem hin und her schwankenden Markt (netto 0 %) rechnerisch an Wert verlieren — das nennt man Volatility Decay."
   },
   {
    "q": "Für welchen Anlagehorizont haben Emittenten gehebelte/inverse ETFs vor allem entwickelt?",
    "o": [
     "Für Intraday-Spekulation oder taktische Absicherung",
     "Nur für Kryptowährungsportfolios",
     "Für jahrzehntelanges Halten zur Altersvorsorge",
     "Für dauerhafte Positionen, die nie verkauft werden"
    ],
    "e": "Die Emittenten haben diese Instrumente ausdrücklich für den kurzfristigen, meist Intraday-Einsatz entwickelt — langfristiges Halten kann die Wertentwicklung wegen des Volatility Decay deutlich gegenüber der tatsächlichen Indexrendite verschlechtern."
   }
  ]
 },
 "547": {
  "t": "Kapitalmaßnahmen: Aktiensplits und Aktienrückkäufe",
  "s": "Was bedeutet es, wenn ein Unternehmen seine Aktien „splittet“ oder eigene Aktien zurückkauft?",
  "cards": [
   {
    "t": "Was ist ein Aktiensplit?",
    "b": "Ein Aktiensplit (z. B. „4 zu 1“) vervierfacht die Zahl der ausstehenden Aktien und teilt den Kurs durch vier — der GESAMTWERT des Unternehmens (Marktkapitalisierung) bleibt theoretisch unverändert. Ziel ist meist, den Preis je Aktie aus psychologischen/Liquiditätsgründen niedriger und für kleinere Anleger „erschwinglicher“ zu machen."
   },
   {
    "t": "Wichtig: Ein Split allein schafft keinen echten Wert",
    "b": "Wird eine 400-Dollar-Aktie nach einem 4:1-Split zu einer 100-Dollar-Aktie (bei vierfacher Stückzahl), ändert sich der Gesamtwert deines Portfolios NICHT. Der Markt reagiert auf die Ankündigung trotzdem manchmal positiv — damit preist er die IMPLIZITE Botschaft hinter dem Split ein (Vertrauen des Managements in künftiges Wachstum), nicht den mechanischen Split selbst."
   },
   {
    "t": "Was ist ein Aktienrückkauf?",
    "b": "Bei einem Aktienrückkauf (Buyback) kauft ein Unternehmen mit eigenem Geld einen Teil seiner Aktien vom Markt zurück und „zieht sie ein“. Das verringert die Zahl der ausstehenden Aktien, was — bei unverändertem Gesamtgewinn — den Gewinn je Aktie (EPS) erhöht und KGV sowie Aktienkurs attraktiver machen kann."
   },
   {
    "t": "Die zwei Gesichter eines Rückkaufs",
    "b": "Einerseits kann er signalisieren, dass das Management die Aktie für unterbewertet hält und zuversichtlich in die Zukunft blickt (positives Zeichen). Andererseits argumentieren Kritiker, dass manche Unternehmen Rückkäufe nutzen, um den EPS und an Managerboni gekoppelte Kennzahlen „künstlich“ aufzublähen, statt das Kapital in Forschung oder neue Projekte zu investieren — ein Rückkauf allein ist daher nie ein ausreichender Anlagegrund; der Kontext (warum, zu welchem Preis, gegenüber welcher Alternative) zählt."
   }
  ],
  "qs": [
   {
    "q": "Was passiert bei einem Aktiensplit theoretisch mit dem Gesamtwert (Marktkapitalisierung) des Unternehmens?",
    "o": [
     "Er bleibt unverändert — nur die Stückzahl steigt und der Kurs sinkt entsprechend",
     "Er fällt automatisch auf null",
     "Er vervierfacht sich",
     "Er sinkt auf ein Viertel"
    ],
    "e": "Ein Aktiensplit teilt die Aktien lediglich in mehr, günstigere Einheiten auf — der Gesamtwert des Unternehmens ändert sich dadurch theoretisch nicht."
   },
   {
    "q": "Was ist die direkte bilanzielle Wirkung eines Aktienrückkaufs bei unverändertem Gesamtgewinn?",
    "o": [
     "Er hat auf keine Kennzahl eine Wirkung",
     "Er senkt den Gewinn je Aktie (EPS)",
     "Er verdoppelt automatisch die Dividende",
     "Er erhöht den Gewinn je Aktie (EPS), da sich weniger Aktien denselben Gewinn teilen"
    ],
    "e": "Da die Zahl der ausstehenden Aktien sinkt, verteilt sich derselbe Gesamtgewinn auf weniger Aktien — das erhöht den EPS, selbst bei unverändertem Gewinn."
   },
   {
    "q": "Warum ist die Ankündigung eines Aktienrückkaufs allein kein ausreichendes positives Anlagesignal?",
    "o": [
     "Weil ein Rückkauf automatisch eine Insolvenz signalisiert",
     "Weil ein Rückkauf den Aktienkurs immer senkt",
     "Weil manche Unternehmen ihn nutzen, um Kennzahlen künstlich zu verbessern statt echt zu investieren, daher zählt der Kontext (warum, zu welchem Preis)",
     "Weil Rückkäufe in den meisten Ländern gesetzlich verboten sind"
    ],
    "e": "Ein Rückkauf kann ein positives Zeichen (Zuversicht) oder ein negatives sein (schlechtere Kapitalverwendung als Forschung oder Investitionen) — man sollte die Umstände der Entscheidung prüfen, nicht nur die Tatsache der Ankündigung."
   }
  ]
 },
 "548": {
  "t": "Insiderhandel: Was gilt als Verstoß?",
  "s": "Wo liegt die Grenze zwischen „guter Recherche“ und illegalem Insiderhandel?",
  "cards": [
   {
    "t": "Was gilt als Insiderinformation?",
    "b": "Eine Insiderinformation (nicht öffentliche, „wesentliche“ Information) ist eine noch nicht veröffentlichte Information, die den Aktienkurs WAHRSCHEINLICH deutlich beeinflussen würde, wenn der Markt davon erführe — z. B. eine nicht angekündigte Übernahme, ein unerwarteter Quartalsverlust oder das Ergebnis einer Arzneimittelzulassung, von dem ein Mitarbeiter vor der Öffentlichkeit erfährt."
   },
   {
    "t": "Warum verbietet das Gesetz ihn in fast jedem entwickelten Markt?",
    "b": "Das Verbot des Insiderhandels soll gleiche Wettbewerbsbedingungen sichern — würden manche regelmäßig mit unrechtmäßig erlangten Informationen handeln, wären andere (externe) Anleger strukturell benachteiligt, was das Vertrauen in die Märkte und die Grundfunktion der Kapitalmärkte untergraben würde."
   },
   {
    "t": "Es geht nicht nur um Unternehmensführer",
    "b": "Die Regel gilt nicht nur für Führungskräfte (klassische „Insider“), sondern für jeden, der an Insiderinformationen gelangt und sie nutzt oder weitergibt („Tippen“) — z. B. Anwälte, Buchhalter, Bankmitarbeiter oder sogar einen Freund, dem ein Insider die Neuigkeit beim Abendessen erzählt, wenn dieser darauf handelt."
   },
   {
    "t": "Was unterscheidet legale „tiefe Recherche“ vom Insiderhandel?",
    "b": "Legale Marktanalyse beruht auf ÖFFENTLICH verfügbaren Informationen, so gründlich sie auch gesammelt und ausgewertet werden (Finanzberichte, Branchentrends, ÖFFENTLICHE Expertenmeinungen). Der Verstoß beginnt, wenn jemand im Besitz konkreter, kursbewegender Informationen aus einer GESCHLOSSENEN, vertraulichen, der Öffentlichkeit noch nicht zugänglichen Quelle handelt."
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern einer Insiderinformation?",
    "o": [
     "Von der Technischen Analyse erzeugte Signale",
     "Alle öffentlich verfügbaren Finanzdaten",
     "Nur die offiziellen Pressemitteilungen eines Unternehmens",
     "Eine nicht öffentliche Information, die den Kurs wahrscheinlich deutlich beeinflussen würde, wenn der Markt davon erführe"
    ],
    "e": "Eine Insiderinformation ist noch nicht öffentlich und würde den Kurs bei Bekanntwerden wahrscheinlich deutlich bewegen — wer in ihrem Besitz handelt, begeht einen Verstoß."
   },
   {
    "q": "Für wen kann das Verbot des Insiderhandels gelten?",
    "o": [
     "Für niemanden — die Regel ist nur eine moralische Empfehlung, kein Gesetz",
     "Ausschließlich für den CEO des Unternehmens",
     "Für jeden, der Insiderinformationen erlangt und nutzt oder weitergibt, nicht nur für klassische Führungskräfte",
     "Nur für institutionelle Anleger, nie für Privatpersonen"
    ],
    "e": "Die Regel erstreckt sich auf jeden, der Insiderinformationen erlangt (z. B. Berater, Mitarbeiter oder Personen, denen ein Insider etwas erzählt), nicht nur auf die Führung eines Unternehmens."
   },
   {
    "q": "Was ist der Hauptunterschied zwischen legaler, gründlicher Recherche und Insiderhandel?",
    "o": [
     "Der Unterschied hängt allein von der Größe des Geschäfts ab",
     "Legale Recherche kann nur Technische Analyse bedeuten",
     "Es gibt keinen Unterschied, beides ist ein Verstoß",
     "Legale Recherche beruht auf öffentlich verfügbaren Informationen, Insiderhandel auf der Nutzung geschlossener, nicht öffentlicher, konkreter Informationen"
    ],
    "e": "Legale Analyse — so gründlich sie ist — beruht auf öffentlich zugänglichen Daten; der Verstoß beginnt, wo jemand auf konkrete Informationen aus einer vertraulichen, nicht öffentlichen Quelle hin handelt."
   }
  ]
 },
 "549": {
  "t": "Fusionen und Übernahmen (M&A): Wirkung auf den Aktienkurs",
  "s": "Warum springt der Kurs einer Aktie plötzlich, wenn ein Übernahmeangebot angekündigt wird?",
  "cards": [
   {
    "t": "Das Grundmuster: Übernahmeprämie",
    "b": "Kündigt ein Unternehmen (der „Käufer“) an, ein anderes börsennotiertes Unternehmen (das „Ziel“) übernehmen zu wollen, bietet es typischerweise einen Preis ÜBER dem Marktpreis (Übernahmeprämie, z. B. +20–40 %), um die Aktionäre zu überzeugen. Die Aktie des Ziels springt nach der Ankündigung meist sofort und kräftig — nahe an den (aber selten genau auf den) Angebotspreis."
   },
   {
    "t": "Warum springt sie nicht GENAU auf den Angebotspreis?",
    "b": "Der Marktpreis bleibt mit einem kleinen Abstand (dem „Merger-Arbitrage-Spread“) unter dem Angebotspreis, weil der Abschluss nicht garantiert ist — behördliche Genehmigung (Kartellbehörden), Aktionärsabstimmungen oder Finanzierungsprobleme können das Geschäft platzen lassen. Je unsicherer der Erfolg, desto größer dieser Abstand."
   },
   {
    "t": "Bar- vs. Aktientausch-Übernahme",
    "b": "Bei einer reinen Barübernahme („All-Cash“) erhalten die Aktionäre des Ziels einen festen Dollarbetrag je Aktie. Bei einem Aktientausch („Stock-for-Stock“) erhalten sie im festgelegten Verhältnis EIGENE Aktien des Käufers — dann hängt der Kurs des Ziels auch vom Kurs des Käufers ab, was die Bewertung komplexer macht."
   },
   {
    "t": "Was passiert mit der Aktie des Käufers?",
    "b": "Interessanterweise FÄLLT die Aktie des KÄUFERS nach der Ankündigung oft — der Markt befürchtet womöglich, dass er zu viel zahlt, die Integration riskant ist oder die Finanzierung (neue Schulden, neue Aktienausgabe) die bestehenden Aktionäre verwässert. „Wer gewinnt, wer verliert“ ist daher NICHT automatisch — es lohnt sich, die Reaktion beider Seiten zu prüfen."
   }
  ],
  "qs": [
   {
    "q": "Was passiert typischerweise mit dem Aktienkurs des ZIELunternehmens, wenn ein Übernahmeangebot angekündigt wird?",
    "o": [
     "Er fällt typischerweise sofort und kräftig",
     "Er fällt typischerweise, weil der Markt dem Angebot nicht traut",
     "Er ändert sich nie",
     "Er springt typischerweise nahe an den (aber selten genau auf den) gebotenen Übernahmepreis"
    ],
    "e": "Ein Übernahmeangebot enthält meist eine Prämie über dem Marktpreis, daher springt der Kurs des Ziels nach der Ankündigung in die Nähe des Angebotspreises (aber nicht immer genau darauf)."
   },
   {
    "q": "Warum bleibt der Marktpreis typischerweise mit einem kleinen Abstand unter dem gebotenen Übernahmepreis?",
    "o": [
     "Weil die Börsenregeln etwas anderes verbieten",
     "Weil der Angebotspreis immer falsch ist",
     "Weil Anleger Übernahmen nie trauen",
     "Weil der Abschluss nicht garantiert ist (Genehmigung, Abstimmung, Finanzierung) und der Markt diese Unsicherheit einpreist"
    ],
    "e": "Der verbleibende Abstand („Merger-Arbitrage-Spread“) spiegelt das Risiko wider, dass das Geschäft aus irgendeinem Grund (fehlende Genehmigung, Finanzierungsprobleme) nicht zustande kommt."
   },
   {
    "q": "Warum kann der Aktienkurs des KÄUFERS nach der Ankündigung fallen?",
    "o": [
     "Weil die Aktie des Käufers nie auf Nachrichten reagiert",
     "Weil der Markt Überzahlung, Integrationsrisiko oder die verwässernde Wirkung der Finanzierung befürchten kann",
     "Weil die Aktie des Käufers automatisch aufhört zu existieren",
     "Weil das Gesetz einen Kursanstieg beim Käufer verbietet"
    ],
    "e": "Der Markt ist oft skeptisch bezüglich Preis, Integrationserfolg oder Finanzierungsweise (z. B. Verwässerung durch neue Aktien), was den Kurs des Käufers drücken kann, während der des Ziels steigt."
   }
  ]
 },
 "550": {
  "t": "Grundlagen des algorithmischen Handels: Wenn die Maschine entscheidet",
  "s": "Was ist der Unterschied zwischen manuellem, systematischem und vollautomatischem Handel?",
  "cards": [
   {
    "t": "Was ist algorithmischer Handel?",
    "b": "Algorithmischer Handel erzeugt und/oder führt Aufträge automatisch nach vorab festgelegten, mathematischen Regeln aus — ohne menschliches Eingreifen (oder mit minimaler Aufsicht). Die im Backtester der App ausprobierten EMA-Kreuzungs-, RSI-, Bollinger- und MACD-Strategien sind alles ALGORITHMEN, die sich grundsätzlich auch automatisieren ließen."
   },
   {
    "t": "Die drei Stufen: manuell, systematisch, automatisiert",
    "b": "1) Manuell: Der Trader entscheidet bei jedem einzelnen Trade frei, auch anhand technischer/fundamentaler Analyse. 2) Systematisch (aber manuell ausgeführt): Der Trader folgt festen Regeln (z. B. „Ich kaufe immer, wenn Bedingung X erfüllt ist“), drückt den Knopf aber selbst. 3) Vollautomatisch: Ein Programm beobachtet den Markt und führt Aufträge nach den Regeln SELBSTSTÄNDIG aus, ohne menschliche Freigabe."
   },
   {
    "t": "Die Vorteile des algorithmischen Handels",
    "b": "Keine emotionale Verzerrung (das Programm hat weder Angst noch Gier), beständige, unermüdliche Ausführung (auch rund um die Uhr, z. B. bei Krypto) und die Fähigkeit, binnen Sekunden auf Signale zu reagieren, die ein Mensch verpassen würde. Zudem lassen sich die Regeln EXAKT backtesten — bei der Auswertung gibt es keine subjektive Verzerrung nach dem Motto „ich erinnere mich so …“."
   },
   {
    "t": "Die Risiken: kein Zauberknopf",
    "b": "Ein Algorithmus ist nur so gut wie die Logik dahinter und die Qualität seines Backtests — ein schlecht getesteter, überangepasster Algorithmus kann genauso leicht Geld verlieren, sogar schneller und in größerem Umfang als eine schlechte manuelle Strategie. Hinzu kommen technische Risiken (Internetausfall, API-Fehler, Problem beim Broker), die ein manueller Trader sofort bemerken würde, ein unbeaufsichtigter Algorithmus aber nicht."
   }
  ],
  "qs": [
   {
    "q": "Was unterscheidet „systematischen, aber manuell ausgeführten“ Handel vom vollautomatischen?",
    "o": [
     "Systematischer Handel ist immer schneller",
     "Beim systematischen Handel folgt der Trader festen Regeln, führt den Auftrag aber selbst aus; beim automatischen erledigt das ein Programm ohne menschliche Freigabe",
     "Automatischer Handel nutzt nie technische Indikatoren",
     "Es gibt keinen Unterschied, in beiden Fällen entscheidet und handelt ein Programm"
    ],
    "e": "Ein systematischer Trader entscheidet nach festen Regeln, gibt den Auftrag aber selbst auf — ein automatisches System übernimmt auch diesen Schritt und führt den Trade selbstständig aus."
   },
   {
    "q": "Was ist einer der wichtigsten Vorteile des algorithmischen Handels?",
    "o": [
     "Er erfordert überhaupt keinen Vorabtest",
     "Er ist immer garantiert profitabel",
     "Keine emotionale Verzerrung, beständige Ausführung, und die Regeln lassen sich exakt backtesten",
     "Er schließt technische Fehler aus"
    ],
    "e": "Der Algorithmus hat weder Angst noch Gier, führt die Regeln beständig aus, und da die Logik exakt definiert ist, lässt er sich objektiv, ohne subjektive Verzerrung backtesten."
   },
   {
    "q": "Warum ist algorithmischer Handel kein „Zauberknopf“?",
    "o": [
     "Weil Algorithmen nie Handelssignale erzeugen",
     "Weil er in den meisten Ländern illegal ist",
     "Weil ein schlecht getesteter, überangepasster Algorithmus genauso leicht, sogar schneller Geld verlieren kann, und zudem technische Risiken (Verbindungsausfall, API-Fehler) auftreten können",
     "Weil er nur für Kryptowährungen gilt"
    ],
    "e": "Ein Algorithmus ist nur so gut wie die gründlich getestete Logik dahinter — eine fehlerhafte oder überangepasste Strategie verliert auch automatisiert Geld, und unbeaufsichtigte technische Fehler können unbemerkt bleiben."
   }
  ]
 },
 "551": {
  "t": "ESG und nachhaltiges Investieren: Was bedeutet das in der Praxis?",
  "s": "Wie versuchen Anleger, finanzielle Rendite mit ökologischer und sozialer Wirkung zu vereinbaren?",
  "cards": [
   {
    "t": "Wofür steht ESG?",
    "b": "ESG steht für Environmental, Social und Governance (Umwelt, Soziales und Unternehmensführung) — Kriterien, mit denen Anleger neben klassischen Finanzkennzahlen (Gewinn, Umsatz) bewerten, wie gut die Geschäftstätigkeit eines Unternehmens bestimmte Nachhaltigkeits- und Ethikerwartungen erfüllt."
   },
   {
    "t": "Wie investiert man nach ESG?",
    "b": "Es gibt mehrere Ansätze: „Negativ-Screening“ (bestimmte Branchen wie Tabak oder Waffenherstellung aus dem Portfolio ausschließen), „Positiv-Screening“ (innerhalb einer Branche Unternehmen mit den besten ESG-Werten bevorzugen) und „Impact Investing“ (Investitionen gezielt für messbare soziale/ökologische Wirkung, z. B. Finanzierung von Projekten für erneuerbare Energie)."
   },
   {
    "t": "Das Risiko des „Greenwashing“",
    "b": "Da das ESG-Rating nicht einheitlich reguliert ist und verschiedene Ratingagenturen (z. B. MSCI, Sustainalytics) unterschiedliche Methoden nutzen, kann dasselbe Unternehmen je nach Quelle deutlich unterschiedliche ESG-Werte erhalten. Manche Unternehmen („Greenwashing“) stellen sich zu Marketingzwecken besser dar als ihre tatsächliche Praxis — Anleger sollten daher auch die Methodik prüfen, nicht nur den Endwert."
   },
   {
    "t": "Bringt ESG-Investieren geringere Renditen?",
    "b": "Das ist umstritten, die empirischen Studien sind gemischt: Manche finden, dass ESG-Screening keinen nennenswerten Renditeverzicht verursacht (in einigen Sektoren/Zeiträumen sogar Mehrrendite), andere argumentieren, dass das eingeschränkte Anlageuniversum die Diversifikation begrenzt und langfristig zu Renditeverzicht führen kann. Wie bei vielen Anlagefragen gibt es keine einzige, unbestreitbare Antwort — das tatsächliche Ergebnis hängt stark vom Zeitraum, vom Sektor und von der konkreten Screening-Methodik ab."
   }
  ],
  "qs": [
   {
    "q": "Wofür steht die Abkürzung ESG?",
    "o": [
     "Environmental, Social, Governance (Umwelt, Soziales, Unternehmensführung)",
     "Earnings, Sales, Growth (Finanzkennzahlen)",
     "Equity, Stock, Gold (Anlageklassen)",
     "Exchange, Settlement, Guarantee"
    ],
    "e": "ESG steht für Umwelt-, Sozial- und Governance-Aspekte, die Anleger neben klassischen Finanzkennzahlen berücksichtigen."
   },
   {
    "q": "Was ist das Risiko des „Greenwashing“ beim ESG-Investieren?",
    "o": [
     "Dass Greenwashing nur am Kryptomarkt vorkommt",
     "Dass jeder ESG-Fonds automatisch unrentabel ist",
     "Dass ESG-Investieren in den meisten Ländern gesetzlich verboten ist",
     "Dass sich ein Unternehmen nachhaltiger darstellen kann als seine tatsächliche Praxis, während die ESG-Ratingmethodik zudem nicht einheitlich reguliert ist"
    ],
    "e": "Da es keine einheitliche ESG-Regulierung gibt und die Methoden der Ratingagenturen abweichen, können Unternehmen ihre Nachhaltigkeit zu Marketingzwecken besser darstellen als die Realität — das nennt man Greenwashing."
   },
   {
    "q": "Was zeigen Studien zur Rendite von ESG-Anlagen?",
    "o": [
     "Gemischte, umstrittene Ergebnisse — teils kein nennenswerter Renditeverzicht, teils kann das eingeschränkte Universum die Diversifikation begrenzen",
     "Dass die Rendite allein von der Unternehmensgröße abhängt, nicht von ESG-Faktoren",
     "Dass ESG-Investieren immer und ausschließlich Verluste bringt",
     "Eindeutig und unbestreitbar höhere Renditen in jedem Fall"
    ],
    "e": "Die Ergebnisse sind gemischt und hängen stark von Zeitraum, Sektor und Methodik ab — es gibt keine einzige, unbestreitbare Antwort darauf, ob ESG-Screening die Rendite verbessert oder verschlechtert."
   }
  ]
 }
});
