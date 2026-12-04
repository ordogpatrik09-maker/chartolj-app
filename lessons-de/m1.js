// Chartolj! — deutsche Lektionsübersetzungen, Modul 1.
// Teilweise ergänzt; Schlüssel = LESSONS_DATA-Index. Optionen in derselben Reihenfolge wie im Original.
window.LESSONS_DE = window.LESSONS_DE || {};

// ---- Teil 1: Lektionen 5–42 ----
Object.assign(window.LESSONS_DE, {
 "5": {
  "t": "Anatomie eines Kerzencharts",
  "s": "Die Sprache der Kerzencharts verstehen",
  "cards": [
   {
    "t": "Die vier Grunddaten einer Kerze",
    "b": "<p>Jede Kerze erfasst für ein bestimmtes Zeitintervall vier Kurse: <strong style=\"color:#CC66FF\">Eröffnung, Hoch, Tief, Schluss</strong> — daher die Abkürzung OHLC.</p>"
   },
   {
    "t": "Körper und Docht",
    "b": "<p>Der dicke Teil der Kerze, der <strong style=\"color:#CC66FF\">Körper</strong>, zeigt die Spanne zwischen Eröffnungs- und Schlusskurs. Die dünnen Linien, die <strong style=\"color:#CC66FF\">Dochte (Schatten)</strong>, markieren den höchsten und tiefsten Kurs im Intervall — ein langer Docht kann starke Ablehnung an einem Kursniveau anzeigen.</p>"
   },
   {
    "t": "Grün/Rot (bullisch/bärisch)",
    "b": "<p>Liegt der Schluss über der Eröffnung, ist die Kerze typischerweise <strong style=\"color:#CC66FF\">grün (bullisch)</strong> — Kaufdruck überwog. Liegt der Schluss darunter, ist die Kerze <strong style=\"color:#CC66FF\">rot (bärisch)</strong> — in diesem Zeitraum überwog Verkaufsdruck.</p>"
   },
   {
    "t": "Warum ist ein Kerzenchart im Daytrading nützlicher als ein Linienchart?",
    "b": "<p>Ein einfacher Linienchart verbindet nur Schlusskurse und verliert den <strong style=\"color:#CC66FF\">Kampf zwischen Käufern und Verkäufern</strong> innerhalb des Intervalls. Der Kerzenchart zeigt diesen Kampf — z. B. zeigt ein langer oberer Docht, dass Käufer den Kurs höher treiben wollten, Verkäufer ihn aber zurückdrückten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was bildet den Körper einer Kerze?",
    "o": [
     "Die genaue Provision, die der Broker an dem Tag berechnet",
     "Nur das durchschnittliche Tageshandelsvolumen",
     "Nur den Abstand zwischen Tageshoch und -tief",
     "Die Spanne zwischen Eröffnungs- und Schlusskurs"
    ],
    "e": "Der Körper einer Kerze markiert die Spanne zwischen Eröffnungs- und Schlusskurs und zeigt den Hauptteil der Bewegung."
   },
   {
    "q": "Was markieren die Dochte (Schatten)?",
    "o": [
     "Die schlichte Differenz zwischen Eröffnung und Schluss",
     "Das gesamte aufsummierte Handelsvolumen des Tages",
     "Die genaue Tagesprovision des Brokers in Dollar",
     "Den höchsten und tiefsten Kurs des Zeitraums, über den Körper hinaus"
    ],
    "e": "Die Dochte zeigen den höchsten und tiefsten Kurs im Zeitraum, über die Grenzen des Körpers hinaus."
   },
   {
    "q": "Warum ist eine Kerze typischerweise grün (oder weiß)?",
    "o": [
     "Zufällig, von der Software ohne zugrunde liegende Logik bestimmt",
     "Weil die Eröffnung an dem Tag über dem Schluss lag",
     "Weil der Schluss über der Eröffnung lag",
     "Weil die Plattform des Brokers standardmäßig stets Grün zeigt"
    ],
    "e": "Eine Kerze ist typischerweise grün (oder weiß), wenn der Schluss über der Eröffnung lag, was einen Anstieg signalisiert."
   },
   {
    "q": "Was signalisiert ein langer oberer Docht für sich?",
    "o": [
     "Nichts, Dochte haben nie eine echte, praktische Bedeutung",
     "Starken, anhaltenden Kaufdruck über den ganzen Zeitraum",
     "Stets eine sofortige, sichere Fortsetzung in dieselbe Richtung",
     "Dass der Kurs im Zeitraum hoch stieg und dann zurückfiel"
    ],
    "e": "Ein langer oberer Docht zeigt, dass der Kurs im Zeitraum hoch stieg und dann zurückfiel."
   },
   {
    "q": "Warum zählt der Kontext mehr als die einzelne Kerze?",
    "o": [
     "Dieselbe Form kann je nach Lage im Trend etwas anderes bedeuten",
     "Tut er nicht, jede einzelne Kerze gibt für sich vollständige Information",
     "Weil der Kontext in der Kerzenanalyse nie zählt",
     "Weil jede Kerze unabhängig von allem stets dieselbe Bedeutung hat"
    ],
    "e": "Dieselbe Kerzenform kann je nach Position im Trend eine andere Bedeutung haben."
   }
  ]
 },
 "6": {
  "t": "Trend und Trendlinien",
  "s": "Wie man die Richtung des Marktes erkennt und einzeichnet",
  "cards": [
   {
    "t": "Was ist ein Trend?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Trend</strong> ist die übergeordnete, anhaltende Richtung des Kurses. Im Aufwärtstrend sehen wir eine Reihe immer höherer Hochs und höherer Tiefs; im Abwärtstrend das Gegenteil.</p>"
   },
   {
    "t": "Wie zeichnet man eine Trendlinie?",
    "b": "<p>Im Aufwärtstrend zeichnet man die Trendlinie durch <strong style=\"color:#CC66FF\">mindestens zwei aufeinanderfolgende Swing-Tiefs</strong>; im Abwärtstrend durch zwei aufeinanderfolgende Swing-Hochs. Je mehr Berührungspunkte die Linie bestätigen, desto relevanter gilt sie.</p>"
   },
   {
    "t": "Der Seitwärtsmarkt",
    "b": "<p>Bildet der Kurs weder einen Auf- noch einen Abwärtstrend, sondern <strong style=\"color:#CC66FF\">bewegt sich in einer Spanne</strong>, spricht man von einem Seitwärtsmarkt. Dann funktionieren Trendfolgestrategien schlecht — Range-Trading kann wirksamer sein.</p>"
   },
   {
    "t": "Die Bedeutung eines Trendlinienbruchs",
    "b": "<p>Wenn der Kurs eine Trendlinie <strong style=\"color:#CC66FF\">überzeugend bricht</strong> (nicht nur kurz berührt), ist das oft ein Zeichen für einen schwächer werdenden oder drehenden Trend — wichtig ist aber, auf Bestätigung zu warten (z. B. einen per Schlusskurs bestätigten Bruch), denn Fehlausbrüche sind häufig.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet einen Aufwärtstrend?",
    "o": [
     "Immer höhere Hochs und immer höhere Tiefs",
     "Zufälliges, musterloses Hin- und Herspringen des Kurses",
     "Völlig flache, unveränderte Kursbewegung",
     "Immer tiefere Hochs und immer tiefere Tiefs"
    ],
    "e": "Ein Aufwärtstrend ist durch eine Reihe immer höherer Hochs und höherer Tiefs gekennzeichnet."
   },
   {
    "q": "Wie zeichnet man die Trendlinie eines Aufwärtstrends?",
    "o": [
     "Indem man das durchschnittliche Tagesvolumen in einem eigenen Chart abträgt",
     "Indem man mindestens zwei aufeinanderfolgende Swing-Tiefs von unten verbindet",
     "Indem man die Hochs von oben mit einer Geraden verbindet",
     "Indem man die täglichen Eröffnungskurse mit einer Geraden verbindet"
    ],
    "e": "Die Trendlinie eines Aufwärtstrends verbindet mindestens zwei aufeinanderfolgende Swing-Tiefs von unten."
   },
   {
    "q": "Was kann ein Trendlinienbruch signalisieren?",
    "o": [
     "Stets eine sofortige, vollständige Trendumkehr in jedem Fall",
     "Stets nur zufällige, bedeutungslose Kursschwankung",
     "Eine mögliche Abschwächung oder Umkehr des Trends",
     "Nichts, Trendlinien haben nie eine echte Bedeutung"
    ],
    "e": "Ein Trendlinienbruch kann eine mögliche Abschwächung oder Umkehr des Trends signalisieren und braucht Bestätigung."
   },
   {
    "q": "Warum ist eine Trendlinie mit mehr Berührungspunkten verlässlicher?",
    "o": [
     "Weil die Genauigkeit einer Trendlinie allein von der Chartfarbe abhängt",
     "Ist sie nicht, die Zahl der Berührungspunkte zählt nie",
     "Weil nur der allerletzte Berührungspunkt zählt, der Rest ist egal",
     "Mehr Berührungspunkte stärken die echte Relevanz der Linie"
    ],
    "e": "Eine durch mehrere Berührungspunkte bestätigte Trendlinie gilt als stärkeres, verlässlicheres Niveau."
   },
   {
    "q": "Warum ist das Zeichnen einer Trendlinie subjektiv?",
    "o": [
     "Weil das Gesetz überall genau regelt, wie sie zu zeichnen ist",
     "Trader können die verbundenen Punkte unterschiedlich wählen",
     "Ist es nicht, es gibt stets nur eine einzige objektive Art",
     "Weil die Software sie stets automatisch und perfekt zeichnet"
    ],
    "e": "Das Zeichnen ist subjektiv, weil Trader die verbundenen Punkte unterschiedlich wählen können."
   }
  ]
 },
 "7": {
  "t": "Unterstützung und Widerstand",
  "s": "Der unsichtbare Boden und die Decke des Marktes",
  "cards": [
   {
    "t": "Was ist Unterstützung?",
    "b": "<p><strong style=\"color:#CC66FF\">Unterstützung</strong> ist ein Kursniveau, an dem in der Vergangenheit der Kaufdruck stark genug war, einen Rückgang zu stoppen oder umzukehren — wie ein „Boden“ unter dem Kurs.</p>"
   },
   {
    "t": "Was ist Widerstand?",
    "b": "<p><strong style=\"color:#CC66FF\">Widerstand</strong> ist das Gegenteil: ein Niveau, an dem Verkaufsdruck früher einen Anstieg stoppte — eine „Decke“, die der Kurs schwer durchbricht.</p>"
   },
   {
    "t": "Das Prinzip des Rollentauschs",
    "b": "<p>Eines der wichtigsten Phänomene: Bricht der Kurs <strong style=\"color:#CC66FF\">überzeugend</strong> durch einen Widerstand, wird dieses Niveau künftig oft zur Unterstützung — und umgekehrt kann eine gebrochene Unterstützung zum Widerstand werden.</p>"
   },
   {
    "t": "Warum ist Unterstützung/Widerstand eher eine „Zone“ als eine genaue Linie?",
    "b": "<p>Anfänger stellen sich Unterstützung/Widerstand oft als einen genauen Kurswert vor, in Wirklichkeit sind es eher <strong style=\"color:#CC66FF\">Zonen</strong> — der Kurs überschreitet sie oft um einige Zehntelprozent, bevor er zurückprallt. Deshalb arbeiten viele erfahrene Trader mit einem kleinen Toleranzband statt eines einzigen exakten Kurses.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Unterstützung?",
    "o": [
     "Die gesamte Tagesprovision des Brokers in Dollar",
     "Ein Niveau, an dem ein Rückgang typischerweise stoppt, weil Kaufdruck aufkommt",
     "Die offizielle Pflichtgrenze für die Zahl täglicher Trades",
     "Ein Niveau, das der Kurs typischerweise schwer nach oben durchbricht"
    ],
    "e": "Unterstützung ist ein Kursniveau, an dem ein Rückgang typischerweise stoppt, weil Kaufdruck aufkommt."
   },
   {
    "q": "Was ist Widerstand?",
    "o": [
     "Ein Niveau, an dem ein Rückgang wegen Kaufdruck typischerweise stoppt",
     "Die offizielle, voreingestellte genaue Öffnungszeit des Marktes",
     "Das einfache, eigenständige Maß des durchschnittlichen Tagesvolumens",
     "Ein Niveau, an dem ein Anstieg wegen Verkaufsdruck typischerweise stockt"
    ],
    "e": "Widerstand ist ein Kursniveau, an dem ein Anstieg typischerweise stockt, weil Verkaufsdruck aufkommt."
   },
   {
    "q": "Was passiert, wenn ein Widerstand gebrochen wird?",
    "o": [
     "Der Markt schließt offiziell, sobald der Bruch erfolgt",
     "Er wird oft vom Widerstand zur Unterstützung (Rollentausch)",
     "Nichts Wesentliches ändert sich an der Marktstruktur",
     "Der Kurs fällt stets sofort unter das ursprüngliche Niveau zurück"
    ],
    "e": "Ein gebrochener Widerstand wird oft zur Unterstützung — das nennt man Rollentausch."
   },
   {
    "q": "Warum ist ein mehrfach getestetes Niveau stärker?",
    "o": [
     "Weil jeder einzelne Test das Niveau automatisch schwächt",
     "Weil das Niveau erst nach dem ersten Test überhaupt gilt",
     "Ist es nicht, die Zahl der Tests zählt nie",
     "Mehrere erfolgreiche Tests stärken die echte Relevanz des Niveaus"
    ],
    "e": "Ein mehrfach erfolgreich getestetes, ungebrochenes Niveau gilt als stärker."
   },
   {
    "q": "Warum lohnt es sich, sie als Zonen statt als genaue Linien zu behandeln?",
    "o": [
     "Lohnt sich nicht, man sollte sie stets als einen exakten Kurs behandeln",
     "Weil der Zonenansatz stets irreführend und ungenau ist",
     "Der Kurs reagiert selten genau an einem Kurs, öfter in einem Band",
     "Weil es Unterstützung und Widerstand am Markt gar nicht gibt"
    ],
    "e": "Der Kurs reagiert selten an genau einem Kursniveau, daher ist es besser, das Niveau als schmalere Zone zu behandeln."
   }
  ]
 },
 "8": {
  "t": "Chartmuster",
  "s": "Wiederkehrende Muster, die den wahrscheinlichen nächsten Schritt anzeigen",
  "cards": [
   {
    "t": "Kopf-Schulter",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Kopf-Schulter</strong>-Muster besteht aus drei Hochs: einem mittleren, höheren Hoch (dem Kopf) zwischen zwei niedrigeren Hochs (den Schultern). Es ist eines der bekanntesten Umkehrmuster und signalisiert typischerweise das Ende eines Aufwärtstrends.</p>"
   },
   {
    "t": "Doppeltop und Doppelboden",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Doppeltop</strong> entsteht, wenn der Kurs zweimal versucht, ein Niveau zu brechen, aber beide Male zurückprallt — das zeigt nachlassendes Momentum und eine mögliche Umkehr. Ein Doppelboden ist sein Spiegelbild nach unten.</p>"
   },
   {
    "t": "Flagge und Dreieck",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Flagge</strong> ist eine kurze, enge Konsolidierung nach einer starken Bewegung (dem Mast), die sich typischerweise in die ursprüngliche Richtung fortsetzt. In <strong style=\"color:#CC66FF\">Dreiecksmustern</strong> (symmetrisch, aufsteigend, absteigend) bewegt sich der Kurs in einer immer engeren Spanne, bevor er in eine Richtung ausbricht.</p>"
   },
   {
    "t": "Warum sind diese Muster nicht zu 100 % verlässlich?",
    "b": "<p>Wichtig zu verstehen: Chartmuster sind <strong style=\"color:#CC66FF\">Wahrscheinlichkeitswerkzeuge, keine Garantien</strong>. Dasselbe Muster geht manchmal auf, manchmal nicht — deshalb solltest du nie allein auf Basis eines Musters ohne Risikomanagement (Stop-Loss) eine Position eröffnen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptzweck von Chartmustern?",
    "o": [
     "Die genaue Tagesprovision des Brokers in Dollar zu berechnen",
     "Nur die genaue zahlenmäßige Messung des Tagesvolumens",
     "Die offizielle Öffnungszeit des Marktes genau zu bestimmen",
     "Wiederkehrende Kursmuster zu erkennen, um mögliche künftige Bewegungen abzuschätzen"
    ],
    "e": "Zweck von Chartmustern ist, wiederkehrende Kursmuster zu erkennen, um mögliche künftige Bewegungen abzuschätzen."
   },
   {
    "q": "Was ist der Unterschied zwischen Fortsetzungs- und Umkehrmustern?",
    "o": [
     "Umkehrmuster kommen an echten Märkten nie vor",
     "Fortsetzungsmuster kommen am Markt stets viel seltener vor",
     "Sie sind funktional austauschbar, die Unterscheidung zählt nie",
     "Fortsetzung signalisiert das Weiterlaufen des Trends, Umkehr sein Ende"
    ],
    "e": "Fortsetzungsmuster können das Weiterlaufen des Trends signalisieren, Umkehrmuster sein Ende."
   },
   {
    "q": "Warum ist Volumen zur Bestätigung eines Musters wichtig?",
    "o": [
     "Weil Volumen nur bei Kerzenmustern relevant ist, nicht bei Chartmustern",
     "Ist es nicht, Volumen hängt nie mit Chartmustern zusammen",
     "Weil niedriges Volumen stets ein stärkeres, verlässlicheres Signal gibt",
     "Hohes Volumen beim Ausbruch kann die Gültigkeit des Musters bestätigen"
    ],
    "e": "Hohes Volumen im Moment des Ausbruchs kann die Gültigkeit des jeweiligen Musters bestätigen."
   },
   {
    "q": "Warum sollte man eine Entscheidung nicht allein auf ein Chartmuster stützen?",
    "o": [
     "Weil das Gesetz Trading auf Basis von Chartmustern verbietet",
     "Man kann, ein einzelnes Muster reicht stets völlig aus",
     "Weil Chartmuster nie echte, nützliche Information tragen",
     "Kein Muster ist zu 100 % verlässlich, Bestätigung ist nötig"
    ],
    "e": "Kein Chartmuster ist zu 100 % verlässlich, daher lohnt sich zusätzliche Bestätigung."
   },
   {
    "q": "Was kann passieren, wenn ein Muster nicht wie erwartet aufgeht?",
    "o": [
     "Es kann ungültig werden und einen disziplinierten Ausstieg erfordern",
     "Es verwandelt sich automatisch in ein völlig anderes Muster",
     "Das kann nie passieren, jedes Muster geht stets wie erwartet auf",
     "Der Markt stoppt offiziell, bis das Muster vollendet ist"
    ],
    "e": "Geht ein Muster nicht auf, kann es ungültig werden, was einen disziplinierten Ausstieg erfordert."
   }
  ]
 },
 "9": {
  "t": "Gleitende Durchschnitte (EMA/SMA)",
  "s": "Die geglättete Trendlinie, die das Rauschen herausfiltert",
  "cards": [
   {
    "t": "Was ist ein gleitender Durchschnitt?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">gleitender Durchschnitt</strong> zeigt den Durchschnittskurs über eine festgelegte Zahl von Perioden, laufend aktualisiert — er glättet das tägliche „Rauschen“ des Kurses und macht den zugrunde liegenden Trend besser sichtbar.</p>"
   },
   {
    "t": "SMA vs. EMA",
    "b": "<p>Der <strong style=\"color:#CC66FF\">SMA (einfacher gleitender Durchschnitt)</strong> gewichtet jede Periode gleich. Der <strong style=\"color:#CC66FF\">EMA (exponentieller gleitender Durchschnitt)</strong> gewichtet jüngere Kurse stärker und reagiert daher schneller auf aktuelle Bewegungen — deshalb wird der EMA im Daytrading oft bevorzugt.</p>"
   },
   {
    "t": "Gleitender Durchschnitt als dynamische Unterstützung/Widerstand",
    "b": "<p>Im Aufwärtstrend wirkt ein gleitender Durchschnitt oft als <strong style=\"color:#CC66FF\">dynamische Unterstützung</strong> — der Kurs läuft zu ihm zurück und prallt dann wieder nach oben ab. Im Abwärtstrend gilt dasselbe umgekehrt als dynamischer Widerstand.</p>"
   },
   {
    "t": "Kreuzungsstrategien",
    "b": "<p>Eines der beliebtesten Signale ist die <strong style=\"color:#CC66FF\">Kreuzung</strong> zweier gleitender Durchschnitte unterschiedlicher Periode — z. B. wenn ein kürzerer (schneller) EMA einen längeren (langsamen) EMA von unten kreuzt, sehen viele das als Kaufsignal (ähnliche Logik wie ein „Golden Cross“, nur auf kürzerem Zeitrahmen).</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Unterschied zwischen SMA und EMA?",
    "o": [
     "Kein wesentlicher Unterschied, beide sind identisch",
     "Der EMA ist im Daytrading nirgends einsetzbar",
     "Der EMA gewichtet jüngere Kurse stärker und reagiert schneller",
     "Der SMA reagiert in jedem Fall schneller als der EMA"
    ],
    "e": "Der EMA (exponentieller gleitender Durchschnitt) gewichtet jüngere Kurse stärker und reagiert daher schneller als der SMA."
   },
   {
    "q": "Was kann die Kreuzung eines kürzeren und eines längeren gleitenden Durchschnitts signalisieren?",
    "o": [
     "Stets eine sofortige, garantierte Trendumkehr in jedem Fall",
     "Einen möglichen Trendwechsel oder eine Momentumänderung",
     "Nur die genaue Tagesänderung der Brokerprovision",
     "Nichts, Kreuzungen haben nie eine praktische Bedeutung"
    ],
    "e": "Eine Kreuzung gleitender Durchschnitte kann einen möglichen Trendwechsel oder eine Momentumänderung signalisieren."
   },
   {
    "q": "Warum kann ein gleitender Durchschnitt als dynamische Unterstützung/Widerstand wirken?",
    "o": [
     "Der Kurs läuft oft zum Niveau des Durchschnitts zurück und reagiert dort",
     "Weil der Broker ihn stets offiziell als festes Niveau ausweist",
     "Weil der gleitende Durchschnitt stets auf festem, unverändertem Kurs bleibt",
     "Kann er nicht, gleitende Durchschnitte haben nie diese Funktion"
    ],
    "e": "Ein gleitender Durchschnitt kann als dynamische Unterstützung/Widerstand wirken, weil der Kurs oft zu ihm zurückläuft."
   },
   {
    "q": "Warum gibt ein gleitender Durchschnitt ein nachlaufendes Signal?",
    "o": [
     "Er wird aus vergangenen Kursen berechnet und ist daher von Natur aus nachlaufend",
     "Weil der Broker die Aktualisierung bewusst verlangsamt",
     "Tut er nicht, er reagiert stets sofort in Echtzeit",
     "Weil der gleitende Durchschnitt den künftigen Kurs stets genau projiziert"
    ],
    "e": "Ein gleitender Durchschnitt wird aus vergangenen Kursen berechnet und gibt daher von Natur aus ein etwas nachlaufendes Signal."
   },
   {
    "q": "Welcher gleitende Durchschnitt reagiert schneller auf eine plötzliche Kursänderung?",
    "o": [
     "Der EMA reagiert schneller",
     "Der SMA reagiert stets viel schneller als der EMA",
     "Beide reagieren in jedem Fall genau gleich schnell",
     "Keiner reagiert auf irgendeine Kursänderung"
    ],
    "e": "Der EMA reagiert schneller auf eine plötzliche Kursänderung, weil er die jüngsten Kurse stärker gewichtet."
   }
  ]
 },
 "10": {
  "t": "Der RSI-Indikator",
  "s": "Das Momentum-Messgerät für überkaufte und überverkaufte Niveaus",
  "cards": [
   {
    "t": "Was ist der RSI?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">RSI (Relative Strength Index)</strong> ist ein Momentum-Oszillator von 0 bis 100, der misst, wie schnell und wie stark sich der Kurs zuletzt verändert hat.</p>"
   },
   {
    "t": "Überkaufte und überverkaufte Zonen",
    "b": "<p>Traditionell signalisiert ein <strong style=\"color:#CC66FF\">RSI über 70 einen „überkauften“</strong> Zustand — eine mögliche Korrektur naht —, ein <strong style=\"color:#CC66FF\">RSI unter 30 einen „überverkauften“</strong> Zustand, was eine mögliche Erholung anzeigen kann.</p>"
   },
   {
    "t": "Divergenz: wenn Kurs und RSI „uneinig“ sind",
    "b": "<p>Eines der stärksten Signale ist die <strong style=\"color:#CC66FF\">Divergenz</strong>: Macht der Kurs ein neues Hoch, der RSI aber nicht (bärische Divergenz), kann das auf nachlassendes Momentum und eine mögliche Umkehr hindeuten — umgekehrt bei einem Tief (bullische Divergenz).</p>"
   },
   {
    "t": "Warum ist es riskant, dem RSI in einem starken Trend blind zu folgen?",
    "b": "<p>In einem starken Trend kann der RSI <strong style=\"color:#CC66FF\">lange in der überkauften oder überverkauften Zone bleiben</strong>, ohne dass der Trend dreht — wer allein nach dem RSI gegen eine starke Bewegung handelt, kann leicht eine Verlustserie erleiden. Der RSI sollte stets mit anderen Werkzeugen (z. B. Trend, Unterstützung/Widerstand) genutzt werden.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst der RSI?",
    "o": [
     "Geschwindigkeit und Ausmaß der Kursbewegung, als Momentumsignal",
     "Die Änderung des Tagesvolumens",
     "Die genaue Länge der offiziellen Handelszeit",
     "Die genauen wöchentlichen Spread-Kosten des Brokers in Dollar"
    ],
    "e": "Der RSI (Relative Strength Index) misst Geschwindigkeit und Ausmaß der Kursbewegung und zeigt das Momentum an."
   },
   {
    "q": "In welchem Bereich bewegt sich der RSI-Wert?",
    "o": [
     "Stets genau null, er ändert sich nie",
     "0 bis 100",
     "Nur ganze Zahlen zwischen −50 und +50",
     "Von minus unendlich bis plus unendlich, ohne Grenze"
    ],
    "e": "Der RSI bewegt sich im Bereich von 0 bis 100."
   },
   {
    "q": "Was signalisiert beim RSI traditionell einen überkauften Zustand?",
    "o": [
     "Ein Wert von genau 50, der stets die Mitte markiert",
     "Ein Wert über 70",
     "Ein Wert unter 30, der als niedriges Niveau gilt",
     "Ein negativer Wert, der praktisch nie vorkommen kann"
    ],
    "e": "Traditionell gilt ein RSI-Wert über 70 als überkauft."
   },
   {
    "q": "Was bedeutet RSI-Divergenz?",
    "o": [
     "Wenn RSI und Kurs sich genau in dieselbe Richtung bewegen",
     "Das einfache mathematische Produkt aus Tagesvolumen und RSI",
     "Wenn Kurs und RSI sich in entgegengesetzte Richtungen bewegen",
     "Die genaue, aufsummierte Tagesänderung der Brokerprovision"
    ],
    "e": "Divergenz liegt vor, wenn sich Kurs und RSI in entgegengesetzte Richtungen bewegen."
   },
   {
    "q": "Warum kann der RSI in einem starken Trend ein weniger verlässliches Signal geben?",
    "o": [
     "Weil sich der RSI im starken Trend automatisch nicht mehr aktualisiert",
     "Kann er nicht, der RSI ist in jeder Lage gleich verlässlich",
     "Er kann im starken Trend lange überkauft/überverkauft bleiben",
     "Weil der RSI nur in einem Seitwärtsmarkt überhaupt berechenbar ist"
    ],
    "e": "In einem starken Trend kann der RSI lange überkauft oder überverkauft bleiben, ohne dass eine Umkehr eintritt."
   }
  ]
 },
 "11": {
  "t": "Bollinger-Bänder",
  "s": "Ein visuelles Maß der Volatilität",
  "cards": [
   {
    "t": "Was sind Bollinger-Bänder?",
    "b": "<p><strong style=\"color:#CC66FF\">Bollinger-Bänder</strong> bestehen aus einem mittleren gleitenden Durchschnitt und zwei aus der Standardabweichung berechneten Bändern um den Kurs. Die Breite der Bänder spiegelt die Marktvolatilität.</p>"
   },
   {
    "t": "Squeeze: die Ruhe vor dem Sturm",
    "b": "<p>Wenn sich die Bänder <strong style=\"color:#CC66FF\">eng zusammenziehen</strong>, signalisiert das geringe Volatilität — oft ein Vorbote eines kommenden starken Ausbruchs, wobei es die Richtung allein nicht anzeigt.</p>"
   },
   {
    "t": "Die Bänder als dynamische Extreme",
    "b": "<p>Erreicht der Kurs <strong style=\"color:#CC66FF\">das obere Band</strong>, signalisiert das einen für die aktuelle Volatilität relativ hohen Kurs (nicht unbedingt ein Verkaufssignal); das untere Band einen relativ niedrigen Kurs.</p>"
   },
   {
    "t": "Das Phänomen „Walking the Band“",
    "b": "<p>In einem starken Trend kann der Kurs <strong style=\"color:#CC66FF\">längere Zeit am oberen (oder unteren) Band „entlanglaufen“</strong>, ohne zur Mittellinie zurückzukehren — eine wichtige Erinnerung, dass eine Bandberührung nicht automatisch ein Signal gegen den Trend ist.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht das System der Bollinger-Bänder?",
    "o": [
     "Aus dem gesamten aufsummierten Tagesvolumen",
     "Aus einer Mittellinie sowie oberem und unterem Band auf Basis der Standardabweichung",
     "Nur aus einer einzigen gleitenden Durchschnittslinie im Chart",
     "Aus der genauen Zahl täglich erlaubter Trades beim Broker"
    ],
    "e": "Bollinger-Bänder bestehen aus einer Mittellinie (gleitender Durchschnitt) und einem aus der Standardabweichung berechneten oberen/unteren Band."
   },
   {
    "q": "Was signalisiert ein Zusammenziehen der Bänder?",
    "o": [
     "Geringe Volatilität, oft als Vorbote eines kommenden Ausbruchs",
     "Stets eine sofortige, garantierte Trendumkehr in der nächsten Minute",
     "Starke, anhaltende Volatilität am Markt gerade jetzt",
     "Den offiziellen Pflichtschluss des Marktes für den Tag"
    ],
    "e": "Ein Zusammenziehen der Bänder signalisiert geringe Volatilität, oft ein Vorbote eines kommenden Ausbruchs."
   },
   {
    "q": "Was kann es bedeuten, wenn der Kurs das obere Band berührt?",
    "o": [
     "Stets ein sofortiges, sicheres Verkaufssignal für sich",
     "Nichts, ein völlig zufälliges Ereignis ohne Bedeutung",
     "Starkes Momentum oder womöglich einen überkauften Zustand",
     "Einen automatischen, deutlichen Anstieg der Brokerprovision"
    ],
    "e": "Der Kurs kann das obere Band wegen starken Momentums oder auch eines möglicherweise überkauften Zustands berühren."
   },
   {
    "q": "Warum ist eine Bandberührung für sich kein Kauf-/Verkaufssignal?",
    "o": [
     "Im starken Trend kann der Kurs längere Zeit am Band entlanglaufen",
     "Weil sich Bollinger-Bänder in Wirklichkeit nie berühren",
     "Weil die Bänder nur dekorativen, ästhetischen Zwecken dienen",
     "Ist sie, sie gilt stets als klares, eigenständiges Signal"
    ],
    "e": "In einem starken Trend kann der Kurs längere Zeit am Band entlanglaufen, ohne dass eine Umkehr eintritt."
   },
   {
    "q": "Warum ist der Indikator Bollinger-Bandbreite nützlich?",
    "o": [
     "Er gibt einen objektiven Zahlenwert für die Breite der Bänder",
     "Weil er nur das Volumen misst und keine andere Funktion hat",
     "Ist er nicht, eine sinnlose, überflüssige Ergänzung",
     "Weil er die Bollinger-Bänder stets vollständig ersetzt"
    ],
    "e": "Die Bandbreite gibt einen objektiven Zahlenwert für die Breite der Bänder und hilft, einen Squeeze zu erkennen."
   }
  ]
 },
 "12": {
  "t": "Volumenanalyse",
  "s": "Die Kraft hinter der Bewegung: wie viel Geld den Kurs bewegte",
  "cards": [
   {
    "t": "Was ist Volumen und warum zählt es?",
    "b": "<p><strong style=\"color:#CC66FF\">Volumen</strong> zeigt die in einem Zeitraum gehandelte Menge. Eine Kursbewegung ist weit <strong style=\"color:#CC66FF\">überzeugender, wenn sie von hohem Volumen begleitet wird</strong> — das zeigt, dass viele Marktteilnehmer hinter der Bewegung stehen, nicht nur eine Handvoll kleiner Orders.</p>"
   },
   {
    "t": "Volumenbestätigung beim Ausbruch",
    "b": "<p>Ein Ausbruch aus Unterstützung/Widerstand oder einem Chartmuster ist <strong style=\"color:#CC66FF\">bei niedrigem Volumen verdächtig</strong> — die Chance auf einen Fehlausbruch ist viel größer. Ein von hohem Volumen begleiteter Ausbruch ist ein weit verlässlicheres Signal.</p>"
   },
   {
    "t": "Versiegendes Volumen am Trendende",
    "b": "<p>Läuft ein Trend weiter, <strong style=\"color:#CC66FF\">sinkt aber das Volumen allmählich</strong>, signalisiert das oft, dass dem Trend die Luft ausgeht — immer weniger Marktteilnehmer „glauben“ an eine Fortsetzung.</p>"
   },
   {
    "t": "Volumen als Lügendetektor hinter dem Kurs",
    "b": "<p>Der Kurs allein zeigt nur, „was passiert ist“ — das Volumen zeigt, <strong style=\"color:#CC66FF\">„wie ernst es der Markt meinte“</strong>. Deshalb analysieren die meisten erfahrenen Daytrader nie ein Chartmuster oder einen Indikator, ohne zugleich das Volumen zu prüfen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundbedeutung des Volumens?",
    "o": [
     "Die genaue offizielle Öffnungs- und Schlusszeit des Marktes",
     "Die Menge der im Zeitraum ausgeführten Trades",
     "Die Differenz zwischen höchstem und tiefstem Wert des Tages",
     "Die einfache Differenz zwischen Tageshoch und -tief"
    ],
    "e": "Volumen zeigt die Menge der im jeweiligen Zeitraum ausgeführten Trades."
   },
   {
    "q": "Warum zählt Volumen zur Bestätigung von Ausbrüchen?",
    "o": [
     "Hohes Volumen signalisiert echte, breite Beteiligung an der Bewegung",
     "Weil Volumen erst nach dem Tagesschluss relevant wird",
     "Tut es nicht, ein Ausbruch ist für sich stets genügend Beweis",
     "Niedriges Volumen signalisiert die stärksten Ausbrüche"
    ],
    "e": "Hohes Volumen signalisiert echte, breite Marktbeteiligung und stärkt die Glaubwürdigkeit des Ausbruchs."
   },
   {
    "q": "Was kann sinkendes Volumen in einem laufenden Trend signalisieren?",
    "o": [
     "Nichts, Volumen hängt nie mit dem Zustand des Trends zusammen",
     "Stets eine sofortige, garantierte Trendfortsetzung",
     "Eine laufend stärkere, gesunde Überzeugung hinter der Trendrichtung",
     "Eine schwächer werdende Überzeugung hinter der Trendrichtung"
    ],
    "e": "Sinkendes Volumen in einem laufenden Trend kann auf eine schwächer werdende Überzeugung hinter dem Trend hindeuten."
   },
   {
    "q": "Warum ist ein Ausbruch bei niedrigem Volumen verdächtig?",
    "o": [
     "Weil niedriges Volumen stets eine sichere Fortsetzung garantiert",
     "Weil Volumen die echte Verlässlichkeit eines Ausbruchs nie beeinflusst",
     "Ist er nicht, niedriges Volumen gibt stets ein verlässliches Signal",
     "Weniger Marktteilnehmer stehen dahinter, was die Chance auf einen Fehlausbruch erhöht"
    ],
    "e": "Bei einem Ausbruch mit niedrigem Volumen stehen weniger Marktteilnehmer dahinter, was die Chance auf ein Fehlsignal erhöht."
   },
   {
    "q": "Wie lässt sich Volumen zur Divergenzsuche nutzen?",
    "o": [
     "Steigt der Kurs, sinkt aber das Volumen, kann das Schwäche signalisieren",
     "Weil Volumen der Kursrichtung stets automatisch genau folgt",
     "Weil Divergenz nur bei Indikatoren sinnvoll ist, nicht beim Volumen",
     "Gar nicht, Volumen und Divergenz sind unverbundene Begriffe"
    ],
    "e": "Steigt der Kurs, sinkt aber das Volumen, kann das auf nachlassende Kaufkraft hindeuten."
   }
  ]
 },
 "13": {
  "t": "VWAP im Daytrading",
  "s": "Die Lieblings-Referenzlinie institutioneller Trader",
  "cards": [
   {
    "t": "Was ist der VWAP?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">VWAP (Volume Weighted Average Price)</strong> ist der volumengewichtete Durchschnitt der im Tagesverlauf gehandelten Kurse — er startet jeden Tag bei null neu und wird bis zum Schluss laufend aktualisiert.</p>"
   },
   {
    "t": "Warum nutzen gerade institutionelle Trader ihn?",
    "b": "<p>Große Institutionen (Fonds, Banken) <strong style=\"color:#CC66FF\">messen die Qualität ihrer Ausführung oft am VWAP</strong> — unter dem VWAP kaufen oder darüber verkaufen gilt als „gute“ Ausführung. Daher verhalten sich Niveaus um den VWAP oft wie echte Unterstützung/Widerstand.</p>"
   },
   {
    "t": "VWAP als Intraday-Trendreferenz",
    "b": "<p>Bleibt der Kurs <strong style=\"color:#CC66FF\">über dem VWAP</strong>, signalisiert das allgemein eine bullische Intraday-Stimmung; bleibt er <strong style=\"color:#CC66FF\">darunter</strong>, eine bärische.</p>"
   },
   {
    "t": "Warum startet er jeden Tag bei null?",
    "b": "<p>Der VWAP ist ein ausdrücklich <strong style=\"color:#CC66FF\">intraday</strong> Maß — er beginnt zu Beginn jedes Handelstags neu, weil fürs Daytrading der Durchschnittskurs des Tages zählt, nicht ein mehrtägiger historischer Durchschnitt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wofür steht VWAP?",
    "o": [
     "Für den volumengewichteten Durchschnittskurs im Tagesverlauf",
     "Für das Tageshoch multipliziert mit dem Volumen",
     "Für den einfachen Durchschnitt aus Tageshoch und -tief",
     "Für den einfachen arithmetischen Durchschnitt aus Schluss- und Eröffnungskurs"
    ],
    "e": "VWAP (Volume Weighted Average Price) zeigt den volumengewichteten Durchschnittskurs im Tagesverlauf."
   },
   {
    "q": "Warum ist der VWAP für institutionelle Trader wichtig?",
    "o": [
     "Weil der VWAP ihnen automatisch den besten Tageskurs garantiert",
     "Er dient als Referenz, ob ihre Ausführung über/unter dem Durchschnitt lag",
     "Er hat für sie keine Bedeutung, nur für Privattrader",
     "Weil das Gesetz sie verpflichtet, ausschließlich dem VWAP zu folgen"
    ],
    "e": "Viele Institutionen nutzen den VWAP als Referenz, ob ihre Ausführung über oder unter dem Durchschnitt lag."
   },
   {
    "q": "Wie lässt sich der VWAP als dynamisches Niveau nutzen?",
    "o": [
     "Der Kurs läuft oft zur VWAP-Linie zurück und reagiert dort",
     "Gar nicht, der VWAP eignet sich nur für nachträgliche Analyse",
     "Weil der VWAP erst am Tagesende überhaupt berechenbar ist",
     "Weil der VWAP den ganzen Tag auf festem, unverändertem Kurs bleibt"
    ],
    "e": "Der VWAP kann als dynamische Unterstützung/Widerstand wirken, weil der Kurs oft zu ihm zurückläuft."
   },
   {
    "q": "Warum startet der VWAP jeden Tag bei null?",
    "o": [
     "Weil der VWAP nur einmal pro Woche, montags, neu berechnet wird",
     "Weil der Broker ihn jede Nacht genau manuell zurücksetzt",
     "Tut er nicht, er rechnet ohne Unterbrechung laufend weiter",
     "Er ist ein Intraday-Maß und beginnt jeden Handelstag neu"
    ],
    "e": "Der VWAP ist ein Intraday-Maß und startet daher jeden Handelstag ab der Eröffnung bei null."
   },
   {
    "q": "Was kann es signalisieren, wenn der Kurs längere Zeit über dem VWAP bleibt?",
    "o": [
     "Eine bullische Tendenz im Tagesverlauf",
     "Die sofortige offizielle Schließung des Marktes für diesen Tag",
     "Nichts, die Lage zum VWAP hat nie eine Bedeutung",
     "Eine laufend bärische, schwächer werdende Marktstimmung"
    ],
    "e": "Bleibt der Kurs längere Zeit über dem VWAP, kann das eine bullische Tendenz im Tagesverlauf signalisieren."
   }
  ]
 },
 "26": {
  "t": "Der MACD-Indikator",
  "s": "Das Verhältnis gleitender Durchschnitte als Momentumsignal",
  "cards": [
   {
    "t": "Was ist der MACD?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">MACD (Moving Average Convergence Divergence)</strong> zeigt die Differenz zweier exponentieller gleitender Durchschnitte (typischerweise 12 und 26 Perioden), gepaart mit einer „Signallinie“ (typischerweise ein 9-Perioden-EMA der MACD-Linie).</p>"
   },
   {
    "t": "Das MACD-Histogramm",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Histogramm</strong> zeigt die Differenz zwischen MACD-Linie und Signallinie als Balkendiagramm — je höher der Balken, desto stärker das Momentum in diese Richtung.</p>"
   },
   {
    "t": "Kreuzungssignale",
    "b": "<p>Kreuzt die <strong style=\"color:#CC66FF\">MACD-Linie die Signallinie von unten</strong>, sehen viele das als Kaufsignal; von oben als Verkaufssignal — wie bei jedem Indikator ist das allein aber nicht verlässlich genug.</p>"
   },
   {
    "t": "MACD-Divergenz",
    "b": "<p>Ähnlich wie der RSI kann auch der MACD eine <strong style=\"color:#CC66FF\">Divergenz</strong> zum Kurs zeigen — macht der Kurs ein neues Hoch, der MACD aber nicht, kann das auf nachlassendes Momentum und eine mögliche Umkehr hindeuten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was zeigt der MACD?",
    "o": [
     "Die genaue Länge der offiziellen Öffnungs- und Schlusszeiten",
     "Das Verhältnis von Tagesvolumen zu Kurs",
     "Das Maß der Volatilität",
     "Das Verhältnis zweier gleitender Durchschnitte, als Momentumsignal"
    ],
    "e": "Der MACD zeigt das Verhältnis zweier gleitender Durchschnitte und gibt ein Momentumsignal."
   },
   {
    "q": "Welche Rolle hat die Signallinie?",
    "o": [
     "Sie ist stets genau identisch mit der MACD-Linie",
     "Sie zeigt nur den täglichen Eröffnungskurs in einfacher Form",
     "Ein gleitender Durchschnitt der MACD-Linie, dessen Kreuzung ein Signal gibt",
     "Keine, sie ist nur ein dekoratives Element im Chart"
    ],
    "e": "Die Signallinie ist ein gleitender Durchschnitt der MACD-Linie; ihre Kreuzung kann ein Handelssignal geben."
   },
   {
    "q": "Was zeigt das MACD-Histogramm?",
    "o": [
     "Das durchschnittliche Tagesvolumen in einfacher Form",
     "Den Abstand zwischen MACD und Signallinie, visuell",
     "Die genaue Tagesänderung der Brokerprovision in Dollar",
     "Die offiziellen Handelszeiten des Marktes, grafisch"
    ],
    "e": "Das Histogramm stellt den Abstand zwischen MACD-Linie und Signallinie visuell dar."
   },
   {
    "q": "Warum lohnt es sich, nach MACD-Divergenz zu suchen?",
    "o": [
     "Sie kann nachlassendes Momentum gegenüber der Kursbewegung anzeigen",
     "Weil Divergenz stets eine sofortige, garantierte Umkehr signalisiert",
     "Lohnt sich nicht, Divergenz gibt nie relevante Information",
     "Weil der MACD unter keinen Umständen Divergenz zeigen kann"
    ],
    "e": "MACD-Divergenz kann nachlassendes Momentum anzeigen, wenn der MACD der Kursbewegung nicht folgt."
   },
   {
    "q": "Wann kann der MACD ein weniger verlässliches Signal geben?",
    "o": [
     "Er gibt in keiner Marktlage ein unverlässliches Signal",
     "In einem Seitwärtsmarkt, der sich in einer Spanne bewegt",
     "In einem starken, einseitigen Trend",
     "Mitten in einem starken, einseitigen Trend, ständig"
    ],
    "e": "In einem seitwärts laufenden Markt gibt der MACD oft weniger verlässliche, falsche Signale."
   }
  ]
 },
 "27": {
  "t": "Fibonacci-Retracement",
  "s": "Die mathematischen Verhältnisse, die als Unterstützung/Widerstand wirken",
  "cards": [
   {
    "t": "Was ist ein Fibonacci-Retracement?",
    "b": "<p><strong style=\"color:#CC66FF\">Fibonacci-Retracement-Niveaus</strong> (meist 23,6 %, 38,2 %, 50 %, 61,8 %, 78,6 %) werden aus einer bedeutenden Kursbewegung (Hoch zu Tief oder umgekehrt) berechnet; viele Trader beobachten sie als mögliche Unterstützung/Widerstand.</p>"
   },
   {
    "t": "Warum funktionieren diese Niveaus?",
    "b": "<p>Es ist keine „magische“ Mathematik — Fibonacci-Niveaus können relevant sein, weil <strong style=\"color:#CC66FF\">so viele Marktteilnehmer sie beobachten und um sie herum handeln</strong>, was sie zu einer sich selbst erfüllenden Prophezeiung machen kann.</p>"
   },
   {
    "t": "Die besondere Rolle des 61,8-%-Niveaus",
    "b": "<p>Das <strong style=\"color:#CC66FF\">61,8-%-Niveau</strong> (der „Goldene Schnitt“) gilt vielen als wichtigstes Retracement-Niveau — in einem starken Trend findet der Kurs hier oft Unterstützung/Widerstand, bevor er weiterläuft.</p>"
   },
   {
    "t": "Warum Vorsicht bei Fibonacci?",
    "b": "<p>Fibonacci-Niveaus sind <strong style=\"color:#CC66FF\">subjektiv</strong> — je nachdem, von wo nach wo du die Linie ziehst, erhältst du andere Niveaus. Stütze eine Handelsentscheidung nie allein darauf, ohne weitere Bestätigung (z. B. Volumen, Kerzenmuster).</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht ein Fibonacci-Retracement?",
    "o": [
     "Auf dem Verhältnis von Körper und Dochten der jüngsten Kerze",
     "Auf dem Doppelten des Schlusskurses vom Vortag",
     "Auf der Halbierung des Abstands zwischen jüngstem Hoch und Tief",
     "Auf der Anwendung von Verhältnissen aus einer mathematischen Zahlenfolge auf den Kurs"
    ],
    "e": "Ein Fibonacci-Retracement wendet aus der Fibonacci-Folge abgeleitete Verhältnisse auf eine Kursbewegung an."
   },
   {
    "q": "Welches Niveau gilt vielen als das wichtigste?",
    "o": [
     "Das 61,8-%-Niveau (der Goldene Schnitt)",
     "Das 0-%-Niveau, das nur den Startpunkt markiert",
     "Das 23,6-%-Niveau, das am häufigsten genutzte Verhältnis",
     "Das 100-%-Niveau, das stets ein vollständiges Retracement bedeutet"
    ],
    "e": "Das 61,8-%-Niveau (der Goldene Schnitt) gilt vielen als wichtigstes Fibonacci-Retracement-Niveau."
   },
   {
    "q": "Wofür werden Retracement-Niveaus in der Praxis genutzt?",
    "o": [
     "Ausschließlich zur Bestimmung der Brokerprovision",
     "Nur zur Berechnung des durchschnittlichen Tagesvolumens",
     "Zur Bestimmung der offiziellen Handelszeiten",
     "Um mögliche Unterstützungs-/Widerstandsniveaus innerhalb eines Trends zu finden"
    ],
    "e": "Retracement-Niveaus dienen dazu, mögliche Unterstützung/Widerstand bei einem Rücksetzer innerhalb eines Trends zu finden."
   },
   {
    "q": "Warum ist die Anwendung von Fibonacci subjektiv?",
    "o": [
     "Weil sich die Fibonacci-Verhältnisse je nach Wert stets ändern",
     "Ist sie nicht, es gibt stets nur einen objektiven Startpunkt",
     "Die Wahl des Ausgangshochs/-tiefs kann sich zwischen Tradern unterscheiden",
     "Weil die Software die Niveaus stets völlig zufällig zeichnet"
    ],
    "e": "Fibonacci ist subjektiv, weil die Wahl des Ausgangshochs/-tiefs zwischen Tradern abweichen kann."
   },
   {
    "q": "Warum ist ein Fibonacci-Niveau stärker, wenn es mit anderen Signalen zusammenfällt?",
    "o": [
     "Ist es nicht, Fibonacci reicht stets für sich allein",
     "Weil ein solches Zusammentreffen stets zufällig und bedeutungslos ist",
     "Weil Fibonacci-Niveaus nie mit anderen Signalen zusammenfallen",
     "Das Konfluenzprinzip: mehrere unabhängige Signale stärken das Niveau"
    ],
    "e": "Nach dem Konfluenzprinzip wird ein Fibonacci-Niveau verlässlicher, wenn es mit anderen technischen Signalen zusammenfällt."
   }
  ]
 },
 "28": {
  "t": "ATR — Average True Range",
  "s": "Ein objektives Maß der Volatilität",
  "cards": [
   {
    "t": "Was ist der ATR?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">ATR (Average True Range)</strong> ist ein Indikator, der zeigt, wie breit die durchschnittliche Handelsspanne (Volatilität) des Kurses in einem Zeitraum ist — er zeigt das AUSMASS der Bewegung, nicht ihre Richtung.</p>"
   },
   {
    "t": "Warum ist er beim Setzen des Stop-Loss nützlich?",
    "b": "<p>Ein ATR-basierter Stop-Loss <strong style=\"color:#CC66FF\">passt sich der aktuellen Volatilität des Werts an</strong> — bei einem Wert mit hohem ATR (volatiler) lohnt ein weiterer Stop, damit normales „Rauschen“ dich nicht vorzeitig aus einer guten Position wirft.</p>"
   },
   {
    "t": "Warum ist er bei der Positionsgröße nützlich?",
    "b": "<p>Der ATR hilft, eine Position <strong style=\"color:#CC66FF\">objektiv im Verhältnis zum Risiko zu bemessen</strong> — bei einem volatileren Wert kann eine kleinere Positionsgröße das Dollarrisiko konstant halten.</p>"
   },
   {
    "t": "Was zeigt der ATR NICHT?",
    "b": "<p>Wichtig: Der ATR <strong style=\"color:#CC66FF\">zeigt keine Richtung</strong> — ein hoher ATR kann ebenso einen starken Anstieg wie einen starken Rückgang bedeuten. Er misst nur das Ausmaß der Bewegung, nicht ihre Richtung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst der ATR?",
    "o": [
     "Richtung und Stärke des Trends",
     "Die durchschnittliche Volatilität, die typische Tagesspanne eines Werts",
     "Die Richtung der Kursbewegung",
     "Die Geschwindigkeit des Momentums"
    ],
    "e": "Der ATR (Average True Range) misst die durchschnittliche Volatilität eines Werts, seine typische Tageskursspanne."
   },
   {
    "q": "Warum ist der ATR zur Bestimmung des Stop-Loss nützlich?",
    "o": [
     "Weil der ATR ausschließlich zur Bestimmung des Take-Profit taugt",
     "Weil der ATR für jeden Wert stets dasselbe feste Stop-Niveau liefert",
     "Ist er nicht, ein Stop-Loss hängt nie von der Volatilität ab",
     "Er hilft, den Stop-Abstand an die aktuelle Volatilität anzupassen"
    ],
    "e": "Der ATR hilft, den Stop-Abstand an die Volatilität anzupassen und einen zu engen oder zu weiten Stop zu vermeiden."
   },
   {
    "q": "Warum ist ein fester, dollarbasierter Stop-Abstand problematisch?",
    "o": [
     "Weil ein fester Stop stets genauer ist als ein ATR-basierter",
     "Ist er nicht, er ist stets die beste, einfachste Lösung",
     "Er passt sich den Marktbedingungen nicht an und riskiert im volatilen Markt ein frühes Ausstoppen",
     "Weil ein fester Abstand das Risiko in keiner Weise beeinflusst"
    ],
    "e": "Ein fester Dollar-Stop passt sich nicht der Marktvolatilität an und kann im volatilen Markt zu eng sein."
   },
   {
    "q": "Welcher ATR-Multiplikator wird oft als Ausgangspunkt genutzt?",
    "o": [
     "Es gibt keinen typischen Multiplikator, er muss stets zufällig gewählt werden",
     "Stets genau 0,1x ATR, ein extrem enger Abstand",
     "Stets genau 100x ATR, ein extrem weiter Abstand",
     "2–3x ATR"
    ],
    "e": "2–3x ATR ist ein üblicher Ausgangspunkt für den Stop-Loss-Abstand."
   },
   {
    "q": "Warum steigt der ATR-Wert bei Nachrichten oder volatilen Ereignissen?",
    "o": [
     "Weil der ATR allein vom Volumen abhängt, gar nicht von Nachrichten",
     "Größere tägliche Kursbewegungen erhöhen die durchschnittliche Volatilität",
     "Weil der Broker den ATR-Wert in solchen Zeiten manuell anpasst",
     "Er steigt nicht, der ATR ist stets ein fester Wert"
    ],
    "e": "Bei Nachrichten oder volatilen Ereignissen erhöhen größere Tagesbewegungen die vom ATR gemessene Durchschnittsvolatilität."
   }
  ]
 },
 "29": {
  "t": "Doji- und Pin-Bar-Kerzenmuster",
  "s": "Wenn eine einzige Kerze ein starkes Signal geben kann",
  "cards": [
   {
    "t": "Was ist eine Doji-Kerze?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Doji</strong> ist eine Kerze, bei der Eröffnung und Schluss nahezu gleich sind (der Körper ist extrem klein), während längere Dochte möglich sind — er signalisiert Unentschlossenheit, ein Gleichgewicht zwischen Käufern und Verkäufern.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"66.5\" width=\"16\" height=\"3.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"23.6\" x2=\"166.0\" y2=\"116.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"70.0\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Doji-Muster: winziger Körper, Eröffnung und Schluss nahezu gleich</p>"
   },
   {
    "t": "Was ist ein Pin Bar (Hammer/Hängender Mann)?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Pin Bar</strong> ist eine Kerze mit kleinem Körper und langem Docht auf einer Seite — der lange Docht zeigt, dass der Kurs in eine Richtung wollte, dort aber stark abgewiesen wurde.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"20.3\" width=\"16\" height=\"8.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullischer Pin Bar (Hammer): langer unterer Docht, kleiner Körper oben</p>"
   },
   {
    "t": "Warum zählt bei diesen Mustern der Kontext?",
    "b": "<p>Ein Doji oder Pin Bar <strong style=\"color:#CC66FF\">sagt für sich wenig</strong> — seine Bedeutung hängt davon ab, WO er erscheint (z. B. am Trendende oder an Unterstützung/Widerstand ist er ein viel stärkeres Signal als mitten in einer Seitwärtsspanne).</p>"
   },
   {
    "t": "Warum auf Bestätigung warten?",
    "b": "<p>Erfahrene Trader steigen selten in dem Moment ein, in dem sie einen Doji oder Pin Bar sehen — sie <strong style=\"color:#CC66FF\">warten lieber, bis die nächste Kerze die Richtung bestätigt</strong>, und senken so das Verlustrisiko durch Fehlsignale.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet einen Doji?",
    "o": [
     "Eine Kerze mit großem Körper und minimalen, kaum sichtbaren Dochten",
     "Zwei gleich große Kerzen derselben Farbe nebeneinander",
     "Nur eine lange Gerade ohne Körper oder Docht",
     "Eröffnung und Schluss nahezu gleich, mit extrem kleinem oder gar keinem Körper"
    ],
    "e": "Beim Doji sind Eröffnung und Schluss nahezu gleich, was einen extrem kleinen oder fast nicht vorhandenen Körper ergibt."
   },
   {
    "q": "Was signalisiert ein Doji am Trendende?",
    "o": [
     "Nichts, dieses Muster hat nie eine praktische Bedeutung",
     "Unentschlossenheit und die Möglichkeit einer Umkehr",
     "Stets eine sofortige, scharfe Trendumkehr in der nächsten Minute",
     "Eine starke, klare, in jedem Fall garantierte Trendfortsetzung"
    ],
    "e": "Ein Doji am Trendende signalisiert Unentschlossenheit, was auf eine mögliche Umkehr hindeuten kann."
   },
   {
    "q": "Was kennzeichnet das Pin-Bar-Muster?",
    "o": [
     "Kleiner Körper und langer Docht auf einer Seite, als Zeichen der Ablehnung",
     "Zwei gleich große parallele Kerzen nebeneinander",
     "Nur eine Gerade ohne Docht im Chart",
     "Eine Kerze mit großem Körper ohne Dochte, mit stetiger starker Bewegung"
    ],
    "e": "Ein Pin Bar hat einen kleinen Körper und einen langen Docht auf einer Seite, was die Ablehnung dieser Richtung signalisiert."
   },
   {
    "q": "Warum ist bei diesen Mustern Bestätigung wichtig?",
    "o": [
     "Ist sie nicht, für sich geben sie stets ein völlig ausreichendes Signal",
     "Für sich gelten sie als schwächere Signale; Kontext ist ebenfalls nötig",
     "Weil diese Muster in jedem Fall ein Fehlsignal geben",
     "Weil Bestätigung die Entscheidungsqualität nie verbessert"
    ],
    "e": "Doji- und Pin-Bar-Muster sind für sich schwächere Signale, daher zählen Kontext und Bestätigung."
   },
   {
    "q": "Warum ist das Signal bei hohem Volumen stärker?",
    "o": [
     "Es zeigt echte Marktkraft hinter dem Abprall oder der Ablehnung",
     "Weil Volumen nur bei Trendlinien relevant ist",
     "Ist es nicht, Volumen beeinflusst die Bedeutung dieser Muster nie",
     "Weil das Signal bei hohem Volumen stets falsch ist"
    ],
    "e": "Hohes Volumen zeigt echte Marktkraft hinter dem Muster und bestätigt seine Verlässlichkeit."
   }
  ]
 },
 "30": {
  "t": "Bullische und bärische Engulfing-Muster",
  "s": "Wenn eine Kerze die vorherige vollständig „verschluckt“",
  "cards": [
   {
    "t": "Was ist ein Bullish Engulfing?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Bullish Engulfing</strong> ist ein Zwei-Kerzen-Muster: Auf eine kleinere rote (bärische) Kerze folgt eine größere grüne (bullische), die den vorherigen Körper vollständig „umschließt“ (überdeckt) — ein Zeichen starken Kaufdrucks.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"50.7\" x2=\"134.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"63.6\" width=\"16\" height=\"51.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"24.9\" width=\"16\" height=\"96.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Engulfing: die grüne Kerze überdeckt den vorherigen roten Körper vollständig</p>"
   },
   {
    "t": "Was ist ein Bearish Engulfing?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Bearish Engulfing</strong> ist sein Spiegelbild: Auf eine kleinere grüne Kerze folgt eine größere rote, die sie umschließt — ein Zeichen starken Verkaufsdrucks.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"24.9\" width=\"16\" height=\"51.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"18.4\" width=\"16\" height=\"96.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bearish Engulfing: die rote Kerze überdeckt den vorherigen grünen Körper vollständig</p>"
   },
   {
    "t": "Warum ist es ein stärkeres Signal als ein bloßer Farbwechsel?",
    "b": "<p>Das Engulfing-Muster ist stärker als ein bloßer Farbwechsel, weil die zweite Kerze die Handelsspanne der vorherigen Periode <strong style=\"color:#CC66FF\">vollständig übersteuert</strong> — ein Zeichen für einen deutlichen Stimmungsumschwung (Momentumumkehr) innerhalb einer einzigen Periode.</p>"
   },
   {
    "t": "Wann ist dieses Muster am verlässlichsten?",
    "b": "<p>Das Engulfing-Muster ist das stärkste Signal, wenn es <strong style=\"color:#CC66FF\">am Ende eines klar sichtbaren Trends, an einem wichtigen Unterstützungs-/Widerstandsniveau</strong> mit hohem Volumen erscheint — allein, mitten in einem Seitwärtsmarkt, ist es weit weniger verlässlich.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Bullish-Engulfing-Muster?",
    "o": [
     "Nur eine einzige Kerze mit langem Docht und ohne Körper",
     "Zwei gleich große Kerzen derselben Farbe hintereinander",
     "Eine kleine grüne Kerze direkt nach einer großen roten",
     "Eine große grüne Kerze, die den vorherigen roten Körper vollständig umschließt"
    ],
    "e": "Ein Bullish Engulfing ist eine große grüne Kerze, die den Körper der vorherigen roten Kerze vollständig umschließt."
   },
   {
    "q": "Was signalisiert ein Bearish Engulfing?",
    "o": [
     "Eine mögliche Abwärtsumkehr am Ende eines Aufwärtstrends",
     "Einen garantiert anhaltenden starken Anstieg in den nächsten Tagen",
     "Eine bullische Fortsetzung innerhalb eines Aufwärtstrends",
     "Stets einen sofortigen, extremen Kurssturz in der nächsten Minute"
    ],
    "e": "Ein Bearish Engulfing kann eine mögliche Abwärtsumkehr signalisieren, typischerweise am Ende eines Aufwärtstrends."
   },
   {
    "q": "Warum ist es ein stärkeres Signal als ein Harami?",
    "o": [
     "Die Kraft der zweiten, großen Kerze zeigt eine klarere Dominanz",
     "Ist es nicht, beide sind stets genau gleich starke Signale",
     "Weil ein Harami stets einen größeren Körper hat als ein Engulfing",
     "Weil das Engulfing unter echten Marktbedingungen nie vorkommt"
    ],
    "e": "Beim Engulfing zeigt die Kraft der großen zweiten Kerze eine klarere Dominanz als das schwächere Harami-Signal."
   },
   {
    "q": "Warum zählt Volumen bei der Bestätigung eines Engulfing-Musters?",
    "o": [
     "Tut es nicht, Volumen beeinflusst dieses Muster nie",
     "Hohes Volumen zeigt echte Marktkraft hinter der Umkehr",
     "Weil die Umkehr bei niedrigem Volumen stärker ist",
     "Weil das Engulfing nur bei niedrigem Volumen gilt"
    ],
    "e": "Hohes Volumen zeigt echte Marktkraft hinter dem Engulfing-Muster und erhöht seine Verlässlichkeit."
   },
   {
    "q": "Warum zählt es, dass die Engulfing-Kerze die vorherige „vollständig“ überdeckt?",
    "o": [
     "Weil teilweises Umschließen stets als stärkeres Signal gilt",
     "Tut es nicht, teilweises Umschließen ist ein ebenso starkes Signal",
     "Vollständiges Umschließen gibt eine objektive, klare Schwelle für die Gültigkeit",
     "Weil vollständiges Umschließen in echten Marktdaten nie vorkommt"
    ],
    "e": "Vollständiges Umschließen gibt eine objektive, klare Schwelle, die ein gültiges Muster von einem schwächeren Signal trennt."
   }
  ]
 },
 "31": {
  "t": "Arten von Intraday-Gaps",
  "s": "Nicht jede Kurslücke ist gleich",
  "cards": [
   {
    "t": "Was ist ein Gap?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Gap</strong> (Kurslücke) entsteht, wenn der Eröffnungskurs einer Periode deutlich vom Schlusskurs der vorherigen abweicht und im Chart einen leeren Bereich hinterlässt.</p>"
   },
   {
    "t": "Breakaway Gap (Ausbruchslücke)",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Breakaway Gap</strong> erscheint, wenn ein wichtiges Niveau gebrochen wird (z. B. am Ende einer langen Konsolidierung), oft mit hohem Volumen — es kann den Beginn eines neuen Trends signalisieren.</p>"
   },
   {
    "t": "Exhaustion Gap (Erschöpfungslücke)",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Exhaustion Gap</strong> erscheint am ENDE eines langen, ermüdenden Trends — viele halten es für eine Fortsetzung, doch oft signalisiert es die Erschöpfung des Trends und eine nahende Umkehr.</p>"
   },
   {
    "t": "Das Konzept des Gap Fill",
    "b": "<p>Ein „<strong style=\"color:#CC66FF\">Gap Fill</strong>“ liegt vor, wenn der Kurs zurückkommt und die frühere Lücke „füllt“. Viele Trader beobachten, ob eine Lücke gefüllt wird, weil das wichtige Informationen über die echte Stärke der Bewegung geben kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Gap?",
    "o": [
     "Das durchschnittliche Tagesvolumen",
     "Die Länge des Handelstags",
     "Die Pflichtobergrenze für die Zahl täglicher Trades",
     "Wenn der Eröffnungskurs deutlich vom vorherigen Schluss abweicht"
    ],
    "e": "Ein Gap entsteht, wenn der Eröffnungskurs deutlich vom Schlusskurs der vorherigen Periode abweicht."
   },
   {
    "q": "Was kann ein Breakaway Gap signalisieren?",
    "o": [
     "Stets ein Fehlsignal",
     "Stets das Trendende",
     "Den Bruch eines wichtigen Niveaus, den Beginn eines neuen Trends",
     "Nichts, es ist nur Zufall"
    ],
    "e": "Ein Breakaway Gap erscheint beim Bruch eines wichtigen Niveaus und signalisiert einen neuen Trend."
   },
   {
    "q": "Was kann ein Exhaustion Gap signalisieren?",
    "o": [
     "Stets einen sofortigen Anstieg",
     "Es hat keine Bedeutung",
     "Die Erschöpfung des Trends und eine nahende Umkehr",
     "Stets eine Stärkung des Trends"
    ],
    "e": "Ein Exhaustion Gap erscheint am Ende eines langen Trends und signalisiert Erschöpfung."
   },
   {
    "q": "Was bedeutet „Gap Fill“?",
    "o": [
     "Die Lücke verschwindet dauerhaft",
     "Die Bezeichnung des Tagesschlusses",
     "Der Kurs kehrt zurück und füllt die frühere Lücke",
     "Die Lücke weitet sich am nächsten Tag"
    ],
    "e": "Ein Gap Fill bedeutet, dass der Kurs zurückkehrt und die früher entstandene Lücke füllt."
   },
   {
    "q": "Warum beobachten Trader, ob eine Lücke gefüllt wird?",
    "o": [
     "Es ist nur aus ästhetischen Gründen interessant",
     "Weil jede Lücke gefüllt werden muss",
     "Es ist egal",
     "Es kann die echte Stärke der Bewegung offenlegen"
    ],
    "e": "Ob eine Lücke gefüllt wird, kann Stärke und Dauerhaftigkeit der zugrunde liegenden Bewegung offenlegen."
   }
  ]
 },
 "42": {
  "t": "Das Kopf-Schulter-Muster erkennen",
  "s": "Ein genauer Blick auf das Umkehrmuster mit drei Hochs",
  "cards": [
   {
    "t": "Die drei Teile: linke Schulter, Kopf, rechte Schulter",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Kopf-Schulter</strong>-Muster besteht aus drei Hochs: einem niedrigeren Hoch (linke Schulter), einem höheren mittleren Hoch (Kopf), dann wieder einem niedrigeren Hoch (rechte Schulter).</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"38.0\" y1=\"96.9\" x2=\"38.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"102.5\" width=\"16\" height=\"22.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"91.2\" x2=\"70.0\" y2=\"108.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"96.9\" width=\"16\" height=\"5.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"40.3\" x2=\"102.0\" y2=\"99.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"46.0\" width=\"16\" height=\"50.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"34.6\" x2=\"134.0\" y2=\"68.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"46.0\" width=\"16\" height=\"17.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"17.7\" x2=\"166.0\" y2=\"65.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"23.3\" width=\"16\" height=\"39.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"12.0\" x2=\"198.0\" y2=\"54.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"23.3\" width=\"16\" height=\"25.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"40.3\" x2=\"230.0\" y2=\"82.7\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"48.8\" width=\"16\" height=\"28.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"71.4\" x2=\"262.0\" y2=\"96.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"77.1\" width=\"16\" height=\"14.1\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Klassisches Kopf-Schulter: linke Schulter – Kopf (am höchsten) – rechte Schulter</p>"
   },
   {
    "t": "Die Rolle der Nackenlinie",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Nackenlinie</strong> verbindet die beiden Tiefs (die Täler zwischen den Schultern) — das Muster gilt als bestätigt, wenn der Kurs diese Linie überzeugend nach unten bricht.</p>"
   },
   {
    "t": "Warum ist es ein Umkehrsignal?",
    "b": "<p>Das Muster zeigt, dass der Aufwärtstrend <strong style=\"color:#CC66FF\">immer schwächere Hochs</strong> erreicht (die rechte Schulter liegt unter dem Kopf), was die allmähliche Erschöpfung des Kaufdrucks signalisiert.</p>"
   },
   {
    "t": "Inverse Kopf-Schulter",
    "b": "<p>Es gibt auch eine <strong style=\"color:#CC66FF\">umgekehrte Version</strong> (inverse Kopf-Schulter), die am Ende eines Abwärtstrends erscheint und eine bullische Umkehr signalisieren kann — das Spiegelbild des klassischen Musters.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht das Kopf-Schulter-Muster?",
    "o": [
     "Aus vier gleich großen Hochs gleicher Höhe hintereinander",
     "Aus zwei gleich großen Hochs mit einem tieferen Tal dazwischen",
     "Aus drei Hochs, wobei das mittlere (der „Kopf“) das höchste ist",
     "Aus nur einem einzigen Hoch im ganzen Chartmuster"
    ],
    "e": "Kopf-Schulter besteht aus drei Hochs, wobei das mittlere (der „Kopf“) das höchste ist."
   },
   {
    "q": "Welche Rolle hat die Nackenlinie?",
    "o": [
     "Eine Linie vom Kopfhoch zum Hoch der rechten Schulter",
     "Keine, die Nackenlinie ist reine Zierde ohne Funktion",
     "Nur ein eigenständiges Maß des durchschnittlichen Tagesvolumens",
     "Die Linie durch die Tiefs der Schultern; ihr Bruch stärkt das Signal"
    ],
    "e": "Die Nackenlinie verbindet die beiden Schultertiefs; ihr Bruch bestätigt das Umkehrsignal."
   },
   {
    "q": "Was signalisiert dieses Muster typischerweise?",
    "o": [
     "Nichts — Kopf-Schulter-Formen sind reines Chartrauschen",
     "Stets einen sofortigen, extremen Anstieg in der nächsten Minute",
     "Eine Abwärtsumkehr, typischerweise am Hoch eines Aufwärtstrends",
     "Einen garantiert anhaltenden starken Anstieg in der nächsten Zeit"
    ],
    "e": "Kopf-Schulter signalisiert typischerweise eine mögliche Abwärtsumkehr am Ende eines Aufwärtstrends."
   },
   {
    "q": "Warum zählt Volumen beim Bruch der Nackenlinie?",
    "o": [
     "Weil der Bruch bei niedrigem Volumen verlässlicher ist",
     "Weil Volumen nur bei Kerzenmustern relevant ist",
     "Tut es nicht — Volumen ist für Nackenlinienbrüche irrelevant",
     "Hohes Volumen kann bestätigen, dass der Bruch echt und verlässlich ist"
    ],
    "e": "Hohes Volumen beim Bruch der Nackenlinie kann bestätigen, dass der Bruch echt und das Signal verlässlich ist."
   },
   {
    "q": "Was ist eine inverse Kopf-Schulter?",
    "o": [
     "Ein technischer Indikator, der den Tagesdurchschnittskurs genau verfolgt",
     "Der offizielle, angekündigte Marktschluss täglich zur selben Zeit",
     "In jeder Hinsicht genau dasselbe wie das klassische Muster",
     "Das Spiegelbild des Musters, am Ende eines Abwärtstrends, mit bullischem Signal"
    ],
    "e": "Die inverse Kopf-Schulter ist das Spiegelbild des klassischen Musters, am Ende eines Abwärtstrends, mit bullischem Signal."
   }
  ]
 }
});
