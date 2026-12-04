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
