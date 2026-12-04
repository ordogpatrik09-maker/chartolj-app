// Chartolj! — deutsche Lektionsübersetzungen, Modul 3.
// Teilweise ergänzt; Schlüssel = LESSONS_DATA-Index. Optionen in derselben Reihenfolge wie im Original.
window.LESSONS_DE = window.LESSONS_DE || {};

// ---- Teil 1: Lektionen 17–84 ----
Object.assign(window.LESSONS_DE, {
 "17": {
  "t": "Positionsgröße",
  "s": "Wie viel solltest du bei einem einzelnen Trade riskieren?",
  "cards": [
   {
    "t": "Die 1–2-%-Regel",
    "b": "<p>Die meisten erfahrenen Trader empfehlen, <strong style=\"color:#FF3D5A\">bei einem einzelnen Trade nie mehr als 1–2 % des Gesamtkapitals zu riskieren</strong>. So bringt dich selbst eine Serie von Verlusttrades nicht in Gefahr.</p>"
   },
   {
    "t": "Wie berechnet man die Positionsgröße?",
    "b": "<p>Die Formel: <strong style=\"color:#FF3D5A\">(Kapital × Risiko-%) ÷ (Einstiegskurs − Stop-Loss-Kurs)</strong> = die Stückzahl, die du kaufen kannst. So verlierst du beim Auslösen des Stop-Loss genau den geplanten Betrag, nicht mehr.</p>"
   },
   {
    "t": "Warum nicht „nach Gefühl“ dimensionieren?",
    "b": "<p>Wenn du eine Position nur nach Bauchgefühl, Aufregung oder Selbstvertrauen bemisst, kannst du leicht einen <strong style=\"color:#FF3D5A\">zu großen Einsatz</strong> bei einem „sicher wirkenden“ Trade eingehen — doch am Markt ist nichts garantiert, und gerade diese „sicheren“ Trades verursachen die größten Verluste, wenn sie schiefgehen.</p>"
   },
   {
    "t": "Kapitalschutz ist das oberste Ziel",
    "b": "<p>Die wichtigste Regel im Daytrading ist nicht Gewinnmaximierung, sondern <strong style=\"color:#FF3D5A\">Kapitalschutz</strong> — verlierst du dein Kapital, kannst du nicht weiterhandeln. Beständige, risikoarme Positionsgrößen zählen langfristig mehr als das Ergebnis eines einzelnen Trades.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptzweck der Positionsgrößenbestimmung?",
    "o": [
     "Die größtmögliche Position zu eröffnen",
     "Die Anzahl der Positionen zu maximieren",
     "Den Hebel zu maximieren",
     "Das Risiko bei jedem einzelnen Trade zu kontrollieren"
    ],
    "e": "Zweck der Positionsgrößenbestimmung ist, das Risiko bei jedem einzelnen Trade bewusst zu kontrollieren."
   },
   {
    "q": "Was ist der Kern der 1-%-Regel?",
    "o": [
     "Kein einzelner Trade sollte mehr als 1 % des Kapitals riskieren",
     "Die Positionsgröße ist unabhängig von allem immer genau 1 % des Kapitals",
     "Der Tagesgewinn wird stets automatisch bei genau 1 % gedeckelt",
     "Die Brokerprovision beträgt ausnahmslos immer 1 % des Kapitals"
    ],
    "e": "Nach der 1-%-Regel sollte kein einzelner Trade mehr als 1 % des Gesamtkapitals riskieren."
   },
   {
    "q": "Warum ist der Stop-Loss-Abstand für die Positionsgröße wichtig?",
    "o": [
     "Er ist unwichtig, die Positionsgröße hängt nie vom Stop-Abstand ab",
     "Er bestimmt, wie viele Einheiten wir mit dem gegebenen Risikobetrag kaufen können",
     "Weil die Positionsgröße stets unabhängig von Risikoregeln ist",
     "Weil der Stop-Abstand nur die Gewinnhöhe beeinflusst"
    ],
    "e": "Der Stop-Loss-Abstand bestimmt, wie viele Einheiten wir mit dem erlaubten Risikobetrag kaufen können."
   },
   {
    "q": "Was passiert bei zu großer Positionsgröße?",
    "o": [
     "Nichts Negatives, es verbessert das Endergebnis immer",
     "Sie senkt das Risiko in jedem einzelnen Fall automatisch",
     "Der Broker begrenzt sie automatisch, stets ohne Risiko",
     "Ein einziger schlechter Trade kann unverhältnismäßig großen Schaden anrichten"
    ],
    "e": "Bei zu großer Positionsgröße kann ein einziger schlechter Trade dem Kapital unverhältnismäßig großen Schaden zufügen."
   },
   {
    "q": "Warum lohnt es sich, in % des Kapitals statt mit festem Betrag zu dimensionieren?",
    "o": [
     "Sie passt sich automatisch an wachsendes oder schrumpfendes Kapital an",
     "Weil ein fester Betrag immer ein genaueres Ergebnis liefert",
     "Es lohnt sich nicht, ein fester Betrag ist immer einfacher und besser",
     "Weil das Gesetz ausschließlich Prozentrechnung vorschreibt"
    ],
    "e": "Prozentbasierte Positionsgrößen passen sich automatisch an das tatsächlich wachsende oder schrumpfende Kapital an."
   }
  ]
 },
 "18": {
  "t": "Stop-Loss- und Take-Profit-Strategien",
  "s": "Wie man eine Position schließt — nach Plan, nicht nach Gefühl",
  "cards": [
   {
    "t": "Warum ist ein Stop-Loss bei jeder Position Pflicht?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">Stop-Loss</strong> ist ein vorab festgelegtes Kursniveau, bei dem eine Verlustposition automatisch geschlossen wird. Ohne ihn könnte ein einziger schlechter Trade theoretisch zu unbegrenztem Verlust führen — der Stop-Loss ist das wichtigste Sicherheitsnetz im Daytrading.</p>"
   },
   {
    "t": "Wohin gehört der Stop-Loss?",
    "b": "<p>Es lohnt sich, den Stop-Loss an <strong style=\"color:#FF3D5A\">technischen Niveaus</strong> auszurichten (z. B. bei einer Long-Position unter einer nahen Unterstützung), nicht nur an einem willkürlichen Dollarbetrag — damit dich das „normale Rauschen“ des Marktes nicht vorzeitig aus einer sonst guten Position wirft.</p>"
   },
   {
    "t": "Die Rolle des Take-Profit",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">Take-Profit</strong> legt vorab fest, wo du eine Gewinnposition schließt — das schützt dich davor, die Position aus Gier zu lange zu halten und den Gewinn bei einer Umkehr wieder abzugeben.</p>"
   },
   {
    "t": "Warum darf man den Stop-Loss nicht in Verlustrichtung verschieben?",
    "b": "<p>Einer der häufigsten Anfängerfehler ist, wenn sich die Position dem Stop nähert, <strong style=\"color:#FF3D5A\">den Stop „hoffnungsvoll“ weiter wegzuschieben</strong>, um „dem Trade noch eine Chance zu geben“. Das ist das genaue Gegenteil disziplinierten Risikomanagements und führt typischerweise zu größerem Verlust.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Hauptfunktion eines Stop-Loss?",
    "o": [
     "Automatischer Ausstieg bei einem vorab festgelegten Verlustniveau",
     "Automatisches Aufstocken der Position bei Verlust",
     "Bei jedem einzelnen Trade immer den Gewinn zu maximieren",
     "Den Gewinn automatisch zu verdoppeln"
    ],
    "e": "Die Hauptfunktion eines Stop-Loss ist der automatische Ausstieg bei einem vorab festgelegten Verlustniveau."
   },
   {
    "q": "Was ist die Hauptfunktion eines Take-Profit?",
    "o": [
     "Das Tageslimit automatisch und bewusst zu ignorieren",
     "Den Verlust stets automatisch auf einem Niveau zu begrenzen",
     "Automatischer Ausstieg bei einem vorab festgelegten Gewinnziel",
     "Die Positionsgröße im Gewinn laufend automatisch zu erhöhen"
    ],
    "e": "Ein Take-Profit sorgt für einen automatischen Ausstieg bei einem vorab festgelegten Gewinnziel."
   },
   {
    "q": "Warum sollte man den Stop nicht auf ein offensichtliches, rundes Niveau setzen?",
    "o": [
     "Es ist egal, der Stop kann in jedem Fall überall liegen",
     "Viele Trader setzen ihn an dieselbe Stelle, was eine Ballung erzeugt",
     "Weil die Lage des Stops das Risiko in keinem Fall beeinflusst",
     "Weil runde Niveaus immer die sichersten Stop-Orte sind"
    ],
    "e": "Viele Trader setzen ihren Stop an offensichtliche, runde Niveaus, was eine Ballung erzeugen kann."
   },
   {
    "q": "Warum sollte man den Stop nicht zu oft emotional ändern?",
    "o": [
     "Weil eine Stop-Änderung das Endergebnis nie beeinflusst",
     "Emotionale Änderungen können den rationalen Plan übersteuern",
     "Doch, man sollte den Stop immer oft nach Gefühl ändern",
     "Weil der Broker das ursprüngliche Stop-Niveau automatisch wiederherstellt"
    ],
    "e": "Emotionale Stop-Änderungen können das vorab rational geplante Risikomanagement übersteuern."
   },
   {
    "q": "Was ist der Kern eines Trailing Stops?",
    "o": [
     "Das Take-Profit-Niveau in jedem Fall automatisch und sofort zu löschen",
     "Der Stop wandert mit dem Kurs und schützt den angesammelten Gewinn",
     "Ein festes, unveränderliches Stop-Niveau, das nie angepasst werden kann",
     "Der Stop wird stets automatisch gelöscht, wenn die Position im Gewinn ist"
    ],
    "e": "Ein Trailing Stop wandert mit dem Kurs und schützt so einen Teil des bereits angesammelten Gewinns."
   }
  ]
 },
 "19": {
  "t": "Das Chance-Risiko-Verhältnis",
  "s": "Warum du gewinnen kannst, obwohl du öfter verlierst als gewinnst",
  "cards": [
   {
    "t": "Was ist das Chance-Risiko-Verhältnis?",
    "b": "<p>Das <strong style=\"color:#FF3D5A\">Chance-Risiko-Verhältnis</strong> (CRV) misst, wie großen möglichen Gewinn du im Verhältnis zum eingegangenen Risiko anpeilst. Riskierst du 100 $ und zielst auf 300 $ Gewinn, ist das ein Verhältnis von 1:3.</p>"
   },
   {
    "t": "Warum muss man nicht jeden Trade gewinnen?",
    "b": "<p>Bei einem <strong style=\"color:#FF3D5A\">CRV von 1:3</strong> bist du langfristig profitabel, selbst wenn du nur 30–40 % deiner Trades gewinnst — weil die Gewinntrades viel größer sind als die Verlusttrades.</p>"
   },
   {
    "t": "Der Zusammenhang zwischen Trefferquote und CRV",
    "b": "<p>Die beiden Kennzahlen <strong style=\"color:#FF3D5A\">bestimmen gemeinsam die langfristige Profitabilität</strong> — eine hohe Trefferquote mit niedrigem CRV kann insgesamt genauso unprofitabel sein, wie eine niedrige Trefferquote mit hervorragendem CRV profitabel sein kann.</p>"
   },
   {
    "t": "Warum meiden erfahrene Trader Verhältnisse unter 1:1?",
    "b": "<p>Ist dein möglicher Verlust größer als dein möglicher Gewinn (z. B. 1:0,5), <strong style=\"color:#FF3D5A\">brauchst du eine extrem hohe Trefferquote</strong>, um profitabel zu sein — für die meisten Handelsstile eine unrealistische Erwartung, deshalb peilen Erfahrene typischerweise mindestens 1:1,5 oder 1:2 an.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Chance-Risiko-Verhältnis?",
    "o": [
     "Das Verhältnis zwischen möglichem Risiko und möglichem Ertrag eines Trades",
     "Die einfache aufsummierte Differenz von Tagesgewinn und -verlust",
     "Das einfache Verhältnis von Eröffnungs- und Schlusskurs des Tages",
     "Der genaue Quotient aus Brokerprovision und Einsatzgröße"
    ],
    "e": "Das Chance-Risiko-Verhältnis zeigt das Verhältnis zwischen möglichem Risiko und möglichem Ertrag eines Trades."
   },
   {
    "q": "Was bedeutet ein Verhältnis von 1:3?",
    "o": [
     "Das Risiko ist immer dreimal so groß wie der mögliche Ertrag",
     "Die Positionsgröße verdreifacht sich beim Einstieg automatisch",
     "Der mögliche Ertrag ist dreimal so groß wie das eingegangene Risiko",
     "Die Trefferquote liegt bei genau 3 %, sonst folgt nichts daraus"
    ],
    "e": "Ein Verhältnis von 1:3 bedeutet, dass der mögliche Ertrag dreimal so groß ist wie das eingegangene Risiko."
   },
   {
    "q": "Warum ist das CRV zusammen mit der Trefferquote wichtig?",
    "o": [
     "Ein gutes Verhältnis kann auch bei niedrigerer Trefferquote profitabel sein",
     "Es ist egal, das Verhältnis allein reicht immer",
     "Weil die Trefferquote das Endergebnis nie beeinflusst",
     "Weil nur die Trefferquote zählt, das Verhältnis ist völlig irrelevant"
    ],
    "e": "Ein gutes Chance-Risiko-Verhältnis kann auch bei niedrigerer Trefferquote langfristig profitabel sein."
   },
   {
    "q": "Wie berechnet man es in der Praxis?",
    "o": [
     "Als Produkt aus Tagesvolumen und Spread-Breite",
     "Indem man die Abstände von Ziel und Stop-Loss zum Einstieg teilt",
     "Als Quotient aus Marktöffnungszeiten und Tageslimit",
     "Als einfacher Quotient aus Einstiegskurs und Brokerprovision"
    ],
    "e": "Das CRV berechnet man, indem man die Abstände von Kursziel und Stop-Loss zum Einstieg durcheinander teilt."
   },
   {
    "q": "Warum sollte man nicht allein anhand des Verhältnisses über einen Trade entscheiden?",
    "o": [
     "Weil das Verhältnis für keine Entscheidung relevant ist",
     "Weil das Verhältnis das Ergebnis der technischen Analyse stets übersteuert",
     "Auch seine Wahrscheinlichkeit muss berücksichtigt werden, nicht nur das Verhältnis",
     "Weil man immer nur den Trade mit dem höchsten Verhältnis wählen muss"
    ],
    "e": "Neben dem bloßen Verhältnis muss auch die Wahrscheinlichkeit des Setups in die Entscheidung einfließen."
   }
  ]
 },
 "20": {
  "t": "Das tägliche Verlustlimit",
  "s": "Die Regel, die dich vor einem katastrophalen Tag schützt",
  "cards": [
   {
    "t": "Was ist ein tägliches Verlustlimit?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">tägliches Verlustlimit</strong> ist ein vorab festgelegter Betrag oder Prozentsatz (z. B. 3 % des Kapitals), bei dessen Erreichen <strong style=\"color:#FF3D5A\">du für den Tag mit dem Handeln aufhören musst</strong>, egal wie sehr du es „zurückholen“ möchtest.</p>"
   },
   {
    "t": "Warum reicht der Stop-Loss einer einzelnen Position nicht?",
    "b": "<p>Der Stop-Loss einer Position schützt dich bei diesem Trade, aber <strong style=\"color:#FF3D5A\">nicht davor</strong>, an einem schlechten Tag mehrere Verlusttrades hintereinander zu machen — das Tageslimit schützt vor diesem aufsummierten Risiko.</p>"
   },
   {
    "t": "Einen „schlechten Tag“ erkennen und akzeptieren",
    "b": "<p>Jeder Trader hat schlechte Tage — an denen das Marktlesen einfach nicht klappt. Das Tageslimit hilft, das <strong style=\"color:#FF3D5A\">objektiv zu erkennen und zu akzeptieren</strong>, statt emotional mit immer größeren Einsätzen eine Wende zu erzwingen.</p>"
   },
   {
    "t": "Was passiert, wenn du das Limit erreichst?",
    "b": "<p>Erreichst du das tägliche Verlustlimit, ist das Beste, <strong style=\"color:#FF3D5A\">die Plattform zu schließen und bis morgen nicht zu handeln</strong>. Das ist keine Schwäche — genau diese Disziplin unterscheidet erfolgreiche Trader von denen, die langfristig scheitern.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern des täglichen Verlustlimits?",
    "o": [
     "Ein vorab festgelegter Maximalverlust, nach dem wir aufhören",
     "Ein Tagesgewinnziel, nach dem wir aufhören",
     "Eine nachträgliche monatliche Verlustbilanz",
     "Ein Tagesgewinnziel, das um jeden Preis erreicht werden muss"
    ],
    "e": "Das tägliche Verlustlimit ist ein vorab festgelegter Maximalverlust, bei dessen Erreichen wir für den Tag aufhören."
   },
   {
    "q": "Warum ist das bei der Abwehr von Tilt wichtig?",
    "o": [
     "Ist es nicht, Tilt hat nie mit dem Tageslimit zu tun",
     "Weil das Limit nur an Gewinntagen relevant ist",
     "Es verhindert, dass ein schlechter Tag katastrophal wird",
     "Weil Tilt mit dem Setzen des Limits stets automatisch verschwindet"
    ],
    "e": "Das Tageslimit verhindert, dass der Verlust eines schlechten Tages unter Emotionseinfluss katastrophal wird."
   },
   {
    "q": "Welche typische Größe verwenden viele für das Limit?",
    "o": [
     "Immer genau 100 % des Gesamtkapitals, ohne Risiko",
     "Es gibt keine typische Größe, sie muss stets zufällig gewählt werden",
     "50 % des Gesamtkapitals, was als extrem hohe Schwelle gilt",
     "Einige Prozent des Kapitals, z. B. 2–3 %"
    ],
    "e": "Viele verwenden einige Prozent des Kapitals, z. B. 2–3 %, als tägliches Verlustlimit."
   },
   {
    "q": "Was passiert, wenn jemand sein eigenes Limit ignoriert?",
    "o": [
     "Das Tagesendergebnis verbessert sich in jedem Fall automatisch",
     "Der Broker stoppt das Trading für ihn stets automatisch",
     "Er riskiert, dass der Verlust unter Tilt-Einfluss weiter wächst",
     "Nichts Negatives, das Ignorieren des Limits ist immer sicher"
    ],
    "e": "Wer das Limit ignoriert, riskiert, dass der Tagesverlust unter Tilt-Einfluss weiter wächst."
   },
   {
    "q": "Warum muss das Tageslimit „unverhandelbar“ sein?",
    "o": [
     "Weil unverhandelbare Regeln das Ergebnis immer verschlechtern",
     "Die Versuchung weiterzumachen ist gerade an einem Verlusttag am stärksten",
     "Muss es nicht, bei gutem Gefühl darf man es immer übergehen",
     "Weil das Limit das tatsächliche Handelsverhalten nie beeinflusst"
    ],
    "e": "Das Limit muss unverhandelbar sein, weil gerade an einem schlechten Tag die Versuchung weiterzumachen am stärksten ist."
   }
  ]
 },
 "35": {
  "t": "Grundlagen des Kelly-Kriteriums",
  "s": "Die mathematische Formel für die optimale Einsatzgröße",
  "cards": [
   {
    "t": "Was ist das Kelly-Kriterium?",
    "b": "<p>Das <strong style=\"color:#FF3D5A\">Kelly-Kriterium</strong> ist eine mathematische Formel, die anhand deiner Trefferquote und deines durchschnittlichen Gewinn-/Verlustverhältnisses berechnet, welchen Kapitalanteil du theoretisch pro Trade riskieren solltest, um langfristiges Wachstum zu maximieren.</p>"
   },
   {
    "t": "Warum nutzen viele nur „halbes Kelly“?",
    "b": "<p>Die vom reinen Kelly vorgeschlagene Einsatzgröße ist oft <strong style=\"color:#FF3D5A\">extrem aggressiv und volatil</strong> — deshalb wenden viele Erfahrene nur die Hälfte der Kelly-Formel an („halbes Kelly“) und senken so das Risiko deutlich, gegen einen kleinen Renditeverzicht.</p>"
   },
   {
    "t": "Warum ist die exakte Anwendung im Live-Trading schwer?",
    "b": "<p>Die Kelly-Formel <strong style=\"color:#FF3D5A\">braucht eine genaue Trefferquote und ein genaues Gewinn-/Verlustverhältnis</strong> — in der Realität kennt man diese nie sicher im Voraus, sondern schätzt sie nur aus vergangenen Daten, was die praktische Anwendung unsicher macht.</p>"
   },
   {
    "t": "Warum ist das Prinzip trotzdem wichtig?",
    "b": "<p>Auch wenn du es nicht bei jedem Trade exakt berechnest, <strong style=\"color:#FF3D5A\">lehrt das Kelly-Kriterium das Prinzip</strong>, dass die Einsatzgröße zu Trefferquote und CRV passen muss — sie kann keine feste, willkürliche Zahl sein.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Zweck des Kelly-Kriteriums?",
    "o": [
     "Die offiziellen Öffnungszeiten des Marktes genau festzulegen",
     "Eine offizielle, verbindliche Obergrenze für die Zahl täglicher Trades zu setzen",
     "Die monatliche Brokerprovision genau in Forint zu berechnen",
     "Die optimale Einsatzgröße für langfristiges Wachstum zu bestimmen"
    ],
    "e": "Das Kelly-Kriterium ist eine mathematische Formel zur Bestimmung der optimalen Einsatzgröße für langfristiges Kapitalwachstum."
   },
   {
    "q": "Welche Daten braucht die Kelly-Formel?",
    "o": [
     "Nur die offizielle Marktöffnungszeit, sonst keine Daten",
     "Nur das durchschnittliche Tagesvolumen, sonst keine Daten",
     "Nur die genaue Höhe der Brokerprovision in Forint",
     "Die Trefferquote und das durchschnittliche Gewinn-/Verlustverhältnis"
    ],
    "e": "Die Kelly-Formel braucht die Trefferquote und das durchschnittliche Gewinn-/Verlustverhältnis als Eingaben."
   },
   {
    "q": "Warum ist der volle Kelly-Einsatz riskant?",
    "o": [
     "Weil das Kelly-Kriterium im echten Trading nie einsetzbar ist",
     "Weil volles Kelly stets einen zu niedrigen, zu vorsichtigen Einsatz vorschlägt",
     "Es kann kurzfristig extrem hohe Volatilität verursachen",
     "Er ist nicht riskant, er liefert immer eine sichere, stabile Einsatzgröße"
    ],
    "e": "Der volle Kelly-Einsatz ist mathematisch optimal, kann aber kurzfristig extrem hohe Volatilität verursachen."
   },
   {
    "q": "Was ist der Ansatz „halbes Kelly“?",
    "o": [
     "Den Kelly-Einsatz in jedem Fall genau zu verdoppeln",
     "Die Hälfte des berechneten Kelly-Einsatzes zu nutzen, ein konservativerer Ansatz",
     "Die Einsatzgröße täglich zufällig zu ändern, ohne Risiko",
     "Die Kelly-Formel vollständig und dauerhaft abzulehnen und zu ignorieren"
    ],
    "e": "Halbes Kelly nutzt die Hälfte des berechneten Einsatzes und senkt die Volatilität gegen einen Teil der Wachstumsrate."
   },
   {
    "q": "Warum sind genaue Eingaben für die Kelly-Formel wichtig?",
    "o": [
     "Weil die Formel ungenaue Eingaben stets automatisch korrigiert",
     "Ungenaue Daten können eine falsche, sogar zu aggressive Einsatzgröße ergeben",
     "Weil die Kelly-Formel nie empfindlich auf Eingabegenauigkeit reagiert",
     "Es ist egal, beliebige geschätzte Daten sind gleich gut"
    ],
    "e": "Ungenaue Eingaben (Trefferquote, CRV) können eine falsche, sogar zu aggressive Einsatzgröße ergeben."
   }
  ]
 },
 "36": {
  "t": "Korrelationsrisiko bei mehreren Positionen",
  "s": "Wenn dein „diversifiziertes“ Portfolio in Wahrheit in eine Richtung läuft",
  "cards": [
   {
    "t": "Was ist Korrelationsrisiko?",
    "b": "<p><strong style=\"color:#FF3D5A\">Korrelationsrisiko</strong> entsteht, wenn mehrere SCHEINBAR verschiedene Positionen auf ein Marktereignis tatsächlich ähnlich reagieren — die „Diversifikation“ ist dann eine Illusion, und dein echtes Risiko ist viel größer, als du denkst.</p>"
   },
   {
    "t": "Ein Beispiel versteckter Korrelation",
    "b": "<p>Hältst du gleichzeitig Long-Positionen in <strong style=\"color:#FF3D5A\">mehreren Tech-Aktien UND Bitcoin</strong>, korrelieren diese bei allgemeiner Risk-off-Stimmung oft stark — sie können gemeinsam fallen, obwohl sie „verschiedene Anlageklassen“ zu sein scheinen.</p>"
   },
   {
    "t": "Warum steigt die Korrelation gerade in der Krise?",
    "b": "<p>In ruhigen Märkten kann die Korrelation zwischen Anlagen geringer sein, doch <strong style=\"color:#FF3D5A\">bei starkem Marktstress springen Korrelationen oft plötzlich</strong> — alle flüchten gleichzeitig aus riskanten Anlagen, unabhängig von deren Eigenschaften.</p>"
   },
   {
    "t": "Wie geht man als Daytrader damit um?",
    "b": "<p>Es lohnt sich, <strong style=\"color:#FF3D5A\">in Gesamt-Exposure statt nur in Einzelpositionen zu denken</strong> — korrelieren deine 3 Positionen alle stark, ähnelt dein echtes Risiko eher einer einzigen, 3-mal größeren Position als drei unabhängigen Risiken.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Korrelationsrisiko?",
    "o": [
     "Das Risiko, dass mehrere scheinbar unabhängige Positionen gemeinsam laufen",
     "Die Berechnung der Positionsgröße mit dem Kelly-Kriterium",
     "Das isolierte Risiko einer einzelnen Position",
     "Die Höchstgrenze für die Zahl täglicher Trades"
    ],
    "e": "Korrelationsrisiko entsteht, wenn mehrere Positionen auf ein Marktereignis tatsächlich ähnlich reagieren."
   },
   {
    "q": "Warum kann zwischen Bitcoin und Tech-Aktien eine versteckte Korrelation bestehen?",
    "o": [
     "Sie können bei Risk-off-Stimmung gemeinsam fallen",
     "Zwischen ihnen besteht nie irgendein Zusammenhang",
     "Bitcoin korreliert mit nichts",
     "Sie laufen immer in entgegengesetzte Richtungen"
    ],
    "e": "Bitcoin und Tech-Aktien fallen bei allgemeiner Risk-off-Stimmung oft gemeinsam."
   },
   {
    "q": "Warum steigt die Korrelation in einer Krise?",
    "o": [
     "Sie steigt nicht, in einer Krise sinkt sie immer",
     "Alle flüchten gleichzeitig aus riskanten Anlagen",
     "Das ist nur ein formales Phänomen",
     "Das passiert nur in der Theorie"
    ],
    "e": "In einer Krise springen Korrelationen, weil Anleger massenhaft aus dem Risiko flüchten."
   },
   {
    "q": "Wie geht man als Daytrader mit Korrelationsrisiko um?",
    "o": [
     "Indem man es ignoriert",
     "Indem man nur Position für Position denkt",
     "Indem man in Gesamt-Exposure denkt",
     "Mit maximalem Einsatz in jeder Position"
    ],
    "e": "Das Denken in Gesamt-Exposure hilft, das echte, korrelierte Risiko einzuschätzen."
   },
   {
    "q": "Was ist bei 3 stark korrelierten Positionen der Fall?",
    "o": [
     "Das echte Risiko ähnelt dem einer 3-mal größeren Position",
     "Das Risiko sinkt automatisch",
     "Das Risiko teilt sich genau durch drei",
     "Es gibt kein zusätzliches Risiko"
    ],
    "e": "Bei stark korrelierten Positionen ähnelt das echte Risiko eher dem einer viel größeren, einzelnen Position."
   }
  ]
 },
 "37": {
  "t": "Das Konzept des maximalen Drawdowns",
  "s": "Der größte Rückgang vom Höchststand, den dein Konto je erlitten hat",
  "cards": [
   {
    "t": "Was ist der maximale Drawdown?",
    "b": "<p>Der <strong style=\"color:#FF3D5A\">maximale Drawdown</strong> ist der größte prozentuale Rückgang, den dein Trading-Konto je von seinem Höchstwert (Peak) bis zum folgenden Tiefpunkt erlitten hat.</p>"
   },
   {
    "t": "Warum ist er wichtiger als die bloße Rendite?",
    "b": "<p>Zwei Trader können dieselbe Jahresrendite erzielen, doch hatte der eine <strong style=\"color:#FF3D5A\">50 % maximalen Drawdown und der andere nur 15 %</strong>, ist die Strategie des Letzteren weit nachhaltiger und psychologisch leichter auszuhalten.</p>"
   },
   {
    "t": "Die mathematische Falle des Drawdowns",
    "b": "<p>Wichtig zu verstehen: Nach <strong style=\"color:#FF3D5A\">50 % Verlust brauchst du 100 % Rendite</strong>, nur um zum Ausgangsniveau zurückzukehren — je größer der Drawdown, desto überproportional größer die nötige Erholungsrendite.</p>"
   },
   {
    "t": "Wie senkt man das Risiko eines maximalen Drawdowns?",
    "b": "<p>Strenge <strong style=\"color:#FF3D5A\">Positionsgrößen, ein tägliches Verlustlimit und das Meiden korrelierter Positionen</strong> senken alle die Chance, dass eine einzige schlechte Phase einen katastrophalen Drawdown verursacht.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Maximum Drawdown?",
    "o": [
     "Die gesamte monatliche Brokerprovision in Forint",
     "Der größte Kapitalrückgang vom Hoch zum Tief",
     "Die einfache aufsummierte Höhe des durchschnittlichen Tagesgewinns",
     "Die einfache Differenz zwischen Eröffnungs- und Schlusskurs des Tages"
    ],
    "e": "Der Maximum Drawdown misst den größten Kapitalrückgang vom Höchst- zum Tiefststand."
   },
   {
    "q": "Warum ist das manchmal wichtiger als der bloße Gewinn?",
    "o": [
     "Weil der Drawdown immer höher ist als der tatsächliche Gewinn",
     "Ist es nicht, es zählt immer nur der Endgewinn",
     "Weil der Drawdown nie mit der Qualität einer Strategie zu tun hat",
     "Er zeigt, welche psychische und finanzielle Last ertragen werden musste"
    ],
    "e": "Der Drawdown zeigt, welche psychische und finanzielle Last unterwegs ertragen werden musste."
   },
   {
    "q": "Wie hängen Drawdown-Größe und die zur Erholung nötige Rendite zusammen?",
    "o": [
     "Zwischen beiden besteht eigentlich nie ein Zusammenhang",
     "Nichtlinear: Für einen größeren Drawdown braucht es eine immer größere Rendite",
     "Immer linear, direkt proportional",
     "Zur Erholung reicht immer dieselbe Rendite"
    ],
    "e": "Der Zusammenhang ist nichtlinear: Je größer der Drawdown, desto überproportional größer die zur Erholung nötige Rendite."
   },
   {
    "q": "Warum ist das bei der Einsatzbemessung wichtig?",
    "o": [
     "Weil der Drawdown stets automatisch begrenzt und klein bleibt",
     "Zu aggressive Einsätze können einen extremen Drawdown verursachen",
     "Weil die Einsatzgröße die Drawdown-Größe nie beeinflusst",
     "Es ist egal, die Einsatzgröße ist davon völlig unabhängig"
    ],
    "e": "Zu aggressive Positionsgrößen können einen extremen Drawdown verursachen, von dem man sich schwer erholt."
   },
   {
    "q": "Was lohnt sich nach einem erheblichen Drawdown?",
    "o": [
     "Mit genau derselben Größe wie zuvor weiterzumachen",
     "Die Einsatzgröße zu senken, bis die Stabilität zurückkehrt",
     "Die Einsatzgröße sofort deutlich zu erhöhen, um es zurückzuholen",
     "Das Trading sofort und endgültig aufzugeben"
    ],
    "e": "Nach einem erheblichen Drawdown lohnt es sich, die Einsatzgröße zu senken, bis die Stabilität zurückkehrt."
   }
  ]
 },
 "51": {
  "t": "Die Trailing-Stop-Loss-Strategie",
  "s": "Der Stop, der mit dem Gewinn mitwandert",
  "cards": [
   {
    "t": "Was ist ein Trailing Stop-Loss?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">Trailing Stop</strong> ist ein dynamischer Stop-Loss, der dem Kurs bei wachsendem Positionsgewinn automatisch in festgelegtem Abstand „folgt“, sich aber nie in die ursprüngliche Richtung zurückbewegt.</p>"
   },
   {
    "t": "Wie schützt er den angesammelten Gewinn?",
    "b": "<p>Während sich der Kurs <strong style=\"color:#FF3D5A\">zu deinen Gunsten bewegt, wandert der Trailing Stop hinterher</strong> und sichert einen immer größeren Teil des bereits erzielten Gewinns — so verlierst du selbst bei einer plötzlichen Umkehr nicht den ganzen Gewinn.</p>"
   },
   {
    "t": "Welchen Abstand sollte man wählen?",
    "b": "<p>Den Trailing-Stop-Abstand stellt man oft <strong style=\"color:#FF3D5A\">auf ATR-Basis (Volatilität)</strong> ein — ein zu enger Stop kann dich bei normalem Marktrauschen vorzeitig aus einer guten Position werfen, ein zu weiter kann zu viel Gewinn zurückgeben lassen.</p>"
   },
   {
    "t": "Warum ist er nicht in jeder Situation perfekt?",
    "b": "<p>Ein Trailing Stop ist <strong style=\"color:#FF3D5A\">an einem starken, stetigen Trendtag hervorragend</strong>, kann dich aber in einem unruhigen Seitwärtsmarkt durch normale Schwankung leicht vorzeitig aus der Position werfen, bevor der Trend tatsächlich weiterläuft.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern eines Trailing Stop-Loss?",
    "o": [
     "Der Stop bleibt bis zum Ende der Position auf festem Niveau",
     "Der Stop wird automatisch gelöscht, sobald die Position im Gewinn ist",
     "Ein festes, unveränderliches Stop-Niveau, das in keiner Weise anpassbar ist",
     "Der Stop folgt dem Kurs in die günstige Richtung und sichert einen Teil des Gewinns"
    ],
    "e": "Ein Trailing Stop folgt dem Kurs in die günstige Richtung und schützt so einen Teil des bereits angesammelten Gewinns."
   },
   {
    "q": "Warum bewegt sich der Trailing Stop nicht in die ungünstige Richtung zurück?",
    "o": [
     "Weil der Broker ihn täglich um Mitternacht manuell zurücksetzt",
     "Doch, er folgt dem Kurs immer symmetrisch in beide Richtungen",
     "Er kann sich nur in eine Richtung bewegen und schützt so den früher erzielten Gewinn",
     "Weil der Trailing Stop in der Praxis nie funktioniert"
    ],
    "e": "Ein Trailing Stop kann sich nur in die günstige Richtung bewegen, nie zurück, und schützt so den erzielten Gewinn."
   },
   {
    "q": "Wonach kann man den Trailing-Stop-Abstand einstellen?",
    "o": [
     "Nur auf einen vom Broker vorgegebenen festen Wert",
     "Nur nach dem Tagesvolumen, andere Faktoren ignorierend",
     "Nur auf einen festen Dollarabstand, eine andere Methode gibt es nicht",
     "Auf ATR-Basis, prozentual oder an technischen Niveaus"
    ],
    "e": "Der Trailing-Stop-Abstand lässt sich auf ATR-Basis, prozentual oder an technischen Niveaus einstellen."
   },
   {
    "q": "Was ist der Nachteil eines zu engen Trailing Stops?",
    "o": [
     "Er beeinflusst das Endergebnis des Trades in keiner Weise",
     "Er maximiert in jedem Fall den möglichen Gewinn",
     "Er hat keinen Nachteil, er ist immer die beste, sicherste Lösung",
     "Er kann bei einem normalen, gesunden Rücksetzer einen frühen Ausstieg auslösen"
    ],
    "e": "Ein zu enger Trailing Stop kann schon bei einem sonst normalen, gesunden Rücksetzer einen frühen Ausstieg auslösen."
   },
   {
    "q": "Wann ist ein Trailing Stop besonders nützlich?",
    "o": [
     "In einem starken, anhaltenden Trend, um einen Teil des Gewinns zu sichern",
     "Nur bei Verlustpositionen, bei Gewinnpositionen nie nötig",
     "Nur in einem richtungslosen Seitwärtsmarkt, sonst unnötig",
     "Nie, stattdessen ist ein fester Take-Profit immer besser"
    ],
    "e": "Ein Trailing Stop ist besonders in einem starken, anhaltenden Trend nützlich, um einen Teil des angesammelten Gewinns zu sichern."
   }
  ]
 },
 "52": {
  "t": "Diversifikation im Daytrading",
  "s": "Warum sie sich von langfristigem Investieren unterscheidet",
  "cards": [
   {
    "t": "Was ist Diversifikation im klassischen Sinn?",
    "b": "<p>Klassische <strong style=\"color:#FF3D5A\">Diversifikation</strong> bedeutet, Kapital in viele verschiedene Anlagen zu investieren und so das Einzelrisiko zu senken — ein bewährtes Prinzip im langfristigen Investieren.</p>"
   },
   {
    "t": "Warum ist die Lage im Daytrading anders?",
    "b": "<p>Im Daytrading sind <strong style=\"color:#FF3D5A\">Fokus und Aufmerksamkeit begrenzte Ressourcen</strong> — versuchst du, zu viele Anlagen/Positionen gleichzeitig zu beobachten, sinkt die Entscheidungsqualität bei jeder Position.</p>"
   },
   {
    "t": "Das Prinzip der „konzentrierten Expertise“",
    "b": "<p>Viele erfolgreiche Daytrader <strong style=\"color:#FF3D5A\">spezialisieren sich lieber auf eine engere Auswahl von Instrumenten</strong> und lernen deren besonderes Verhalten (Volatilitätsmuster, typische Tageszeiten) tief kennen, statt viele oberflächlich bekannte Instrumente zu handeln.</p>"
   },
   {
    "t": "Wo gehört Diversifikation im Daytrading also hin?",
    "b": "<p>Im Daytrading zeigt sich Diversifikation eher im <strong style=\"color:#FF3D5A\">Risikomanagement (Positionsgröße, Meiden von Korrelationsrisiko)</strong>, nicht im Prinzip „viele Instrumente gleichzeitig beobachten“.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Grundprinzip der Diversifikation im Daytrading?",
    "o": [
     "Das gesamte Kapital in ein einziges, gut gewähltes Instrument zu investieren",
     "Das Risiko auf mehrere verschiedene Instrumente zu verteilen",
     "Eine offizielle, verbindliche Obergrenze für die Zahl täglicher Trades",
     "Das gesamte Kapital für maximalen Gewinn in ein einziges Instrument zu stecken"
    ],
    "e": "Grundprinzip der Diversifikation ist, das Risiko auf mehrere Instrumente zu verteilen statt es in einer Position zu bündeln."
   },
   {
    "q": "Warum reicht die Wahl mehrerer Instrumente für Diversifikation nicht?",
    "o": [
     "Korrelieren die Instrumente stark, fehlt echte Diversifikation",
     "Sie reicht, sie ist immer das einzige, vollständige Kriterium",
     "Weil sich jedes Instrument stets automatisch unabhängig bewegt",
     "Weil Korrelation die Wirksamkeit der Diversifikation nie beeinflusst"
    ],
    "e": "Korrelieren die gewählten Instrumente stark miteinander, fehlt die Wirkung echter Diversifikation oder ist schwach."
   },
   {
    "q": "Warum ist echte Diversifikation im Daytrading schwerer als langfristig?",
    "o": [
     "Weil der Broker die Zahl gleichzeitig offener Positionen stets begrenzt",
     "Es bleibt weniger Zeit, viele gründlich analysierte Instrumente gleichzeitig zu verfolgen",
     "Weil Daytrading jede Diversifikationsmöglichkeit ausschließt",
     "Sie ist nicht schwerer, in beiden Fällen genau gleich leicht"
    ],
    "e": "Wegen des schnellen Tempos bleibt im Daytrading weniger Zeit, viele gründlich analysierte Instrumente gleichzeitig gut zu verfolgen."
   },
   {
    "q": "Warum ist Fokus manchmal wichtiger als Streuung?",
    "o": [
     "Ist er nicht, man muss immer möglichst viele Instrumente handeln",
     "Auf wenigen, gut bekannten Instrumenten lässt sich tiefere Expertise aufbauen",
     "Weil Fokus die Wirksamkeit des Risikomanagements stets senkt",
     "Weil wir mit mehr beobachteten Instrumenten stets bessere Entscheidungen treffen"
    ],
    "e": "Wer sich auf weniger, gründlich bekannte Instrumente konzentriert, kann tiefere Expertise und bessere Entscheidungen aufbauen."
   },
   {
    "q": "Welches Gleichgewicht lohnt sich in dieser Frage?",
    "o": [
     "Sich ausschließlich auf ein einziges Instrument zu konzentrieren und andere stets zu ignorieren",
     "Ein Gleichgewicht zwischen einigen gut bekannten, wenig korrelierten Instrumenten",
     "Die Instrumente täglich planlos zufällig zu wechseln",
     "Möglichst viele Instrumente gleichzeitig ohne Grenze zu handeln"
    ],
    "e": "Es lohnt sich ein Gleichgewicht zwischen einigen gut bekannten, wenig korrelierten Instrumenten statt Extreme."
   }
  ]
 },
 "53": {
  "t": "Marktweite Handelsunterbrechungen (Circuit Breaker)",
  "s": "Wenn die ganze Börse stoppt, nicht nur eine Aktie",
  "cards": [
   {
    "t": "Was ist ein marktweiter Circuit Breaker?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">marktweiter Circuit Breaker</strong> ist ein Mechanismus, der den GESAMTEN Börsenhandel stoppt, wenn ein großer Index (z. B. der S&P 500) an einem Tag um einen festgelegten Betrag (z. B. 7 %, 13 %, 20 %) fällt.</p>"
   },
   {
    "t": "Warum wurde dieser Mechanismus eingeführt?",
    "b": "<p>Zweck des Circuit Breakers ist, <strong style=\"color:#FF3D5A\">dem Markt bei extremer Panik Zeit zum „Beruhigen“ zu geben</strong> und sich selbst verstärkende, panische Verkaufswellen zu verhindern, die sogar zu einem systemischen Crash führen könnten.</p>"
   },
   {
    "t": "Welche Stufen bringen welche Unterbrechung?",
    "b": "<p>Typischerweise gibt es <strong style=\"color:#FF3D5A\">mehrere Stufen</strong>: bei einem kleineren Fall (z. B. 7 %) eine kurze, wenige Minuten lange Pause, bei einem größeren (13 %) eine längere, und beim extremsten (20 %) ruht der Handel für den Rest des Tages.</p>"
   },
   {
    "t": "Warum ist das als Daytrader wichtig zu wissen?",
    "b": "<p>Löst ein marktweiter Circuit Breaker aus, <strong style=\"color:#FF3D5A\">„frieren“ alle deine offenen Positionen</strong> für die Dauer der Unterbrechung ein — in Extremsituationen kann das ein erhebliches, unplanbares Risiko bedeuten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein marktweiter Circuit Breaker?",
    "o": [
     "Die Wochenend-Wartungszeit des Brokers",
     "Eine Art im Voraus angekündigter Börsenfeiertag",
     "Die Aussetzung einer einzelnen Aktie",
     "Die Unterbrechung des gesamten Börsenhandels bei starkem Fall"
    ],
    "e": "Ein marktweiter Circuit Breaker stoppt den gesamten Börsenhandel, wenn ein großer Index stark fällt."
   },
   {
    "q": "Warum wurde der marktweite Circuit Breaker eingeführt?",
    "o": [
     "Damit der Broker mehr Provision kassiert",
     "Um die Volatilität zu erhöhen",
     "Um dem Markt Zeit zum Beruhigen zu geben",
     "Er hat keinen echten Zweck"
    ],
    "e": "Zweck des Circuit Breakers ist, dem Markt bei extremer Panik Zeit zum Beruhigen zu geben."
   },
   {
    "q": "Was kennzeichnet die verschiedenen Stufen?",
    "o": [
     "Jede Stufe ist gleich lang",
     "Sie lösen in Wahrheit nie aus",
     "Es gibt nur eine Stufe",
     "Bei größerem Fall eine längere Unterbrechung"
    ],
    "e": "Ein größerer Fall bringt eine längere Unterbrechung; auf der extremsten Stufe ruht der Handel für den Rest des Tages."
   },
   {
    "q": "Was passiert mit deinen offenen Positionen bei einer marktweiten Unterbrechung?",
    "o": [
     "Alle Positionen frieren für die Dauer der Unterbrechung ein",
     "Der Broker schließt sie automatisch",
     "Die Positionsgrößen schrumpfen automatisch",
     "Sie werden automatisch profitabel"
    ],
    "e": "Während der Unterbrechung frieren alle offenen Positionen ein; kein Instrument ist handelbar."
   },
   {
    "q": "Warum ist das für Daytrader ein zusätzliches Risiko?",
    "o": [
     "Nein, eine Handelsunterbrechung ist stets gefahrlos",
     "Weil die Provisionen während der Handelsunterbrechung steigen",
     "Man kann nicht reagieren, während das Marktrisiko fortbesteht",
     "Weil dem Konto ein besonderer Unterbrechungsaufschlag berechnet wird"
    ],
    "e": "Während der Unterbrechung kann man auf die offene Position nicht reagieren, während das zugrunde liegende Risiko fortbesteht."
   }
  ]
 },
 "67": {
  "t": "Expectancy — der Erwartungswert deiner Strategie",
  "s": "Die eine Zahl, die wirklich zeigt, ob sich deine Strategie lohnt",
  "cards": [
   {
    "t": "Was ist Expectancy (Erwartungswert)?",
    "b": "<p><strong style=\"color:#FF3D5A\">Expectancy</strong> ist eine Formel, die zeigt, wie viel du pro Trade im Durchschnitt gewinnst (oder verlierst), unter Berücksichtigung deiner Trefferquote UND der durchschnittlichen Größe von Gewinnen/Verlusten.</p>"
   },
   {
    "t": "Die vereinfachte Formel",
    "b": "<p>Expectancy = (Trefferquote × Durchschnittsgewinn) − <strong style=\"color:#FF3D5A\">((1 − Trefferquote) × Durchschnittsverlust)</strong>. Ist das positiv, kann deine Strategie langfristig profitabel sein; ist es negativ, verlierst du damit langfristig.</p>"
   },
   {
    "t": "Warum ist das wichtiger als die Trefferquote allein?",
    "b": "<p>Eine <strong style=\"color:#FF3D5A\">Trefferquote von 40 % kann profitabel sein</strong>, wenn die Gewinntrades im Schnitt viel größer sind als die Verlierer — und 70 % können unprofitabel sein, wenn die seltenen Verlusttrades unverhältnismäßig groß sind.</p>"
   },
   {
    "t": "Wie nutzt man das in der Praxis?",
    "b": "<p>Es lohnt sich, die eigene Expectancy <strong style=\"color:#FF3D5A\">regelmäßig über viele Trades</strong> anhand des Trading-Journals zu berechnen — das gibt objektives Feedback, ob deine Strategie wirklich funktioniert, statt sich auf subjektives Gefühl zu verlassen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Expectancy?",
    "o": [
     "Die einfache Höhe des höchstmöglichen Tagesgewinns",
     "Der durchschnittlich erwartete Gewinn oder Verlust pro Trade",
     "Der Anteil der Gewinntrades für sich allein",
     "Der größte Einzelgewinn, den eine Strategie je erzielt hat"
    ],
    "e": "Die Expectancy zeigt für eine Strategie den durchschnittlich erwarteten Gewinn oder Verlust pro Trade."
   },
   {
    "q": "Warum kann eine Strategie mit niedriger Trefferquote trotzdem profitabel sein?",
    "o": [
     "Weil die Trefferquote für das Ergebnis völlig bedeutungslos ist",
     "Weil der Broker auch bei niedriger Trefferquote Gewinn garantiert",
     "Wenn der durchschnittliche Gewinntrade viel größer ist als der durchschnittliche Verlusttrade",
     "Kann sie nicht, eine niedrige Trefferquote führt immer zu Verlust"
    ],
    "e": "Ist die durchschnittliche Größe der Gewinntrades viel größer als die der Verlusttrades, kann sie auch mit niedriger Trefferquote profitabel sein."
   },
   {
    "q": "Welche zwei Angaben braucht die Berechnung der Expectancy?",
    "o": [
     "Nur das in Forint umgerechnete Gebührenverzeichnis des Brokers",
     "Nur das durchschnittliche Tagesvolumen, sonst gar nichts",
     "Tagesvolumen und Spread",
     "Trefferquote und durchschnittliche Gewinn-/Verlustgröße"
    ],
    "e": "Zur Berechnung der Expectancy braucht man die Trefferquote und die durchschnittliche Gewinn-/Verlustgröße."
   },
   {
    "q": "Warum ist diese Kennzahl wichtiger als die Trefferquote allein?",
    "o": [
     "Sie vereint Häufigkeit und Größe in einer einzigen, vollständigeren Kennzahl",
     "Ist sie nicht, für Entscheidungen zählt nur die Trefferquote",
     "Weil Expectancy nie mit der echten Leistung einer Strategie zu tun hat",
     "Weil die Trefferquote allein immer ein genaueres Bild gibt"
    ],
    "e": "Die Expectancy vereint Gewinnhäufigkeit und Gewinn-/Verlustgröße in einer vollständigeren, aussagekräftigeren Kennzahl."
   },
   {
    "q": "Warum lohnt es sich, die eigene Expectancy aus dem Journal zu berechnen?",
    "o": [
     "Weil das Journal nie genug Daten für diese Berechnung enthält",
     "Es lohnt sich nicht, eine unnötige Rechnung ohne praktischen Nutzen",
     "Weil die Expectancy für jede Strategie immer gleich ist",
     "Sie zeigt objektiv, ob die Strategie langfristig wirklich profitabel ist"
    ],
    "e": "Eine aus dem eigenen Journal berechnete Expectancy zeigt objektiv, ob die Strategie langfristig wirklich profitabel ist."
   }
  ]
 },
 "68": {
  "t": "Position Scaling — gestaffelter Ein- und Ausstieg",
  "s": "Warum man eine Position nicht immer in einem Zug eröffnen/schließen muss",
  "cards": [
   {
    "t": "Was ist Position Scaling?",
    "b": "<p><strong style=\"color:#FF3D5A\">Position Scaling</strong> bedeutet, eine Position <strong style=\"color:#FF3D5A\">in mehreren Schritten</strong> aufzubauen (Scaling in) oder abzubauen (Scaling out), nicht auf einmal mit einer einzigen Entscheidung.</p>"
   },
   {
    "t": "Scaling in — schrittweiser Einstieg",
    "b": "<p>Statt die ganze geplante Position auf einmal zu eröffnen, <strong style=\"color:#FF3D5A\">steigst du in Teilen ein</strong> — z. B. stockst du auf, wenn der Kurs in die erwartete Richtung läuft und das Setup bestätigt, und senkst so das Risiko eines „einzigen schlechten Timings“.</p>"
   },
   {
    "t": "Scaling out — schrittweiser Ausstieg",
    "b": "<p>Das <strong style=\"color:#FF3D5A\">teilweise Schließen</strong> der Position im Gewinn (z. B. die Hälfte am Kursziel schließen, die andere Hälfte laufen lassen) lässt dich Gewinn realisieren und dennoch an einer möglichen weiteren Bewegung teilhaben.</p>"
   },
   {
    "t": "Warum ist diese Technik nicht für jeden?",
    "b": "<p>Scaling erfordert <strong style=\"color:#FF3D5A\">komplexeres Risikomanagement und Nachverfolgen</strong> als eine einfache, in einem Zug eröffnete/geschlossene Position — Anfänger sollten zuerst den einfacheren, einstufigen Ansatz beherrschen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern des Position Scaling?",
    "o": [
     "Die ganze Position immer auf einmal in einem Schritt zu eröffnen",
     "Den Hebel jeden Tag automatisch zu erhöhen",
     "Die Position schrittweise, in mehreren Teilen auf- oder abzubauen",
     "Die Position in voller Größe in einem einzigen Schritt zu eröffnen"
    ],
    "e": "Position Scaling bedeutet, eine Position schrittweise, in mehreren Teilen auf- oder abzubauen."
   },
   {
    "q": "Warum ist Scaling in (schrittweiser Einstieg) nützlich?",
    "o": [
     "Es kann das Risiko des Durchschnitts-Einstiegskurses senken, wenn die Analyse weniger sicher ist",
     "Weil das Gesetz jedem Trader Scaling in vorschreibt",
     "Weil Scaling in stets in jedem Fall maximalen Gewinn garantiert",
     "Es ist nicht nützlich, die ganze Position auf einmal ist immer am besten"
    ],
    "e": "Scaling in kann das Risiko des Durchschnitts-Einstiegskurses in Lagen senken, in denen die Analyse weniger eindeutig ist."
   },
   {
    "q": "Was ist der Vorteil von Scaling out (schrittweiser Ausstieg)?",
    "o": [
     "Weil der Broker für Teilschließungen höhere Provision verlangt",
     "Es hat keinen Vorteil, die ganze Position auf einmal zu schließen ist immer am besten",
     "Es lässt Teilgewinn realisieren, während der Rest weiterläuft",
     "Weil Scaling out den erzielten Gesamtgewinn stets senkt"
    ],
    "e": "Scaling out lässt Teilgewinn realisieren, während der verbleibende Teil der Position weiterlaufen kann."
   },
   {
    "q": "Warum ist das Stop-Loss-Management beim Scaling komplizierter?",
    "o": [
     "Weil die Scaling-Technik den Einsatz eines Stop-Loss ausschließt",
     "Ist es nicht, es ist immer genau wie bei einem einzigen Einstieg",
     "Mit jeder Aufstockung muss der Stop der Gesamtposition neu durchdacht werden",
     "Weil Scaling den Stop immer automatisch ohne Nachdenken regelt"
    ],
    "e": "Beim schrittweisen Aufbau muss das Stop-Loss-Niveau der Gesamtposition mit jeder Aufstockung neu durchdacht werden."
   },
   {
    "q": "Warum sollte man die Scaling-Methode vorab statt spontan festlegen?",
    "o": [
     "Weil der Broker die Scaling-Methode automatisch für uns festlegt",
     "Es lohnt sich nicht, eine spontane emotionale Entscheidung ist immer besser",
     "So vermeidet man emotionale, improvisierte Entscheidungen",
     "Weil eine spontane Entscheidung das Endergebnis nie beeinflusst"
    ],
    "e": "Eine vorab festgelegte Scaling-Methode vermeidet emotionale, improvisierte Entscheidungen während des Trades."
   }
  ]
 },
 "69": {
  "t": "Portfolio Heat — Messung des Gesamtrisikos",
  "s": "Wie „heiß“ du gerade bist, mit Blick auf alle offenen Positionen",
  "cards": [
   {
    "t": "Was ist Portfolio Heat?",
    "b": "<p><strong style=\"color:#FF3D5A\">Portfolio Heat</strong> misst das Gesamtrisiko all deiner gleichzeitig offenen Positionen — nicht einzeln, sondern zusammen, als würden alle Stop-Losses gleichzeitig auslösen.</p>"
   },
   {
    "t": "Warum reicht der Blick auf einzelne Positionen nicht?",
    "b": "<p>Hältst du die 1–2-%-Regel in jeder Position ein, hast aber <strong style=\"color:#FF3D5A\">5–6 Positionen gleichzeitig offen</strong>, kann dein Gesamtrisiko 10 %+ betragen, wenn an einem schlechten Tag alle Stops gleichzeitig auslösen.</p>"
   },
   {
    "t": "Wie lässt sie sich vereinfacht berechnen?",
    "b": "<p>Addiere <strong style=\"color:#FF3D5A\">die einzelnen Risikoprozente aller offenen Positionen</strong> (was du beim Auslösen des Stop-Loss verlieren würdest) — das ergibt die gesamte Portfolio Heat, die ein vorab festgelegtes, sicheres Niveau nie übersteigen sollte.</p>"
   },
   {
    "t": "Warum ist das bei korrelierten Positionen besonders wichtig?",
    "b": "<p>Sind deine offenen Positionen <strong style=\"color:#FF3D5A\">stark miteinander korreliert</strong> (siehe Lektion zum Korrelationsrisiko), kann die echte Portfolio Heat noch höher sein, weil ein einziges Marktereignis alle gleichzeitig treffen kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Portfolio Heat?",
    "o": [
     "Eine genaue tägliche Gesamtabrechnung der Brokerprovision",
     "Das eigenständige, isolierte Risiko einer einzelnen Position",
     "Das gesamte Risiko-Exposure aller offenen Positionen",
     "Ein symbolischer Indikator der täglichen Eröffnungstemperatur des Marktes"
    ],
    "e": "Portfolio Heat bezeichnet das gesamte Risiko-Exposure aller gleichzeitig offenen Positionen."
   },
   {
    "q": "Warum reicht es nicht, Positionen einzeln zu betrachten?",
    "o": [
     "Weil Positionen in Wahrheit nie miteinander zusammenhängen",
     "Es reicht, die Einzelbetrachtung genügt immer vollständig",
     "Weil die Einzelbetrachtung immer genauer ist",
     "Bei korrelierten Positionen kann das Gesamtrisiko höher sein"
    ],
    "e": "Bei korrelierten Positionen kann das Gesamtrisiko höher sein als die Summe der Einzelrisiken."
   },
   {
    "q": "Welche praktische Regel wenden viele dafür an?",
    "o": [
     "Sie setzen auch für das Gesamt-Exposure eine Obergrenze",
     "Das Gesamtrisiko ist egal, es darf unbegrenzt sein",
     "Sie eröffnen nie mehrere Positionen gleichzeitig",
     "Sie maximieren stets die Größe jeder Position einzeln"
    ],
    "e": "Viele Trader setzen nicht nur für Einzelpositionen, sondern auch für das Gesamt-Exposure eine Obergrenze."
   },
   {
    "q": "Warum ist Portfolio Heat in einer Krise besonders wichtig?",
    "o": [
     "Ist sie nicht, in einer Krise sinkt das Risiko automatisch",
     "Weil Positionen in einer Krise stets automatisch geschlossen werden",
     "Weil sich die Portfolioleistung in einer Krise immer verbessert",
     "Korrelationen springen und vergrößern das Gesamtrisiko"
    ],
    "e": "In einer Krise können Korrelationen springen und das Gesamtrisiko erheblich vergrößern."
   },
   {
    "q": "Wie lässt sich hohe Portfolio Heat senken?",
    "o": [
     "Indem man einzelne Positionen verkleinert oder schließt",
     "Indem man das Risikomanagement völlig und dauerhaft ignoriert",
     "Indem man weitere, ähnlich korrelierte Instrumente hinzufügt",
     "Indem man die Positionsgrößen überall bewusst weiter erhöht"
    ],
    "e": "Hohe Portfolio Heat lässt sich senken, indem man einzelne Positionen verkleinert oder schließt."
   }
  ]
 },
 "84": {
  "t": "Das Konzept des Ruinrisikos",
  "s": "Die Wahrscheinlichkeit, dein Kapital vollständig zu verlieren",
  "cards": [
   {
    "t": "Was ist das Ruinrisiko?",
    "b": "<p>Das <strong style=\"color:#FF3D5A\">Ruinrisiko</strong> (Risk of Ruin) ist die mathematische Wahrscheinlichkeit, mit einer bestimmten Strategie bei einem bestimmten Risikoniveau langfristig dein gesamtes Trading-Kapital zu verlieren.</p>"
   },
   {
    "t": "Was beeinflusst diese Wahrscheinlichkeit am stärksten?",
    "b": "<p>Das Ruinrisiko hängt vor allem vom <strong style=\"color:#FF3D5A\">pro Trade eingegangenen Risiko und vom Erwartungswert (Expectancy) der Strategie</strong> ab — je größer die Einsatzgröße bei negativer oder niedriger Expectancy, desto höher das Risiko.</p>"
   },
   {
    "t": "Warum ist der Unterschied zwischen 1 % und 10 % Risiko dramatisch?",
    "b": "<p>Was zunächst als kleiner Unterschied wirkt (1 % gegenüber 5–10 % Risiko pro Trade), <strong style=\"color:#FF3D5A\">erhöht die Wahrscheinlichkeit des Totalverlusts exponentiell</strong> in einer längeren, schlechteren Serie — einer der wichtigsten Gründe für geringe Risikonahme.</p>"
   },
   {
    "t": "Warum muss man das auch bei einer guten Strategie ernst nehmen?",
    "b": "<p>Auch bei einer <strong style=\"color:#FF3D5A\">statistisch positiven Strategie</strong> können lange Verlustserien auftreten — zu aggressive Einsätze können eine sonst gute Strategie den Trader in einer schlechten Serie ruinieren lassen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Ruinrisiko?",
    "o": [
     "Der höchste vom Broker angebotene Hebel",
     "Die Wahrscheinlichkeit, mit einer Strategie das gesamte Kapital zu verlieren",
     "Der durchschnittliche Tagesverlust",
     "Die maximal erlaubte Zahl von Einsätzen pro Tag"
    ],
    "e": "Das Ruinrisiko ist die Wahrscheinlichkeit, mit einer Strategie langfristig das gesamte Kapital zu verlieren."
   },
   {
    "q": "Was beeinflusst das Ruinrisiko am stärksten?",
    "o": [
     "Die Öffnungszeiten des Marktes",
     "Das eingegangene Risiko und der Erwartungswert der Strategie",
     "Nur die tägliche Kursänderung",
     "Nur der Name des Brokers"
    ],
    "e": "Das Ruinrisiko hängt vor allem vom eingegangenen Risiko und der Expectancy der Strategie ab."
   },
   {
    "q": "Warum ist der Unterschied zwischen 1 % und 10 % Risiko pro Trade dramatisch?",
    "o": [
     "Es ist nur ein theoretischer Unterschied",
     "Es gibt keinen Unterschied, die Wirkung ist linear",
     "Die Wahrscheinlichkeit des Kapitalverlusts wächst exponentiell",
     "Ein höherer Einsatz senkt das Risiko immer"
    ],
    "e": "Höhere Risikonahme erhöht die Wahrscheinlichkeit des Totalverlusts exponentiell."
   },
   {
    "q": "Warum ist das Ruinrisiko auch bei einer guten Strategie wichtig?",
    "o": [
     "Auch bei einer guten Strategie können lange Verlustserien auftreten",
     "Ist es nicht, eine gute Strategie hat kein Risiko",
     "Weil gute Strategien nie verlieren",
     "Weil es nur für schlechte Strategien relevant ist"
    ],
    "e": "Auch eine gute Strategie kann lange Verlustserien haben, die ein zu aggressiver Einsatz katastrophal machen kann."
   },
   {
    "q": "Was senkt das Ruinrisiko am wirksamsten?",
    "o": [
     "Maximale Einsatzgröße bei jedem Trade",
     "Mehrere Positionen gleichzeitig zu eröffnen",
     "Das Risikomanagement zu ignorieren",
     "Geringe, disziplinierte Risikonahme"
    ],
    "e": "Geringe, disziplinierte Risikonahme pro Trade ist der wirksamste Weg, das Ruinrisiko zu senken."
   }
  ]
 }
});

// ---- Teil 2: Lektionen 85–168 ----
Object.assign(window.LESSONS_DE, {
 "85": {
  "t": "Grundlagen des Hedgings im Daytrading",
  "s": "Wenn du Risiko mit einer Gegenposition senkst",
  "cards": [
   {
    "t": "Was ist Hedging?",
    "b": "<p><strong style=\"color:#FF3D5A\">Hedging</strong> (Absicherung) bedeutet, das Risiko einer bestehenden Position mit einer ANDEREN, gegenläufigen oder korrelierten Position zu senken — Ziel ist nicht Gewinnmaximierung, sondern Risikodämpfung.</p>"
   },
   {
    "t": "Ein einfaches Daytrading-Beispiel",
    "b": "<p>Hast du eine Long-Position in einer Tech-Aktie und befürchtest einen kurzfristigen Marktrückgang, <strong style=\"color:#FF3D5A\">kannst du eine kleinere Short-Position auf einen Tech-Index eröffnen</strong> — das gleicht dein Risiko teilweise aus, falls der Sektor fällt.</p>"
   },
   {
    "t": "Warum ist Hedging nicht kostenlos?",
    "b": "<p>Hedging <strong style=\"color:#FF3D5A\">verringert auch den möglichen Gewinn</strong>, nicht nur den Verlust — läuft deine ursprüngliche Position gut, „knabbert“ der Verlust der Absicherung an diesem Gewinn.</p>"
   },
   {
    "t": "Warum ist das für die meisten Daytrader kein Hauptwerkzeug?",
    "b": "<p>Wegen des kurzen Zeitrahmens im Daytrading <strong style=\"color:#FF3D5A\">schließen die meisten Trader ihre Position lieber einfach</strong>, wenn sie besorgt sind, statt eine komplexe Zwei-Positionen-Absicherung zu pflegen — Hedging ist im längerfristigen oder institutionellen Handel verbreiteter.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Grundprinzip des Hedgings?",
    "o": [
     "Die bestehende Position für höheren Ertrag zu verdoppeln",
     "Eine Gegenposition zu eröffnen, um bestehendes Risiko zu senken",
     "Die Position für eine größere Auszahlung zu vergrößern",
     "Das Risiko in der Hoffnung auf höheren Gewinn bewusst deutlich zu erhöhen"
    ],
    "e": "Hedging bedeutet, eine Gegenposition zu eröffnen, um das Risiko des bestehenden Exposures zu senken."
   },
   {
    "q": "Warum senkt Hedging auch das Potenzial für Nettogewinn?",
    "o": [
     "Tut es nicht, es lässt den möglichen Gewinn immer unverändert",
     "Weil Hedging nur den Verlust erhöht und den Gewinn nicht berührt",
     "Die Gegenposition begrenzt neben dem Verlust auch den Gewinn",
     "Weil Hedging den Gewinn stets automatisch verdoppelt"
    ],
    "e": "Hedging begrenzt möglichen Verlust und möglichen Gewinn zugleich, weil es die Bewegung ausgleicht."
   },
   {
    "q": "Warum ist Hedging im Daytrading komplizierter als langfristig?",
    "o": [
     "Weil Daytrading jeden Einsatz von Hedging ausschließt",
     "Ist es nicht, in beiden Fällen genau gleich einfach",
     "Wegen des kurzen Zeitrahmens bleibt weniger Zeit, die Absicherung genau einzustellen",
     "Weil Hedging nur langfristigen Anlegern zur Verfügung steht"
    ],
    "e": "Wegen des kurzen Zeitrahmens im Daytrading bleibt weniger Zeit, die Absicherung genau und durchdacht einzurichten."
   },
   {
    "q": "Welche einfache Form des Hedgings kann ein Daytrader nutzen?",
    "o": [
     "Den Einsatz in derselben Richtung bewusst deutlich zu erhöhen",
     "Ausschließlich komplexe, mehrbeinige Optionsstrategien",
     "Stets ausschließlich die ganze Position sofort vollständig zu schließen",
     "Eine kleinere Position in einem korrelierten, aber gegenläufigen Instrument"
    ],
    "e": "Eine einfachere Form ist eine kleinere, ausgleichende Position in einem korrelierten, aber gegenläufigen Instrument."
   },
   {
    "q": "Warum ersetzt Hedging keine angemessene Positionsgröße?",
    "o": [
     "Hedging bringt zusätzliche Komplexität und Kosten und löst nicht jedes Risiko",
     "Doch, Hedging macht die Positionsgröße stets überflüssig",
     "Weil Hedging in jedem Fall automatisch null Risiko garantiert",
     "Weil die Positionsgröße bei abgesicherter Position nie relevant ist"
    ],
    "e": "Hedging bringt zusätzliche Komplexität und Kosten (z. B. Spread) und löst nicht jedes Risiko für sich allein."
   }
  ]
 },
 "95": {
  "t": "Umgang mit Black-Swan-Ereignissen",
  "s": "Wenn etwas völlig Unerwartetes und Extremes passiert",
  "cards": [
   {
    "t": "Was ist ein Black-Swan-Ereignis?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">Schwarzer Schwan</strong> ist ein extrem seltenes, nahezu unvorhersehbares Ereignis mit extremer Wirkung — z. B. eine unerwartete globale Krise, ein nie dagewesener Marktcrash.</p>"
   },
   {
    "t": "Warum kann man sich darauf nicht im klassischen Sinn „vorbereiten“?",
    "b": "<p>Da Black-Swan-Ereignisse per Definition <strong style=\"color:#FF3D5A\">unvorhersehbar</strong> sind, lässt sich keine konkrete Strategie zu ihrer Vorhersage bauen — Vorbereitung betrifft eher den Umgang mit den FOLGEN.</p>"
   },
   {
    "t": "Warum sind Stop-Loss und Risikomanagement der einzige echte Schutz?",
    "b": "<p>Bei einem Black-Swan-Ereignis kann nur <strong style=\"color:#FF3D5A\">strenges, vorab eingestelltes Risikomanagement</strong> (kleine Positionsgröße, Stop-Loss, geringer Hebel) deinen Schaden tatsächlich begrenzen — keine Analyse sagt solche Ereignisse genau voraus.</p>"
   },
   {
    "t": "Warum ist übermäßiger Hebel gerade dann gefährlich?",
    "b": "<p>Bei einem Black-Swan-Ereignis kann sich der Markt <strong style=\"color:#FF3D5A\">extrem schnell und extrem stark</strong> bewegen — mit hohem Hebel kann das leicht zum Verlust des gesamten Kapitals und in manchen Fällen sogar zu einem negativen Kontostand führen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Black-Swan-Ereignis?",
    "o": [
     "Regelmäßige, gründliche Durchsicht des täglichen Wirtschaftskalenders",
     "Tägliche Überprüfung der Risikomanagement-Regeln",
     "Ein häufiges, gut vorhersehbares Ereignis",
     "Ein extrem seltenes, unvorhersehbares Ereignis mit extremer Wirkung"
    ],
    "e": "Ein Schwarzer Schwan ist ein extrem seltenes, nahezu unvorhersehbares Ereignis mit extremer Marktwirkung."
   },
   {
    "q": "Warum lässt sich keine Strategie zu ihrer Vorhersage bauen?",
    "o": [
     "Weil sie nur theoretische Begriffe sind",
     "Per Definition sind sie unvorhersehbar",
     "Doch, sie lassen sich genau vorhersagen",
     "Weil sie nie eintreten"
    ],
    "e": "Black-Swan-Ereignisse sind per Definition unvorhersehbar, daher lässt sich keine Strategie auf ihre Vorhersage bauen."
   },
   {
    "q": "Was ist der einzige echte Schutz gegen Black-Swan-Ereignisse?",
    "o": [
     "Es gibt gar keinen Schutz",
     "Maximaler Hebel",
     "Die Zukunft genau vorherzusagen",
     "Strenges Risikomanagement (kleine Position, Stop-Loss)"
    ],
    "e": "Strenges, vorab eingestelltes Risikomanagement ist der einzige echte Schutz, da das Ereignis selbst nicht vorhersehbar ist."
   },
   {
    "q": "Warum ist hoher Hebel in solchen Momenten gefährlich?",
    "o": [
     "Der Markt kann sich extrem bewegen, was zum Verlust des ganzen Kapitals führen kann",
     "Der Hebel sinkt in solchen Momenten automatisch",
     "Hebel bietet immer Schutz",
     "Weil der Hebel in solchen Momenten automatisch auf null fällt"
    ],
    "e": "Bei einem Black-Swan-Ereignis kann sich der Markt extrem bewegen; mit hohem Hebel kann das katastrophal sein."
   },
   {
    "q": "Was ist die wichtigste Lehre zu Black-Swan-Ereignissen?",
    "o": [
     "Risikomanagement zählt, auch wenn das Ereignis nicht vorhersehbar ist",
     "Schwarze Schwäne betreffen Daytrader nie",
     "Man muss immer mit maximalem Hebel handeln",
     "Risikomanagement ist nie nötig"
    ],
    "e": "Strenges Risikomanagement ist unerlässlich, auch wenn das konkrete Ereignis nicht vorhersehbar ist."
   }
  ]
 },
 "96": {
  "t": "Hebelstufen nach Anlageklasse",
  "s": "Warum ein Devisenpaar und eine Aktie unterschiedlichen Maximalhebel bekommen",
  "cards": [
   {
    "t": "Warum unterscheiden sich die Maximalhebel je nach Instrument?",
    "b": "<p>Aufsichtsbehörden und Broker legen den maximal erlaubten Hebel <strong style=\"color:#FF3D5A\">anhand der historischen Volatilität</strong> fest — ein stabileres, weniger volatiles Instrument (z. B. ein Hauptwährungspaar) kann höheren Hebel bekommen als ein volatileres (z. B. eine Kryptowährung).</p>"
   },
   {
    "t": "Forex hat typischerweise höheren Hebel",
    "b": "<p><strong style=\"color:#FF3D5A\">Hauptwährungspaare</strong> (z. B. EUR/USD) bekamen wegen ihrer relativ geringen Tagesvolatilität in vielen Rechtsordnungen traditionell höheren Hebel als andere Anlageklassen.</p>"
   },
   {
    "t": "Kryptowährungen haben (auf regulierten Plattformen) typischerweise geringeren erlaubten Hebel",
    "b": "<p>Wegen der <strong style=\"color:#FF3D5A\">höheren natürlichen Volatilität</strong> von Kryptowährungen erlauben viele regulierte Plattformen dort einen geringeren Maximalhebel als bei klassischen Währungspaaren.</p>"
   },
   {
    "t": "Warum sollte man das im eigenen Risikomanagement berücksichtigen?",
    "b": "<p>Nur weil eine Plattform <strong style=\"color:#FF3D5A\">hohen Hebel erlaubt</strong>, musst du ihn nicht nutzen — entscheide über deinen tatsächlichen Hebel nach deiner eigenen Risikotoleranz, nicht nach dem Maximum der Plattform.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum kann sich der Maximalhebel je nach Anlageklasse unterscheiden?",
    "o": [
     "Kann er nicht, für jedes Instrument gilt genau dasselbe Maximum",
     "Weil der Broker ihn überall zufällig und willkürlich festlegt",
     "Aufsichtsbehörden legen die Grenze nach der Volatilität des Instruments fest",
     "Weil Hebelgrenzen überhaupt nur am Devisenmarkt existieren"
    ],
    "e": "Aufsichtsbehörden legen den maximal erlaubten Hebel oft nach der typischen Volatilität des Instruments fest."
   },
   {
    "q": "Warum kann Forex typischerweise höheren Hebel bekommen als Aktien?",
    "o": [
     "Weil Forex stets als völlig risikolose Anlageklasse gilt",
     "Weil Aktienkurse eingefroren sind und nie schwanken",
     "Devisenpaare bewegen sich typischerweise mit geringerer Tagesvolatilität",
     "Weil das Gesetz die Broker in jeder Rechtsordnung gleich dazu verpflichtet"
    ],
    "e": "Devisenpaare bewegen sich typischerweise mit geringerer Tagesvolatilität als viele Aktien, was höheren Hebel erlauben kann."
   },
   {
    "q": "Warum ist hoher Hebel bei einem volatilen Instrument riskant?",
    "o": [
     "Weil Volatilität nie mit dem Hebelrisiko zusammenhängt",
     "Ist er nicht, unabhängig von der Volatilität stets sicher",
     "Weil hoher Hebel das tatsächliche Risiko stets senkt",
     "Ein kleiner Ausschlag eines volatilen Instruments kann einen Großteil der Margin vernichten"
    ],
    "e": "Mit hohem Hebel kann eine kleine Bewegung eines volatilen Instruments einen unverhältnismäßig großen Verlust gegenüber dem eingesetzten Kapital verursachen."
   },
   {
    "q": "Warum lohnt es sich, in der Praxis unter dem regulierten Maximum zu bleiben?",
    "o": [
     "Lohnt sich nicht, man muss immer den maximal erlaubten Hebel nutzen",
     "Weil Aufsichtsbehörden in jedem Fall eine zu niedrige Grenze setzen",
     "Weil maximaler Hebel stets Gewinn garantiert",
     "Das regulierte Maximum heißt nicht, dass es immer eine kluge Wahl ist"
    ],
    "e": "Das regulierte Maximum ist nur eine Obergrenze; sie voll auszuschöpfen, ist nicht immer klug."
   },
   {
    "q": "Warum ist es wichtig, die Hebelregeln des eigenen Brokers zu prüfen?",
    "o": [
     "Je nach Anlageklasse und Rechtsordnung können andere Regeln gelten",
     "Es ist egal, jeder Broker wendet genau dieselben Regeln an",
     "Weil der Broker stets automatisch den niedrigsten Hebel anwendet",
     "Weil der Hebel das tatsächliche Risiko in keinem Fall beeinflusst"
    ],
    "e": "Hebelregeln können je nach Anlageklasse und Rechtsordnung erheblich abweichen, daher lohnt sich die Prüfung."
   }
  ]
 },
 "101": {
  "t": "Chance-Risiko in der Praxis: ein Live-Beispiel",
  "s": "Wir gehen eine echte Situation Schritt für Schritt durch",
  "cards": [
   {
    "t": "Die Ausgangslage",
    "b": "<p>Angenommen, eine Aktie steht bei 50 $, bei 48 $ liegt eine nahe Unterstützung (dort setzt du den Stop-Loss), und bei 56 $ ein früherer Widerstand (dort peilst du den Take-Profit an). <strong style=\"color:#FF3D5A\">Rechnen wir, ob sich dieser Trade lohnt.</strong></p>"
   },
   {
    "t": "Risiko und Ertrag berechnen",
    "b": "<p>Risiko pro Einheit: 50 $ − 48 $ = <strong style=\"color:#FF3D5A\">2 $</strong>. Ertrag pro Einheit: 56 $ − 50 $ = <strong style=\"color:#FF3D5A\">6 $</strong>. Chance-Risiko-Verhältnis: 6 $ ÷ 2 $ = <strong style=\"color:#FF3D5A\">1:3</strong> — ein ausgezeichnetes Verhältnis.</p>"
   },
   {
    "t": "Die Positionsgröße hinzufügen",
    "b": "<p>Ist dein Konto 10.000 $ groß und befolgst du die 1-%-Regel, <strong style=\"color:#FF3D5A\">kannst du bei diesem Trade höchstens 100 $ riskieren</strong>. Da das Risiko pro Einheit 2 $ beträgt, heißt das 100 $ ÷ 2 $ = <strong style=\"color:#FF3D5A\">50 Einheiten</strong>.</p>"
   },
   {
    "t": "Das Gesamtbild",
    "b": "<p>Mit 50 Einheiten: Löst der Stop-Loss aus, <strong style=\"color:#FF3D5A\">verlierst du 100 $ (1 % des Kapitals)</strong>; wird der Take-Profit erreicht, <strong style=\"color:#FF3D5A\">gewinnst du 300 $ (3 % des Kapitals)</strong> — genau diese Art mathematisch fundierter Entscheidung lohnt sich vor jedem Trade.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wie hoch ist das Risiko pro Einheit im Beispiel (Einstieg 50 $, Stop 46 $)?",
    "o": [
     "10 $",
     "2 $",
     "5 $",
     "4 $"
    ],
    "e": "Das Risiko pro Einheit ist die Differenz zwischen Einstiegskurs und Stop: 50 $ − 46 $ = 4 $."
   },
   {
    "q": "Wie hoch ist der Ertrag pro Einheit im Beispiel (Einstieg 50 $, Ziel 56 $)?",
    "o": [
     "12 $",
     "3 $",
     "7 $",
     "6 $"
    ],
    "e": "Der Ertrag pro Einheit ist die Differenz zwischen Kursziel und Einstieg: 56 $ − 50 $ = 6 $."
   },
   {
    "q": "Wie hoch ist das Chance-Risiko-Verhältnis in diesem konkreten Beispiel?",
    "o": [
     "1:1,5",
     "1:4",
     "1:8",
     "1:1"
    ],
    "e": "Das Chance-Risiko-Verhältnis: 6 $ (Ertrag) ÷ 4 $ (Risiko) = 1:1,5."
   },
   {
    "q": "Warum ist das Üben mit konkreten Zahlen wichtig?",
    "o": [
     "Konkretes Rechnen hilft, schnelle Echtzeitentscheidungen zu üben",
     "Weil konkrete Zahlen stets etwas anderes bedeuten als die Theorie",
     "Weil nur der Broker dieses Verhältnis genau berechnen kann",
     "Ist es nicht, das theoretische Verständnis reicht allein"
    ],
    "e": "Üben mit konkreten Zahlen hilft, schnelle Echtzeitentscheidungen während des Tradings einzuüben."
   },
   {
    "q": "Was tun, wenn das Verhältnis unter der eigenen Mindestschwelle liegt?",
    "o": [
     "Den Trade meiden oder die Niveaus anpassen",
     "Den Stop-Loss in diesem Fall ganz weglassen",
     "Die Positionsgröße zum Ausgleich deutlich erhöhen",
     "Immer einsteigen, völlig unabhängig vom Verhältnis"
    ],
    "e": "Liegt das Verhältnis unter dem eigenen akzeptierten Minimum, lohnt es sich, den Trade zu meiden oder die Ein-/Ausstiegsniveaus anzupassen."
   }
  ]
 },
 "111": {
  "t": "Der garantierte Stop-Loss",
  "s": "Der Stop-Typ, der den Kurs auch unter extremen Marktbedingungen hält",
  "cards": [
   {
    "t": "Was ist ein garantierter Stop-Loss?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">garantierter Stop-Loss (GSL)</strong> ist eine Premiumleistung mancher Broker — sie versprechen, dass der Stop genau zum festgelegten Kurs ausgeführt wird, UNABHÄNGIG von Kurslücken oder extremem Slippage.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom klassischen Stop-Loss?",
    "b": "<p>Ein klassischer Stop-Loss <strong style=\"color:#FF3D5A\">garantiert bei extremen Marktbewegungen (Gap, plötzlicher Absturz) nicht den genauen Kurs</strong> — der GSL schützt genau davor, gegen eine Zusatzgebühr.</p>"
   },
   {
    "t": "Warum kostet dieser Schutz extra?",
    "b": "<p>Der Broker <strong style=\"color:#FF3D5A\">übernimmt hinter dem garantierten Stop selbst das Slippage-Risiko</strong> — daher kostet diese Leistung typischerweise einen Aufschlag (breiterer Spread oder separate Gebühr).</p>"
   },
   {
    "t": "Wann lohnt es sich, ihn in Betracht zu ziehen?",
    "b": "<p>Ein GSL kann besonders bei <strong style=\"color:#FF3D5A\">volatilen Instrumenten oder beim Handel um wichtige Nachrichten</strong> nützlich sein, wo das Slippage-Risiko eines klassischen Stop-Loss deutlich höher ist als sonst.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein garantierter Stop-Loss?",
    "o": [
     "Ein Stop-Typ, der die Ausführung zum angegebenen Kurs auch über eine Lücke hinweg garantiert",
     "Eine Art Take-Profit-Order, die immer den besten Kurs garantiert",
     "Ein Stop, den der Broker jederzeit entfernen kann",
     "Ein Stop, den der Broker nach Belieben verschieben darf"
    ],
    "e": "Ein garantierter Stop-Loss ist ein Stop-Typ, der die Ausführung zum angegebenen Kurs auch bei einer Kurslücke garantiert."
   },
   {
    "q": "Warum ist ein garantierter Stop-Loss typischerweise teurer?",
    "o": [
     "Weil ein garantierter Stop nie ausgeführt wird und daher keine echten Kosten hat",
     "Der Broker kann für die Garantie eine Zusatzgebühr verlangen",
     "Weil ein garantierter Stop für den Broker stets geringeres Risiko bedeutet",
     "Er ist nicht teurer, er kostet immer genau so viel wie ein einfacher Stop"
    ],
    "e": "Ein garantierter Stop-Loss ist typischerweise teurer, weil der Broker für die Garantie eine Zusatzgebühr verlangen kann."
   },
   {
    "q": "Wann kann ein garantierter Stop besonders nützlich sein?",
    "o": [
     "Nur wenn der Markt an dem Tag offiziell geschlossen ist",
     "Bei extremer Volatilität oder um Nachrichten, wenn Gap-Risiko besteht",
     "Nur bei extrem kleiner Positionsgröße, sonst nicht",
     "Nie, er bedeutet stets nur unnötige Zusatzkosten"
    ],
    "e": "Ein garantierter Stop kann bei extremer Volatilität oder um wichtige Nachrichten besonders nützlich sein, wenn das Risiko einer Kurslücke besteht."
   },
   {
    "q": "Worin unterscheidet er sich beim Slippage vom klassischen Stop-Loss?",
    "o": [
     "Der garantierte Stop beseitigt das Slippage-Risiko gegenüber dem klassischen",
     "Der garantierte Stop trägt stets größeres Slippage-Risiko",
     "Kein wesentlicher Unterschied, beide tragen genau dasselbe Slippage-Risiko",
     "Der klassische Stop ist stets genauer als die garantierte Version"
    ],
    "e": "Ein garantierter Stop-Loss beseitigt das Slippage-Risiko, während ein klassischer Stop beim Auslösen zur Market-Order wird und Slippage ausgesetzt ist."
   },
   {
    "q": "Warum ist er nicht bei jedem Broker und jedem Instrument verfügbar?",
    "o": [
     "Die Garantie bedeutet für den Broker zusätzliches Risiko und Kosten",
     "Er ist überall verfügbar, jeder Broker bietet ihn für jedes Instrument",
     "Weil ein garantierter Stop bei keinem Instrument technisch möglich ist",
     "Weil das Gesetz diese Leistung in den meisten Rechtsordnungen verbietet"
    ],
    "e": "Die Garantie bedeutet für den Broker zusätzliches Risiko und Kosten, daher ist sie nicht bei jedem Instrument und Broker verfügbar."
   }
  ]
 },
 "112": {
  "t": "Beta — Messung der Marktsensitivität",
  "s": "Wie stark sich ein Instrument im Verhältnis zum Gesamtmarkt bewegt",
  "cards": [
   {
    "t": "Was ist Beta?",
    "b": "<p><strong style=\"color:#FF3D5A\">Beta</strong> misst, wie empfindlich der Kurs eines Instruments auf die Bewegung des Gesamtmarkts (z. B. eines großen Index) reagiert — ein Beta von 1,0 bedeutet, dass sich das Instrument im Schnitt mit dem Markt bewegt.</p>"
   },
   {
    "t": "Was bedeutet ein hohes Beta (>1)?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">Beta über 1</strong> bedeutet, dass sich das Instrument STÄRKER bewegt als der Markt — steigt der Markt um 1 %, kann sich ein Instrument mit Beta 2 im Schnitt um 2 % bewegen.</p>"
   },
   {
    "t": "Was bedeutet ein niedriges Beta (<1)?",
    "b": "<p>Ein <strong style=\"color:#FF3D5A\">Beta unter 1</strong> bedeutet, dass sich das Instrument WENIGER bewegt als der Markt — es reagiert weniger empfindlich auf die Bewegung des Gesamtmarkts.</p>"
   },
   {
    "t": "Warum ist das für Daytrader relevant?",
    "b": "<p>Instrumente mit hohem Beta bieten <strong style=\"color:#FF3D5A\">größeres tägliches Bewegungspotenzial</strong> (mehr Chancen, aber auch mehr Risiko), solche mit niedrigem Beta sind stabiler, bieten aber weniger kurzfristige Gelegenheiten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst Beta?",
    "o": [
     "Die Dividendenrendite eines Instruments",
     "Die Kursempfindlichkeit eines Instruments gegenüber der Bewegung des Gesamtmarkts",
     "Die tägliche Kursspanne des Instruments",
     "Das tägliche Handelsvolumen"
    ],
    "e": "Beta misst die Kursempfindlichkeit eines Instruments gegenüber der Bewegung des Gesamtmarkts (z. B. eines Index)."
   },
   {
    "q": "Was bedeutet ein Beta größer als 1?",
    "o": [
     "Das Instrument ist stets weniger volatil als der Gesamtmarkt",
     "Das Instrument bewegt sich in keinem Fall mit dem Markt",
     "Das Instrument ist volatiler als der Gesamtmarkt",
     "Das Instrument bewegt sich genau eins zu eins wie der Markt"
    ],
    "e": "Ein Beta größer als 1 bedeutet, dass das Instrument volatiler ist und sich stärker bewegt als der Gesamtmarkt."
   },
   {
    "q": "Was bedeutet ein Beta kleiner als 1?",
    "o": [
     "Das Instrument ist weniger volatil als der Gesamtmarkt",
     "Das Instrument bewegt sich nie und bleibt auf völlig festem Kurs",
     "Das Instrument ist ausnahmslos immer volatiler als der Markt",
     "Das Instrument bewegt sich stets gegen den Markt"
    ],
    "e": "Ein Beta kleiner als 1 bedeutet, dass das Instrument weniger volatil ist und sich schwächer bewegt als der Gesamtmarkt."
   },
   {
    "q": "Warum ist das Wissen um Beta bei der Positionsgröße nützlich?",
    "o": [
     "Weil Beta ausschließlich zur Bestimmung der Brokerprovision dient",
     "Es ist egal, Beta beeinflusst die Positionsgröße nie",
     "Weil Beta stets automatisch gleiches Risiko garantiert",
     "Es hilft, das echte Risiko zwischen Instrumenten unterschiedlicher Volatilität auszugleichen"
    ],
    "e": "Das Wissen um Beta hilft, das echte Risiko-Exposure zwischen Instrumenten unterschiedlicher Volatilität auszugleichen."
   },
   {
    "q": "Warum ist Beta kein perfektes oder festes Maß?",
    "o": [
     "Es ist perfekt und fest, es ändert sich unter keinen Umständen",
     "Weil Beta sich stets sofort, in Echtzeit, jede Minute aktualisiert",
     "Weil Beta nur Theorie ist und praktisch nie berechnet werden kann",
     "Es beruht auf historischen Daten, die sich ändern können, ohne Garantie für die Zukunft"
    ],
    "e": "Beta ist eine Schätzung auf Basis historischer Daten, die sich ändern kann und kein garantiertes Maß künftigen Verhaltens ist."
   }
  ]
 },
 "123": {
  "t": "Das Konzept der Stop-Loss-Jagd",
  "s": "Wenn andere genau dein Stop-Niveau ins Visier nehmen",
  "cards": [
   {
    "t": "Was ist Stop-Loss-Jagd?",
    "b": "<p><strong style=\"color:#FF3D5A\">Stop-Loss-Jagd</strong> (Stop Hunting) ist das Phänomen bzw. die Theorie, dass größere Marktteilnehmer den Kurs bewusst zu einem Niveau bewegen, an dem bekanntermaßen viele Stop-Loss-Orders liegen, um sie auszulösen.</p>"
   },
   {
    "t": "Warum ballen sich Stop-Loss-Orders an bestimmten Niveaus?",
    "b": "<p>Viele Trader setzen ihren Stop an <strong style=\"color:#FF3D5A\">dieselben „runden“ oder technisch offensichtlichen Niveaus</strong> (z. B. knapp unter eine gut sichtbare Unterstützung) — das erzeugt eine vorhersehbare Ballung.</p>"
   },
   {
    "t": "Warum ist dieses Phänomen umstritten?",
    "b": "<p>Obwohl viele Trader an Stop-Loss-Jagd glauben, <strong style=\"color:#FF3D5A\">ist objektiv schwer zu beweisen</strong>, ob eine Bewegung eine bewusste „Jagd“ war oder nur das Ergebnis normaler Marktvolatilität.</p>"
   },
   {
    "t": "Wie kann man sich schützen, egal ob man daran glaubt?",
    "b": "<p>Ob es das Phänomen gibt oder nicht, der Schutz ist derselbe: <strong style=\"color:#FF3D5A\">Setz deinen Stop nicht auf das offensichtliche, „runde“ Niveau</strong> — platziere ihn etwas weiter entfernt, an einem weniger offensichtlichen, aber technisch begründeten Punkt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Stop-Loss-Jagd?",
    "o": [
     "Das Phänomen, dass Stops in Wahrheit nie auslösen",
     "Ein Ordertyp, der stets die Ausführung garantiert",
     "Die Berechnungsmethode der täglichen Gesamtprovision des Brokers",
     "Die Theorie, dass große Akteure den Kurs zu Niveaus mit vielen Stops bewegen"
    ],
    "e": "Nach der Theorie der Stop-Loss-Jagd bewegen große Akteure den Kurs womöglich zum Niveau gebündelter Stops."
   },
   {
    "q": "Warum ballen sich Stops an bestimmten Niveaus?",
    "o": [
     "Weil es für jedes Instrument nur ein einziges richtiges Stop-Niveau gibt",
     "Zufällig, dahinter steckt nie eine Logik",
     "Viele Trader setzen ihren Stop an dieselben offensichtlichen Niveaus",
     "Weil der Broker jeden Trader dazu zwingt"
    ],
    "e": "Viele Trader setzen ihren Stop an ähnliche, technisch offensichtliche Niveaus, was eine Ballung erzeugt."
   },
   {
    "q": "Warum ist die Stop-Loss-Jagd umstritten?",
    "o": [
     "Weil sie in Wirklichkeit nie vorkommt, nur ein theoretischer Begriff",
     "Weil sie nur ein theoretischer Begriff ist, über den niemand spricht",
     "Es ist schwer zu beweisen, ob eine Bewegung eine bewusste Jagd war",
     "Sie ist nicht umstritten, alle sind sich einig, dass es sie gibt"
    ],
    "e": "Objektiv ist schwer zu beweisen, ob eine bestimmte Bewegung eine bewusste Stop-Jagd war."
   },
   {
    "q": "Wie schützt man sich, egal ob man daran glaubt?",
    "o": [
     "Indem man bei keiner Position einen Stop-Loss nutzt",
     "Indem man das Konzept des Stop-Loss vollständig und dauerhaft ablehnt",
     "Indem man den Stop nicht aufs offensichtliche Niveau, sondern etwas weiter weg setzt",
     "Indem man den Stop immer auf das höchstmögliche Niveau setzt"
    ],
    "e": "Der Schutz besteht in strategischer Stop-Platzierung: nicht am offensichtlichen Niveau, sondern etwas weiter entfernt."
   },
   {
    "q": "Welche Niveaus sollte man nach dieser Logik meiden?",
    "o": [
     "Allzu offensichtliche, runde Niveaus, die viele nutzen",
     "Alle Niveaus müssen ausnahmslos gleich gemieden werden",
     "Es ist egal, wo genau der Stop liegt",
     "Technisch begründete, aber versteckte, weniger offensichtliche Niveaus"
    ],
    "e": "Es lohnt sich, allzu offensichtliche, runde Niveaus zu meiden, die auch viele andere Trader nutzen."
   }
  ]
 },
 "124": {
  "t": "Beständigkeit vs. „Home Run“-Mentalität",
  "s": "Warum viele kleine Gewinne besser sind als ein riesiger, seltener Treffer",
  "cards": [
   {
    "t": "Was ist die „Home Run“-Mentalität?",
    "b": "<p>Die <strong style=\"color:#FF3D5A\">„Home Run“-Mentalität</strong> beschreibt einen Trader, der einem einzigen, riesigen, lebensverändernden Gewinn nachjagt — mit großen Einsätzen und auf seltene Gelegenheiten mit extremem Risiko wartend.</p>"
   },
   {
    "t": "Warum ist dieser Ansatz verlockend und doch gefährlich?",
    "b": "<p>Obwohl ein „Home Run“-Trade eine <strong style=\"color:#FF3D5A\">aufregende, reizvolle Vorstellung</strong> ist, führen die nötige große Einsatzgröße und das Risiko statistisch weit eher zum Kapitalverlust als zu einem großen Gewinn.</p>"
   },
   {
    "t": "Warum ist Beständigkeit langfristig besser?",
    "b": "<p><strong style=\"color:#FF3D5A\">Beständige, kleine, aber regelmäßige Gewinne</strong> — gepaart mit gutem Risikomanagement — bauen dank Zinseszinseffekt langfristig viel verlässlicher Kapital auf als seltene, hochriskante „Schüsse“.</p>"
   },
   {
    "t": "Was ist der psychologische Reiz der Home-Run-Mentalität?",
    "b": "<p>Der Wunsch nach schnellem, großem Gewinn entspringt oft <strong style=\"color:#FF3D5A\">Ungeduld und unrealistischen Erwartungen</strong> — echter, nachhaltiger Trading-Erfolg ist typischerweise ein langsamer, schrittweiser Prozess, kein einzelner Glücksmoment.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die „Home Run“-Mentalität?",
    "o": [
     "Einem einzigen riesigen, lebensverändernden Gewinn mit großem Risiko nachzujagen",
     "Das Risikomanagement in jeder Lage streng und beständig zu befolgen",
     "Der offizielle, etablierte Fachbegriff für das tägliche Verlustlimit",
     "Jeden Tag viele kleine, beständige Gewinne anzustreben"
    ],
    "e": "Die „Home Run“-Mentalität beschreibt einen Trader, der mit großen Einsätzen und extremem Risiko einem einzigen riesigen Gewinn nachjagt."
   },
   {
    "q": "Warum ist die Home-Run-Mentalität statistisch gefährlich?",
    "o": [
     "Weil sie das Risiko jedes Mal automatisch senkt",
     "Ist sie nicht, sie ist immer die wirksamste Strategie",
     "Weil sie ausnahmslos jedes Mal Erfolg garantiert",
     "Die nötige große Einsatzgröße und das Risiko führen weit eher zum Kapitalverlust"
    ],
    "e": "Die von der Home-Run-Mentalität verlangte große Einsatzgröße und das Risiko führen weit eher zum Kapitalverlust."
   },
   {
    "q": "Warum ist der beständige Ansatz langfristig besser?",
    "o": [
     "Weil die Home-Run-Mentalität stets schnellere, risikolose Ergebnisse bringt",
     "Ist er nicht, er bringt immer langsamere und schlechtere Ergebnisse",
     "Weil Beständigkeit unter keinen Umständen zu echtem Gewinn führt",
     "Kleine, regelmäßige Gewinne bauen durch Zinseszins verlässlicher Kapital auf"
    ],
    "e": "Beständige, kleine, aber regelmäßige Gewinne bauen mit gutem Risikomanagement langfristig verlässlicher Kapital auf."
   },
   {
    "q": "Woraus entspringt der psychologische Reiz der Home-Run-Mentalität oft?",
    "o": [
     "Stets aus objektiver, datenbasierter Analyse nach sorgfältiger Abwägung",
     "Aus Ungeduld und unrealistischen Erwartungen",
     "Aus gründlicher, tiefer Kenntnis des Risikomanagements",
     "Aus stets genauer Berechnung statistischer Wahrscheinlichkeiten"
    ],
    "e": "Der Wunsch nach schnellem, großem Gewinn entspringt oft Ungeduld und unrealistischen Erwartungen, nicht rationaler Analyse."
   },
   {
    "q": "Was kennzeichnet echten, nachhaltigen Trading-Erfolg?",
    "o": [
     "Ein langsamer, schrittweiser Prozess mit beständigem Risikomanagement",
     "Ein einziger Glücksmoment mit großem Gewinn, der alles für immer löst",
     "Das Risikomanagement bei jeder Entscheidung völlig zu ignorieren",
     "Stets sofortige, schnelle Bereicherung in jedem Fall"
    ],
    "e": "Echter, nachhaltiger Trading-Erfolg ist typischerweise das Ergebnis eines langsamen, schrittweisen Prozesses, kein einzelner Glücksmoment."
   }
  ]
 },
 "134": {
  "t": "Das Konzept des Value at Risk (VaR)",
  "s": "Eine Zahl, die deinen möglichen Verlust schätzt",
  "cards": [
   {
    "t": "Was ist Value at Risk (VaR)?",
    "b": "<p><strong style=\"color:#FF3D5A\">Value at Risk (VaR)</strong> ist eine statistische Schätzung, WIE GROSS der maximal erwartete Verlust eines Portfolios über einen bestimmten Zeitraum bei einem bestimmten Konfidenzniveau (z. B. 95 %) ist.</p>"
   },
   {
    "t": "Ein einfaches Beispiel zur Deutung von VaR",
    "b": "<p>Beträgt dein täglicher VaR (bei 95 % Konfidenz) 500 $, heißt das: <strong style=\"color:#FF3D5A\">Mit 95 % Wahrscheinlichkeit übersteigt dein Tagesverlust 500 $ nicht</strong> — in den restlichen 5 % kann aber ein noch größerer Verlust auftreten.</p>"
   },
   {
    "t": "Warum ist die Restwahrscheinlichkeit (der „Tail“) wichtig?",
    "b": "<p>VaR <strong style=\"color:#FF3D5A\">sagt nicht, WIE VIEL größer</strong> der Verlust im seltenen Fall sein kann, in dem er das geschätzte Niveau übersteigt — das ist das „Tail-Risiko“, das VaR allein nicht abdeckt.</p>"
   },
   {
    "t": "Warum ist das Konzept für Daytrader trotzdem nützlich?",
    "b": "<p>Auch wenn du VaR nicht täglich formal berechnest, ist die <strong style=\"color:#FF3D5A\">Denkweise</strong> dahinter — „welchen Verlust sollte ich realistisch erwarten, und was, wenn etwas noch Schlimmeres passiert?“ — eine nützliche Art, über Risikomanagement nachzudenken.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Value at Risk (VaR)?",
    "o": [
     "Die Bezeichnung für den durchschnittlichen Tagesgewinn",
     "Eine statistische Schätzung des maximal erwarteten Verlusts",
     "Die Mindesteinsatzgröße des Brokers",
     "Eine behördliche Obergrenze für die Zahl täglicher Trades"
    ],
    "e": "VaR ist eine statistische Schätzung, wie groß der maximal erwartete Verlust bei einem bestimmten Konfidenzniveau ist."
   },
   {
    "q": "Was bedeutet ein täglicher VaR von 500 $ bei 95 %?",
    "o": [
     "Mit 95 % Wahrscheinlichkeit übersteigt der Verlust 500 $ nicht",
     "Du verlierst garantiert 500 $",
     "Du machst immer 500 $ Gewinn",
     "Der Broker zahlt dir 500 $"
    ],
    "e": "Ein VaR von 500 $ bedeutet, dass der Tagesverlust mit 95 % Wahrscheinlichkeit diesen Betrag nicht übersteigt."
   },
   {
    "q": "Was deckt VaR allein nicht ab?",
    "o": [
     "Den noch größeren Verlust, der im seltenen Fall eintritt",
     "Das Konfidenzniveau",
     "Die Wahrscheinlichkeit des Verlusts",
     "Den durchschnittlichen Tagesgewinn"
    ],
    "e": "VaR sagt nicht, wie viel größer der Verlust im seltenen Fall sein kann, in dem er das geschätzte Niveau übersteigt."
   },
   {
    "q": "Was ist Tail-Risiko?",
    "o": [
     "Die Zahl täglicher Trades",
     "Das häufigste, erwartete Ergebnis",
     "Der feste Abstand zwischen Stop-Loss und Einstiegskurs",
     "Der den VaR übersteigende Verlust in einem seltenen, extremen Fall"
    ],
    "e": "Tail-Risiko ist das Risiko eines noch größeren Verlusts als VaR in einem seltenen, extremen Fall."
   },
   {
    "q": "Warum ist die Denkweise hinter VaR auch ohne formale Berechnung nützlich?",
    "o": [
     "Weil sie nur für Institutionen nützlich ist",
     "Sie hat keinerlei Nutzen",
     "Weil sie die genaue Zukunft garantiert",
     "Sie hilft, den erwarteten Verlust und schlimmere Szenarien zu durchdenken"
    ],
    "e": "Die Denkweise hinter VaR hilft, auch ohne formale Berechnung den erwarteten Verlust und schlimmere Szenarien zu durchdenken."
   }
  ]
 },
 "135": {
  "t": "Notfallplan — wenn die Plattform ausfällt",
  "s": "Was tun, wenn du in einer offenen Position bist und die Technik versagt",
  "cards": [
   {
    "t": "Warum dafür einen eigenen Plan machen?",
    "b": "<p>Technische Probleme — <strong style=\"color:#FF3D5A\">Internetausfall, Plattformabsturz, Stromausfall</strong> — können genau dann auftreten, wenn du sie am wenigsten brauchst, mit einer offenen Position.</p>"
   },
   {
    "t": "Warum hilft ein ständig aktiver Stop-Loss?",
    "b": "<p>Ist deine Stop-Loss-Order <strong style=\"color:#FF3D5A\">bereits auf dem Server des Brokers hinterlegt</strong> (nicht nur manuell auf deinem Bildschirm „beobachtet“), löst sie auch aus, wenn deine Internetverbindung abbricht.</p>"
   },
   {
    "t": "Warum sollte man wissen, wie man den Broker-Support erreicht?",
    "b": "<p>Friert die Hauptplattform ein, hilft es zu wissen, <strong style=\"color:#FF3D5A\">wie man den Broker schnell per Telefon oder anderem Kanal erreicht</strong>, um eine Position notfalls manuell schließen zu lassen.</p>"
   },
   {
    "t": "Warum nicht das ganze Kapital in einer riskanten Position halten — auch wegen dieses Risikos?",
    "b": "<p>Das <strong style=\"color:#FF3D5A\">Risiko eines technischen Notfalls</strong> ist ein weiteres Argument, nie das ganze Kapital in eine einzige hochriskante, gehebelte Position zu stecken — Notfallplan und Risikomanagement gehören zusammen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum ist ein Notfallplan für technische Probleme wichtig?",
    "o": [
     "Weil das Gesetz ihn ausnahmslos von jedem Trader verlangt",
     "Ist er nicht, so etwas passiert auf keiner Plattform",
     "Weil der Broker diese Probleme stets automatisch für uns löst",
     "Ein Internetausfall kann genau bei einer offenen Position passieren"
    ],
    "e": "Technische Probleme können genau dann auftreten, wenn man sie am wenigsten braucht, mit einer offenen Position."
   },
   {
    "q": "Warum hilft ein serverseitiger Stop-Loss im Notfall?",
    "o": [
     "Weil diese Funktion nur bei bestimmten Brokern existiert, nie anderswo",
     "Er hilft nicht, er ist in jedem Fall genauso riskant wie manuelles Beobachten",
     "Er löst aus, auch wenn deine Internetverbindung abbricht",
     "Weil ein serverseitiger Stop stets teurer ist als andere Lösungen"
    ],
    "e": "Eine auf dem Server des Brokers hinterlegte Stop-Loss-Order kann auch auslösen, wenn die eigene Internetverbindung abbricht."
   },
   {
    "q": "Warum sollte man die alternativen Kontaktwege des Brokers kennen?",
    "o": [
     "Weil der Broker von jedem Kunden täglichen Kontakt verlangt",
     "Weil nur so eine Kontoregistrierung im System möglich ist",
     "Es ist egal, das wird unter keinen Umständen je nötig",
     "Um ihn auch bei eingefrorener Plattform zu erreichen und manuelles Schließen zu erbitten"
    ],
    "e": "Friert die Hauptplattform ein, hilft es zu wissen, wie man den Broker schnell erreicht, um eine Position manuell zu regeln."
   },
   {
    "q": "Wie hängt der Notfallplan mit dem Risikomanagement zusammen?",
    "o": [
     "Gar nicht, es sind zwei völlig getrennte Begriffe",
     "Das Risiko eines technischen Notfalls mahnt ebenfalls, nie alles in eine Position zu stecken",
     "Nur theoretisch, in der Praxis gar nicht relevant",
     "Der Notfallplan ersetzt das Risikomanagement und macht es überflüssig"
    ],
    "e": "Das Risiko eines technischen Notfalls ist ein weiteres Argument, nie das ganze Kapital in eine einzige Position zu stecken."
   },
   {
    "q": "Was ist der wirksamste Schutz, wenn die Plattform bei offener Position einfriert?",
    "o": [
     "Ein vorab gesetzter, serverseitiger Stop-Loss und ein bekannter alternativer Kontaktweg",
     "Man kann nichts tun, man muss tatenlos warten, bis es sich löst",
     "Sofort ein neues Konto bei einem anderen Broker eröffnen, die einzige Lösung",
     "Die Position schließt sich immer von selbst, man muss nichts tun"
    ],
    "e": "Der beste Schutz ist ein vorab gesetzter, serverseitiger Stop-Loss, ergänzt durch die Kenntnis alternativer Kontaktwege zum Broker."
   }
  ]
 },
 "145": {
  "t": "Die Funding Rate — die Kosten von Perpetual Futures",
  "s": "Die versteckte, laufende Gebühr, die viele Krypto-Trader vergessen",
  "cards": [
   {
    "t": "Was ist die Funding Rate?",
    "b": "<p>Die <strong style=\"color:#FF3D5A\">Funding Rate</strong> (Finanzierungsrate) ist eine periodische (oft alle 8 Stunden fällige) Zahlung zwischen Long- und Short-Haltern an Perpetual-Futures-Märkten, die den Kurs nahe am Spotkurs hält.</p>"
   },
   {
    "t": "Wer zahlt an wen?",
    "b": "<p>Ist die Funding Rate <strong style=\"color:#FF3D5A\">positiv</strong>, zahlen Long-Halter an Short-Halter; ist sie <strong style=\"color:#FF3D5A\">negativ</strong>, umgekehrt — das hängt von der Marktstimmung ab (welche Seite dominiert).</p>"
   },
   {
    "t": "Warum ist das wichtig, wenn du nur daytradest und nicht länger hältst?",
    "b": "<p>Ist deine Position <strong style=\"color:#FF3D5A\">genau zum Funding-Abrechnungszeitpunkt offen</strong>, zahlst/erhältst du, selbst wenn du sie erst Minuten vorher eröffnet hast — es lohnt sich zu wissen, wann die nächste Abrechnung ist.</p>"
   },
   {
    "t": "Warum ist das für Swing-/Positionstrader wichtiger?",
    "b": "<p>Die Funding Rate <strong style=\"color:#FF3D5A\">kann sich über Tage/Wochen erheblich summieren</strong> bei länger gehaltenen Positionen — für Daytrader ist sie meist ein weniger relevanter Kostenfaktor, aber man sollte wissen, dass es sie gibt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Funding Rate?",
    "o": [
     "Die einmalige Registrierungsgebühr des Brokers",
     "Eine periodische Zahlung zwischen Long- und Short-Haltern an Perpetual-Märkten",
     "Ein technischer Indikator, der das tägliche Momentum genau misst",
     "Die genaue, zahlenmäßige Höhe der täglichen Kursänderung"
    ],
    "e": "Die Funding Rate ist eine periodische Zahlung zwischen Long- und Short-Haltern an Perpetual-Futures-Märkten."
   },
   {
    "q": "Was passiert bei positiver Funding Rate?",
    "o": [
     "Niemand zahlt an jemanden, das System läuft dann neutral",
     "Short-Halter zahlen stets an Long-Halter",
     "Der Broker zahlt allen, völlig unabhängig von der Positionsrichtung",
     "Long-Halter zahlen an Short-Halter"
    ],
    "e": "Bei positiver Funding Rate zahlen Long-Halter an Short-Halter."
   },
   {
    "q": "Warum sollte man den Abrechnungszeitpunkt auch als Daytrader kennen?",
    "o": [
     "Es ist egal, das betrifft Daytrader in keinem Fall",
     "Ist die Position genau zur Abrechnung offen, fällt die Zahlung trotzdem an",
     "Weil die Funding Rate nur für Swingtrader relevant ist",
     "Weil die Funding Rate beim Daytrading stets automatisch null bleibt"
    ],
    "e": "Ist die Position genau zum Funding-Abrechnungszeitpunkt offen, fällt die Zahlung/Gutschrift trotzdem an."
   },
   {
    "q": "Warum ist die Funding Rate für Swingtrader wichtiger?",
    "o": [
     "Weil Swingtrader von dieser Frage nie betroffen sind",
     "Weil Daytrader die Funding Rate in keinem Fall zahlen",
     "Sie ist nicht wichtiger, für beide Stile gleich bedeutsam",
     "Sie kann sich bei längerer Position über Tage/Wochen erheblich summieren"
    ],
    "e": "Die Funding Rate kann sich bei länger gehaltenen Positionen über Tage/Wochen erheblich summieren."
   },
   {
    "q": "Was ist der Zweck der Funding Rate am Perpetual-Futures-Markt?",
    "o": [
     "Den Gewinn des Brokers in jedem Fall bewusst deutlich zu maximieren",
     "Die Zahl der Trader am Markt bewusst zu verringern",
     "Das Tagesvolumen künstlich und bewusst laufend zu erhöhen",
     "Den Kurs nahe am Spotkurs zu halten"
    ],
    "e": "Zweck der Funding Rate ist, den Perpetual-Futures-Kurs nahe am Spotkurs des Basiswerts zu halten."
   }
  ]
 },
 "146": {
  "t": "Liquiditätsniveaus und Marktkapitalisierung",
  "s": "Warum sich ein hoch und ein niedrig kapitalisierter Wert unterschiedlich bewegen",
  "cards": [
   {
    "t": "Was ist Marktkapitalisierung?",
    "b": "<p>Die <strong style=\"color:#FF3D5A\">Marktkapitalisierung (Market Cap)</strong> zeigt den gesamten Marktwert eines Werts (Kurs × umlaufende Menge) — ein grobes Maß dafür, wie groß und „bedeutend“ der Wert am Markt ist.</p>"
   },
   {
    "t": "Warum bewegen sich niedrig kapitalisierte Werte anders?",
    "b": "<p>Bei einem <strong style=\"color:#FF3D5A\">Wert mit niedriger Marktkapitalisierung</strong> kann schon relativ wenig Kapital den Kurs deutlich bewegen — das kann höhere Volatilität, aber auch höheres Manipulationsrisiko bedeuten.</p>"
   },
   {
    "t": "Warum sind hoch kapitalisierte Werte typischerweise stabiler?",
    "b": "<p>Bei einem <strong style=\"color:#FF3D5A\">Wert mit hoher Marktkapitalisierung</strong> braucht es viel mehr Kapital, um den Kurs merklich zu bewegen — das führt typischerweise zu stabilerer, berechenbarerer Bewegung.</p>"
   },
   {
    "t": "Wie beeinflusst das deine Strategiewahl?",
    "b": "<p>Suchst du <strong style=\"color:#FF3D5A\">mehr Volatilität und Bewegungspotenzial</strong>, können kleiner kapitalisierte Werte attraktiver sein — doch das höhere Risiko (Manipulation, fehlende Liquidität) verlangt strengeres Risikomanagement.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Marktkapitalisierung?",
    "o": [
     "Das genaue, offizielle Gründungsdatum des Unternehmens",
     "Der gesamte Marktwert eines Werts, Kurs mal Menge",
     "Die einfache aufsummierte Menge des täglichen Handelsvolumens",
     "Der Dollarwert des täglichen Handelsvolumens eines Werts"
    ],
    "e": "Die Marktkapitalisierung zeigt den gesamten Marktwert eines Werts, Kurs mal umlaufende Menge."
   },
   {
    "q": "Warum bewegen sich Werte mit niedriger Marktkapitalisierung stärker?",
    "o": [
     "Tun sie nicht, sie sind immer viel stabiler",
     "Weil das Gesetz ausdrücklich stärkere Bewegung verlangt",
     "Weil ihr Volumen stets geringer ist, was Stabilität gibt",
     "Weniger Kapital kann ihren Kurs deutlich bewegen"
    ],
    "e": "Bei niedriger Marktkapitalisierung kann weniger Kapital den Kurs deutlich bewegen, was höhere Volatilität verursacht."
   },
   {
    "q": "Warum sind Werte mit hoher Marktkapitalisierung stabiler?",
    "o": [
     "Es braucht mehr Kapital, um den Kurs merklich zu bewegen",
     "Weil sie an keinem Markt aktiv gehandelt werden",
     "Sie sind nicht stabiler, stets genauso volatil",
     "Weil das Gesetz ihnen hohe Volatilität ausdrücklich verbietet"
    ],
    "e": "Bei hoher Marktkapitalisierung braucht es mehr Kapital, um den Kurs merklich zu bewegen, was Stabilität verleiht."
   },
   {
    "q": "Welches zusätzliche Risiko tragen Werte mit niedriger Marktkapitalisierung?",
    "o": [
     "Nur ein formales Risiko ohne jede praktische Wirkung",
     "Höheres Manipulationsrisiko und fehlende Liquidität",
     "Sie garantieren Anlegern stets geringere Rendite",
     "Kein zusätzliches Risiko, sie sind stets sicherer als jeder andere Wert"
    ],
    "e": "Werte mit niedriger Marktkapitalisierung können höheres Manipulationsrisiko und fehlende Liquidität mit sich bringen."
   },
   {
    "q": "Wie kann das die Strategiewahl beeinflussen?",
    "o": [
     "Man muss stets ausschließlich den höchstkapitalisierten Wert wählen",
     "Es hat nie Einfluss auf die Strategiewahl",
     "Das betrifft nur Langfristanleger, Daytrader nie",
     "Wer mehr Volatilität sucht, wählt eher kleinere Marktkapitalisierungen"
    ],
    "e": "Trader, die mehr Volatilität suchen, finden kleiner kapitalisierte Werte womöglich attraktiver."
   }
  ]
 },
 "156": {
  "t": "Aufbau einer Korrelationsmatrix",
  "s": "Wie man die Zusammenhänge mehrerer Positionen auf einen Blick sieht",
  "cards": [
   {
    "t": "Was ist eine Korrelationsmatrix?",
    "b": "<p>Eine <strong style=\"color:#FF3D5A\">Korrelationsmatrix</strong> ist eine Tabelle, die PAARWEISE zeigt, wie stark die Werte in deinem Portfolio (oder auf deiner Watchlist) miteinander korrelieren — ein einfacher Weg, versteckte Risikozusammenhänge zu prüfen.</p>"
   },
   {
    "t": "Wie liest man die Werte der Matrix?",
    "b": "<p>Der Korrelationskoeffizient liegt <strong style=\"color:#FF3D5A\">zwischen −1 und +1</strong>: +1 ist perfekter Gleichlauf, −1 perfekt gegenläufige Bewegung, und 0 bedeutet keinen Zusammenhang zwischen den Bewegungen der beiden Werte.</p>"
   },
   {
    "t": "Warum ist das bei der Berechnung der Portfolio Heat nützlich?",
    "b": "<p>Siehst du bei der früher gelernten <strong style=\"color:#FF3D5A\">Portfolio-Heat</strong>-Berechnung, dass mehrere deiner Positionen stark korrelieren (hoher positiver Koeffizient), weißt du, dass dein echtes Gesamtrisiko höher ist als die bloße Summe der Einzelrisiken.</p>"
   },
   {
    "t": "Welchen praktischen Schritt kann man aus der Matrix ableiten?",
    "b": "<p>Korrelieren zwei Werte <strong style=\"color:#FF3D5A\">stark</strong>, lohnt es sich zu überlegen, nur in einem eine Position zu halten oder in beiden kleinere — um nicht unwissentlich dasselbe Risiko zu verdoppeln.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist eine Korrelationsmatrix?",
    "o": [
     "Eine einfache Sammelliste täglicher Kursänderungen",
     "Eine Tabelle, die paarweise zeigt, wie stark Werte korrelieren",
     "Eine Tabelle zu Kurs und Volumen eines Werts",
     "Eine monatliche Sammeltabelle der Brokerprovision in Forint"
    ],
    "e": "Eine Korrelationsmatrix ist eine Tabelle, die paarweise zeigt, wie stark die Werte im Portfolio korrelieren."
   },
   {
    "q": "In welchem Bereich bewegt sich der Korrelationskoeffizient?",
    "o": [
     "Nur zwischen −100 und 0, stets negativ",
     "Zwischen −1 und +1",
     "Nur positive Zahlen, von 0 bis unendlich",
     "Zwischen 0 und 100, stets ausschließlich positiv"
    ],
    "e": "Der Korrelationskoeffizient liegt zwischen −1 und +1, wobei +1 perfekten Gleichlauf bedeutet."
   },
   {
    "q": "Warum ist die Matrix bei der Berechnung der Portfolio Heat nützlich?",
    "o": [
     "Sie zeigt, wenn Positionen stark korrelieren, was höheres echtes Risiko signalisiert",
     "Sie dient nur ästhetischen Zwecken, ohne praktischen Nutzen",
     "Zwischen beiden besteht kein Zusammenhang, völlig getrennte Begriffe",
     "Sie senkt die Portfolio Heat stets automatisch rechnerisch"
    ],
    "e": "Sie hilft, stark korrelierende Positionen zu erkennen, die ein höheres echtes Gesamtrisiko bedeuten."
   },
   {
    "q": "Was lohnt sich, wenn zwei Werte stark korrelieren?",
    "o": [
     "Alle Positionen in beiden Werten sofort und dauerhaft zu schließen",
     "Zu erwägen, nur in einem eine Position zu halten oder in beiden kleinere",
     "In beiden gleichzeitig maximale Einsätze ohne Risiko zu eröffnen",
     "Die Korrelation in jedem Fall völlig zu ignorieren"
    ],
    "e": "Bei starker Korrelation lohnt es sich, nur in einem eine Position zu halten oder in beiden kleinere Größen."
   },
   {
    "q": "Was bedeutet ein Korrelationswert nahe 0?",
    "o": [
     "Perfekt gegenläufige Bewegung der Kurse beider Werte",
     "Kein nennenswerter Zusammenhang zwischen den Bewegungen beider Werte",
     "Dass ein Wert stets zu höherem Kurs gehandelt wird als der andere",
     "Perfekter Gleichlauf der Kurse beider Werte"
    ],
    "e": "Ein Wert nahe 0 bedeutet, dass zwischen den Bewegungen der beiden Werte kein nennenswerter Zusammenhang besteht."
   }
  ]
 },
 "157": {
  "t": "Ein mehrstufiges Notstopp-System",
  "s": "Tages-, Wochen- und Monatslimits — drei Verteidigungslinien",
  "cards": [
   {
    "t": "Warum reicht das Tageslimit allein nicht?",
    "b": "<p>Das früher gelernte tägliche Verlustlimit ist wichtig, schützt dich aber <strong style=\"color:#FF3D5A\">allein nicht</strong> davor, dass sich innerhalb einer Woche oder eines Monats mehrere schlechte TAGE häufen.</p>"
   },
   {
    "t": "Wie ist das dreistufige System aufgebaut?",
    "b": "<p>Ein umfassenderer Ansatz: ein <strong style=\"color:#FF3D5A\">Tageslimit</strong> (z. B. 3 % des Kapitals), ein <strong style=\"color:#FF3D5A\">Wochenlimit</strong> (z. B. 7 % des Kapitals) und ein <strong style=\"color:#FF3D5A\">Monatslimit</strong> (z. B. 12 % des Kapitals) — wird eine Stufe erreicht, hörst du für diesen Zeitraum auf.</p>"
   },
   {
    "t": "Warum zählt das Wochen-/Monatslimit, wenn du das Tageslimit immer einhältst?",
    "b": "<p>Wenn du <strong style=\"color:#FF3D5A\">jeden Tag genau bis zum Tageslimit verlierst</strong>, über mehrere Tage, kann sich das weit über das summieren, was du pro Woche/Monat für akzeptabel hältst — das Wochen-/Monatslimit schützt vor diesem „langsamen Ausbluten“.</p>"
   },
   {
    "t": "Was passiert, wenn du ein höherstufiges Limit erreichst?",
    "b": "<p>Erreichst du dein Wochen- oder Monatslimit, lohnt es sich, <strong style=\"color:#FF3D5A\">eine längere Pause einzulegen und die Strategie objektiv zu überdenken</strong>, bevor du überhaupt wieder handelst — das ist ein ernsteres Signal als ein einfacher schlechter Tag.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum reicht das tägliche Verlustlimit allein nicht?",
    "o": [
     "Weil das Tageslimit in der Praxis in keinem Fall funktioniert",
     "Es reicht, mehr braucht es nicht, es ist immer die vollständige Lösung",
     "Weil das Tageslimit stets zu streng ist, eine unnötig einschränkende Regel",
     "Es schützt nicht vor mehreren aufeinanderfolgenden schlechten Tagen"
    ],
    "e": "Das Tageslimit allein schützt nicht davor, dass sich mehrere schlechte Tage in Folge zu einem erheblichen Verlust summieren."
   },
   {
    "q": "Aus welchen drei Stufen besteht das mehrstufige Notstopp-System?",
    "o": [
     "Nur aus einem Jahreslimit, ohne kürzeren Zeitraum",
     "Nur aus Stunden- und Minutenlimits, ohne anderen Zeitraum",
     "Aus Tages-, Wochen- und Monatslimit",
     "Nur aus einer Tagesstufe, ohne jede andere Stufe"
    ],
    "e": "Das mehrstufige System besteht aus einem Tages-, einem Wochen- und einem Monatslimit."
   },
   {
    "q": "Warum zählt das Wochen-/Monatslimit, wenn man das Tageslimit immer einhält?",
    "o": [
     "Mehrere Tage mit Verlust bis zum Tageslimit können sich über das akzeptable Maß summieren",
     "Weil das Wochen-/Monatslimit stets strenger ist als das Tageslimit allein",
     "Weil das Wochen-/Monatslimit das Tageslimit ersetzt und überflüssig macht",
     "Es zählt nicht, wer das Tageslimit einhält, braucht nichts weiter"
    ],
    "e": "Verliert man jeden Tag genau bis zum Tageslimit, kann sich das über mehrere Tage über das akzeptable Wochen-/Monatsmaß summieren."
   },
   {
    "q": "Was lohnt sich, wenn man das Wochen- oder Monatslimit erreicht?",
    "o": [
     "Eine längere Pause einlegen und die Strategie objektiv überdenken",
     "Den Einsatz sofort verdoppeln, um den Verlust schnell zurückzuholen",
     "Genauso weitermachen, als wäre in den letzten Tagen nichts passiert",
     "Sofort den Broker wechseln, als ob das das Problem löste"
    ],
    "e": "Erreicht man das Wochen- oder Monatslimit, lohnt sich eine längere Pause und ein objektives Überdenken der Strategie."
   },
   {
    "q": "Warum gilt das Erreichen des Wochen-/Monatslimits als ernsteres Signal?",
    "o": [
     "Es kann zeigen, dass das Problem dauerhafter und tiefer ist als ein einzelner schlechter Tag",
     "Ist es nicht, es wiegt genau so viel wie ein einfacher schlechter Tag",
     "Weil das Wochen-/Monatslimit in der Praxis in keinem Fall auslöst",
     "Weil das Wochen-/Monatslimit stets zufällig und bedeutungslos auslöst"
    ],
    "e": "Das Erreichen des Wochen-/Monatslimits kann zeigen, dass das Problem dauerhafter und tiefer ist als ein einzelner schlechter Tag."
   }
  ]
 },
 "167": {
  "t": "Kill Zones — optimale Handelsfenster",
  "s": "Wann die Chance auf eine hochwertige Bewegung am größten ist",
  "cards": [
   {
    "t": "Was ist eine „Kill Zone“?",
    "b": "<p>Eine <strong style=\"color:#FF3D5A\">Kill Zone</strong> ist ein Begriff mancher Daytrading-Communities für bestimmte, kurze Zeitfenster des Tages, in denen die Chance auf eine hochwertige, handelbare Bewegung statistisch am größten ist.</p>"
   },
   {
    "t": "Warum ballen sie sich typischerweise um Sitzungseröffnungen?",
    "b": "<p>Die am häufigsten genannten Kill Zones sind <strong style=\"color:#FF3D5A\">die Stunden um die Eröffnung in London und New York</strong> — sie fallen mit den früher gelernten Sitzungsüberschneidungen und liquiditätsstarken Phasen zusammen.</p>"
   },
   {
    "t": "Warum lohnt es sich, die Handelsaktivität auf diese Fenster zu konzentrieren?",
    "b": "<p>Statt jede Minute des Tages aktiv nach Gelegenheiten zu suchen, kann es <strong style=\"color:#FF3D5A\">wirksamer sein, Energie und Aufmerksamkeit auf diese wenigen, statistisch besten Fenster zu konzentrieren</strong>, als die Aufmerksamkeit gleichmäßig über den ganzen Tag zu verteilen.</p>"
   },
   {
    "t": "Warum ist das keine in Stein gemeißelte Regel für jeden Wert?",
    "b": "<p>Die „besten“ Zeitfenster <strong style=\"color:#FF3D5A\">können sich je nach Wert und Strategie unterscheiden</strong> — es lohnt sich zu beobachten, wann bei deinen Werten und deinem Stil typischerweise die hochwertigste Bewegung stattfindet, statt eine allgemeine Regel blind zu übernehmen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist eine „Kill Zone“?",
    "o": [
     "Wo Handeln verboten ist",
     "Die Zeitfenster des Tages mit der besten Chance auf eine hochwertige Bewegung",
     "Das VIP-Kundenservice-Zeitfenster des Brokers",
     "Der offizielle Name des täglichen Wirtschaftskalenders"
    ],
    "e": "Eine Kill Zone bezeichnet die kurzen Zeitfenster des Tages mit statistisch der besten Chance auf eine hochwertige Bewegung."
   },
   {
    "q": "Auf welche Zeiten konzentrieren sich die häufigsten Kill Zones?",
    "o": [
     "Nur auf das Wochenende",
     "Nur auf die Stunden um Mitternacht",
     "Auf die Stunden um die Eröffnung in London und New York",
     "Auf die Mittagsflaute"
    ],
    "e": "Die häufigsten Kill Zones sind die liquiditätsstarken Stunden um die Eröffnung in London und New York."
   },
   {
    "q": "Warum lohnt es sich, die Aktivität auf Kill Zones zu konzentrieren?",
    "o": [
     "Weil der Markt außerhalb davon geschlossen ist",
     "Weil Handeln nur dann erlaubt ist",
     "Lohnt sich nicht, sie muss gleichmäßig verteilt werden",
     "Aufmerksamkeit kann hier wirksamer sein als über den ganzen Tag verteilt"
    ],
    "e": "Auf die statistisch besten Fenster konzentrierte Aufmerksamkeit kann wirksamer sein als gleichmäßig verteilte."
   },
   {
    "q": "Warum ist die Kill Zone keine einheitliche Regel für jeden Wert?",
    "o": [
     "Weil sich jeder Wert zur selben Zeit bewegt",
     "Die besten Fenster können je nach Wert und Strategie abweichen",
     "Sie ist einheitlich, für jeden Wert identisch",
     "Weil die Kill Zone nie anwendbar ist"
    ],
    "e": "Die besten Zeitfenster können je nach Wert und Strategie abweichen, daher lohnt sich individuelle Beobachtung."
   },
   {
    "q": "Mit welchem früheren Konzept hängt die Kill Zone zusammen?",
    "o": [
     "Mit dem Tageslimit",
     "Mit Sitzungsüberschneidungen und liquiditätsstarken Phasen",
     "Mit Fibonacci-Rücklaufniveaus",
     "Mit dem Kelly-Kriterium"
    ],
    "e": "Die Kill Zone hängt eng mit den früher gelernten Sitzungsüberschneidungen und liquiditätsstarken Phasen zusammen."
   }
  ]
 },
 "168": {
  "t": "Das Kelly-Kriterium bei mehreren gleichzeitigen Positionen",
  "s": "Wenn du nicht einen, sondern mehrere Trades gleichzeitig dimensionieren musst",
  "cards": [
   {
    "t": "Warum ist die Kelly-Berechnung bei mehreren Positionen komplizierter?",
    "b": "<p>Das grundlegende Kelly-Kriterium wurde für <strong style=\"color:#FF3D5A\">einen einzelnen, isolierten Trade</strong> entworfen — hast du mehrere Positionen gleichzeitig, erschwert die KORRELATION zwischen ihnen (früher gelernt) die optimale Dimensionierung erheblich.</p>"
   },
   {
    "t": "Warum kann man den Kelly-Einsatz nicht einfach über alle Positionen summieren?",
    "b": "<p>Wendest du <strong style=\"color:#FF3D5A\">die Kelly-Formel auf jede Position einzeln an</strong> und die Positionen korrelieren, kann dein Gesamtrisiko am Ende höher sein, als die Kelly-Theorie für eine einzelne Position als optimal ansähe.</p>"
   },
   {
    "t": "Was ist der praktische, vereinfachte Ansatz?",
    "b": "<p>Viele Praktiker nutzen bei mehreren potenziell korrelierten Positionen eine <strong style=\"color:#FF3D5A\">konservativere „halbes Kelly“- oder noch kleinere Einsatzgröße</strong>, um die komplexere, mathematisch schwerer handhabbare Risikostruktur auszugleichen.</p>"
   },
   {
    "t": "Warum ist das zusammen mit dem Portfolio-Heat-Konzept wichtig?",
    "b": "<p>Mehrpositionen-Kelly-Denken und das früher gelernte <strong style=\"color:#FF3D5A\">Portfolio-Heat</strong>-Konzept ergeben zusammen ein vollständigeres Bild — es reicht nicht, Positionen einzeln „optimal“ zu dimensionieren; auch das korrelierte Gesamtrisiko muss berücksichtigt werden.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum ist die Kelly-Berechnung bei mehreren Positionen komplizierter?",
    "o": [
     "Weil das Kelly-Kriterium nur auf einen einzigen Wert überhaupt anwendbar ist",
     "Ist sie nicht, sie ist stets genau wie bei einer einzelnen Position",
     "Die Korrelation zwischen Positionen erschwert die optimale Dimensionierung erheblich",
     "Weil die Einsatzgröße bei mehreren Positionen mit keiner Methode berechenbar ist"
    ],
    "e": "Das grundlegende Kelly-Kriterium wurde für einen einzelnen Trade entworfen, und Korrelation erschwert die Mehrpositionen-Dimensionierung."
   },
   {
    "q": "Warum kann man den Kelly-Einsatz nicht einfach über alle Positionen summieren?",
    "o": [
     "Doch, kein Problem, es liefert immer ein genaues Ergebnis",
     "Weil Korrelation das Gesamtrisiko stets automatisch senkt",
     "Weil das Kelly-Kriterium auf korrelierte Werte in keinem Fall anwendbar ist",
     "Bei korrelierten Positionen kann das Gesamtrisiko höher sein als berechnet"
    ],
    "e": "Bei korrelierten Positionen kann das Gesamtrisiko höher sein als das, was wir für eine einzelne Position als optimal berechnen würden."
   },
   {
    "q": "Welchen praktischen Ansatz nutzen viele bei mehreren korrelierten Positionen?",
    "o": [
     "Stets die maximal mögliche Einsatzgröße, ganz ohne Risiko",
     "Den vollen Kelly-Einsatz bei jeder Position gleichzeitig zu verdoppeln",
     "Eine konservativere „halbes Kelly“- oder noch kleinere Einsatzgröße",
     "Das Risikomanagement in jedem Fall bewusst völlig zu ignorieren"
    ],
    "e": "Viele Praktiker nutzen bei mehreren korrelierten Positionen eine konservativere „halbes Kelly“- oder noch kleinere Einsatzgröße."
   },
   {
    "q": "Mit welchem früher gelernten Konzept ergibt es zusammen ein vollständigeres Bild?",
    "o": [
     "Mit Kerzenmustern, die ebenfalls ein eigenständiges Thema bleiben",
     "Mit dem Portfolio-Heat-Konzept",
     "Mit dem täglichen Wirtschaftskalender, der zu einem ganz anderen Thema gehört",
     "Mit dem Fibonacci-Retracement, das ein eigenständiger Begriff bleibt"
    ],
    "e": "Mehrpositionen-Kelly-Denken und das Portfolio-Heat-Konzept ergeben zusammen ein vollständigeres Bild."
   },
   {
    "q": "Was ist die Hauptlehre der Kelly-Anwendung auf mehrere Positionen?",
    "o": [
     "Das Kelly-Kriterium ist auf mehrere Positionen in keiner Form anwendbar",
     "Jede Position muss ausnahmslos nach dem maximalen Kelly-Einsatz dimensioniert werden",
     "Korrelation kann bei der Einsatzbemessung in jedem Fall ignoriert werden",
     "Einzelne Dimensionierung reicht nicht; auch das Gesamtrisiko muss berücksichtigt werden"
    ],
    "e": "Die Hauptlehre: Es reicht nicht, Positionen einzeln zu dimensionieren; auch das korrelierte Gesamtrisiko muss berücksichtigt werden."
   }
  ]
 }
});
