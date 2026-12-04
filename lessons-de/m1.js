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

// ---- Teil 2: Lektionen 43–78 ----
Object.assign(window.LESSONS_DE, {
 "43": {
  "t": "Doppeltop und Doppelboden erkennen",
  "s": "Wenn der Markt dasselbe Niveau zweimal testet",
  "cards": [
   {
    "t": "Was ist ein Doppeltop?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Doppeltop</strong> entsteht, wenn der Kurs zweimal ein ähnliches Hoch erreicht, aber beide Male zurückprallt — er zeichnet eine Form wie den Buchstaben „M“.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"49.4\" x2=\"54.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"56.9\" width=\"16\" height=\"67.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"41.9\" x2=\"86.0\" y2=\"86.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"56.9\" width=\"16\" height=\"22.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"83.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"19.5\" width=\"16\" height=\"59.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"49.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"19.5\" width=\"16\" height=\"22.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"30.7\" x2=\"182.0\" y2=\"79.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"41.9\" width=\"16\" height=\"29.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"19.5\" x2=\"214.0\" y2=\"75.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"27.0\" width=\"16\" height=\"44.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"19.5\" x2=\"246.0\" y2=\"68.1\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"27.0\" width=\"16\" height=\"33.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Doppeltop: zwei ähnlich hohe Hochs mit einem tieferen Tal dazwischen</p>"
   },
   {
    "t": "Was ist ein Doppelboden?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Doppelboden</strong> ist sein Spiegelbild: Der Kurs erreicht zweimal ein ähnliches Tief und prallt beide Male ab — er zeichnet eine Form wie den Buchstaben „W“, als bullisches Signal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"12.0\" x2=\"54.0\" y2=\"71.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"15.7\" width=\"16\" height=\"48.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"56.9\" x2=\"86.0\" y2=\"109.3\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"64.4\" width=\"16\" height=\"37.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"90.6\" x2=\"118.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"101.8\" width=\"16\" height=\"18.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"71.9\" x2=\"150.0\" y2=\"124.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"79.4\" width=\"16\" height=\"41.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"75.6\" x2=\"182.0\" y2=\"120.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"79.4\" width=\"16\" height=\"33.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"83.1\" x2=\"214.0\" y2=\"116.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"90.6\" width=\"16\" height=\"22.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"34.5\" x2=\"246.0\" y2=\"94.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"41.9\" width=\"16\" height=\"48.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Doppelboden: zwei ähnlich tiefe Tiefs mit einem höheren Hoch dazwischen</p>"
   },
   {
    "t": "Warum auf Bestätigung warten?",
    "b": "<p>Das Muster gilt erst als bestätigt, wenn der Kurs <strong style=\"color:#CC66FF\">das Zwischenhoch/-tief bricht</strong> (die „Nackenlinie“) — zwei ähnliche Niveaus allein garantieren keine Umkehr.</p>"
   },
   {
    "t": "Warum zählt nachlassendes Volumen am zweiten Hoch/Tief?",
    "b": "<p>Ist das <strong style=\"color:#CC66FF\">Volumen am zweiten Hoch/Tief niedriger</strong> als am ersten, kann das bestätigen, dass das zugrunde liegende Momentum nachlässt, was die Wahrscheinlichkeit einer Umkehr erhöht.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Doppeltop-Muster?",
    "o": [
     "Eine ununterbrochen gerade steigende Linie ohne Halt",
     "Zwei ähnlich hohe Hochs mit einem Tief dazwischen",
     "Drei gleich große Hochs gleicher Höhe hintereinander",
     "Nur ein einziges Hoch im ganzen Chartmuster"
    ],
    "e": "Ein Doppeltop besteht aus zwei ähnlich hohen Hochs mit einem Tief (Tal) dazwischen."
   },
   {
    "q": "Was signalisiert das Doppelboden-Muster?",
    "o": [
     "Stets einen sofortigen, extremen Absturz in der nächsten Minute",
     "Eine starke Fortsetzung des Abwärtstrends",
     "Einen garantiert anhaltenden starken Fall in der nächsten Zeit",
     "Eine mögliche Aufwärtsumkehr am Ende eines Abwärtstrends"
    ],
    "e": "Ein Doppelboden kann eine mögliche Aufwärtsumkehr signalisieren, typischerweise am Ende eines Abwärtstrends."
   },
   {
    "q": "Warum zählt es, dass die beiden Hochs/Tiefs ähnlich hoch sind?",
    "o": [
     "Weil ein großer Unterschied stets ein stärkeres, verlässlicheres Signal gibt",
     "Tut es nicht, jede andere Höhe ist stets akzeptabel",
     "Weil ähnliche Höhen in echten Marktdaten nie vorkommen",
     "Es bestätigt, dass das Niveau der Bewegung zweimal standhielt"
    ],
    "e": "Ähnlich hohe Hochs/Tiefs bestätigen, dass das Niveau der Kursbewegung zweimal standhielt."
   },
   {
    "q": "Welche Rolle hat das Zwischentief/-hoch (Nackenlinie)?",
    "o": [
     "Es markiert den höchsten Punkt des Musters",
     "Sein Bruch bestätigt die Gültigkeit des Umkehrmusters",
     "Es ist nur Zierde; die Ausbruchsrichtung ist davon unabhängig",
     "Es zeigt nur die Symmetrie des Musters, ohne Bedeutung"
    ],
    "e": "Der Bruch des Zwischenniveaus (Nackenlinie) bestätigt die Gültigkeit des Doppeltop-/Doppelboden-Signals."
   },
   {
    "q": "Warum ist auch bei diesem Muster Bestätigung nötig?",
    "o": [
     "Ist sie nicht, das Muster allein ist stets ein völlig ausreichendes Signal",
     "Wie jedes Chartmuster ist es für sich nicht zu 100 % verlässlich",
     "Weil dieses Muster stets ein falsches, irreführendes Signal gibt",
     "Weil Bestätigung die Entscheidungsqualität in keinem Fall verbessert"
    ],
    "e": "Wie bei jedem Chartmuster zählt Bestätigung, weil keines für sich zu 100 % verlässlich ist."
   }
  ]
 },
 "44": {
  "t": "Bull-Flag- und Bear-Flag-Muster",
  "s": "Eine kurze Pause nach einer starken Bewegung, bevor sie weiterläuft",
  "cards": [
   {
    "t": "Was ist eine Bull Flag?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Bull Flag</strong> ist eine kurze, leicht abwärts oder seitwärts gerichtete Konsolidierung (die „Flagge“) nach einem starken Anstieg (dem „Mast“) — sie setzt sich typischerweise nach oben, in die frühere Richtung, fort.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"38.0\" y1=\"113.5\" x2=\"38.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"117.1\" width=\"16\" height=\"3.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"66.4\" x2=\"70.0\" y2=\"120.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"73.6\" width=\"16\" height=\"43.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"77.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"19.2\" width=\"16\" height=\"54.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"15.6\" x2=\"134.0\" y2=\"37.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"19.2\" width=\"16\" height=\"10.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"26.5\" x2=\"166.0\" y2=\"48.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"30.1\" width=\"16\" height=\"10.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"33.8\" x2=\"198.0\" y2=\"55.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"41.0\" width=\"16\" height=\"7.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"37.4\" x2=\"230.0\" y2=\"59.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"44.6\" width=\"16\" height=\"3.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"30.1\" x2=\"262.0\" y2=\"48.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"37.4\" width=\"16\" height=\"7.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bull Flag: nach einem starken Mast (Anstieg) eine sanft abwärts geneigte Konsolidierung</p>"
   },
   {
    "t": "Was ist eine Bear Flag?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Bear Flag</strong> ist ihr Spiegelbild: eine kurze, leicht aufwärts oder seitwärts gerichtete Konsolidierung nach einem starken Fall („Mast“), die sich typischerweise nach unten fortsetzt.</p>"
   },
   {
    "t": "Warum zählt sinkendes Volumen in der Flaggenphase?",
    "b": "<p>Während der Flaggen-Konsolidierung <strong style=\"color:#CC66FF\">sinkt das Volumen typischerweise</strong> — ein Zeichen, dass der Markt nach der großen Bewegung nur Luft holt, keine echte Trendwende.</p>"
   },
   {
    "t": "Wo liegt der typische Einstiegspunkt?",
    "b": "<p>Viele Trader steigen <strong style=\"color:#CC66FF\">beim Bruch der oberen (Bull Flag) oder unteren (Bear Flag) Trendlinie der Flagge</strong> ein, in Erwartung einer Fortsetzung in Mastrichtung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Bull-Flag-Muster?",
    "o": [
     "Eine langsame, U-förmige Rundung mit anschließendem scharfem Fall",
     "Vier gleich große Kerzen gleicher Höhe hintereinander",
     "Ein scharfer Anstieg (Mast), dann eine sanft geneigte, enge Konsolidierung",
     "Ein scharfer Fall, dann eine lange, langsame, richtungslose Konsolidierung"
    ],
    "e": "Eine Bull Flag besteht aus einem scharfen Anstieg (Mast) und einer sanft geneigten, engen Flaggen-Konsolidierung."
   },
   {
    "q": "Was signalisiert ein Bull-Flag-Ausbruch typischerweise?",
    "o": [
     "Das Trendende und eine Seitwärtsphase",
     "Die Fortsetzung der früheren Aufwärtsbewegung",
     "Eine dauerhafte, vollständige Umkehr nach unten, stets garantiert",
     "Das Ende des früheren Anstiegs und eine Wende nach unten"
    ],
    "e": "Ein Bull-Flag-Ausbruch signalisiert typischerweise die Fortsetzung der früheren starken Aufwärtsbewegung."
   },
   {
    "q": "Warum sinkt das Volumen in der Flaggenphase typischerweise?",
    "o": [
     "Weil der Markt in der Flaggenphase offiziell geschlossen ist",
     "In der Pause handeln weniger aktive Teilnehmer",
     "Weil der Broker den Handel in solchen Zeiten bewusst einschränkt",
     "Es sinkt nicht, es steigt während der Konsolidierung stets"
    ],
    "e": "In der Flaggenphase (Konsolidierung) sinkt das Volumen typischerweise, weil weniger aktive Teilnehmer handeln."
   },
   {
    "q": "Was ist eine Bear Flag?",
    "o": [
     "Ein symmetrisches Dreieck ohne Trend",
     "Eine steigende Flagge nach einem starken Anstieg",
     "Das Spiegelbild der Bull Flag: ein scharfer Fall, dann eine leicht steigende Konsolidierung",
     "In jeder Hinsicht genau dasselbe wie eine Bull Flag"
    ],
    "e": "Eine Bear Flag spiegelt die Bull Flag: Nach einem scharfen Fall folgt eine leicht steigende, enge Konsolidierung."
   },
   {
    "q": "Warum zählt die Länge des Masts zur Zielschätzung?",
    "o": [
     "Weil das Ziel stets genau der Breite der Flagge entspricht",
     "Viele projizieren die Mastlänge vom Ausbruch aus, um das Ziel zu schätzen",
     "Tut sie nicht, das Ziel ist stets ein fester, vorgegebener Wert",
     "Weil die Mastlänge nur das Volumen beeinflusst, nicht das Ziel"
    ],
    "e": "Viele projizieren die Länge des Anfangsmasts vom Ausbruchspunkt aus, um ein mögliches Ziel zu schätzen."
   }
  ]
 },
 "45": {
  "t": "Der Stochastik-Oszillator",
  "s": "Ein weiteres Momentum-Messgerät, mit anderer Logik als der RSI",
  "cards": [
   {
    "t": "Was ist der Stochastik-Oszillator?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Stochastik-Oszillator</strong> ist ein Momentum-Indikator von 0–100, der misst, wo der Schlusskurs zwischen dem Höchst- und Tiefstkurs eines Zeitraums liegt.</p>"
   },
   {
    "t": "Die %K- und %D-Linien",
    "b": "<p>Der Indikator hat zwei Linien: <strong style=\"color:#CC66FF\">%K (schneller) und %D (ein geglätteter Durchschnitt von %K, langsamer)</strong> — ihre Kreuzungen dienen oft als Handelssignale.</p>"
   },
   {
    "t": "Überkaufte und überverkaufte Zonen",
    "b": "<p>Traditionell gilt <strong style=\"color:#CC66FF\">über 80 als überkauft, unter 20 als überverkauft</strong> — ähnlich wie beim RSI, doch die Stochastik reagiert schneller und empfindlicher auf kurzfristige Kursänderungen.</p>"
   },
   {
    "t": "Worin unterscheidet sie sich wirklich vom RSI?",
    "b": "<p>Während der RSI <strong style=\"color:#CC66FF\">Geschwindigkeit und Ausmaß</strong> von Kursänderungen misst, betrachtet die Stochastik, wo der Schluss innerhalb der Spanne liegt — daher signalisiert die Stochastik oft früher, aber verrauschter als der RSI.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst der Stochastik-Oszillator?",
    "o": [
     "Die monatliche Gesamtänderung der Marktkapitalisierung eines Unternehmens",
     "Das Verhältnis von Volumen und Kurs",
     "Die Lage des Schlusskurses innerhalb der jüngsten Kursspanne",
     "Die genaue Tagesprovision des Brokers in Forint"
    ],
    "e": "Die Stochastik misst, wo der Schlusskurs innerhalb der jüngsten Kursspanne liegt."
   },
   {
    "q": "In welchem Bereich bewegt sich ihr Wert?",
    "o": [
     "Nur positive ganze Zahlen, ohne Obergrenze",
     "Stets genau null, ein fester Wert, der sich nie ändert",
     "Zwischen −50 und +50",
     "Zwischen 0 und 100, auf der eigenen Skala der Stochastik"
    ],
    "e": "Der Wert der Stochastik bewegt sich zwischen 0 und 100."
   },
   {
    "q": "Was signalisiert beim Stochastik-Oszillator traditionell einen überkauften Zustand?",
    "o": [
     "Ein Wert von genau 50, der Mittelpunkt",
     "Ein Wert unter 20, ein niedriges Niveau",
     "Ein negativer Wert, der theoretisch nie vorkommen kann",
     "Ein Wert über 80"
    ],
    "e": "Traditionell gilt ein Stochastik-Wert über 80 als überkauft."
   },
   {
    "q": "Wie hängen die %K- und %D-Linien zusammen?",
    "o": [
     "Die beiden Linien sind völlig voneinander unabhängig",
     "%D ist eine geglättete, gleitende Version von %K",
     "Es gibt nur eine Linie, die andere ist fiktiv",
     "%K ist in jedem Moment stets das Doppelte von %D"
    ],
    "e": "Die %D-Linie ist eine geglättete, gleitende Durchschnittsversion der %K-Linie."
   },
   {
    "q": "Wann kann die Stochastik verlässlichere Signale geben?",
    "o": [
     "Während eines kräftigen Einbahntrends, durchgehend",
     "In einem seitwärts laufenden Markt, in dem Extreme oft drehen",
     "Nur wenn der Markt an dem Tag ganz geschlossen ist",
     "Sie gibt in keiner Marktlage verlässliche Signale"
    ],
    "e": "Die Stochastik kann in einem seitwärts laufenden, spannengebundenen Markt verlässlichere Signale geben."
   }
  ]
 },
 "46": {
  "t": "Multi-Timeframe-Analyse",
  "s": "Warum du nicht nur einen Chart ansehen solltest",
  "cards": [
   {
    "t": "Was ist Multi-Timeframe-Analyse?",
    "b": "<p><strong style=\"color:#CC66FF\">Multi-Timeframe-Analyse</strong> bedeutet, denselben Wert auf mehreren Zeitrahmen (z. B. Tag, 1 Stunde, 5 Minuten) zu untersuchen, bevor man entscheidet.</p>"
   },
   {
    "t": "Warum zählt das Verständnis des „größeren Bildes“?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">auf kurzem Zeitrahmen (z. B. 1 Minute) gesehenes Signal</strong> ist weit verlässlicher, wenn es mit dem Haupttrend auf längerem Zeitrahmen (z. B. Tag) übereinstimmt — kurzfristige Signale gegen den Trend sind riskanter.</p>"
   },
   {
    "t": "Typischer Ansatz: Top-down",
    "b": "<p>Viele erfahrene Trader <strong style=\"color:#CC66FF\">beginnen beim längeren Zeitrahmen</strong> (allgemeinen Trend und Schlüsselniveaus bestimmen) und gehen dann zu immer kürzeren Zeitrahmen, um das genaue Einstiegstiming zu finden.</p>"
   },
   {
    "t": "Warum können zu viele Zeitrahmen gleichzeitig verwirren?",
    "b": "<p>Versuchst du, <strong style=\"color:#CC66FF\">zu viele widersprüchliche Signale</strong> auf verschiedenen Zeitrahmen gleichzeitig abzuwägen, gerätst du leicht in eine „Analyse-Lähmung“ — es lohnt sich, sich auf 2–3 Zeitrahmen zu beschränken.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern der Multi-Timeframe-Analyse?",
    "o": [
     "Mehrere Zeitrahmen gemeinsam zu untersuchen, um das größere Bild zu verstehen",
     "Einen einzigen Zeitrahmen möglichst minutengenau zu analysieren",
     "Allein die aufsummierte Gesamtmenge des Tagesvolumens",
     "In jedem Fall nur den einzigen kürzesten Zeitrahmen zu untersuchen"
    ],
    "e": "Multi-Timeframe-Analyse bedeutet, mehrere Zeitrahmen gemeinsam zu untersuchen, um das größere Marktbild zu verstehen."
   },
   {
    "q": "Warum ist es wichtig, auch den höheren Zeitrahmen anzusehen?",
    "o": [
     "Weil das Gesetz jeden Trader zur Nutzung des Tagescharts verpflichtet",
     "Es hilft, ein wichtiges, größeres Niveau nicht zu übersehen",
     "Ist es nicht, nur der Handelszeitrahmen zählt wirklich",
     "Weil der höhere Zeitrahmen den kürzeren stets automatisch übersteuert"
    ],
    "e": "Der Blick auf den höheren Zeitrahmen hilft, ein wichtiges, größeres Niveau nicht zu übersehen."
   },
   {
    "q": "Warum ist ein Niveau stärker, wenn es auf mehreren Zeitrahmen sichtbar ist?",
    "o": [
     "Mehrere Trader mit unterschiedlichen Horizonten beobachten womöglich dasselbe Niveau",
     "Weil kürzere Zeitrahmen stets genauere Niveaus zeigen",
     "Weil ein Multi-Timeframe-Niveau stets bloßer Zufall ist",
     "Ist es nicht, es ist auf jedem Zeitrahmen gleich bedeutsam"
    ],
    "e": "Ein auf mehreren Zeitrahmen sichtbares Niveau ist stärker, weil es ein breiterer Kreis von Tradern mit verschiedenen Horizonten beobachtet."
   },
   {
    "q": "Welchen praktischen Ansatz empfehlen viele?",
    "o": [
     "Nur den kürzesten Zeitrahmen ansehen und alles andere ignorieren",
     "Den Trend auf einem höheren und den genauen Einstieg auf einem niedrigeren Zeitrahmen finden",
     "Nur den höchsten Zeitrahmen ansehen und auch den Einstieg darauf stützen",
     "Zeitrahmen zufällig wechseln, ohne Analyse oder Logik"
    ],
    "e": "Viele bestimmen den Haupttrend auf einem höheren Zeitrahmen und suchen dann den genauen Einstieg auf einem niedrigeren."
   },
   {
    "q": "Ein Sonderfall welches früher gelernten Prinzips ist diese Technik?",
    "o": [
     "Des Konfluenzprinzips",
     "Des Kelly-Kriteriums, das nur die Einsatzgröße betrifft",
     "Des täglichen Verlustlimits, das das Risikomanagement betrifft",
     "Des Ausführungsmodells des Brokers, das Gebühren betrifft"
    ],
    "e": "Die Multi-Timeframe-Analyse ist ein Sonderfall der Konfluenz, bei dem sich Zeitrahmen statt Indikatoren gegenseitig bestätigen."
   }
  ]
 },
 "47": {
  "t": "Grundlagen von Tape Reading und Orderflow",
  "s": "Rohe Orderdaten lesen, ohne Chart",
  "cards": [
   {
    "t": "Was ist Tape Reading?",
    "b": "<p><strong style=\"color:#CC66FF\">Tape Reading</strong> bedeutet, Echtzeit-Trades (Time & Sales) zu beobachten — wer wann zu welchem Kurs wie viel verkauft/gekauft hat — und rohe Marktaktivität ohne Chart zu lesen.</p>"
   },
   {
    "t": "Was ist Orderflow?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Orderflow</strong>-Analyse untersucht, wie Orders in Echtzeit eintreffen und ausgeführt werden — sie hilft einzuschätzen, ob in einem Moment Kauf- oder Verkaufsdruck überwiegt.</p>"
   },
   {
    "t": "Warum ist diese Fähigkeit schwer zu meistern?",
    "b": "<p>Tape Reading verlangt <strong style=\"color:#CC66FF\">extrem schnelle, intensive Mustererkennung</strong> — viele erfahrene Trader verbringen Jahre damit, die „Sprache“ des Orderflows zu lernen, bevor sie wirklich nutzbares Wissen daraus ziehen.</p>"
   },
   {
    "t": "Warum ist es als Ergänzung zur technischen Analyse wichtig?",
    "b": "<p>Während chartbasierte Analyse den <strong style=\"color:#CC66FF\">vergangenen</strong> Kurs zeigt, kann Tape Reading echten Kauf-/Verkaufsdruck <strong style=\"color:#CC66FF\">genau jetzt</strong> offenlegen, noch bevor er im Chart erscheint.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Tape Reading?",
    "o": [
     "Das Lesen des Jahresberichts eines Unternehmens",
     "Die Analyse von Chartmustern",
     "Die einfache Differenz zwischen Tageseröffnung und -schluss",
     "Das Beobachten von Echtzeit-Trades (Time & Sales)"
    ],
    "e": "Tape Reading heißt, Echtzeit-Trades zu beobachten: wer wann wie viel gehandelt hat."
   },
   {
    "q": "Was untersucht die Orderflow-Analyse?",
    "o": [
     "Nur den täglichen Schlusskurs",
     "Den Inhalt des Quartalsberichts des Unternehmens",
     "Wie Orders in Echtzeit eintreffen und ausgeführt werden",
     "Die Marktkapitalisierung des Unternehmens"
    ],
    "e": "Die Orderflow-Analyse untersucht, wie Orders in Echtzeit eintreffen und ausgeführt werden."
   },
   {
    "q": "Warum ist Tape Reading schwer zu meistern?",
    "o": [
     "Es braucht schnelle, intensive Mustererkennung und kann Jahre dauern",
     "Weil es auf den meisten Plattformen verboten ist",
     "Weil es nur ein theoretischer Begriff ist",
     "Ist es nicht, man kann es sofort"
    ],
    "e": "Tape Reading erfordert schnelle, intensive Mustererkennung, die viele über Jahre lernen."
   },
   {
    "q": "Warum ist es eine nützliche Ergänzung zur Chartanalyse?",
    "o": [
     "Es zeigt nur historische Daten",
     "Es ist nur für langfristige Anleger nützlich",
     "Es kann echten Druck genau jetzt zeigen, bevor er im Chart erscheint",
     "Ist es nicht, es ist überflüssig"
    ],
    "e": "Tape Reading kann echten Kauf-/Verkaufsdruck im aktuellen Moment zeigen, vor dem Chart."
   },
   {
    "q": "Was bedeuten „Time & Sales“-Daten?",
    "o": [
     "Das Gründungsjahr der börsennotierten Firma",
     "Die Öffnungszeiten des Brokers",
     "Die Eröffnungs- und Schlusszeiten des Tages",
     "Eine Echtzeitliste der Trades: Zeit, Kurs, Menge"
    ],
    "e": "„Time & Sales“ ist eine Echtzeitliste der Trades: Zeit, Kurs und Menge."
   }
  ]
 },
 "58": {
  "t": "Das Cup-and-Handle-Muster",
  "s": "Tasse und Henkel — ein Fortsetzungsmuster",
  "cards": [
   {
    "t": "Was ist Cup and Handle?",
    "b": "<p><strong style=\"color:#CC66FF\">Cup and Handle</strong> (Tasse mit Henkel) ist ein Fortsetzungsmuster: eine abgerundete, U-förmige Senke (die Tasse), gefolgt von einer kleineren, leicht abwärts geneigten Konsolidierung (dem Henkel), bevor sich der Trend nach oben fortsetzt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"6.0\" y1=\"16.3\" x2=\"6.0\" y2=\"42.1\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"-2.0\" y=\"20.6\" width=\"16\" height=\"12.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"38.0\" y1=\"29.2\" x2=\"38.0\" y2=\"85.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"33.5\" width=\"16\" height=\"43.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"72.1\" x2=\"70.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"76.4\" width=\"16\" height=\"43.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"85.0\" x2=\"102.0\" y2=\"123.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"93.6\" width=\"16\" height=\"25.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"55.0\" x2=\"134.0\" y2=\"97.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"63.6\" width=\"16\" height=\"30.1\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"29.2\" x2=\"166.0\" y2=\"67.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"37.8\" width=\"16\" height=\"25.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"20.6\" x2=\"198.0\" y2=\"46.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"29.2\" width=\"16\" height=\"8.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"24.9\" x2=\"230.0\" y2=\"55.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"29.2\" width=\"16\" height=\"17.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"37.8\" x2=\"262.0\" y2=\"63.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"46.4\" width=\"16\" height=\"8.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"294.0\" y1=\"12.0\" x2=\"294.0\" y2=\"59.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"286.0\" y=\"20.6\" width=\"16\" height=\"34.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Cup and Handle: abgerundete U-Form (Tasse), dann ein kleinerer Rücksetzer (Henkel)</p>"
   },
   {
    "t": "Warum zählt die abgerundete Form?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">abgerundete, nicht V-förmige</strong> Form der Tasse zeigt, dass der Verkaufsdruck allmählich nachließ und sich dann der Kaufdruck allmählich aufbaute — keine plötzliche Panikumkehr.</p>"
   },
   {
    "t": "Die Rolle des „Henkels“",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Henkel</strong> ist ein kurzer, milder Rücksetzer nach dem rechten Tassenrand — er „schüttelt“ ungeduldige Trader ab, bevor der echte Ausbruch erfolgt.</p>"
   },
   {
    "t": "Wo liegt der typische Einstiegspunkt?",
    "b": "<p>Viele Trader steigen <strong style=\"color:#CC66FF\">beim Bruch der oberen Henkel-Trendlinie</strong> ein, in Erwartung eines Ausbruchs über den Tassenrand (den früheren Widerstand).</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht das Cup-and-Handle-Muster?",
    "o": [
     "Nur aus einem einzigen scharfen, sofortigen Hoch im ganzen Muster",
     "Aus zwei gleich großen parallelen horizontalen Linien nebeneinander",
     "Aus einer V-förmigen Senke und einem scharfen Hoch",
     "Aus einer abgerundeten, U-förmigen Senke und einem kleineren Rücksetzer"
    ],
    "e": "Cup and Handle besteht aus einer abgerundeten, U-förmigen Senke (Tasse) und einem kleineren Rücksetzer (Henkel)."
   },
   {
    "q": "Was signalisiert der Ausbruch nach dem Henkel typischerweise?",
    "o": [
     "Eine starke bärische Umkehr",
     "Eine dauerhafte Umkehr des Trends nach unten",
     "Das Ende des Anstiegs und einen Fall unter die Tasse",
     "Die Fortsetzung des Anstiegs vor der Tasse"
    ],
    "e": "Der Ausbruch nach dem Henkel signalisiert typischerweise die Fortsetzung der Aufwärtsbewegung vor der Tasse."
   },
   {
    "q": "Warum zählt es, dass der Henkel-Rücksetzer flach und nicht tief ist?",
    "o": [
     "Ein tiefer Rücksetzer kann Gültigkeit und Verlässlichkeit des Musters schwächen",
     "Tut es nicht, die Henkeltiefe beeinflusst das Signal nie",
     "Weil die Henkeltiefe eine rein ästhetische Frage ist",
     "Weil ein tieferer Henkel stets ein stärkeres Signal gibt"
    ],
    "e": "Ein zu tiefer Henkel-Rücksetzer kann die Gültigkeit des Musters schwächen und die Scheiterwahrscheinlichkeit erhöhen."
   },
   {
    "q": "Was tun, wenn das Muster nicht wie erwartet vollendet wird?",
    "o": [
     "Wochenlang, unbegrenzt auf die Vollendung warten",
     "Die Positionsgröße automatisch erhöhen, um die Verzögerung auszugleichen",
     "Das Scheitern an einem vorab festgelegten Invalidierungspunkt akzeptieren",
     "Die Zeichen des Scheiterns ignorieren und den Plan unverändert fortsetzen"
    ],
    "e": "Das Scheitern an einem vorab festgelegten Invalidierungspunkt akzeptieren und die Position diszipliniert schließen."
   },
   {
    "q": "Warum zählt das Volumen beim Ausbruch auch bei diesem Muster?",
    "o": [
     "Weil die Tassenform bei niedrigem Volumen sauberer ist",
     "Weil Volumen bei diesem Muster egal ist",
     "Hohes Volumen kann bestätigen, dass der Ausbruch echt und dauerhaft ist",
     "Weil der Ausbruch bei niedrigem Volumen verlässlicher ist"
    ],
    "e": "Hohes Volumen beim Ausbruch kann bestätigen, dass er echt ist und die Bewegung anhält."
   }
  ]
 },
 "59": {
  "t": "Keilmuster",
  "s": "Steigende und fallende Keile — wann sie Fortsetzung, wann Umkehr signalisieren",
  "cards": [
   {
    "t": "Was ist ein steigender Keil?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">steigender Keil</strong> (Rising Wedge) ist eine sich verengende, aufwärts geneigte Formation, in der Hochs und Tiefs steigen, die Tiefs aber schneller — oft ein BÄRISCHES Signal, selbst im Aufwärtstrend.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"70.0\" y1=\"101.2\" x2=\"70.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"105.7\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"70.0\" x2=\"102.0\" y2=\"110.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"78.9\" width=\"16\" height=\"26.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"52.2\" x2=\"134.0\" y2=\"87.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"61.1\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"34.3\" x2=\"166.0\" y2=\"65.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"43.2\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"20.9\" x2=\"198.0\" y2=\"47.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"29.8\" width=\"16\" height=\"13.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"12.0\" x2=\"230.0\" y2=\"38.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"20.9\" width=\"16\" height=\"8.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Steigender Keil: sich verengende, aufwärts geneigte Formation — kann oft einen Fall signalisieren</p>"
   },
   {
    "t": "Was ist ein fallender Keil?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">fallender Keil</strong> (Falling Wedge) ist sein Spiegelbild: eine sich verengende, abwärts geneigte Formation, oft ein BULLISCHES Signal, selbst im Abwärtstrend.</p>"
   },
   {
    "t": "Warum ist das Signal entgegengesetzt zur scheinbaren Richtung?",
    "b": "<p>Bei Keilen <strong style=\"color:#CC66FF\">signalisiert die sich verengende Spanne nachlassendes Momentum</strong> — im steigenden Keil erfolgt der Anstieg mit immer weniger Kraft, was eine baldige Umkehr ankündigen kann.</p>"
   },
   {
    "t": "Wann ist dieses Signal am verlässlichsten?",
    "b": "<p>Ein Keil ist am verlässlichsten, wenn <strong style=\"color:#CC66FF\">sinkendes Volumen seine Bildung begleitet</strong> und danach erhöhtes Volumen den Ausbruch bestätigt — das stützt die Theorie der Momentum-Erschöpfung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet ein Keilmuster?",
    "o": [
     "Nur eine einzige Gerade im ganzen Chartmuster",
     "Zwei zusammenlaufende Trendlinien mit gleicher Neigungsrichtung",
     "Zwei parallele horizontale Trendlinien",
     "Zwei parallele horizontale Linien, die sich nie treffen"
    ],
    "e": "Ein Keil ist durch zwei zusammenlaufende Trendlinien mit gleicher Neigungsrichtung gekennzeichnet."
   },
   {
    "q": "Was signalisiert ein steigender Keil typischerweise?",
    "o": [
     "Eine sichere Fortsetzung des bestehenden Anstiegs",
     "Eine Beschleunigung des Anstiegs",
     "Dass sich der Aufwärtstrend beschleunigt und verstärkt",
     "Trotz Aufwärtsneigung eine mögliche Abwärtsumkehr"
    ],
    "e": "Trotz seiner Aufwärtsneigung signalisiert ein steigender Keil oft eine mögliche Abwärtsumkehr, bei nachlassendem Momentum."
   },
   {
    "q": "Warum sinkt das Volumen während der Keilbildung typischerweise?",
    "o": [
     "Es kann eine abnehmende Marktüberzeugung während der zusammenlaufenden Bewegung spiegeln",
     "Weil der Broker den Handel während eines Keils einschränkt",
     "Es sinkt nicht, es steigt während der Keilbildung stets",
     "Weil der Markt während der Keilbildung offiziell geschlossen ist"
    ],
    "e": "Sinkendes Volumen während eines Keils kann abnehmende Überzeugung und nachlassendes Momentum spiegeln."
   },
   {
    "q": "Worin unterscheidet sich ein Keil von einem Dreieck?",
    "o": [
     "Beim Keil neigen beide Linien in dieselbe Richtung; beim Dreieck kann das abweichen",
     "Kein wesentlicher Unterschied, praktisch dasselbe Muster",
     "Ein Keil ist stets viel größer als jedes Dreieck",
     "Dreiecke kommen unter echten Marktbedingungen nie vor"
    ],
    "e": "Beim Keil neigen beide Linien in dieselbe Richtung, beim Dreieck kann das abweichen."
   },
   {
    "q": "Warum ist es bei diesem Muster wichtig, die Ausbruchsrichtung abzuwarten?",
    "o": [
     "Die Neigung des Keils allein kann über die tatsächliche Ausbruchsrichtung täuschen",
     "Ist es nicht, die Ausbruchsrichtung lässt sich stets genau vorhersagen",
     "Weil der Ausbruch stets in Neigungsrichtung des Keils erfolgt",
     "Weil das Volumen die Ausbruchsrichtung stets eindeutig vorab anzeigt"
    ],
    "e": "Die Neigung des Keils allein kann täuschen, daher lohnt es sich, die tatsächliche Ausbruchsrichtung abzuwarten."
   }
  ]
 },
 "60": {
  "t": "Three White Soldiers und Three Black Crows",
  "s": "Drei aufeinanderfolgende Kerzen als starkes Signal",
  "cards": [
   {
    "t": "Was ist Three White Soldiers?",
    "b": "<p><strong style=\"color:#CC66FF\">Three White Soldiers</strong> (drei weiße Soldaten) besteht aus drei aufeinanderfolgenden grünen Kerzen mit langem Körper, die jeweils höher schließen, mit kleinen Dochten — ein Zeichen starken, anhaltenden Kaufdrucks.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"87.2\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"90.4\" width=\"16\" height=\"34.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"49.6\" x2=\"150.0\" y2=\"93.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"52.8\" width=\"16\" height=\"37.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"55.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"15.1\" width=\"16\" height=\"37.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three White Soldiers: drei aufeinanderfolgende starke grüne Kerzen</p>"
   },
   {
    "t": "Was ist Three Black Crows?",
    "b": "<p><strong style=\"color:#CC66FF\">Three Black Crows</strong> (drei schwarze Krähen) ist das Spiegelbild: drei aufeinanderfolgende rote Kerzen mit langem Körper, die jeweils tiefer schließen — ein Zeichen starken, anhaltenden Verkaufsdrucks.</p>"
   },
   {
    "t": "Warum ist es im Vergleich zu Einzelkerzen ein starkes Signal?",
    "b": "<p>Während eine starke Kerze nur kurzfristiges Momentum zeigt, signalisieren <strong style=\"color:#CC66FF\">drei aufeinanderfolgende Kerzen in dieselbe Richtung</strong> anhaltendes, überzeugendes Momentum, nicht nur eine vorübergehende Spitze.</p>"
   },
   {
    "t": "Warum auch bei diesem Muster Vorsicht?",
    "b": "<p>Nach einem so starken Drei-Kerzen-Lauf entsteht oft ein <strong style=\"color:#CC66FF\">kurzfristig überkaufter/überverkaufter Zustand</strong> — es lohnt sich, auf eine kleine Konsolidierung zu warten, bevor man auf Fortsetzung setzt, um nicht genau am Hoch/Tief der Bewegung einzusteigen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Muster Three White Soldiers?",
    "o": [
     "Drei aufeinanderfolgende große grüne Kerzen, jede höher schließend",
     "Drei aufeinanderfolgende rote Kerzen, jede tiefer schließend",
     "Ein Paar gleichfarbiger, gleicher Kerzen nebeneinander",
     "Nur eine einzige Kerze im ganzen Chartmuster"
    ],
    "e": "Three White Soldiers besteht aus drei aufeinanderfolgenden grünen Kerzen mit großem Körper, die jeweils höher schließen."
   },
   {
    "q": "Was signalisiert das Muster Three Black Crows?",
    "o": [
     "Bullische Fortsetzung und stärkeres Kaufen",
     "Starkes bullisches Momentum und Aufwärtsfortsetzung",
     "Eine bullische Umkehr am Ende eines Abwärtstrends",
     "Starkes, anhaltendes bärisches Momentum und eine mögliche Abwärtsumkehr"
    ],
    "e": "Three Black Crows signalisiert starkes, anhaltendes bärisches Momentum mit möglicher Abwärtsumkehr."
   },
   {
    "q": "Warum ist dieses Musterpaar ein starkes Signal?",
    "o": [
     "Drei aufeinanderfolgende große Kerzen in dieselbe Richtung zeigen starke Dominanz",
     "Ist es nicht, ein unbedeutendes Muster, das man oft ignorieren kann",
     "Weil es stets eine sofortige, garantierte Trendumkehr signalisiert",
     "Weil es nur Chartdekoration ohne echte Bedeutung ist"
    ],
    "e": "Drei aufeinanderfolgende Kerzen mit großem Körper in dieselbe Richtung zeigen starke, klare Marktdominanz."
   },
   {
    "q": "Warum Vorsicht, wenn sich das Muster zu schnell bildet?",
    "o": [
     "Weil schnelle Bildung stets einen längerfristigen Trend garantiert",
     "Weil die Geschwindigkeit die echte Verlässlichkeit nie beeinflusst",
     "Keine Vorsicht nötig, je schneller, desto verlässlicher",
     "Nach einer zu schnellen, parabolischen Bewegung kann früher eine Korrektur kommen"
    ],
    "e": "Bildet sich das Muster zu schnell, mit parabolischer Bewegung, kann eine Korrektur früher kommen."
   },
   {
    "q": "Warum zählen kurze Dochte bei diesem Muster?",
    "o": [
     "Tun sie nicht, die Dochtlänge zählt bei diesem Muster nie",
     "Kurze Dochte zeigen starke, anhaltende Dominanz über den ganzen Zeitraum",
     "Weil die Dochtlänge nur das Volumen beeinflusst, sonst nichts",
     "Weil lange Dochte stets ein stärkeres Signal geben als kurze"
    ],
    "e": "Kurze Dochte zeigen, dass eine Seite (Käufer oder Verkäufer) den ganzen Zeitraum dominierte."
   }
  ]
 },
 "61": {
  "t": "Grundlagen der Ichimoku-Wolke",
  "s": "Ein komplexer japanischer All-in-one-Indikator",
  "cards": [
   {
    "t": "Was ist die Ichimoku-Wolke?",
    "b": "<p><strong style=\"color:#CC66FF\">Ichimoku Kinko Hyo</strong> (kurz Ichimoku-Wolke) ist ein komplexes japanisches Indikatorsystem, das Trend, Momentum und Unterstützungs-/Widerstandsniveaus gleichzeitig in einem Chart zeigt.</p>"
   },
   {
    "t": "Die Rolle der „Wolke“ (Kumo)",
    "b": "<p>Das auffälligste Element des Indikators ist die <strong style=\"color:#CC66FF\">Wolke (Kumo)</strong> — eine gefüllte Fläche zwischen zwei Linien, die als dynamische Unterstützungs-/Widerstandszone wirkt. Kurs über der Wolke deutet auf eine bullische Tendenz, darunter auf eine bärische.</p>"
   },
   {
    "t": "Die Linien Tenkan-sen und Kijun-sen",
    "b": "<p>Kreuzungen der Linien <strong style=\"color:#CC66FF\">Tenkan-sen (schneller)</strong> und <strong style=\"color:#CC66FF\">Kijun-sen (langsamer)</strong> funktionieren mit ähnlicher Logik wie eine Kreuzung gleitender Durchschnitte, als Handelssignal.</p>"
   },
   {
    "t": "Warum kann sie anfangs kompliziert wirken?",
    "b": "<p>Ichimoku zeigt <strong style=\"color:#CC66FF\">fünf verschiedene Linien/Flächen</strong> gleichzeitig, was für Anfänger überladen wirken kann — es lohnt sich, jedes Element einzeln zu verstehen, bevor man das ganze System nutzt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptzweck der Ichimoku-Wolke?",
    "o": [
     "Allein ein einfaches Gesamtmaß des Tagesvolumens",
     "Trend, Momentum und Niveaus mit einem einzigen Indikator zu zeigen",
     "Die offizielle Öffnungszeit des Marktes genau vorab zu bestimmen",
     "Die genaue Monatsprovision des Brokers in Forint zu berechnen"
    ],
    "e": "Ichimoku zeigt Trend, Momentum und Schlüsselniveaus mit einem einzigen, umfassenden Indikatorsystem."
   },
   {
    "q": "Was bedeutet es, wenn der Kurs über der Wolke liegt?",
    "o": [
     "Ein klar bärisches, negatives Signal zur Marktstimmung",
     "Ein bärisches, nach unten zeigendes Signal",
     "Ein bullisches Signal",
     "Nichts, die Lage der Wolke hat nie eine echte Bedeutung"
    ],
    "e": "Kurs über der Wolke gilt allgemein als bullisches Signal."
   },
   {
    "q": "Wofür wird die Tenkan-sen/Kijun-sen-Kreuzung genutzt?",
    "o": [
     "Zur Berechnung der gesamten Tagesprovision des Brokers",
     "Allein zur genauen zahlenmäßigen Messung des Tagesvolumens",
     "Für nichts, sie ist nur ein dekoratives Element",
     "Als kurzfristiges Momentumsignal, wie eine Kreuzung gleitender Durchschnitte"
    ],
    "e": "Die Tenkan-sen/Kijun-sen-Kreuzung gibt ein kurzfristiges Momentumsignal, wie eine Kreuzung gleitender Durchschnitte."
   },
   {
    "q": "Warum kann auch die Dicke der Wolke aussagekräftig sein?",
    "o": [
     "Ist sie nicht, die Dicke trägt nie Information",
     "Eine dickere Wolke kann eine stärkere, dauerhaftere Unterstützungs-/Widerstandszone anzeigen",
     "Weil eine dünnere Wolke stets eine stärkere Zone bedeutet",
     "Weil die Wolkendicke eine rein ästhetische Frage ist"
    ],
    "e": "Eine dickere Wolke kann eine stärkere, dauerhaftere Unterstützungs-/Widerstandszone anzeigen als eine dünne."
   },
   {
    "q": "Warum ist sie für Anfänger komplexer als andere Indikatoren?",
    "o": [
     "Sie hat mehrere Komponenten, die gemeinsam gedeutet werden müssen",
     "Ist sie nicht, sie ist für jeden sofort leicht verständlich",
     "Weil das Gesetz Privatpersonen den Zugang einschränkt",
     "Weil Ichimoku nur auf japanische Märkte anwendbar ist"
    ],
    "e": "Ichimoku hat mehrere Komponenten (Wolke, Tenkan, Kijun, Chikou), die gemeinsam gedeutet werden müssen."
   }
  ]
 },
 "62": {
  "t": "Parabolic SAR",
  "s": "Punkte im Chart, die beim Folgen des Trends helfen",
  "cards": [
   {
    "t": "Was ist der Parabolic SAR?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Parabolic SAR (Stop and Reverse)</strong> ist ein Indikator, der Punkte über oder unter den Kurs setzt und so die Trendrichtung und ein mögliches Trailing-Stop-Niveau zeigt.</p>"
   },
   {
    "t": "Wie zeigt er die Trendrichtung?",
    "b": "<p>Liegen die Punkte <strong style=\"color:#CC66FF\">UNTER dem Kurs</strong>, zeigen sie einen Aufwärtstrend; liegen sie <strong style=\"color:#CC66FF\">DARÜBER</strong>, einen Abwärtstrend.</p>"
   },
   {
    "t": "Warum wird er auch als Stop-Loss-Niveau genutzt?",
    "b": "<p>Viele Trader nutzen die Punkte des Parabolic SAR auch als <strong style=\"color:#CC66FF\">dynamisches, mitlaufendes Stop-Loss-Niveau</strong> — mit fortschreitendem Trend rücken die Punkte immer näher an den Kurs und ziehen den Stop automatisch nach.</p>"
   },
   {
    "t": "Wann ist dieser Indikator am schwächsten?",
    "b": "<p>Der Parabolic SAR gibt <strong style=\"color:#CC66FF\">in einem seitwärts laufenden, trendlosen Markt</strong> oft Fehlsignale, weil die Punkte ständig die Seite wechseln — an einem starken Trendtag kann er dagegen gut funktionieren.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Parabolic SAR?",
    "o": [
     "Ein Kerzenmuster, das dem Doji stark ähnelt",
     "Ein Trendfolge-Indikator, der das Stop-Niveau mit Punkten markiert",
     "Eine mathematische Berechnung des durchschnittlichen Tagesvolumens",
     "Der offizielle Name der monatlichen Wartungsgebühr des Brokers"
    ],
    "e": "Der Parabolic SAR ist ein Trendfolge-Indikator, der ein mögliches Stop-Niveau mit Punkten markiert."
   },
   {
    "q": "Wo liegen die Punkte in einem Aufwärtstrend?",
    "o": [
     "Über dem Kurs, in stetig schrumpfendem Abstand",
     "Unter dem Kurs, allmählich näher rückend",
     "Stets genau in der Mitte des Kurses, an fester Stelle",
     "Zufällig ohne Muster im Chart verstreut"
    ],
    "e": "Im Aufwärtstrend liegen die Punkte unter dem Kurs und rücken allmählich näher."
   },
   {
    "q": "Was signalisiert es, wenn die Punkte auf die andere Seite des Kurses springen?",
    "o": [
     "Stets eine Verstärkung des Trends in dieselbe Richtung",
     "Die offizielle geplante Wartung des Brokersystems",
     "Eine mögliche Trendumkehr",
     "Nichts, es ist ein technischer Fehler des Indikators"
    ],
    "e": "Wechseln die Punkte die Seite, kann das eine mögliche Trendumkehr signalisieren."
   },
   {
    "q": "Warum ist der Parabolic SAR im Seitwärtsmarkt problematisch?",
    "o": [
     "Er kann viele Fehlsignale geben, weil er für Trendfolge entworfen wurde",
     "Weil er nur in einem Trendmarkt überhaupt angezeigt werden kann",
     "Ist er nicht, er ist im Seitwärtsmarkt das genaueste Werkzeug",
     "Weil er im Seitwärtsmarkt gar keine Punkte zeigt"
    ],
    "e": "Im Seitwärtsmarkt kann er viele Fehlsignale geben, da er gezielt für Trendfolge entworfen wurde."
   },
   {
    "q": "Wofür ist er in der Praxis vor allem nützlich?",
    "o": [
     "Zur Bestimmung der offiziellen Öffnungszeit des Marktes",
     "Zur genauen Vorausberechnung der Brokerprovision",
     "Nur dazu, das Tagesvolumen genau zu beziffern",
     "Zum Setzen eines dynamischen, mitlaufenden Trailing-Stop-Niveaus"
    ],
    "e": "Der Parabolic SAR dient vor allem als dynamisches Trailing-Stop-Niveau, das mit dem Trend wandert."
   }
  ]
 },
 "63": {
  "t": "Orderblöcke und Zonen-Trading",
  "s": "Wo große Akteure früher einstiegen — und es vielleicht wieder tun",
  "cards": [
   {
    "t": "Was ist ein Orderblock?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Orderblock</strong> ist eine Kurszone im Chart, in der möglicherweise bedeutende, konzentrierte institutionelle Käufe oder Verkäufe stattfanden — typischerweise erkennbar am unmittelbaren Startpunkt einer starken Bewegung.</p>"
   },
   {
    "t": "Warum beobachtet man diese Zonen?",
    "b": "<p>Die Annahme ist: Waren große Akteure in einer Zone früher aktiv, <strong style=\"color:#CC66FF\">haben sie dort womöglich noch offene Orders</strong>, die erneut ausgelöst werden könnten, wenn der Kurs zurückkehrt.</p>"
   },
   {
    "t": "Ein Orderblock ist eine Zone, keine genaue Linie",
    "b": "<p>Wie klassische Unterstützung/Widerstand sollte man einen Orderblock <strong style=\"color:#CC66FF\">als Zone, nicht als einen exakten Kurs</strong> behandeln — der Kurs reagiert oft innerhalb der Zone, nicht an einem genauen Niveau.</p>"
   },
   {
    "t": "Warum ist seine Bestimmung subjektiv?",
    "b": "<p>Die Bestimmung eines Orderblocks ist <strong style=\"color:#CC66FF\">weitgehend subjektiv</strong> — es gibt keine exakte mathematische Formel, daher können Trader unterschiedlich sehen, wo genau die Zonengrenzen liegen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Orderblock?",
    "o": [
     "Eine Kurszone, in der bedeutende institutionelle Aktivität stattgefunden haben könnte",
     "Ein Indikator, der sich stets mit einer exakten Formel berechnen lässt",
     "Ein von der Börse festgelegtes Pflicht-Kursband",
     "Der offizielle Name der jährlichen Provisionsabrechnung des Brokers"
    ],
    "e": "Ein Orderblock ist eine Kurszone, in der vermutlich früher bedeutende institutionelle Käufe/Verkäufe stattfanden."
   },
   {
    "q": "Warum beobachten Trader Orderblock-Zonen?",
    "o": [
     "Weil das Gesetz jeden Trader zur Beobachtung verpflichtet",
     "Weil dort stets sicherer, garantierter Gewinn wartet",
     "Sie haben nie einen Grund, sie zu beobachten",
     "Dort könnten noch offene Orders liegen und erneut ausgelöst werden"
    ],
    "e": "Die Annahme ist, dass große Akteure, die dort früher aktiv waren, womöglich noch offene Orders dort haben."
   },
   {
    "q": "Warum sollte man einen Orderblock als Zone behandeln?",
    "o": [
     "Weil er stets auf den Cent genau ist, nichts anderes",
     "Weil er rein theoretisch und praktisch nicht anwendbar ist",
     "Der Kurs reagiert oft innerhalb der Zone, nicht an einem genauen Niveau",
     "Weil das Orderblock-Konzept an echten Märkten nie funktioniert"
    ],
    "e": "Ein Orderblock sollte als Zone behandelt werden, weil der Kurs oft innerhalb davon reagiert."
   },
   {
    "q": "Warum ist die Bestimmung eines Orderblocks subjektiv?",
    "o": [
     "Es gibt keine exakte Formel, daher können Trader die Grenzen unterschiedlich ziehen",
     "Weil der Broker ihn stets für jeden Trader genau gleich angibt",
     "Weil es nur eine einzige, allgemein akzeptierte richtige Methode gibt",
     "Ist sie nicht, es gibt überall eine exakte mathematische Formel"
    ],
    "e": "Die Bestimmung von Orderblöcken ist subjektiv, weil es dafür keine exakte mathematische Formel gibt."
   },
   {
    "q": "Wo bildet sich ein Orderblock am ehesten?",
    "o": [
     "Am unmittelbaren Startpunkt einer starken Kursbewegung",
     "Stets mitten am Tag, in einer Seitwärtsphase, ausnahmslos",
     "Nur nach dem offiziellen Marktschluss, nie davor",
     "Nur an Wochenenden, wenn der Markt sonst geschlossen ist"
    ],
    "e": "Ein Orderblock ist typischerweise am unmittelbaren Startpunkt einer starken Bewegung erkennbar."
   }
  ]
 },
 "74": {
  "t": "Dreiecksmuster",
  "s": "Symmetrische, aufsteigende und absteigende Dreiecke",
  "cards": [
   {
    "t": "Symmetrisches Dreieck",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">symmetrisches Dreieck</strong> entsteht, wenn sich der Kurs in einer immer engeren Spanne bewegt, in der Hochs und Tiefs zusammenlaufen — für sich zeigt es keine Richtung an, nur dass ein Ausbruch bevorsteht.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"86.0\" y1=\"12.0\" x2=\"86.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"39.6\" width=\"16\" height=\"82.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"23.0\" x2=\"118.0\" y2=\"100.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"39.6\" width=\"16\" height=\"44.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"45.1\" x2=\"150.0\" y2=\"111.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"61.7\" width=\"16\" height=\"22.1\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"50.7\" x2=\"182.0\" y2=\"94.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"61.7\" width=\"16\" height=\"16.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"56.2\" x2=\"214.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"67.2\" width=\"16\" height=\"11.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Symmetrisches Dreieck: eine von beiden Seiten enger werdende Spanne</p>"
   },
   {
    "t": "Aufsteigendes Dreieck",
    "b": "<p>Beim <strong style=\"color:#CC66FF\">aufsteigenden Dreieck</strong> ist die Obergrenze horizontal (ein Widerstand), während die Tiefs allmählich steigen — typischerweise ein bullisches (nach oben ausbrechendes) Signal.</p>"
   },
   {
    "t": "Absteigendes Dreieck",
    "b": "<p>Beim <strong style=\"color:#CC66FF\">absteigenden Dreieck</strong> ist die Untergrenze horizontal (eine Unterstützung), während die Hochs allmählich fallen — typischerweise ein bärisches (nach unten ausbrechendes) Signal.</p>"
   },
   {
    "t": "Warum zählt das Volumen beim Ausbruch?",
    "b": "<p>Wie bei jedem Konsolidierungsmuster ist ein Dreiecksausbruch <strong style=\"color:#CC66FF\">verlässlicher, wenn er von hohem Volumen begleitet wird</strong> — ein Ausbruch mit niedrigem Volumen erweist sich eher als falsch (Fakeout).</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet ein symmetrisches Dreieck?",
    "o": [
     "Eine fallende obere und eine steigende untere Trendlinie, die zusammenlaufen",
     "Zwei parallele steigende Trendlinien",
     "Eine horizontale obere und eine steigende untere Trendlinie",
     "Eine horizontale obere und eine fallende untere Linie"
    ],
    "e": "Beim symmetrischen Dreieck laufen eine fallende obere und eine steigende untere Trendlinie allmählich zusammen."
   },
   {
    "q": "Was kennzeichnet ein aufsteigendes Dreieck?",
    "o": [
     "Zwei völlig unabhängige, unverbundene Trendlinien",
     "Fallender oberer Widerstand mit horizontaler unterer Unterstützung",
     "Fallende obere und untere Linie, beide abwärts geneigt",
     "Horizontaler oberer Widerstand mit steigender unterer Unterstützungslinie"
    ],
    "e": "Ein aufsteigendes Dreieck hat einen horizontalen oberen Widerstand und eine steigende untere Unterstützungslinie, mit bullischer Tendenz."
   },
   {
    "q": "Warum sinkt das Volumen während der Dreiecksbildung typischerweise?",
    "o": [
     "Es sinkt nicht, es steigt während der Dreiecksbildung stets",
     "Weil der Markt während der Dreiecksbildung offiziell geschlossen ist",
     "Weil der Broker den Handel in solchen Zeiten stets bewusst einschränkt",
     "Konsolidierung und Gleichgewichtssuche gehen oft mit sinkendem Volumen einher"
    ],
    "e": "Während der Dreiecksbildung gehen Konsolidierung und Gleichgewichtssuche oft mit sinkendem Volumen einher."
   },
   {
    "q": "Warum ist es beim symmetrischen Dreieck wichtig, die Ausbruchsrichtung abzuwarten?",
    "o": [
     "Weil ein symmetrisches Dreieck stets nach oben ausbricht",
     "Weil das Volumen die genaue Ausbruchsrichtung stets eindeutig vorab anzeigt",
     "Weil jedes symmetrische Dreieck stets nach oben ausbricht",
     "Anders als die anderen beiden hat ein symmetrisches Dreieck keine eingebaute Tendenz"
    ],
    "e": "Anders als die auf-/absteigenden Versionen hat ein symmetrisches Dreieck keine eingebaute Richtungstendenz."
   },
   {
    "q": "Warum steigt das Volumen im Moment des Ausbruchs typischerweise?",
    "o": [
     "Es steigt nicht, es fällt im Moment des Ausbruchs stets",
     "Die plötzliche Entladung aufgestauter Spannung zieht mehr Teilnehmer an",
     "Weil der Broker das Volumen in solchen Zeiten künstlich automatisch erhöht",
     "Weil Volumen nie mit der echten Stärke des Ausbruchs zusammenhängt"
    ],
    "e": "Die plötzliche Entladung der aufgestauten Konsolidierungsspannung beim Ausbruch zieht oft mehr Teilnehmer an."
   }
  ]
 },
 "75": {
  "t": "Das Harami-Kerzenmuster",
  "s": "Eine kleine Kerze „schwanger“ in einer größeren — ein Zeichen von Unentschlossenheit",
  "cards": [
   {
    "t": "Was ist das Harami-Muster?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Harami</strong> (japanisch für „schwanger“) ist ein Zwei-Kerzen-Muster: Auf eine Kerze mit großem Körper folgt eine viel kleinere Kerze INNERHALB des vorherigen Körpers — ein Zeichen plötzlicher Momentumverlangsamung.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"23.0\" width=\"16\" height=\"99.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"39.6\" x2=\"166.0\" y2=\"67.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"50.7\" width=\"16\" height=\"5.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bärisches Harami: eine große grüne Kerze, dann eine kleine Kerze in ihrem Körper</p>"
   },
   {
    "t": "Bullisches und bärisches Harami",
    "b": "<p>Folgt auf eine <strong style=\"color:#CC66FF\">große rote Kerze</strong> eine kleine Kerze in ihrem Körper, ist das ein bullisches Harami (mögliche Aufwärtsumkehr); folgt sie auf eine <strong style=\"color:#CC66FF\">große grüne Kerze</strong>, ein bärisches Harami (mögliche Abwärtsumkehr).</p>"
   },
   {
    "t": "Warum ist seine Logik das Gegenteil des Engulfing-Musters?",
    "b": "<p>Während das Engulfing-Muster die <strong style=\"color:#CC66FF\">Stärke der zweiten Kerze</strong> betont (sie verschluckt die erste), zeigt das Harami die SCHWÄCHE der zweiten Kerze (sie passt in die erste) — beide können einen Momentumwechsel signalisieren, aber aus unterschiedlichen Gründen.</p>"
   },
   {
    "t": "Warum Vorsicht bei diesem Muster?",
    "b": "<p>Das Harami ist ein <strong style=\"color:#CC66FF\">schwächeres Signal</strong> als viele andere Umkehrmuster — es lohnt sich, auf eine dritte, bestätigende Kerze in diese Richtung zu warten, bevor man darauf basierend eine Position eröffnet.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Harami-Muster?",
    "o": [
     "Drei gleich große Kerzen hintereinander",
     "Eine große Kerze, gefolgt von einer stets noch größeren",
     "Ein Muster aus nur einer Kerze mit langem Docht",
     "Eine Kerze mit großem Körper, gefolgt von einer kleineren in ihrem Körper"
    ],
    "e": "Beim Harami folgt auf eine Kerze mit großem Körper eine viel kleinere Kerze innerhalb des vorherigen Körpers."
   },
   {
    "q": "Was signalisiert ein bullisches Harami?",
    "o": [
     "Stets einen sofortigen, starken, garantierten Anstieg",
     "Einen sicher anhaltenden starken Fall in den nächsten Tagen",
     "Nichts, dieses Muster hat nie eine echte Bedeutung",
     "Eine mögliche Aufwärtsumkehr nach einer großen roten Kerze"
    ],
    "e": "Ein bullisches Harami ist eine kleinere Kerze nach einer großen roten und signalisiert eine mögliche Aufwärtsumkehr."
   },
   {
    "q": "Worin unterscheidet sich die Logik des Harami vom Engulfing?",
    "o": [
     "Das Harami ist in jedem Fall ein viel stärkeres Signal",
     "Zwischen beiden besteht nie ein wesentlicher Unterschied",
     "Das Harami zeigt die Schwäche der zweiten Kerze, das Engulfing ihre Stärke",
     "Nur die Farben der Kerzen unterscheiden sich"
    ],
    "e": "Während das Engulfing die Stärke der zweiten Kerze betont, zeigt das Harami ihre Schwäche."
   },
   {
    "q": "Warum lohnt es sich, nach einem Harami auf eine bestätigende Kerze zu warten?",
    "o": [
     "Das Harami ist ein schwächeres Signal als viele andere Umkehrmuster",
     "Weil das Harami an keinem Markt funktioniert",
     "Weil Bestätigung stets automatisch Gewinn garantiert",
     "Ist es nicht, man kann stets sofort ohne Nachdenken einsteigen"
    ],
    "e": "Das Harami gilt als schwächeres Signal, daher lohnt es sich, auf eine dritte, bestätigende Kerze zu warten."
   },
   {
    "q": "Was ist ein bärisches Harami?",
    "o": [
     "Eine Kerze mit kleinem Körper nach einer großen grünen, mit bärischem Signal",
     "Ein technischer Indikator, der Volumen zahlenmäßig misst",
     "Eine Kerze mit kleinem Körper nach einer großen roten im Abwärtstrend",
     "In jeder Hinsicht dasselbe wie ein bullisches Harami"
    ],
    "e": "Ein bärisches Harami ist eine kleinere Kerze nach einer großen grünen und signalisiert eine mögliche Abwärtsumkehr."
   }
  ]
 },
 "76": {
  "t": "Morning Star und Evening Star",
  "s": "Drei-Kerzen-Umkehrmuster mit einem „Stern“",
  "cards": [
   {
    "t": "Was ist ein Morning Star?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Morning Star</strong> (Morgenstern) ist ein bullisches Drei-Kerzen-Umkehrmuster: eine große rote Kerze, dann eine Kerze mit kleinem Körper (oft Doji-artig), dann eine große grüne Kerze, die den Großteil des früheren Verlusts zurückholt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"22.1\" x2=\"118.0\" y2=\"112.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"27.1\" width=\"16\" height=\"75.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"102.8\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"112.9\" width=\"16\" height=\"5.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"123.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"22.1\" width=\"16\" height=\"95.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Morning Star: große rote – kleiner „Stern“ – große grüne Kerze</p>"
   },
   {
    "t": "Was ist ein Evening Star?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Evening Star</strong> (Abendstern) ist sein Spiegelbild: eine große grüne Kerze, eine „Stern“-Kerze mit kleinem Körper, dann eine große rote Kerze — ein Signal bärischer Umkehr.</p>"
   },
   {
    "t": "Warum zählt die geringe Größe der mittleren „Stern“-Kerze?",
    "b": "<p>Die geringe Größe der mittleren Kerze signalisiert <strong style=\"color:#CC66FF\">Unentschlossenheit, ein Stocken des Momentums</strong> in Richtung des vorherigen Trends — diese „Pause“ geht der von der dritten Kerze bestätigten Umkehr voraus.</p>"
   },
   {
    "t": "Warum ist es ein stärkeres Signal als ein einfacher Doji?",
    "b": "<p>Das Drei-Kerzen-Muster <strong style=\"color:#CC66FF\">erzählt eine vollständige Geschichte</strong>: eine starke Bewegung, Unentschlossenheit, dann eine starke Gegenbewegung — weit überzeugender als ein einzelnes Zeichen von Unentschlossenheit.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht das Morning-Star-Muster?",
    "o": [
     "Aus drei Kerzen: große rote, eine mit kleinem Körper, dann große grüne",
     "Aus nur zwei gleich großen Kerzen derselben Farbe",
     "Aus vier gleich großen Kerzen hintereinander",
     "Aus nur einer Kerze mit langem Docht im Chart"
    ],
    "e": "Der Morning Star hat drei Kerzen: eine große rote, eine kleine Übergangskerze, dann eine große grüne."
   },
   {
    "q": "Was ist ein Evening Star?",
    "o": [
     "Ein bullisches Umkehrmuster am Ende eines Abwärtstrends",
     "Der offizielle, täglich angekündigte Abendschluss des Marktes",
     "Das Spiegelbild des Morning Star, bärisch am Ende eines Aufwärtstrends",
     "In jeder Hinsicht genau dasselbe wie ein Morning Star"
    ],
    "e": "Der Evening Star spiegelt den Morning Star und gibt am Ende eines Aufwärtstrends ein bärisches Signal."
   },
   {
    "q": "Welche Rolle hat die mittlere Kerze im Muster?",
    "o": [
     "Sie markiert den Moment der Unentschlossenheit und des Übergangs zwischen den zwei starken Kerzen",
     "Sie ist stets die Kerze mit dem größten Körper im ganzen Muster",
     "Keine, Dekoration, die man völlig ignorieren kann",
     "Sie hat stets genau dieselbe Farbe wie die erste Kerze"
    ],
    "e": "Die mittlere Kerze mit kleinem Körper markiert den Moment der Unentschlossenheit zwischen den zwei starken Kerzen."
   },
   {
    "q": "Warum ist das Signal stärker, wenn die dritte Kerze tief in die erste eindringt?",
    "o": [
     "Weil tieferes Eindringen stets ein Fehlsignal bedeutet",
     "Weil sich dann stets die Farbe der dritten Kerze ändert",
     "Eine tiefere Erholung gibt ein stärkeres Umkehrsignal",
     "Ist es nicht, die Eindringtiefe zählt nie"
    ],
    "e": "Je tiefer die dritte Kerze in den Körper der ersten eindringt, desto stärker das Umkehrsignal."
   },
   {
    "q": "Warum zählt das Volumen auch bei diesen Mustern?",
    "o": [
     "Hohes Volumen an der dritten Kerze bestätigt das Signal",
     "Tut es nicht, Volumen beeinflusst das Signal nie",
     "Weil eine ruhige dritte Kerze den Stern stets am besten bestätigt",
     "Weil Volumen nur an der ersten Kerze zählt, nicht an den anderen"
    ],
    "e": "Hohes Volumen an der dritten, bestätigenden Kerze erhöht die Verlässlichkeit des Signals."
   }
  ]
 },
 "77": {
  "t": "Volume Profile",
  "s": "Wo am meisten gehandelt wurde, nicht nur wann",
  "cards": [
   {
    "t": "Was ist Volume Profile?",
    "b": "<p><strong style=\"color:#CC66FF\">Volume Profile</strong> ist ein horizontales Histogramm, das zeigt, auf welchen KURSNIVEAUS im Zeitraum am meisten gehandelt wurde — anders als der klassische Volumenindikator, der das Volumen über die ZEIT zeigt.</p>"
   },
   {
    "t": "Point of Control (POC)",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Point of Control</strong> ist das Kursniveau, an dem sich das meiste Volumen konzentrierte — er wirkt oft wie ein starker Magnet, zu dem der Kurs gern zurückkehrt.</p>"
   },
   {
    "t": "High Volume Node vs. Low Volume Node",
    "b": "<p><strong style=\"color:#CC66FF\">Hochvolumen-Knoten (HVN)</strong> wirken oft als starke Unterstützung/Widerstand (viele Trader „akzeptierten“ diesen Kurs), während <strong style=\"color:#CC66FF\">Niedrigvolumen-Knoten (LVN)</strong> oft schnell durchquert werden, weil dort wenig gehandelt wurde.</p>"
   },
   {
    "t": "Warum ist das zur Bestimmung von Unterstützung/Widerstand nützlich?",
    "b": "<p>Auf Volume Profile basierende Niveaus sind oft <strong style=\"color:#CC66FF\">verlässlicher</strong> als rein kursbasierte Unterstützung/Widerstand, weil sie echte Handelsaktivität (nicht nur den Kurs) spiegeln.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was zeigt Volume Profile?",
    "o": [
     "Eine automatische, marktbasierte Anpassung des Stop-Loss",
     "Wann die Börse zum Handel geöffnet ist",
     "Zu welchem Kurs die Sitzung eröffnete",
     "Auf welchen Kursniveaus am meisten gehandelt wurde"
    ],
    "e": "Volume Profile ist ein Histogramm, das zeigt, auf welchen Kursniveaus sich das meiste Handelsvolumen konzentrierte."
   },
   {
    "q": "Was ist der Point of Control (POC) im Volume Profile?",
    "o": [
     "Der Hauptsitz des Brokers",
     "Das Kursniveau, an dem sich das meiste Volumen konzentrierte",
     "Der tägliche Schlusskurs",
     "Der Höchstkurs der Sitzung"
    ],
    "e": "Der POC ist das Kursniveau, an dem sich das meiste Handelsvolumen konzentrierte."
   },
   {
    "q": "Was kennzeichnet High-Volume-Node-Zonen?",
    "o": [
     "Bereiche, die schnell durchquert werden",
     "Sie zählen nie",
     "Starke Unterstützung/Widerstand, weil dort viel gehandelt wurde",
     "Sie zeigen stets niedriges Volumen"
    ],
    "e": "Hochvolumen-Knoten (HVN) wirken oft als starke Unterstützung/Widerstand."
   },
   {
    "q": "Was kennzeichnet Low-Volume-Node-Zonen?",
    "o": [
     "Stets starke, dauerhafte Niveaus",
     "Bereiche mit wenig Handel, die schnell durchquert werden",
     "Einen solchen Begriff gibt es nicht",
     "Sie zeigen stets das höchste Volumen"
    ],
    "e": "Niedrigvolumen-Knoten (LVN) sind typischerweise Bereiche, die der Kurs schnell durchquert."
   },
   {
    "q": "Warum können diese Niveaus verlässlicher sein als rein kursbasierte?",
    "o": [
     "Weil Volume Profile sich nie irrt",
     "Weil sie aus einer mathematischen Formel berechnet werden",
     "Sie sind nicht verlässlicher",
     "Sie spiegeln echte Handelsaktivität, nicht nur den Kurs"
    ],
    "e": "Volume-Profile-Niveaus spiegeln echte Handelsaktivität, nicht nur das Kursmuster."
   }
  ]
 },
 "78": {
  "t": "On-Balance Volume (OBV)",
  "s": "Der kumulative Volumenindikator, der den Geldfluss verfolgt",
  "cards": [
   {
    "t": "Was ist OBV?",
    "b": "<p><strong style=\"color:#CC66FF\">On-Balance Volume (OBV)</strong> ist ein kumulativer Indikator: An einem Aufwärtstag addiert er das Tagesvolumen zu einer laufenden Summe, an einem Abwärtstag zieht er es ab — er versucht, den „Geldfluss“ zu messen.</p>"
   },
   {
    "t": "Warum zählt der Trend des OBV, nicht sein absoluter Wert?",
    "b": "<p>Die absolute OBV-Zahl ist <strong style=\"color:#CC66FF\">für sich nicht aussagekräftig</strong> — entscheidend ist der TREND der OBV-LINIE: steigt oder fällt sie, und wie verhält sich das zum Kurstrend?</p>"
   },
   {
    "t": "OBV-Divergenz",
    "b": "<p>Macht der Kurs <strong style=\"color:#CC66FF\">ein neues Hoch, der OBV aber nicht</strong> (oder umgekehrt), ist das eine Divergenz — ein Hinweis, dass die zugrunde liegende volumenbasierte „Überzeugung“ die Kursbewegung nicht stützt.</p>"
   },
   {
    "t": "Warum nutzen viele ihn als Bestätigungswerkzeug?",
    "b": "<p>OBV ist selten ein primäres Handelssignal für sich — er dient eher dazu, <strong style=\"color:#CC66FF\">andere Analysewerkzeuge (Trend, Chartmuster) zu bestätigen</strong> und die Verlässlichkeit einer Entscheidung zu erhöhen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Grundprinzip des OBV?",
    "o": [
     "Die einfache Tagessumme des Volumens, ohne Vorzeichen",
     "Das täglich neu berechnete Verhältnis von Volumen zu Kurs",
     "Der Abstand zwischen höchstem und tiefstem Tageskurs",
     "Kumulatives Volumen, an Aufwärtstagen addiert, an Abwärtstagen abgezogen"
    ],
    "e": "OBV ist ein kumulatives Volumenmaß, das das Tagesvolumen an Aufwärtstagen addiert und an Abwärtstagen abzieht."
   },
   {
    "q": "Was kann eine OBV-Divergenz signalisieren?",
    "o": [
     "Das Erreichen der offiziellen Pflichtobergrenze für tägliche Trades",
     "Stets nur einen bedeutungslosen Zufall im Chart",
     "Die Tageszeit, zu der das Volumen am höchsten war",
     "Nachlassenden oder stärker werdenden zugrunde liegenden Kauf-/Verkaufsdruck"
    ],
    "e": "Eine OBV-Divergenz kann nachlassenden oder stärker werdenden zugrunde liegenden Druck im Verhältnis zum Kurs signalisieren."
   },
   {
    "q": "Warum ist OBV zur Bestätigung eines Trends nützlich?",
    "o": [
     "Ist er nicht, OBV hängt nie mit der echten Trendstärke zusammen",
     "Weil OBV erst nach dem Tagesschluss überhaupt berechenbar ist",
     "Weil OBV sich stets entgegen dem Kurs bewegt",
     "Folgt OBV dem Kurstrend, bestätigt das die Echtheit der Bewegung"
    ],
    "e": "Folgt OBV dem Kurstrend, kann das echte, breite Beteiligung hinter der Bewegung bestätigen."
   },
   {
    "q": "Warum ist OBV eher ein relatives Maß als ein absoluter Wert?",
    "o": [
     "Ist er nicht, er ist stets eine absolute, selbsterklärende Zahl",
     "Trend und Richtung des OBV zählen, nicht sein genauer Zahlenwert allein",
     "Weil OBV nur in Prozent ausgedrückt werden kann",
     "Weil OBV jeden Handelstag stets bei null beginnt"
    ],
    "e": "Beim OBV zählen Richtung und Entwicklung des Trends, nicht die absolute Zahl für sich."
   },
   {
    "q": "Wann kann OBV ein besonders nützliches Signal sein?",
    "o": [
     "Wenn der Kurs flach bleibt, der OBV aber deutlich steigt oder fällt",
     "Wenn der Markt an dem Handelstag offiziell geschlossen ist",
     "Wenn sich Kurs und OBV stets genau im selben Tempo bewegen",
     "Wenn der Broker technische Wartung an der Plattform durchführt"
    ],
    "e": "Bleibt der Kurs flach, ändert sich der OBV aber deutlich, kann das ein frühes Zeichen einer kommenden Bewegung sein."
   }
  ]
 }
});

// ---- Teil 3: Lektionen 79–117 ----
Object.assign(window.LESSONS_DE, {
 "79": {
  "t": "Pivot-Punkte",
  "s": "Vorab berechnete Niveaus, die viele Trader gemeinsam beobachten",
  "cards": [
   {
    "t": "Was ist ein Pivot-Punkt?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Pivot-Punkt</strong> ist ein vorab mit einer mathematischen Formel (aus Hoch, Tief und Schluss des Vortags) berechnetes Kursniveau, das im Tagesverlauf als mögliche Unterstützung/Widerstand beobachtet wird.</p>"
   },
   {
    "t": "Unterstützungs- und Widerstandsniveaus um den Pivot",
    "b": "<p>Neben dem Haupt-Pivot werden mit derselben Formel typischerweise <strong style=\"color:#CC66FF\">mehrere Unterstützungs- (S1, S2, S3) und Widerstandsniveaus (R1, R2, R3)</strong> berechnet — zusammen bilden sie die erwartete Handels-„Landkarte“ des Tages.</p>"
   },
   {
    "t": "Warum können sie sich selbst erfüllende Prophezeiungen sein?",
    "b": "<p>Weil <strong style=\"color:#CC66FF\">viele Trader Pivot-Punkte mit derselben Standardformel berechnen</strong>, beobachten viele dieselben Niveaus — was an sich ihre Relevanz erhöhen kann, ähnlich wie bei Fibonacci-Niveaus.</p>"
   },
   {
    "t": "Warum ist auch das kein Wundermittel?",
    "b": "<p>Wie jedes technische Werkzeug sind Pivot-Punkte <strong style=\"color:#CC66FF\">nur Wahrscheinlichkeitswegweiser</strong>, keine garantierten Niveaus — nutze sie kombiniert mit anderen Analysewerkzeugen (Volumen, Kerzenmuster).</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht ein Pivot-Punkt?",
    "o": [
     "Auf dem unveränderten Eröffnungskurs des Tages",
     "Auf dem gewichteten Durchschnitt des Tagesvolumens",
     "Allein auf dem Vortageshoch",
     "Auf einem Durchschnitt aus Eröffnung, Hoch, Tief und Schluss der vorherigen Periode"
    ],
    "e": "Ein Pivot-Punkt ist ein formelbasierter Durchschnitt aus Eröffnung, Hoch, Tief und Schluss der vorherigen Periode (meist des Tages)."
   },
   {
    "q": "Wofür werden Pivot-Punkte in der Praxis genutzt?",
    "o": [
     "Allein zur Festlegung der offiziellen Öffnungszeiten",
     "Als mögliche Unterstützungs-/Widerstandsniveaus fürs Daytrading",
     "Stets allein zur Berechnung des Durchschnittsvolumens",
     "Zur genauen Vorhersage des Tagesumsatzes"
    ],
    "e": "Pivot-Punkte dienen als mögliche Unterstützungs-/Widerstandsniveaus fürs Daytrading."
   },
   {
    "q": "Warum sind Pivot-Punkte auch bei institutionellen Tradern beliebt?",
    "o": [
     "Viele beobachten dieselben Niveaus, was echte Konzentration erzeugt",
     "Weil das Gesetz Institutionen ausschließlich zu Pivot-Punkten verpflichtet",
     "Sind sie nicht, nur Privattrader nutzen dieses Werkzeug",
     "Weil Pivot-Punkte in jedem Fall Tagesgewinn garantieren"
    ],
    "e": "Weil viele dieselben Pivot-Niveaus beobachten, kann echte, handelbare Konzentration am Markt entstehen."
   },
   {
    "q": "Warum sind Pivot-Punkte objektiver als manche anderen Werkzeuge?",
    "o": [
     "Weil der Broker die Pivot-Niveaus täglich manuell festlegt",
     "Sie werden aus einer festen Formel berechnet, nicht subjektiv gezeichnet",
     "Weil sich Pivot-Punkte täglich zufällig ändern",
     "Sind sie nicht, sie sind so subjektiv wie jede andere Methode"
    ],
    "e": "Pivot-Punkte werden aus einer festen mathematischen Formel berechnet und sind daher objektiver als subjektive Trendlinien."
   },
   {
    "q": "Was bedeuten R1 und S1 im Pivot-System?",
    "o": [
     "Zwei verschiedene Berechnungsweisen der Tagesprovision des Brokers",
     "Zwei verschiedene Gesamtmaße des durchschnittlichen Tagesvolumens",
     "Das erste Unterstützungs- (Resistance) und Widerstandsniveau (Support), vertauscht",
     "Das erste Widerstands- (R1) und das erste Unterstützungsniveau (S1)"
    ],
    "e": "R1 markiert im Pivot-System den ersten Widerstand, S1 die erste Unterstützung."
   }
  ]
 },
 "80": {
  "t": "Versteckte Divergenz",
  "s": "Die weniger bekannte, aber wichtige Schwester der Divergenz",
  "cards": [
   {
    "t": "Worin unterscheidet sich die versteckte von der regulären Divergenz?",
    "b": "<p>Während die „reguläre“ Divergenz eine <strong style=\"color:#CC66FF\">Umkehr</strong> signalisiert, kann <strong style=\"color:#CC66FF\">die versteckte Divergenz eine Trend-FORTSETZUNG</strong> signalisieren — viele ignorieren dieses weniger bekannte, aber nützliche Signal.</p>"
   },
   {
    "t": "Bullische versteckte Divergenz",
    "b": "<p>Macht der Kurs im Aufwärtstrend ein <strong style=\"color:#CC66FF\">höheres Tief</strong>, der Indikator (z. B. RSI) aber ein TIEFERES Tief, ist das eine bullische versteckte Divergenz — ein Signal, dass der Trend weiterlaufen dürfte.</p>"
   },
   {
    "t": "Bärische versteckte Divergenz",
    "b": "<p>Macht der Kurs im Abwärtstrend ein <strong style=\"color:#CC66FF\">tieferes Hoch</strong>, der Indikator aber ein HÖHERES Hoch, ist das eine bärische versteckte Divergenz — ein Signal, dass der Abwärtstrend weiterlaufen dürfte.</p>"
   },
   {
    "t": "Warum ist die Unterscheidung von der regulären Divergenz nützlich?",
    "b": "<p>Verwechselst du beide, triffst du womöglich <strong style=\"color:#CC66FF\">genau die gegenteilige Entscheidung</strong> — die versteckte Divergenz stützt eine Position mit dem Trend, die reguläre eine gegen ihn, daher kann eine Fehldeutung einen ernsten Fehler verursachen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist versteckte Divergenz?",
    "o": [
     "Eine Divergenz, die Trendfortsetzung statt Umkehr signalisiert",
     "In jeder Hinsicht dasselbe wie reguläre Divergenz",
     "Die volle Tagesänderung der Marktkapitalisierung eines Unternehmens",
     "Der mathematische Zusammenhang zwischen Tagesvolumen und Brokerprovision"
    ],
    "e": "Versteckte Divergenz signalisiert Trendfortsetzung, anders als die reguläre Divergenz, die Umkehr signalisiert."
   },
   {
    "q": "Was kennzeichnet bullische versteckte Divergenz?",
    "o": [
     "Sie signalisiert stets einen sofortigen, scharfen Fall in der nächsten Minute",
     "Nichts, dieses Phänomen kommt an echten Märkten nie vor",
     "Der Kurs macht ein tieferes Tief, der Indikator ein höheres",
     "Der Kurs macht ein höheres Tief, der Indikator ein tieferes"
    ],
    "e": "Bei bullischer versteckter Divergenz macht der Kurs ein höheres Tief, der Indikator ein tieferes."
   },
   {
    "q": "Warum ist das für Trendfolgestrategien nützlich?",
    "o": [
     "Sie kann bestätigen, dass der Trend nach einem Rücksetzer weiterläuft",
     "Weil sie stets eine sofortige, vollständige Trendumkehr signalisiert",
     "Weil sie den Bedarf an einem Stop-Loss völlig aufhebt",
     "Ist sie nicht, sie gibt dem Trader stets ein irreführendes Signal"
    ],
    "e": "Versteckte Divergenz kann bestätigen, dass der Haupttrend nach einem Rücksetzer weiterläuft."
   },
   {
    "q": "Worin unterscheidet sie sich von der regulären Divergenz?",
    "o": [
     "Kein wesentlicher Unterschied, genau dasselbe Phänomen",
     "Reguläre Divergenz kommt an echten Märkten nie vor",
     "Versteckte Divergenz ist stets ein viel stärkeres Signal",
     "Die reguläre signalisiert Umkehr, die versteckte Fortsetzung"
    ],
    "e": "Reguläre Divergenz signalisiert eine Trendumkehr, versteckte Divergenz eine Trendfortsetzung."
   },
   {
    "q": "Wann sollte man nach bullischer versteckter Divergenz suchen?",
    "o": [
     "Bei einem Rücksetzer innerhalb eines Aufwärtstrends",
     "Nur vor der offiziellen Markteröffnung, nur vorbörslich",
     "Am Ende eines Abwärtstrends, auf eine Umkehr wartend",
     "Nie, sie ist theoretisch und praktisch nicht anwendbar"
    ],
    "e": "Nach bullischer versteckter Divergenz sucht man bei einem Rücksetzer im Aufwärtstrend, um die Fortsetzung zu bestätigen."
   }
  ]
 },
 "89": {
  "t": "Rounding Top und Rounding Bottom",
  "s": "Das Muster einer langsamen, allmählichen Umkehr",
  "cards": [
   {
    "t": "Was ist ein Rounding Top?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Rounding Top</strong> (gerundetes Hoch) ist ein langsames, allmähliches Umkehrmuster am Ende eines Aufwärtstrends — der Kurs dreht nicht plötzlich, sondern zeichnet ein langes, gebogenes Hoch, bevor er zu fallen beginnt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"38.0\" y1=\"76.1\" x2=\"38.0\" y2=\"124.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"82.2\" width=\"16\" height=\"39.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"45.6\" x2=\"70.0\" y2=\"85.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"51.7\" width=\"16\" height=\"30.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"21.2\" x2=\"102.0\" y2=\"54.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"27.3\" width=\"16\" height=\"24.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"30.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"18.1\" width=\"16\" height=\"9.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"15.1\" x2=\"166.0\" y2=\"36.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"18.1\" width=\"16\" height=\"12.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"36.4\" x2=\"198.0\" y2=\"60.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"30.3\" width=\"16\" height=\"24.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"60.8\" x2=\"230.0\" y2=\"91.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"54.7\" width=\"16\" height=\"30.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"97.5\" x2=\"262.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"85.3\" width=\"16\" height=\"36.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rounding Top: ein langsames, gebogenes Hoch, dann ein allmählicher Rückgang</p>"
   },
   {
    "t": "Was ist ein Rounding Bottom?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Rounding Bottom</strong> (gerundeter Boden) ist sein Spiegelbild: ein langsames, gebogenes Tief am Ende eines Abwärtstrends, bevor der Anstieg beginnt — ähnlich der Tasse eines Cup and Handle, aber ohne „Henkel“.</p>"
   },
   {
    "t": "Warum ist dieses Muster schwerer rechtzeitig zu erkennen?",
    "b": "<p>Ein Rounding Top/Bottom <strong style=\"color:#CC66FF\">bildet sich extrem langsam</strong>, oft über Wochen oder Monate — daher ist es in Echtzeit viel schwerer zu erkennen als ein schärferes, schnelleres Muster.</p>"
   },
   {
    "t": "Was signalisiert der langsame, allmähliche Charakter?",
    "b": "<p>Die allmähliche Form deutet darauf hin, dass sich die <strong style=\"color:#CC66FF\">Marktstimmung langsam und organisch ändert</strong>, nicht wegen eines plötzlichen Schocks — das kann manchmal einen verlässlicheren, dauerhafteren Trendwechsel signalisieren als eine scharfe, plötzliche Wende.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Rounding-Bottom-Muster?",
    "o": [
     "Eine plötzliche, scharfe V-förmige Wende",
     "Eine scharfe, plötzliche V-Umkehr innerhalb einer einzigen Kerze",
     "Eine plötzliche V-förmige Wende nach oben",
     "Ein langsamer, allmählicher, U-förmiger Übergang vom Fall zum Anstieg"
    ],
    "e": "Ein Rounding Bottom zeigt einen langsamen, allmählichen, U-förmigen Übergang vom Fall zum Anstieg."
   },
   {
    "q": "Was signalisiert ein Rounding Top?",
    "o": [
     "Einen plötzlichen Anstieg",
     "Einen langsamen, allmählichen Übergang vom Steigen zum Fallen",
     "Einen schnellen Anstieg nach einem Hoch",
     "Eine abrupte Umkehr direkt wieder nach oben"
    ],
    "e": "Ein Rounding Top zeigt einen langsamen, allmählichen Übergang vom Steigen zum Fallen."
   },
   {
    "q": "Warum ist dieses Muster schwerer rechtzeitig zu erkennen?",
    "o": [
     "Durch den langsamen Übergang ist die Wende kein scharfer, klarer Punkt",
     "Weil dieses Muster unter echten Marktbedingungen nie vorkommt",
     "Ist es nicht, es ist stets sofort und klar erkennbar",
     "Weil das Volumen den genauen Wendepunkt stets eindeutig vorab anzeigt"
    ],
    "e": "Der langsame, allmähliche Übergang macht es schwer festzustellen, wann genau die echte Umkehr eintritt."
   },
   {
    "q": "Auf welchem Zeitrahmen erscheint dieses Muster typischerweise?",
    "o": [
     "Nur innerhalb eines einzigen Handelstags, nie länger",
     "Nur binnen Minuten, stets auf extrem kurzem Zeitrahmen",
     "Nur an Wochenenden, wenn die Märkte sonst überall geschlossen sind",
     "Auf längeren Zeitrahmen; es kann sich über Wochen oder Monate bilden"
    ],
    "e": "Rounding Tops/Bottoms bilden sich typischerweise auf längeren Zeitrahmen, sogar über Wochen oder Monate."
   },
   {
    "q": "Warum zählt Geduld bei diesem Muster?",
    "o": [
     "Tut sie nicht, man muss stets sofort und schnell entscheiden",
     "Weil es sich langsam bildet, kann ein hastiger Einstieg verfrüht sein",
     "Weil Geduld die Qualität von Trading-Entscheidungen nie beeinflusst",
     "Weil sich das Muster stets vollständig an einem Tag bildet"
    ],
    "e": "Weil sich das Muster langsam bildet, kann ein hastiger Einstieg vor bestätigter Umkehr leicht verfrüht sein."
   }
  ]
 },
 "90": {
  "t": "Der Keltner-Kanal",
  "s": "Die ATR-basierte Schwester der Bollinger-Bänder",
  "cards": [
   {
    "t": "Was ist der Keltner-Kanal?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Keltner-Kanal</strong> besteht aus einem mittleren gleitenden Durchschnitt und zwei aus dem ATR (Volatilität) berechneten Bändern — ein ähnliches Konzept wie Bollinger-Bänder, aber auf anderer mathematischer Grundlage.</p>"
   },
   {
    "t": "Worin unterscheidet er sich von Bollinger-Bändern?",
    "b": "<p>Während Bollinger-Bänder zur Berechnung die <strong style=\"color:#CC66FF\">statistische Standardabweichung</strong> nutzen, nutzt der Keltner-Kanal den <strong style=\"color:#CC66FF\">ATR</strong> — meist ergibt das glattere, weniger „sprunghafte“ Bänder.</p>"
   },
   {
    "t": "Eine Squeeze-Strategie aus beiden Indikatoren",
    "b": "<p>Viele Trader <strong style=\"color:#CC66FF\">nutzen Bollinger-Bänder und Keltner-Kanal gemeinsam</strong> — wenn sich die Bollinger-Bänder INNERHALB des Keltner-Kanals verengen, signalisiert das einen „Squeeze“, oft den Vorboten einer großen Bewegung.</p>"
   },
   {
    "t": "Warum ist diese Kombination im Daytrading nützlich?",
    "b": "<p>Einen Squeeze zu erkennen hilft, dich <strong style=\"color:#CC66FF\">auf steigende Volatilität vorzubereiten</strong>, bevor sie tatsächlich eintritt — ein Timing-Vorteil bei ausbruchsbasierten Strategien.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht der Keltner-Kanal?",
    "o": [
     "Aus zwei Fibonacci-Niveaus und einer Mittellinie",
     "Aus einer Mittellinie (EMA) und ATR-basierten oberen/unteren Bändern",
     "Aus zwei abweichungsbasierten Bändern um einen einfachen Durchschnitt",
     "Aus zwei gleitenden Durchschnitten und dem Histogramm dazwischen"
    ],
    "e": "Der Keltner-Kanal besteht aus einer EMA-Mittellinie und aus dem ATR berechneten oberen/unteren Bändern."
   },
   {
    "q": "Worin unterscheidet er sich von Bollinger-Bändern?",
    "o": [
     "Der Keltner-Kanal ist unter echten Marktbedingungen nie anwendbar",
     "Bollinger ist in jedem Fall viel genauer als Keltner",
     "Keltner nutzt den ATR, Bollinger die Standardabweichung für die Bandbreite",
     "Kein wesentlicher Unterschied, stets genau derselbe Indikator"
    ],
    "e": "Der Keltner-Kanal nutzt den ATR (Volatilität), Bollinger-Bänder die Standardabweichung zur Bestimmung der Bandbreite."
   },
   {
    "q": "Warum ist der Keltner-Kanal typischerweise glatter als Bollinger?",
    "o": [
     "Die ATR-basierte Berechnung reagiert weniger auf plötzliche Spitzen",
     "Ist er nicht, er ist stets viel unruhiger als Bollinger",
     "Weil der Keltner-Kanal auf keine Kursbewegung reagiert",
     "Weil Bollinger-Bänder stets fest und unverändert bleiben"
    ],
    "e": "Die ATR-basierte Berechnung reagiert weniger empfindlich auf plötzliche Kursspitzen, daher kann der Keltner-Kanal glatter sein."
   },
   {
    "q": "Was kann es signalisieren, wenn der Kurs ständig am oberen Band entlangläuft?",
    "o": [
     "Nichts, stets ein bedeutungsloser Zufall im Chart",
     "Eine bevorstehende Abwärts-Trendumkehr",
     "Einen starken, anhaltenden Aufwärtstrend und Momentum",
     "Einen seitwärts laufenden, richtungslosen Markt"
    ],
    "e": "Läuft der Kurs ständig am oberen Band entlang, kann das einen starken, anhaltenden Aufwärtstrend und Momentum signalisieren."
   },
   {
    "q": "Wann kann der Keltner-Kanal helfen, einen Squeeze zu erkennen?",
    "o": [
     "Wenn der Kurs über den Keltner-Kanal ausbricht",
     "Wenn sich die Bollinger-Bänder innerhalb des Keltner-Kanals verengen",
     "Nie, das ist allein eine Funktion der Bollinger-Bänder",
     "Wenn sich der Keltner-Kanal über die Bollinger-Bänder hinaus weitet"
    ],
    "e": "Verengen sich die Bollinger-Bänder innerhalb des Keltner-Kanals, ist das ein bekanntes Squeeze-Signal vor einem möglichen Ausbruch."
   }
  ]
 },
 "91": {
  "t": "Trendlinien-Trading in der Praxis",
  "s": "Wie man eine Trendlinie als echten Einstiegspunkt nutzt",
  "cards": [
   {
    "t": "Die Trendlinie als dynamische Unterstützung/Widerstand",
    "b": "<p>Eine gut gezeichnete <strong style=\"color:#CC66FF\">Trendlinie kann selbst als dynamische Unterstützung/Widerstand wirken</strong> — der Kurs prallt oft von ihr ab, ähnlich wie von einem horizontalen Niveau.</p>"
   },
   {
    "t": "Einstieg beim Abprall von der Trendlinie",
    "b": "<p>Viele Trader steigen im Moment eines <strong style=\"color:#CC66FF\">Rücksetzers zur Trendlinie und des Abpralls davon</strong> ein, in Erwartung einer Trendfortsetzung — das kann ein besseres Chance-Risiko-Verhältnis bieten als ein Einstieg mitten im Trend.</p>"
   },
   {
    "t": "Warum zählen mehrere Berührungspunkte?",
    "b": "<p>Je <strong style=\"color:#CC66FF\">öfter der Kurs dieselbe Trendlinie berührt und davon abgeprallt</strong> ist, ohne sie zu brechen, desto relevanter und „schärfer“ kann diese Linie gelten.</p>"
   },
   {
    "t": "Ein Trendlinienbruch als Ausstiegssignal",
    "b": "<p>Wird eine zuvor <strong style=\"color:#CC66FF\">beständig haltende</strong> Trendlinie plötzlich überzeugend (per Schlusskurs) gebrochen, ist das oft ein Zeichen, die Position zu schließen oder zumindest das Risiko zu überprüfen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wie lässt sich eine Trendlinie für einen Einstieg nutzen?",
    "o": [
     "Ein Abprall von der Trendlinie, Einstieg in Trendrichtung",
     "Gar nicht, eine Trendlinie taugt nur für nachträgliche Analyse",
     "Sofortiger Einstieg, wenn sich die Farbe der Trendlinie ändert",
     "In jedem Fall nur Einstieg, bevor die Trendlinie bricht"
    ],
    "e": "Viele Trader nutzen einen Abprall von der Trendlinie als Einstiegssignal in Trendrichtung."
   },
   {
    "q": "Warum zählt Bestätigung beim Abprall von einer Trendlinie?",
    "o": [
     "Weil eine Trendlinie nie ein nützliches, echtes Handelssignal gibt",
     "Tut sie nicht, der Abprall allein ist stets ein ausreichendes Signal",
     "Eine bloße Berührung garantiert noch keinen echten Abprall",
     "Weil die Berührung selbst den Abprall garantiert"
    ],
    "e": "Eine bloße Berührung garantiert keinen echten Abprall, daher lohnt es sich, auf Bestätigung zu warten."
   },
   {
    "q": "Wohin gehört der Stop-Loss beim Trendlinien-Trading?",
    "o": [
     "Etwas jenseits der Trendlinie, mit Spielraum für normale Schwankung",
     "Auf den Tageseröffnungskurs, unabhängig von der Trendlinie",
     "Genau auf die Trendlinie, ohne einen Pixel Spielraum",
     "Beim Handel an einer Trendlinie braucht man keinen Stop-Loss"
    ],
    "e": "Den Stop etwas jenseits der Trendlinie setzen, mit Spielraum für normale Marktschwankung."
   },
   {
    "q": "Warum sollte man einer einzelnen Trendlinie nicht blind vertrauen?",
    "o": [
     "Man kann, eine einzelne Trendlinie ist stets ausreichender Beweis",
     "Weil Trendlinien unter keinen Marktbedingungen brechen können",
     "Weil eine Trendlinie stets eine objektive, mathematisch exakte Linie ist",
     "Eine Trendlinie ist subjektiv, und ein Bruch kann das Trendende markieren"
    ],
    "e": "Eine Trendlinie wird subjektiv gezeichnet, und ihr Bruch kann eine Abschwächung oder das Ende des Trends signalisieren."
   },
   {
    "q": "Warum nach einer von mehreren Berührungspunkten gestützten Trendlinie suchen?",
    "o": [
     "Weil nur die jüngste Berührung zählt, die anderen sind egal",
     "Weil die Genauigkeit einer Trendlinie nur von der Chartfarbe abhängt",
     "Mehr Berührungen stärken echte Relevanz und Verlässlichkeit der Linie",
     "Unnötig, eine einzige Berührung reicht stets"
    ],
    "e": "Eine an mehreren Punkten berührte und gestützte Trendlinie gilt als stärkeres, verlässlicheres Niveau."
   }
  ]
 },
 "92": {
  "t": "Das Marubozu-Kerzenmuster",
  "s": "Die „kahle“ Kerze, die keinen Zweifel an der Stimmung der Sitzung lässt",
  "cards": [
   {
    "t": "Was ist eine Marubozu-Kerze?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Marubozu</strong> (japanisch für „kahl“) ist eine Kerze OHNE oder mit minimalen Dochten — die Eröffnung ist das Tief der Periode und der Schluss das Hoch (im bullischen Fall), oder umgekehrt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"12.0\" width=\"16\" height=\"116.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullischer Marubozu: keine Dochte, Eröffnung ist das Tief, Schluss das Hoch</p>"
   },
   {
    "t": "Warum signalisiert sie eine so starke, klare Stimmung?",
    "b": "<p>Das Fehlen von Dochten bedeutet, dass <strong style=\"color:#CC66FF\">die Käufer (im bullischen Fall) den Kurs die ganze Periode kontrollierten</strong> — es gab keinen ernsten Widerstand oder Rücksetzer, was die Stärke der Richtung zeigt.</p>"
   },
   {
    "t": "Bullischer vs. bärischer Marubozu",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">bullischer Marubozu</strong> (grün, ohne Dochte) signalisiert starke Kontrolle der Käufer; ein <strong style=\"color:#CC66FF\">bärischer Marubozu</strong> (rot, ohne Dochte) starke Kontrolle der Verkäufer.</p>"
   },
   {
    "t": "Wann ist dieses Signal am verlässlichsten?",
    "b": "<p>Ein Marubozu ist das stärkste Signal <strong style=\"color:#CC66FF\">mit hohem Volumen an einem wichtigen Niveau</strong> (ein Ausbruch, Trendbeginn) — allein, mitten in einer Seitwärtsphase, ist er weniger bedeutsam.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet eine Marubozu-Kerze?",
    "o": [
     "Nur eine lange Gerade ganz ohne Körper und Docht",
     "Eine Kerze mit kleinem Körper und langen Dochten auf beiden Seiten",
     "Eine Kerze mit großem Körper und praktisch ohne Dochte",
     "Eine Kerze mit kleinem Körper und zwei langen Dochten"
    ],
    "e": "Ein Marubozu ist eine Kerze mit großem Körper praktisch ohne Dochte, die an den Extremen eröffnet und schließt."
   },
   {
    "q": "Was signalisiert ein bullischer Marubozu?",
    "o": [
     "Unentschlossenheit und ausgeglichene Kräfte",
     "Starke Dominanz der Verkäufer",
     "Unentschlossenheit und einen ausgeglichenen Kampf der Marktteilnehmer",
     "Starke, einseitige Käuferkontrolle über die ganze Periode"
    ],
    "e": "Ein bullischer Marubozu signalisiert starke, einseitige Käuferkontrolle, da Käufer die ganze Periode ohne Dochte dominierten."
   },
   {
    "q": "Warum hat ein Marubozu keine Dochte?",
    "o": [
     "Weil der Broker die Dochte bei der Chartanzeige manuell löscht",
     "Eröffnung und Schluss fallen mit den Extremen der Periode zusammen",
     "Weil der Marubozu nur theoretisch ist und nie wirklich vorkommt",
     "Zufällig, am Markt steckt kein logischer Grund dahinter"
    ],
    "e": "Beim Marubozu fallen Eröffnung und Schluss mit Hoch und Tief der Periode zusammen, daher hat er keine Dochte."
   },
   {
    "q": "Warum ist das Auftreten eines Marubozu ein starkes Signal?",
    "o": [
     "Weil lange Dochte Unentschlossenheit signalisieren",
     "Weil ein Marubozu stets das Trendende signalisiert",
     "Weil Dochte stets eine Umkehr signalisieren",
     "Einseitige, dochtlose Dominanz zeigt klare Marktstärke"
    ],
    "e": "Die einseitige, dochtlose Dominanz eines Marubozu zeigt eine klare, starke Marktüberzeugung in diese Richtung."
   },
   {
    "q": "Warum zählt auch bei der Deutung eines Marubozu der Kontext?",
    "o": [
     "Am Trendbeginn oder im Seitwärtsmarkt kann das Muster Verschiedenes bedeuten",
     "Weil der Kontext die Bedeutung keines Kerzenmusters beeinflusst",
     "Weil ein Marubozu nur auf Tagescharts vorkommt",
     "Tut er nicht, ein Marubozu bedeutet unabhängig von allem stets dasselbe"
    ],
    "e": "Am Trendbeginn (Fortsetzung) oder im Seitwärtsmarkt (Ausbruch) kann ein Marubozu Verschiedenes bedeuten."
   }
  ]
 },
 "98": {
  "t": "Das Inside-Bar-Muster",
  "s": "Eine Kerze, die vollständig in die vorherige passt",
  "cards": [
   {
    "t": "Was ist ein Inside Bar?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Inside Bar</strong> ist eine Kerze, deren Hoch und Tief beide INNERHALB der Spanne der VORHERIGEN Kerze liegen — optisch scheint sie sich in die vorherige „einzunisten“.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"49.4\" width=\"16\" height=\"74.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"38.2\" x2=\"166.0\" y2=\"98.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"68.1\" width=\"16\" height=\"18.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Inside Bar: die zweite Kerze liegt vollständig in der Spanne der ersten</p>"
   },
   {
    "t": "Was signalisiert ein Inside Bar?",
    "b": "<p>Ein Inside Bar signalisiert <strong style=\"color:#CC66FF\">Konsolidierung und Unentschlossenheit</strong> — der Markt „ruht“, bevor er entscheidet, wohin es geht. Er erscheint oft nach einer starken Bewegung, als kurze Pause.</p>"
   },
   {
    "t": "Wie nutzt man ihn als Ausbruchsstrategie?",
    "b": "<p>Viele Trader <strong style=\"color:#CC66FF\">steigen beim Bruch der Inside-Bar-Spanne ein</strong> — bricht der Kurs über das Hoch des Inside Bar, ist das bullisch; unter sein Tief, bärisch.</p>"
   },
   {
    "t": "Warum zählt auch hier der Kontext?",
    "b": "<p>Ein Inside Bar lässt sich am verlässlichsten <strong style=\"color:#CC66FF\">mitten in einem starken Trend, als Fortsetzungssignal</strong> deuten — mitten in einem Seitwärtsmarkt, ohne Kontext, ist er weit weniger aussagekräftig.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Inside-Bar-Muster?",
    "o": [
     "Eine Kerze, die die Spanne der vorherigen vollständig umschließt",
     "Eine Kerze, deren ganze Spanne innerhalb der vorherigen liegt",
     "Eine Kerze vollständig außerhalb der Spanne der vorherigen",
     "Eine Kerze, die in beide Richtungen größer ist als die vorherige"
    ],
    "e": "Ein Inside Bar ist eine Kerze, deren ganze Kursspanne (Hoch und Tief) innerhalb der vorherigen Kerze liegt."
   },
   {
    "q": "Was signalisiert das Auftreten eines Inside Bar typischerweise?",
    "o": [
     "Einen starken Einbahntrend und hohe Volatilität",
     "Konsolidierung und Unentschlossenheit, oft als Fortsetzungssignal",
     "Eine sofortige, scharfe Trendumkehr",
     "Einen starken, beschleunigten Trend und Ausbruch"
    ],
    "e": "Ein Inside Bar signalisiert Konsolidierung und vorübergehende Unentschlossenheit, oft als Fortsetzungssignal für den Haupttrend."
   },
   {
    "q": "Wie nutzen viele den Inside Bar als Einstiegssignal?",
    "o": [
     "Sie steigen nur nach dem offiziellen Marktschluss ein, nie früher",
     "Sie steigen bei einem Inside Bar nie ein, weil er stets ein Fehlsignal ist",
     "Sie steigen beim Bruch eines Inside-Bar-Extrems in Ausbruchsrichtung ein",
     "Sie steigen stets genau in der Mitte des Inside Bar ein, ohne Ausbruch"
    ],
    "e": "Viele steigen beim Bruch von Hoch oder Tief des Inside Bar in Ausbruchsrichtung ein."
   },
   {
    "q": "Warum ist ein Inside Bar an einem wichtigen Niveau ein stärkeres Signal?",
    "o": [
     "Weil ein Inside Bar nie mit einem technischen Niveau zusammenhängt",
     "Ist er nicht, er ist unabhängig vom Kontext stets gleich bedeutsam",
     "Der Kontext (Trend, Niveau) kann die echte Bedeutung der Konsolidierung bestätigen",
     "Weil der Kontext die Verlässlichkeit keines Kerzenmusters beeinflusst"
    ],
    "e": "Erscheint ein Inside Bar an einem wichtigen Niveau oder im Trend, kann der Kontext seine Bedeutung bestätigen."
   },
   {
    "q": "Warum nennt man die vorherige, größere Kerze manchmal „Mother Bar“?",
    "o": [
     "Weil diese Kerze stets lange Dochte auf beiden Seiten hat",
     "Weil die nächste, kleinere Kerze (der Inside Bar) vollständig in ihr liegt",
     "Weil diese Kerze stets die größte im ganzen Chart ist",
     "Weil diese Kerze unabhängig von der Richtung stets grün ist"
    ],
    "e": "Sie heißt „Mother Bar“, weil der nächste, kleinere Inside Bar vollständig in ihrer Spanne liegt."
   }
  ]
 },
 "99": {
  "t": "Überschneidungen der Handelssitzungen",
  "s": "Wenn zwei Marktsitzungen gleichzeitig aktiv sind",
  "cards": [
   {
    "t": "Was passiert bei einer Sitzungsüberschneidung?",
    "b": "<p>Wenn sich zwei Haupthandelssitzungen <strong style=\"color:#CC66FF\">zeitlich überschneiden</strong> (z. B. die europäische und die US-Sitzung), steigen Liquidität und Volatilität typischerweise — mehr Marktteilnehmer sind gleichzeitig aktiv.</p>"
   },
   {
    "t": "Warum ist das für viele Werte die aktivste Phase?",
    "b": "<p>Während der Überschneidung handeln <strong style=\"color:#CC66FF\">institutionelle und private Teilnehmer beider Regionen</strong> gleichzeitig, was das Tagesvolumen stark in dieses engere Fenster konzentriert.</p>"
   },
   {
    "t": "Warum achten Devisenhändler besonders darauf?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Überschneidung London–New York</strong> ist eine der wichtigsten, aktivsten Phasen am Devisenmarkt — viele Forex-Daytrader legen ihr aktives Handeln gezielt in dieses Fenster.</p>"
   },
   {
    "t": "Warum ist diese Phase nicht für jeden ideal?",
    "b": "<p>Die erhöhte Volatilität <strong style=\"color:#CC66FF\">bietet größere Chancen auf schnellen Gewinn, aber auch auf schnellen Verlust</strong> — Anfänger sollten diese intensivere Phase womöglich vorsichtiger angehen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist eine Sitzungsüberschneidung?",
    "o": [
     "Der Teil des Handelstags, in dem nur eine Börse geöffnet ist",
     "Wenn zwei Haupt-Börsensitzungen gleichzeitig aktiv sind",
     "Wenn eine einzelne Börse geöffnet ist",
     "Die offizielle Pflichtpause im Tageshandel für jeden Wert"
    ],
    "e": "Eine Sitzungsüberschneidung ist die Zeit, in der zwei Haupt-Börsensitzungen (z. B. London und New York) gleichzeitig aktiv sind."
   },
   {
    "q": "Warum ist die Überschneidung London–New York für Devisenhändler wichtig?",
    "o": [
     "Weil der Markt dann für jeden Wert offiziell und zwangsweise stoppt",
     "Weil nur dann überhaupt ein Währungspaar handelbar ist",
     "Tagesliquidität und -volumen sind dann typischerweise am höchsten",
     "Ist sie nicht, diese Phase bleibt stets völlig ruhig"
    ],
    "e": "Während der Überschneidung London–New York sind Tagesliquidität und Handelsvolumen am Devisenmarkt typischerweise am höchsten."
   },
   {
    "q": "Warum ist die Volatilität während einer Überschneidung höher?",
    "o": [
     "Ist sie nicht, sie ist stets genau wie in jeder anderen Phase",
     "Weil das Gesetz die Märkte verpflichtet, bei Überschneidungen die Volatilität zu erhöhen",
     "Weil der Spread bei einer Überschneidung stets auf null fällt",
     "Zwei gleichzeitig aktive große Märkte können die Kursbewegung verstärken"
    ],
    "e": "Zwei gleichzeitig aktive große Märkte können die Kursbewegung und die Tagesvolatilität verstärken."
   },
   {
    "q": "Welche Sitzungsüberschneidung ist am Devisenmarkt am bekanntesten?",
    "o": [
     "Nur die Überschneidung der asiatischen und australischen Sitzung",
     "Die Überschneidung der Sitzungen London und New York",
     "Nur die Überschneidung von Tokio und Hongkong",
     "Im Forex gibt es keine Überschneidung, Sitzungen folgen stets aufeinander"
    ],
    "e": "Die meistgenannte und wichtigste Überschneidung ist die Phase zwischen den Sitzungen London und New York."
   },
   {
    "q": "Warum lohnt es sich, die für den eigenen Wert relevanten Sitzungen zu kennen?",
    "o": [
     "Es ist egal, jeder Wert verhält sich in jeder Phase gleich",
     "Weil man nur so erfährt, wann die Börse offiziell öffnet",
     "Weil Sitzungen das Verhalten keines Werts beeinflussen",
     "Es hilft zu planen, wann der aktivste, liquideste Handel zu erwarten ist"
    ],
    "e": "Die Kenntnis der Sitzungen hilft zu planen, wann für den eigenen Wert der aktivste, liquideste Handel zu erwarten ist."
   }
  ]
 },
 "104": {
  "t": "Golden Cross und Death Cross",
  "s": "Die berühmte Kreuzung gleitender Durchschnitte, von der sogar die Nachrichten berichten",
  "cards": [
   {
    "t": "Was ist ein Golden Cross?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Golden Cross</strong> tritt ein, wenn ein kürzerer gleitender Durchschnitt (z. B. 50 Tage) einen längeren (z. B. 200 Tage) von unten KREUZT — ein viel beachtetes, längerfristiges bullisches Signal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"86.0\" y1=\"96.8\" x2=\"86.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"110.2\" width=\"16\" height=\"8.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"83.4\" x2=\"118.0\" y2=\"119.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"92.3\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"65.5\" x2=\"150.0\" y2=\"101.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"74.5\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"38.8\" x2=\"182.0\" y2=\"83.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"47.7\" width=\"16\" height=\"26.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"12.0\" x2=\"214.0\" y2=\"56.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"20.9\" width=\"16\" height=\"26.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Ein Aufwärtstrend, in dem ein schnellerer Durchschnitt einen langsameren von unten kreuzt</p>"
   },
   {
    "t": "Was ist ein Death Cross?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Death Cross</strong> ist sein Spiegelbild: Der kürzere gleitende Durchschnitt kreuzt den längeren von OBEN — ein viel beachtetes bärisches Signal, das bei größeren Marktrückgängen oft in den Medien erwähnt wird.</p>"
   },
   {
    "t": "Warum ist es ein „nachlaufendes“ Signal?",
    "b": "<p>Weil beide gleitenden Durchschnitte <strong style=\"color:#CC66FF\">aus vergangenen Kursen berechnet werden</strong>, signalisiert das Golden/Death Cross den Trendwechsel stets SPÄT — wenn die Kreuzung eintritt, ist ein Großteil der Bewegung schon gelaufen.</p>"
   },
   {
    "t": "Warum beobachten es trotzdem so viele, wenn es so stark nachläuft?",
    "b": "<p>Das Golden/Death Cross ist ein <strong style=\"color:#CC66FF\">weithin bekanntes und beachtetes</strong> Signal — das allein kann ihm Marktrelevanz verleihen, da viele institutionelle und private Teilnehmer darauf reagieren, was eine sich selbst erfüllende Wirkung erzeugen kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Golden Cross?",
    "o": [
     "Ein längerer Durchschnitt kreuzt einen kürzeren von unten, mit bullischem Signal",
     "Ein kürzerer Durchschnitt kreuzt den längeren von oben, mit bärischem Signal",
     "Wenn zwei Durchschnitte parallel laufen, ohne sich zu kreuzen",
     "Ein längerer Durchschnitt kreuzt einen kürzeren von oben, mit bärischem Signal"
    ],
    "e": "Ein Golden Cross tritt ein, wenn ein kürzerer gleitender Durchschnitt einen längeren von unten kreuzt, als bullisches Signal."
   },
   {
    "q": "Was ist ein Death Cross?",
    "o": [
     "Das Spiegelbild des Golden Cross, ein bärisches Signal bei der Kreuzung",
     "Ein kürzerer Durchschnitt kreuzt den längeren von unten",
     "Zwei parallel laufende gleitende Durchschnitte",
     "In jeder Hinsicht genau dasselbe wie ein Golden Cross"
    ],
    "e": "Ein Death Cross spiegelt das Golden Cross: Der kürzere Durchschnitt kreuzt den längeren von oben, ein bärisches Signal."
   },
   {
    "q": "Welches Durchschnittspaar wird dafür am häufigsten genutzt?",
    "o": [
     "Nur Tageseröffnung und -schluss, ganz ohne gleitenden Durchschnitt",
     "Nur die 5- und 10-Tage-Durchschnitte",
     "Die Summe aus Tagesvolumen und Brokerprovision",
     "Die 50- und 200-Tage-Durchschnitte"
    ],
    "e": "Die Kreuzung der 50- und 200-Tage-Durchschnitte wird am häufigsten als Golden/Death Cross beobachtet."
   },
   {
    "q": "Warum kann das ein nachlaufendes Signal sein?",
    "o": [
     "Es beruht auf langperiodischen Durchschnitten, die von Natur aus langsam reagieren",
     "Weil gleitende Durchschnitte nie mit der echten Trendrichtung zusammenhängen",
     "Weil der Broker gerade dieses Signal bewusst verlangsamt",
     "Ist es nicht, es signalisiert die Umkehr stets sofort in Echtzeit"
    ],
    "e": "Weil es auf langperiodischen (50/200-Tage-)Durchschnitten beruht, reagiert das Signal langsam auf Trendwechsel."
   },
   {
    "q": "Warum ist bei diesem Signal Bestätigung mit anderen Werkzeugen wichtig?",
    "o": [
     "Weil das Golden/Death Cross nie nützliche, echte Information gibt",
     "Wie jeder andere Indikator ist es für sich nicht zu 100 % verlässlich",
     "Ist sie nicht, für sich ist es stets ein völlig ausreichendes Signal",
     "Weil Bestätigung die Verlässlichkeit keines Signals verbessert"
    ],
    "e": "Wie jeder technische Indikator ist das Golden/Death Cross für sich nicht zu 100 % verlässlich und braucht Bestätigung."
   }
  ]
 },
 "105": {
  "t": "Anchored VWAP",
  "s": "Der VWAP, den du selbst ab einem wichtigen Punkt startest",
  "cards": [
   {
    "t": "Was ist Anchored VWAP?",
    "b": "<p>Während der klassische VWAP sich jeden Tag automatisch zurücksetzt, lässt dich der <strong style=\"color:#CC66FF\">Anchored VWAP</strong> (verankerter VWAP) den Startpunkt SELBST wählen — z. B. den Zeitpunkt einer wichtigen Nachricht oder ein bedeutendes Hoch/Tief.</p>"
   },
   {
    "t": "Warum ist er nach einem wichtigen Ereignis nützlich?",
    "b": "<p>Willst du nach einer großen Nachricht wissen, <strong style=\"color:#CC66FF\">wie „teuer“ oder „billig“ der Kurs seither war</strong>, gibt ein im Moment der Nachricht gestarteter Anchored VWAP eine genauere Referenz als der Tages-VWAP.</p>"
   },
   {
    "t": "Anchored VWAP als dynamisches Niveau ab bedeutenden Punkten",
    "b": "<p>Viele Trader starten einen Anchored VWAP ab einem <strong style=\"color:#CC66FF\">bedeutenden lokalen Hoch oder Tief</strong> und erhalten so eine eigene, an dieses Ereignis gebundene Unterstützungs-/Widerstandslinie.</p>"
   },
   {
    "t": "Warum ist er flexibler als der klassische VWAP?",
    "b": "<p>Der klassische VWAP <strong style=\"color:#CC66FF\">setzt sich jeden Tag starr zurück</strong> — der Anchored VWAP lässt sich dagegen ab jedem für dich relevanten Startpunkt verfolgen, was eine viel maßgeschneiderte Analyse erlaubt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worin unterscheidet sich der Anchored VWAP vom klassischen VWAP?",
    "o": [
     "Der klassische VWAP ist unter echten Marktbedingungen nie anwendbar",
     "Er rechnet ab einem beliebig gewählten Punkt, nicht ab der Tageseröffnung",
     "Er rechnet nur ab Volumenspitzen",
     "Der Anchored VWAP ist in jedem anderen Fall stets viel genauer"
    ],
    "e": "Der Anchored VWAP rechnet ab einem beliebig gewählten Punkt (z. B. große Nachricht oder Hoch), nicht ab der Tageseröffnung."
   },
   {
    "q": "Wann ist es nützlich, ab dem Zeitpunkt eines bedeutenden Ereignisses zu verankern?",
    "o": [
     "Weil der Anchored VWAP nur für Intraday-Ereignisse gilt",
     "Nie, die Tageseröffnung ist stets der beste Startpunkt",
     "Weil ein bedeutendes Ereignis die Relevanz des Durchschnittskurses nie beeinflusst",
     "Er zeigt den Durchschnittskurs seit einem wichtigen Ereignis und gibt Kontext"
    ],
    "e": "Die Verankerung ab einem bedeutenden Ereignis zeigt den Durchschnittskurs seither und gibt dem aktuellen Kurs Kontext."
   },
   {
    "q": "Warum ist er flexibler als der klassische Tages-VWAP?",
    "o": [
     "Er lässt sich ab jedem Startpunkt anwenden, nicht nur ab der Tageseröffnung",
     "Weil der klassische VWAP sich nie zurücksetzt und laufend rechnet",
     "Weil der Anchored VWAP nur auf dem Wochenzeitrahmen sinnvoll ist",
     "Ist er nicht, er ist stets weniger nützlich als der klassische VWAP"
    ],
    "e": "Der Anchored VWAP ist flexibler, weil er an jedem Punkt starten kann, nicht nur an der Tageseröffnung."
   },
   {
    "q": "Wofür können Swingtrader den Anchored VWAP nutzen?",
    "o": [
     "Nur für minutengenaue Intraday-Entscheidungen, sonst nichts",
     "Um täglich den Hebel festzulegen",
     "Um den genauen Zeitpunkt des Tageshochs vorherzusagen",
     "Um den Durchschnittskurs seit einem bedeutenden Hoch oder Tief zu verfolgen"
    ],
    "e": "Swingtrader können ihn nutzen, um den Durchschnittskurs seit einem bedeutenden Hoch oder Tief über einen längeren Horizont zu verfolgen."
   },
   {
    "q": "Warum ist die Anwendung des Anchored VWAP subjektiv?",
    "o": [
     "Weil der Anchored VWAP stets allen dasselbe Ergebnis liefert",
     "Die Wahl des Startpunkts (Anker) kann sich zwischen Tradern unterscheiden",
     "Ist sie nicht, der Anker steht für alle eindeutig fest",
     "Weil die Software den Ankerpunkt stets zufällig wählt"
    ],
    "e": "Die Anwendung ist subjektiv, weil die Wahl des Ankerpunkts zwischen Tradern abweichen kann."
   }
  ]
 },
 "106": {
  "t": "Fibonacci-Extensionen",
  "s": "Kursziele jenseits des Retracements setzen",
  "cards": [
   {
    "t": "Worin unterscheidet sich eine Extension vom Retracement?",
    "b": "<p>Während ein Fibonacci-<strong style=\"color:#CC66FF\">Retracement</strong> mögliche Unterstützung/Widerstand INNERHALB einer Bewegung markiert, schätzt eine Fibonacci-<strong style=\"color:#CC66FF\">Extension</strong> mögliche Kursziele JENSEITS der Bewegung.</p>"
   },
   {
    "t": "Wann nutzt man Extensionen?",
    "b": "<p>Extensionen dienen typischerweise <strong style=\"color:#CC66FF\">zum Setzen von Take-Profit-Niveaus</strong>, wenn ein Trend weiterläuft — wohin der Kurs nach dem Bruch eines früheren Hochs/Tiefs als Nächstes laufen könnte.</p>"
   },
   {
    "t": "Die meistbeachteten Extensionsniveaus",
    "b": "<p>Die gebräuchlichsten Niveaus sind <strong style=\"color:#CC66FF\">127,2 %, 161,8 % und 261,8 %</strong> — wie die Retracement-Niveaus mathematisch aus Verhältnissen der Fibonacci-Folge abgeleitet.</p>"
   },
   {
    "t": "Warum nur ein Wegweiser, kein garantiertes Ziel?",
    "b": "<p>Wie jedes Fibonacci-Werkzeug sind Extensionen ein <strong style=\"color:#CC66FF\">Wahrscheinlichkeitswegweiser</strong> — eine nützliche Referenz zum Setzen von Take-Profits, aber entscheide nie allein darauf, ohne weitere Bestätigung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worin unterscheidet sich eine Fibonacci-Extension vom Retracement?",
    "o": [
     "Extensionen gelten nur in Seitwärtsmärkten",
     "Retracements sind stets viel genauer als Extensionen",
     "Kein wesentlicher Unterschied, praktisch stets dasselbe Werkzeug",
     "Eine Extension schätzt mögliche Ziele jenseits der ursprünglichen Bewegung"
    ],
    "e": "Eine Fibonacci-Extension schätzt mögliche Ziele JENSEITS der ursprünglichen Bewegung, ein Retracement misst die Korrektur."
   },
   {
    "q": "Wofür werden Extensionsniveaus in der Praxis genutzt?",
    "o": [
     "Um mögliche Kursziele bei Trendfortsetzung zu schätzen",
     "Zur Berechnung des Tagesvolumens",
     "Zur Berechnung des genauen Einstiegskurses",
     "Zur Berechnung des genauen Stop-Loss-Niveaus"
    ],
    "e": "Extensionsniveaus dienen zur Schätzung möglicher Kursziele, wenn ein Trend über die ursprüngliche Bewegung hinaus weiterläuft."
   },
   {
    "q": "Welches ist eines der meistbeachteten Extensionsverhältnisse?",
    "o": [
     "Das 10-%-Niveau, ein extrem niedriges Verhältnis",
     "Das 161,8-%-Niveau",
     "Das 0-%-Niveau, also lediglich der Ausgangspunkt der Bewegung",
     "Das 50-%-Niveau, stets das gebräuchlichste Verhältnis"
    ],
    "e": "Viele halten das 161,8-%-Niveau für eines der wichtigsten Fibonacci-Extensionsniveaus zur Zielschätzung."
   },
   {
    "q": "Warum ist auch die Anwendung von Extensionen subjektiv?",
    "o": [
     "Weil sich die Extensionsverhältnisse von Wert zu Wert ständig ändern",
     "Weil die Software die Niveaus stets automatisch zufällig zeichnet",
     "Weil Extensionsniveaus stets feste Zahlen sind",
     "Die Wahl der Ankerpunkte kann sich zwischen Tradern unterscheiden"
    ],
    "e": "Extensionen sind subjektiv, weil die Wahl der Ankerpunkte (Anfang/Ende der Bewegung) zwischen Tradern abweichen kann."
   },
   {
    "q": "Warum ist ein Extensionsniveau stärker, wenn es mit anderen Signalen zusammenfällt?",
    "o": [
     "Weil Extensionsniveaus nie mit anderen Signalen zusammenfallen",
     "Zusammenfallende unabhängige Signale (Konfluenz) machen das Niveau verlässlicher",
     "Ist es nicht, eine Extension ist für sich stets ein ausreichendes Signal",
     "Weil ein Zusammenfallen stets ein zufälliges, bedeutungsloses Ereignis ist"
    ],
    "e": "Fällt ein Extensionsniveau nach dem Konfluenzprinzip mit anderen technischen Signalen zusammen, wird das Ziel verlässlicher."
   }
  ]
 },
 "107": {
  "t": "Ablehnungsdochte",
  "s": "Wenn ein langer Schatten für sich ein starkes Signal ist",
  "cards": [
   {
    "t": "Was ist ein Ablehnungsdocht?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Ablehnungsdocht</strong> (Rejection Wick) ist ein ungewöhnlich langer Docht an einer Kerze, der zeigt, dass der Kurs in eine Richtung wollte, aber <strong style=\"color:#CC66FF\">kräftig zurückgedrängt</strong> wurde — der Körper ist im Vergleich klein.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"17.5\" width=\"16\" height=\"5.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Langer unterer Ablehnungsdocht: der Kurs tauchte tief ab, prallte aber stark zurück</p>"
   },
   {
    "t": "Warum zählt das manchmal mehr als die Farbe der Kerze?",
    "b": "<p>Eine Kerze mit langem unterem Docht <strong style=\"color:#CC66FF\">kann sogar rot sein</strong> und trotzdem als bullisches Signal gelten, wenn der Docht selbst eine starke Ablehnung tieferer Kurse durch Käufer zeigt.</p>"
   },
   {
    "t": "Wo ist die Beobachtung von Ablehnungsdochten am wichtigsten?",
    "b": "<p>Ablehnungsdochte sind <strong style=\"color:#CC66FF\">an wichtigen Unterstützungs-/Widerstandsniveaus</strong> am bedeutsamsten — wird der Kurs genau an einem erwarteten Niveau stark abgewiesen, bestätigt das die Relevanz des Niveaus.</p>"
   },
   {
    "t": "Warum zählt das Volumen auch bei einem Ablehnungsdocht?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">von hohem Volumen begleiteter</strong> Ablehnungsdocht ist ein weit verlässlicheres Signal — er zeigt echte Marktkraft hinter dem Abprall, nicht nur zufällige Schwankung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet einen Ablehnungsdocht?",
    "o": [
     "Ein kurzer Docht, der starke Fortsetzung signalisiert",
     "Ein langer Docht, der zeigt, dass der Markt eine Bewegung in diese Richtung abwies",
     "Ein kurzer Docht mit großem Körper",
     "Eine Kerze mit kleinem Körper und minimalen, kaum sichtbaren Dochten"
    ],
    "e": "Ein Ablehnungsdocht ist ein langer Docht, der zeigt, dass der Markt eine Bewegung in diese Richtung abwies."
   },
   {
    "q": "Warum zählt ein langer unterer Docht an einer Unterstützung?",
    "o": [
     "Weil die Dochtlänge nur das Tagesvolumen beeinflusst",
     "Tut er nicht, die Dochtlänge beeinflusst das Signal nie",
     "Weil ein langer Docht stets einen garantiert weiteren Fall signalisiert",
     "Er kann zeigen, dass Käufer den Rücksetzer an diesem Niveau zurückkauften"
    ],
    "e": "Ein langer unterer Docht an einer Unterstützung kann zeigen, dass Käufer den Rücksetzer an diesem Niveau kräftig zurückkauften."
   },
   {
    "q": "Warum ist eine Ablehnung bei hohem Volumen stärker?",
    "o": [
     "Weil hohes Volumen stets Manipulation signalisiert",
     "Weil Volumen nur bei Trendlinien ein relevanter Faktor ist",
     "Sie signalisiert echte, bedeutende Marktkraft hinter der Ablehnung",
     "Ist sie nicht, Volumen beeinflusst die Verlässlichkeit einer Ablehnung nie"
    ],
    "e": "Eine von hohem Volumen begleitete Ablehnung signalisiert echte, bedeutende Marktkraft hinter dem Niveau."
   },
   {
    "q": "Mit welchen früher gelernten Mustern hängt dieses Konzept zusammen?",
    "o": [
     "Nur mit dem Doji, mit keinem anderen Muster",
     "Auch mit Pin Bar, Hammer und Shooting Star",
     "Nur mit dem Marubozu, mit keinem anderen Muster",
     "Nur mit dem Engulfing-Muster, sonst nichts"
    ],
    "e": "Das Konzept des Ablehnungsdochts hängt eng mit den früher gelernten Mustern Pin Bar, Hammer und Shooting Star zusammen."
   },
   {
    "q": "Warum zählt bei der Bewertung eines Ablehnungsdochts der Kontext?",
    "o": [
     "Weil die Dochtlänge stets dasselbe bedeutet",
     "Tut er nicht, jeder Ablehnungsdocht ist stets ein gleich starkes Signal",
     "Weil ein Ablehnungsdocht in jeder Lage dasselbe bedeutet",
     "An einem wichtigen Niveau ist er weit bedeutsamer als an einem beliebigen Punkt"
    ],
    "e": "Ein Ablehnungsdocht an einem wichtigen technischen Niveau ist weit bedeutsamer als an einem beliebigen, unbedeutenden Punkt."
   }
  ]
 },
 "108": {
  "t": "Kanal-Trading",
  "s": "Wenn der Kurs zwischen zwei parallelen Linien hin- und herprallt",
  "cards": [
   {
    "t": "Was ist ein Handelskanal?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Kanal</strong> besteht aus zwei parallelen Trendlinien — einer oberen (Widerstand) und einer unteren (Unterstützung) —, zwischen denen sich der Kurs hin und her bewegt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"64.2\" x2=\"54.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"81.6\" width=\"16\" height=\"40.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"35.2\" x2=\"86.0\" y2=\"93.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"46.8\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"70.0\" x2=\"118.0\" y2=\"104.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"46.8\" width=\"16\" height=\"46.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"46.8\" x2=\"150.0\" y2=\"110.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"58.4\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"70.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.6\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"46.8\" x2=\"214.0\" y2=\"81.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"23.6\" width=\"16\" height=\"46.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"23.6\" x2=\"246.0\" y2=\"87.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"35.2\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Steigender Kanal: der Kurs prallt im Aufwärtstrend zwischen parallelen Linien hin und her</p>"
   },
   {
    "t": "Steigende, fallende und horizontale Kanäle",
    "b": "<p>Ein Kanal kann <strong style=\"color:#CC66FF\">steigend</strong> (beide Linien steigen), <strong style=\"color:#CC66FF\">fallend</strong> (beide Linien fallen) oder <strong style=\"color:#CC66FF\">horizontal</strong> (Seitwärtsmarkt, Range-Trading) sein.</p>"
   },
   {
    "t": "Wie handeln Trader innerhalb eines Kanals?",
    "b": "<p>Viele Trader <strong style=\"color:#CC66FF\">kaufen (long) an der unteren Linie und verkaufen/shorten an der oberen</strong> — sie nutzen die Hin-und-her-Bewegung im Kanal, solange er gültig bleibt.</p>"
   },
   {
    "t": "Was passiert, wenn der Kanal bricht?",
    "b": "<p>Bricht der Kurs <strong style=\"color:#CC66FF\">überzeugend</strong> aus dem Kanal aus (nach oben oder unten), kann das oft den Beginn einer neuen, stärkeren Richtungsbewegung signalisieren — dann gilt die Kanalstrategie nicht mehr.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Handelskanal?",
    "o": [
     "Ein eigenständiger Chartindikator, der Volumen genau misst",
     "Ein einzelnes horizontales Niveau, das der Kurs nie erreichte",
     "Der Schnittpunkt einer steigenden und einer fallenden Trendlinie",
     "Eine wiederkehrende Kursspanne zwischen zwei parallelen Trendlinien"
    ],
    "e": "Ein Handelskanal markiert eine wiederkehrende Kursspanne zwischen zwei parallelen Trendlinien."
   },
   {
    "q": "Wie handeln viele Trader innerhalb eines Kanals?",
    "o": [
     "Sie warten stets auf den Ausbruch und handeln nie im Kanal",
     "Sie handeln mit keiner Methode innerhalb eines Kanals",
     "Kauf an der unteren Linie, Verkauf/Short an der oberen",
     "Einstieg nur in der Kanalmitte, nie an den Rändern"
    ],
    "e": "Viele Trader kaufen an der unteren Kanallinie und verkaufen oder shorten an der oberen."
   },
   {
    "q": "Warum kann ein Kanalausbruch ein wichtiges Ereignis signalisieren?",
    "o": [
     "Weil ein Kanalausbruch ein rein ästhetisches, dekoratives Ereignis ist",
     "Kann er nicht, ein Ausbruch ist stets zufällig und bedeutungslos",
     "Er markiert ein gebrochenes Gleichgewicht und eine womöglich bedeutende Folgebewegung",
     "Weil der Ausbruch stets sofort in den ursprünglichen Kanal zurückkehrt"
    ],
    "e": "Ein Kanalausbruch kann ein gebrochenes Gleichgewicht markieren und zu einer bedeutenden Folgebewegung führen."
   },
   {
    "q": "Warum zählt bei der Kanalbestimmung die Parallelität?",
    "o": [
     "Weil alle Trendlinien automatisch parallel zueinander sind",
     "Weil Parallelität die Art des Musters nie beeinflusst",
     "Nicht parallele Linien deuten eher auf ein Keil- oder Dreiecksmuster",
     "Tut sie nicht, zwei beliebige Linien gelten stets als Kanal"
    ],
    "e": "Parallelität zählt, denn nicht parallele, zusammenlaufende Linien deuten eher auf einen Keil oder ein Dreieck als auf einen Kanal."
   },
   {
    "q": "Warum sollte man nicht blind auf das Weiterbestehen eines Kanals vertrauen?",
    "o": [
     "Jeder Kanal endet irgendwann, mit Ausbruch oder Trendwechsel",
     "Weil Kanäle unter keinen Marktbedingungen ausbrechen",
     "Weil Kanal-Trading stets als risikolose Strategie gilt",
     "Man kann, ein Kanal läuft stets unverändert ewig weiter"
    ],
    "e": "Jeder Kanal endet irgendwann mit Ausbruch oder Trendwechsel, daher sollte man nicht blind auf sein Fortbestehen vertrauen."
   }
  ]
 },
 "115": {
  "t": "Grundlagen des Backtestings",
  "s": "Wie du deine Strategie an historischen Daten testest, bevor du sie live ausprobierst",
  "cards": [
   {
    "t": "Was ist Backtesting?",
    "b": "<p><strong style=\"color:#CC66FF\">Backtesting</strong> bedeutet, eine Trading-Strategie an VERGANGENEN Kursdaten zu testen und zu simulieren, wie sie abgeschnitten hätte, hättest du sie damals angewandt.</p>"
   },
   {
    "t": "Warum ist es nützlich, bevor man eine Strategie live ausprobiert?",
    "b": "<p>Backtesting hilft, <strong style=\"color:#CC66FF\">objektive Daten</strong> zur Leistung der Strategie (Trefferquote, Erwartungswert, Drawdown) zu sammeln, bevor du echtes Geld darauf riskierst.</p>"
   },
   {
    "t": "Die Gefahr des „Look-ahead Bias“",
    "b": "<p>Der häufigste Backtesting-Fehler ist der <strong style=\"color:#CC66FF\">Look-ahead Bias</strong> (Vorgriffsfehler) — beim Test versehentlich Informationen zu nutzen, die man in dem Moment in Wirklichkeit nicht hätte kennen können (z. B. den Tagesschluss für eine Entscheidung am Mittag).</p>"
   },
   {
    "t": "Warum ist gute vergangene Leistung keine Garantie?",
    "b": "<p>„Vergangene Leistung garantiert keine künftigen Ergebnisse“ — eine Strategie, die <strong style=\"color:#CC66FF\">an historischen Daten gut abschnitt</strong>, schneidet künftig nicht unbedingt genauso ab, weil sich die Marktbedingungen ändern können.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Backtesting?",
    "o": [
     "Die Berechnung der Brokerprovision",
     "Sofort im Live-Markt zu handeln",
     "Eine Art Stop-Loss",
     "Eine Strategie an historischen Daten zu testen"
    ],
    "e": "Backtesting bedeutet, eine Strategie an historischen Kursdaten zu testen."
   },
   {
    "q": "Warum ist es vor dem Live-Gang nützlich?",
    "o": [
     "Es liefert risikofrei objektive Leistungsdaten",
     "Es ist nur Zeitverschwendung",
     "Es garantiert künftigen Erfolg",
     "Ist es nicht, ein überflüssiger Schritt"
    ],
    "e": "Backtesting liefert objektive Daten zur Leistung einer Strategie, bevor du live Geld riskierst."
   },
   {
    "q": "Was ist Look-ahead Bias?",
    "o": [
     "Die täglichen Nachrichten des Brokers",
     "Die Wahl eines zu kurzen Testzeitraums",
     "Versehentlich künftige Information im Test zu nutzen",
     "Bewusst in die Zukunft zu schauen"
    ],
    "e": "Look-ahead Bias entsteht, wenn wir versehentlich Informationen nutzen, die wir damals noch nicht hätten kennen können."
   },
   {
    "q": "Warum ist vergangene Leistung keine Garantie?",
    "o": [
     "Die Marktbedingungen können sich ändern",
     "Sie ist stets eine Garantie, wenn der Test gut war",
     "Weil Backtesting nie genau ist",
     "Weil Vergangenheit und Zukunft stets identisch sind"
    ],
    "e": "Die Marktbedingungen ändern sich mit der Zeit, daher garantiert gute vergangene Leistung keinen künftigen Erfolg."
   },
   {
    "q": "Welche Zahlen eines Backtest-Ergebnisses lohnen die Prüfung?",
    "o": [
     "Nur der Endgewinn",
     "Nur die Brokerprovision",
     "Auch Trefferquote, Erwartungswert und Drawdown",
     "Nur die Zahl der Trades"
    ],
    "e": "Neben dem Endgewinn sollte man auch Trefferquote, Erwartungswert und maximalen Drawdown prüfen."
   }
  ]
 },
 "116": {
  "t": "Die Opening-Range-Breakout-Strategie (ORB)",
  "s": "Die klassische Strategie auf Basis der Spanne nach der Eröffnung",
  "cards": [
   {
    "t": "Was ist die Opening Range?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Opening Range</strong> (Eröffnungsspanne) ist die Spanne zwischen höchstem und tiefstem Kurs der ersten festgelegten Periode nach Markteröffnung (z. B. 5, 15 oder 30 Minuten).</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"46.8\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"81.6\" width=\"16\" height=\"23.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"104.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"35.2\" width=\"16\" height=\"46.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"58.4\" x2=\"182.0\" y2=\"116.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"35.2\" width=\"16\" height=\"58.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Die ersten Kerzen bilden die Opening Range</p>"
   },
   {
    "t": "Wie funktioniert die ORB-Strategie?",
    "b": "<p>Der Kern der <strong style=\"color:#CC66FF\">ORB-Strategie</strong>: Bricht der Kurs über die Obergrenze der Opening Range aus, ist das ein Long-Einstiegssignal; unter ihre Untergrenze ein Short-Signal — auf Basis eines Ausbruchs aus der Spanne nach der Eröffnung.</p>"
   },
   {
    "t": "Warum ist dieser Ansatz logisch?",
    "b": "<p>Die Opening Range spiegelt oft das <strong style=\"color:#CC66FF\">anfängliche Gleichgewicht bei der Eröffnung</strong> zwischen Käufern und Verkäufern — ein überzeugender Ausbruch daraus kann zeigen, welche Seite die „Schlacht“ gewonnen hat.</p>"
   },
   {
    "t": "Warum zählt auch hier das Filtern von Fehlausbrüchen?",
    "b": "<p><strong style=\"color:#CC66FF\">Fehlausbrüche sind</strong> auch beim ORB <strong style=\"color:#CC66FF\">häufig</strong> — viele warten auf eine bestätigende Kerze oder hohes Volumen, bevor sie sich voll auf die Ausbruchsrichtung festlegen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Opening Range?",
    "o": [
     "Ein einziger Gesamtwert des täglichen Durchschnittskurses",
     "Die gesamte Tagesprovision des Brokers in Forint",
     "Die ganze Tageshandelsspanne von Eröffnung bis Schluss",
     "Die Kursspanne der ersten festgelegten Periode nach der Eröffnung"
    ],
    "e": "Die Opening Range ist die Kursspanne der ersten festgelegten Periode nach der Eröffnung (z. B. 15–30 Minuten)."
   },
   {
    "q": "Wie funktioniert die ORB-Strategie?",
    "o": [
     "Sie steigt nirgends ein, sie beobachtet den Markt nur passiv",
     "Sie steigt stets genau im Moment der Eröffnung ein",
     "Sie steigt bei einem Ausbruch über/unter die Opening Range ein",
     "Sie steigt nur kurz vor dem offiziellen Marktschluss ein"
    ],
    "e": "Die ORB-Strategie steigt bei einem Ausbruch über/unter die Opening Range in Ausbruchsrichtung ein."
   },
   {
    "q": "Was spiegelt die Opening Range oft?",
    "o": [
     "Stets das genaue Tageshoch und -tief",
     "Das anfängliche Gleichgewicht zwischen Käufern und Verkäufern bei der Eröffnung",
     "Nur die eigene interne Vorliebe des Brokers für den Tag",
     "Nichts, nur zufällige, bedeutungslose Marktbewegung"
    ],
    "e": "Die Opening Range spiegelt oft das anfängliche Gleichgewicht zwischen Käufern und Verkäufern bei der Eröffnung."
   },
   {
    "q": "Warum zählt auch hier das Filtern von Fehlausbrüchen?",
    "o": [
     "Weil es nur an Wochenenden relevant ist, nie an Wochentagen",
     "Fehlausbrüche sind auch beim ORB häufig, daher ist Bestätigung nötig",
     "Weil die ORB-Strategie in keiner Marktlage funktioniert",
     "Tut es nicht, jeder Ausbruch ist stets echt und verlässlich"
    ],
    "e": "Fehlausbrüche sind auch beim ORB häufig, daher lohnt es sich, auf Bestätigung zu warten."
   },
   {
    "q": "Welche Dauern werden typischerweise für die Opening Range genutzt?",
    "o": [
     "Stets der ganze Handelstag, von Eröffnung bis Schluss",
     "5, 15 oder 30 Minuten",
     "Nur 1 Sekunde, eine vernachlässigbar kurze Dauer",
     "Eine volle Woche, eine extrem lange Dauer"
    ],
    "e": "Die Opening Range wird typischerweise mit 5, 15 oder 30 Minuten definiert."
   }
  ]
 },
 "117": {
  "t": "Konfluenz von Unterstützung/Widerstand",
  "s": "Wenn mehrere Signale auf dasselbe Niveau zeigen",
  "cards": [
   {
    "t": "Was ist Konfluenz?",
    "b": "<p><strong style=\"color:#CC66FF\">Konfluenz</strong> liegt vor, wenn MEHRERE unabhängige technische Signale (z. B. ein Fibonacci-Niveau, ein gleitender Durchschnitt und eine frühere Unterstützung) auf dasselbe oder nahezu dasselbe Kursniveau zeigen.</p>"
   },
   {
    "t": "Warum ist ein Konfluenzniveau stärker als ein einzelnes Signal?",
    "b": "<p>Markiert nur ein Werkzeug (z. B. nur eine Trendlinie) ein Niveau, ist es <strong style=\"color:#CC66FF\">weniger verlässlich</strong>, als wenn 3–4 verschiedene Analysemethoden auf dieselbe Stelle zeigen — das bestätigt die echte Relevanz des Niveaus.</p>"
   },
   {
    "t": "Ein Beispiel für eine starke Konfluenzzone",
    "b": "<p>Liegen eine <strong style=\"color:#CC66FF\">frühere horizontale Unterstützung, ein 61,8-%-Fibonacci-Retracement und der 200-Tage-Durchschnitt</strong> alle in derselben engen Kurszone, ist das ein besonders starkes, beachtenswertes Niveau.</p>"
   },
   {
    "t": "Warum nicht auf eine perfekte Übereinstimmung warten?",
    "b": "<p>Konfluenzniveaus stimmen selten <strong style=\"color:#CC66FF\">exakt</strong> überein — Nähe innerhalb eines kleinen Toleranzbands kann reichen, um die Zone als relevant zu betrachten, wie du es früher bei Unterstützungs-/Widerstandszonen gelernt hast.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Konfluenz?",
    "o": [
     "Mehrere unabhängige Signale zeigen auf dasselbe Niveau",
     "Ein einzelnes technisches Signal, für sich und isoliert",
     "Die monatliche Gesamtprovisionsabrechnung des Brokers",
     "Das einfache Durchschnittsniveau des Tagesvolumens"
    ],
    "e": "Konfluenz liegt vor, wenn mehrere unabhängige technische Signale auf dasselbe Niveau zeigen."
   },
   {
    "q": "Warum ist ein Konfluenzniveau stärker als ein einzelnes Signal?",
    "o": [
     "Ist es nicht, beide Fälle sind gleich verlässlich",
     "Weil Konfluenz stets ein garantiertes, risikoloses Niveau ergibt",
     "Die Übereinstimmung mehrerer Methoden bestätigt die echte Relevanz des Niveaus",
     "Weil es stets nur Zufall ist"
    ],
    "e": "Die Übereinstimmung mehrerer unabhängiger Methoden bestätigt die echte Relevanz des Niveaus."
   },
   {
    "q": "Was könnte ein Beispiel für eine starke Konfluenzzone sein?",
    "o": [
     "Nur eine einzelne Trendlinie im Chart",
     "Nur eine einzelne, isolierte Volumenspitze",
     "Eine frühere Unterstützung, ein Fibonacci-Niveau und ein gleitender Durchschnitt fallen zusammen",
     "Nur die Tageseröffnung, ohne weiteres Signal"
    ],
    "e": "Ein Beispiel für eine starke Zone: Eine frühere Unterstützung, ein Fibonacci-Niveau und ein gleitender Durchschnitt fallen zusammen."
   },
   {
    "q": "Warum nicht auf eine perfekte Übereinstimmung warten?",
    "o": [
     "Niveaus stimmen selten exakt überein; Nähe kann reichen",
     "Weil Konfluenz in der echten Marktpraxis nie funktioniert",
     "Weil jedes Niveau stets genau auf demselben Kurs liegt",
     "Sie müssen stets ausnahmslos exakt übereinstimmen"
    ],
    "e": "Niveaus stimmen selten exakt überein; Nähe innerhalb eines Toleranzbands kann reichen."
   },
   {
    "q": "Warum lohnt sich die Suche nach Konfluenzzonen?",
    "o": [
     "Lohnt sich nicht, stets eine unnötige, zeitraubende Komplikation",
     "Sie kann Entscheidungen durch Bestätigung mehrerer Methoden verlässlicher machen",
     "Weil sie den Bedarf an Risikomanagement vollständig ersetzt",
     "Weil sie in jedem Fall stets Gewinn garantiert"
    ],
    "e": "Die Suche nach Konfluenzzonen kann die Verlässlichkeit von Entscheidungen durch Bestätigung mehrerer Methoden erhöhen."
   }
  ]
 }
});

// ---- Teil 4: Lektionen 118–151 ----
Object.assign(window.LESSONS_DE, {
 "118": {
  "t": "Momentum-Trading als Stil",
  "s": "Wenn du dich auf Werte konzentrierst, die sich bereits bewegen",
  "cards": [
   {
    "t": "Was ist Momentum-Trading?",
    "b": "<p><strong style=\"color:#CC66FF\">Momentum-Trading</strong> ist ein Stil, der gezielt Werte ansteuert, die SICH BEREITS stark und klar gerichtet bewegen — nach der Philosophie: „Was in Bewegung ist, bleibt meist in Bewegung“.</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom Handel an Unterstützung/Widerstand?",
    "b": "<p>Während viele Strategien an einem Niveau auf einen <strong style=\"color:#CC66FF\">Abprall oder eine Umkehr</strong> warten, sucht der Momentum-Trader gezielt fortlaufende, starke Bewegungen, oft gepaart mit hohem relativem Volumen.</p>"
   },
   {
    "t": "Welche Werte suchen Momentum-Trader?",
    "b": "<p>Sie filtern typischerweise mit einem Screener nach <strong style=\"color:#CC66FF\">Werten mit hohem Volumen und den größten %-Bewegungen des Tages</strong> — den „aktivsten“ Werten des Tages.</p>"
   },
   {
    "t": "Warum ist dieser Stil riskanter?",
    "b": "<p>Weil Momentum-Trading <strong style=\"color:#CC66FF\">Werte ansteuert, die sich schon bewegt haben und oft überkauft/überverkauft sind</strong>, ist das Risiko einer plötzlichen Umkehr höher — strenges Risikomanagement und schnelle Reaktionen sind hier besonders wichtig.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundphilosophie des Momentum-Tradings?",
    "o": [
     "Was in Bewegung ist, bleibt meist in Bewegung",
     "Mit diesem Stil kann man nur einen Seitwärtsmarkt handeln",
     "Was in Bewegung ist, kehrt stets sofort um",
     "Einen Wert, der sich schon bewegt, sollte man nie handeln"
    ],
    "e": "Die Philosophie des Momentum-Tradings ist, dass ein bereits stark bewegter Wert dazu neigt, sich weiterzubewegen."
   },
   {
    "q": "Worin unterscheidet sich Momentum-Trading vom Handel an Unterstützung/Widerstand?",
    "o": [
     "Momentum-Trading zielt auf fortlaufende Bewegungen, nicht auf Abpraller",
     "Momentum-Trading ist nur im Forex anwendbar",
     "Momentum-Trading ist stets risikoärmer als andere Stile",
     "Kein Unterschied, praktisch derselbe Ansatz"
    ],
    "e": "Während viele Strategien an einem Niveau auf einen Abprall warten, sucht der Momentum-Trader fortlaufende, starke Bewegungen."
   },
   {
    "q": "Welche Werte suchen Momentum-Trader typischerweise?",
    "o": [
     "Nur die am wenigsten bewegten, stabilsten Werte am Markt",
     "Nur die billigsten Werte, keine anderen",
     "Nur die ältesten, bekanntesten Werte, nie andere",
     "Werte mit hohem Volumen und den größten %-Bewegungen des Tages"
    ],
    "e": "Momentum-Trader filtern typischerweise nach Werten mit hohem Volumen und den größten %-Bewegungen des Tages."
   },
   {
    "q": "Warum ist der Momentum-Stil riskanter?",
    "o": [
     "Weil er stets langes Halten erfordert, was von Natur aus riskanter ist",
     "Weil er nur ein theoretischer Stil ist, der nie praktisch genutzt wird",
     "Er zielt auf bereits bewegte, oft überkaufte Werte mit höherem Umkehrrisiko",
     "Ist er nicht, er ist in jedem Fall sicherer als andere Stile"
    ],
    "e": "Momentum-Trading ist riskanter, weil es bereits bewegte, oft überkaufte Werte mit höherer Chance auf plötzliche Umkehr ansteuert."
   },
   {
    "q": "Was ist beim Momentum-Stil besonders wichtig?",
    "o": [
     "Strenges Risikomanagement und schnelle Reaktionen",
     "Das Risikomanagement bei jedem Trade völlig zu ignorieren",
     "Langsames, bedächtiges Entscheiden bei jedem einzelnen Schritt",
     "Langes Halten über Wochen oder Monate"
    ],
    "e": "Wegen des höheren Risikos sind beim Momentum-Trading strenges Risikomanagement und schnelle Reaktionen besonders wichtig."
   }
  ]
 },
 "119": {
  "t": "Zeitbasierte Ausstiegsstrategie",
  "s": "Wenn die Uhr, nicht der Kurs, über den Ausstieg entscheidet",
  "cards": [
   {
    "t": "Was ist ein zeitbasierter Ausstieg?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">zeitbasierte Ausstiegsstrategie</strong> bedeutet, eine Position nicht (nur) beim Erreichen eines Kursniveaus zu schließen, sondern nach Ablauf einer vorab festgelegten ZEIT, unabhängig vom aktuellen Ergebnis.</p>"
   },
   {
    "t": "Wann ist dieser Ansatz nützlich?",
    "b": "<p>Wenn ein Setup <strong style=\"color:#CC66FF\">innerhalb einer bestimmten Zeit nicht wie erwartet „aufgeht“</strong> (z. B. sich in 30 Minuten nicht wie erwartet bewegt), kann das allein signalisieren, dass das Setup ungültig geworden ist, auch wenn der Stop-Loss noch nicht ausgelöst hat.</p>"
   },
   {
    "t": "Kombination mit anderen Ausstiegsmethoden",
    "b": "<p>Viele Trader nutzen den zeitbasierten Ausstieg <strong style=\"color:#CC66FF\">als ergänzende Regel</strong> neben Stop-Loss/Take-Profit — „ist bis zu diesem Zeitpunkt nichts Wesentliches passiert, schließe ich die Position“.</p>"
   },
   {
    "t": "Warum hilft er, Disziplin zu wahren?",
    "b": "<p>Eine zeitbasierte Regel schützt dich davor, <strong style=\"color:#CC66FF\">eine „tote“ Position aus Hoffnung länger zu halten</strong> — passiert etwas nicht rechtzeitig, kann die Zeit selbst ein objektives, emotionsfreies Ausstiegssignal sein.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist eine zeitbasierte Ausstiegsstrategie?",
    "o": [
     "Eine Position nach Ablauf einer vorab festgelegten Zeit zu schließen",
     "Positionen nur an Wochenenden zu schließen, nie an anderen Tagen",
     "Eine Position nie zu schließen und um jeden Preis unbegrenzt zu halten",
     "Nur an einem Kursniveau zu schließen, ohne jede andere Überlegung"
    ],
    "e": "Ein zeitbasierter Ausstieg schließt eine Position nach einer vorab festgelegten Zeit, unabhängig vom Ergebnis."
   },
   {
    "q": "Wann ist ein zeitbasierter Ausstieg nützlich?",
    "o": [
     "Nie, eine völlig unnötige Regel ohne praktischen Nutzen",
     "Wenn das Setup in einer bestimmten Zeit nicht wie erwartet „aufgeht“",
     "Er gilt nur für Aktien, nie für andere Anlageklassen",
     "Nur wenn die Position schon im Gewinn ist, sonst nie"
    ],
    "e": "Bewegt sich ein Setup in einer bestimmten Zeit nicht wie erwartet, kann das signalisieren, dass es ungültig geworden ist."
   },
   {
    "q": "Wie kombinieren viele den zeitbasierten Ausstieg mit anderen Methoden?",
    "o": [
     "Sie kombinieren ihn nie, sondern nutzen ihn stets für sich",
     "Als ergänzende Regel neben Stop-Loss/Take-Profit",
     "Nur allein, ohne andere Regeln, nie mit einem anderen Werkzeug kombiniert",
     "Nur als Ersatz für das Tageslimit, andere Methoden völlig ausgeschlossen"
    ],
    "e": "Viele Trader nutzen den zeitbasierten Ausstieg als ergänzende Regel neben Stop-Loss/Take-Profit."
   },
   {
    "q": "Warum hilft eine zeitbasierte Regel, Disziplin zu wahren?",
    "o": [
     "Sie garantiert in jedem Fall sofortigen Gewinn",
     "Sie hindert dich, eine „tote“ Position aus Hoffnung länger zu halten",
     "Sie senkt den Analysebedarf auf null und macht ihn überflüssig",
     "Tut sie nicht, sie verkompliziert die Entscheidung nur"
    ],
    "e": "Ein objektiver, emotionsfreier Zeitrahmen hindert dich, eine schwache Position aus Hoffnung länger zu halten."
   },
   {
    "q": "Was ist der Hauptvorteil eines zeitbasierten Ausstiegs gegenüber einem rein kursbasierten?",
    "o": [
     "Er bringt in jedem Fall garantiert schnelleren Gewinn",
     "Er gibt einen objektiven Zeitrahmen, wenn sich der Kurs nicht nennenswert bewegt",
     "Er hat keinen Vorteil, er ist stets schlechter als jede andere Methode",
     "Er ersetzt den Stop-Loss vollständig"
    ],
    "e": "Ein zeitbasierter Ausstieg gibt einen objektiven Zeitrahmen für Lagen, in denen sich der Kurs nicht nennenswert bewegt."
   }
  ]
 },
 "120": {
  "t": "Nachrichtenkerzen im Chart erkennen",
  "s": "Wie man nachträglich erkennt, wann eine Nachricht den Kurs traf",
  "cards": [
   {
    "t": "Wie sieht eine Nachrichtenkerze aus?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">durch Nachrichten entstandene Kerze</strong> hat im Vergleich zu den umgebenden oft einen ungewöhnlich großen Körper und/oder hohes Volumen — sie zeigt eine plötzliche, übergroße Bewegung ohne Vorwarnung.</p>"
   },
   {
    "t": "Warum ist es wichtig, sie nachträglich zu erkennen?",
    "b": "<p>Analysierst du ein Chartmuster oder einen Indikator und <strong style=\"color:#CC66FF\">„verdirbt“ eine Nachrichtenkerze das Muster</strong>, ist es nützlich zu wissen, dass das die Wirkung eines äußeren Ereignisses war, nicht das Ergebnis normaler Marktdynamik.</p>"
   },
   {
    "t": "Warum lässt sich darauf schwerer eine Strategie bauen?",
    "b": "<p>Nachrichtenkerzen sind <strong style=\"color:#CC66FF\">per Definition unvorhersehbar</strong> — die technische Analyse kann nicht vorhersagen, wann und in welche Richtung eine unerwartete Nachricht einschlägt, daher gehören diese Bewegungen in eine eigene Kategorie.</p>"
   },
   {
    "t": "Wie nutzt man dieses Wissen rückblickend?",
    "b": "<p>Im Trading-Journal lohnt es sich, <strong style=\"color:#CC66FF\">zu markieren, wann ein Trade von Nachrichten betroffen war</strong> — das hilft, die Leistung „normaler“ Marktsetups objektiv von solchen zu trennen, die durch äußere, unvorhersehbare Ereignisse gestört wurden.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wie sieht eine Nachrichtenkerze optisch aus?",
    "o": [
     "Sie ist stets Doji-förmig, keine andere Form kommt vor",
     "Sie unterscheidet sich in keiner Weise von normalen Kerzen",
     "Ungewöhnlich großer Körper und/oder hohes Volumen gegenüber den umgebenden Kerzen",
     "Sie hat in jedem Fall einen kleinen Körper und niedriges Volumen"
    ],
    "e": "Eine nachrichtengetriebene Kerze hat oft einen ungewöhnlich großen Körper und/oder hohes Volumen gegenüber den umgebenden."
   },
   {
    "q": "Warum ist es wichtig, Nachrichtenkerzen nachträglich zu erkennen?",
    "o": [
     "Weil sie bei jedem Wert stets zur selben Zeit erscheinen",
     "Es ist egal, stets eine völlig unnötige Analyse",
     "Es hilft zu verstehen, dass ein äußeres Ereignis ein Muster „verdorben“ haben kann",
     "Weil Nachrichtenkerzen den Chart in keiner Weise beeinflussen"
    ],
    "e": "Es hilft zu verstehen, dass ein Chartmuster von einem äußeren Ereignis beeinflusst worden sein kann, nicht von normaler Dynamik."
   },
   {
    "q": "Warum ist es schwer, eine Strategie auf Nachrichtenkerzen zu bauen?",
    "o": [
     "Weil Nachrichten den Kurs in keinem Fall beeinflussen",
     "Nachrichten sind per Definition unvorhersehbar und lassen sich nicht prognostizieren",
     "Weil sie den Kurs stets ausnahmslos in dieselbe Richtung bewegen",
     "Ist es nicht, sie sind jedes Mal leicht vorherzusagen"
    ],
    "e": "Nachrichtenkerzen sind unvorhersehbar, da die technische Analyse nicht prognostizieren kann, wann und wo unerwartete Nachrichten einschlagen."
   },
   {
    "q": "Was sollte man im Journal mit nachrichtenbetroffenen Trades tun?",
    "o": [
     "Sie ignorieren und unter keinen Umständen festhalten",
     "Die künftige Strategie allein darauf statt auf alles andere stützen",
     "Sie stets sofort aus dem Journal löschen",
     "Sie markieren, damit sich die Leistung „normaler“ Setups trennen lässt"
    ],
    "e": "Nachrichtenbetroffene Trades im Journal markieren, damit sie sich objektiv von normalen Setups trennen lassen."
   },
   {
    "q": "Warum kann man nachrichtengetriebene Bewegungen gesondert einordnen?",
    "o": [
     "Sie entstehen durch äußere, unvorhersehbare Ereignisse, nicht durch die innere Marktdynamik",
     "Weil sie ausnahmslos stets gleich große Bewegungen verursachen",
     "Weil sie nur im Forex vorkommen, nie in anderen Anlageklassen",
     "Es lohnt sich nicht, sie gesondert einzuordnen, sie sind stets gleich"
    ],
    "e": "Nachrichtengetriebene Bewegungen entstehen durch äußere, unvorhersehbare Ereignisse, anders als technische Muster aus innerer Marktdynamik."
   }
  ]
 },
 "127": {
  "t": "ADX — Trendstärke messen",
  "s": "Er misst die Stärke, nicht die Richtung",
  "cards": [
   {
    "t": "Was ist der ADX?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">ADX (Average Directional Index)</strong> ist ein Indikator von 0–100, der misst, WIE STARK der aktuelle Trend ist — unabhängig davon, ob er aufwärts oder abwärts läuft.</p>"
   },
   {
    "t": "Warum zeigt der ADX keine Richtung?",
    "b": "<p>Der ADX misst nur die <strong style=\"color:#CC66FF\">Stärke</strong> — ein hoher ADX kann ebenso einen starken Anstieg wie einen starken Fall bedeuten. Für die Richtung braucht man eigene Werkzeuge (die DI+- und DI−-Linien oder einfach den Kurstrend).</p>"
   },
   {
    "t": "Wie deutet man ADX-Niveaus?",
    "b": "<p>Traditionell zeigen ADX-Werte <strong style=\"color:#CC66FF\">unter 25 einen schwachen/keinen Trend</strong> (Seitwärtsmarkt), über 25 einen sich verstärkenden Trend und über 50 einen sehr starken Trend.</p>"
   },
   {
    "t": "Warum ist das für die Strategiewahl nützlich?",
    "b": "<p>Bei niedrigem ADX (Seitwärtsmarkt) funktionieren <strong style=\"color:#CC66FF\">Range-Trading-Strategien</strong> womöglich besser; bei hohem ADX (starker Trend) können <strong style=\"color:#CC66FF\">Trendfolgestrategien</strong> wirksamer sein.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst der ADX?",
    "o": [
     "Die Trendstärke, unabhängig von der Richtung",
     "Die gesamte Tagesprovision des Brokers",
     "Das genaue Niveau des gesamten Tagesvolumens",
     "Er bestimmt stets die genaue Trendrichtung"
    ],
    "e": "Der ADX misst die Trendstärke, unabhängig davon, ob der Trend auf- oder abwärts läuft."
   },
   {
    "q": "Warum zeigt er für sich keine Richtung?",
    "o": [
     "Er misst die Stärke; ein hoher Wert kann Anstieg oder Fall bedeuten",
     "Weil er nur im Forex anwendbar ist, sonst nirgends",
     "Er zeigt stets nur Anstiege, nie Rückgänge",
     "Weil sich der ADX nie ändert, er ist stets ein fester Wert"
    ],
    "e": "Der ADX misst nur die Stärke; ein hoher Wert kann einen Anstieg oder einen Fall bedeuten."
   },
   {
    "q": "Was signalisiert ein ADX-Wert unter 25?",
    "o": [
     "Einen sehr starken, klaren Trend am Markt gerade jetzt",
     "Eine garantierte, sofortige Umkehr in der nächsten Minute",
     "Nichts, er hat keine echte, praktische Bedeutung",
     "Einen schwachen Trend oder einen Seitwärtsmarkt"
    ],
    "e": "Ein ADX unter 25 signalisiert traditionell einen schwachen Trend oder einen Seitwärtsmarkt."
   },
   {
    "q": "Welche Strategie passt zu einem hohen ADX?",
    "o": [
     "Den vollen Hebel um jeden Preis auszureizen",
     "Eine Trendfolgestrategie",
     "In einer solchen Lage gibt es nie eine relevante Strategie",
     "Eine Range-Trading-, Seitwärtsmarkt-Strategie"
    ],
    "e": "Bei hohem ADX (starker Trend) können Trendfolgestrategien wirksamer sein."
   },
   {
    "q": "Welche Strategie passt zu einem niedrigen ADX?",
    "o": [
     "Stets sofort maximalen Hebel einzusetzen",
     "Keine relevante Strategie, dann lohnt sich Handeln nie",
     "Eine Range-Trading-Strategie",
     "Eine trendfolgende, langfristige Positionsstrategie"
    ],
    "e": "Bei niedrigem ADX (Seitwärtsmarkt) funktionieren Range-Trading-Strategien womöglich besser."
   }
  ]
 },
 "128": {
  "t": "Heikin-Ashi-Kerzen",
  "s": "Eine glatte, gemittelte Alternative zu normalen Kerzen",
  "cards": [
   {
    "t": "Was ist Heikin Ashi?",
    "b": "<p><strong style=\"color:#CC66FF\">Heikin Ashi</strong> (japanisch für „Durchschnittsbalken“) ist eine alternative Kerzenberechnung, die Kurse mit benachbarten Kerzen mittelt und so einen viel glatteren, leichter lesbaren Trend zeigt.</p>"
   },
   {
    "t": "Worin unterscheidet sich die Berechnung von normalen Kerzen?",
    "b": "<p>Heikin-Ashi-Kerzen <strong style=\"color:#CC66FF\">zeigen nicht die echten Eröffnungs-/Schlusskurse</strong>, sondern eine mathematisch geglättete Version — daher taugen sie nicht für genaue kursbasierte Orders, nur zur Trendvisualisierung.</p>"
   },
   {
    "t": "Warum lassen sich darauf Trends leichter erkennen?",
    "b": "<p>Im Heikin-Ashi-Chart <strong style=\"color:#CC66FF\">erscheinen starke Trends als lange Serien gleichfarbiger Kerzen</strong>, ohne oder mit minimalen Dochten — die Trendrichtung ist weit klarer zu sehen als bei „verrauschten“ normalen Kerzen.</p>"
   },
   {
    "t": "Warum ist es riskant, sich nur auf Heikin Ashi zu verlassen?",
    "b": "<p>Weil Heikin Ashi <strong style=\"color:#CC66FF\">keine echten Kurse zeigt</strong>, musst du für genaue Ein-/Ausstiegsniveaus (z. B. einen Stop-Loss) zu normalen Kerzen oder anderen echten Kursdaten zurückwechseln.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Heikin Ashi?",
    "o": [
     "Eine genaue Kopie normaler Kerzen",
     "Eines der kostenpflichtigen Abo-Pakete des Brokers",
     "Eine alternative, geglättete Kerzenberechnung",
     "Die Bezeichnung für den gewichteten Durchschnitt des Tagesvolumens"
    ],
    "e": "Heikin Ashi ist eine alternative, geglättete Kerzenberechnung, die Trends leichter lesbar macht."
   },
   {
    "q": "Worin unterscheidet sich die Berechnung?",
    "o": [
     "Sie ist genau gleich",
     "Sie zeigt nur das Volumen",
     "Sie zeigt statt echter Eröffnung/Schluss eine geglättete Version",
     "Sie lässt sich nur auf Wochencharts berechnen"
    ],
    "e": "Heikin Ashi zeigt eine mathematisch geglättete Version statt echter Kurse."
   },
   {
    "q": "Warum lassen sich darauf Trends leichter erkennen?",
    "o": [
     "Starke Trends erscheinen als lange Serien gleichfarbiger Kerzen",
     "Weil es stets den genauen Kurs zeigt",
     "Ist es nicht, es ist genauso schwer",
     "Weil es aus einer einzigen Kerze besteht"
    ],
    "e": "Im Heikin-Ashi-Chart erscheinen starke Trends klarer, als lange Serien gleichfarbiger Kerzen."
   },
   {
    "q": "Warum ist es riskant, sich allein darauf zu verlassen?",
    "o": [
     "Weil es nur für Krypto funktioniert",
     "Es zeigt keine echten Kurse, für genaue Niveaus muss man zurückwechseln",
     "Ist es nicht, es reicht stets für sich",
     "Weil es stets Fehlsignale gibt"
    ],
    "e": "Weil es nicht den echten Kurs zeigt, muss man für genaue Stop-Niveaus zu normalen Kerzen zurückwechseln."
   },
   {
    "q": "Wofür eignet es sich vor allem?",
    "o": [
     "Zur Trendvisualisierung und Richtungsbestimmung",
     "Zur genauen Messung des Tagesvolumens",
     "Für genaue kursbasierte Orders",
     "Um herauszufinden, was der Broker pro Trade berechnet"
    ],
    "e": "Heikin Ashi eignet sich vor allem zur Trendvisualisierung und zur klareren Bestimmung der Trendrichtung."
   }
  ]
 },
 "129": {
  "t": "Der Renko-Chart",
  "s": "Der Chart, der die Zeit völlig ignoriert",
  "cards": [
   {
    "t": "Was ist ein Renko-Chart?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Renko-Chart</strong> ist ein alternativer Charttyp aus BAUSTEINEN — ein neuer Baustein erscheint nur, wenn sich der Kurs um einen vorab festgelegten Betrag bewegt, UNABHÄNGIG davon, wie viel Zeit vergangen ist.</p>"
   },
   {
    "t": "Wie unterscheidet er sich grundlegend vom normalen Kerzenchart?",
    "b": "<p>Ein normaler Chart zeichnet für jede <strong style=\"color:#CC66FF\">Zeiteinheit</strong> (z. B. alle 5 Minuten) eine Kerze, egal ob sich der Kurs bewegt hat — ein Renko-Chart ignoriert die Zeit dagegen völlig und konzentriert sich nur auf die Kursbewegung.</p>"
   },
   {
    "t": "Warum hilft er, „Rauschen“ herauszufiltern?",
    "b": "<p>Weil ein Renko-Baustein nur bei bedeutender Kursbewegung erscheint, <strong style=\"color:#CC66FF\">werden winzige, unbedeutende Schwankungen (Rauschen) automatisch herausgefiltert</strong> — das kann eine sauberere, einfachere Trenddarstellung ergeben.</p>"
   },
   {
    "t": "Was ist der Nachteil des Zeitinformationsverlusts?",
    "b": "<p>Weil ein Renko-Chart <strong style=\"color:#CC66FF\">nicht zeigt, wie viel Zeit</strong> zwischen zwei Bausteinen verging, verlierst du die Information, ob eine Bewegung schnell oder langsam geschah — was für manche Strategien zählen kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht ein Renko-Chart?",
    "o": [
     "Auf Kerzen in festen Zeitabständen",
     "Auf der genauen Messung vergangener Minuten oder Stunden",
     "Auf vorab festgelegten Kursbewegungsbeträgen in Form von Bausteinen",
     "Darauf, wie viel der Broker pro Tag in Forint abrechnet"
    ],
    "e": "Ein Renko-Chart besteht aus Bausteinen; ein neuer erscheint erst nach einer vorab festgelegten Kursbewegung."
   },
   {
    "q": "Worin unterscheidet er sich von einem normalen Kerzenchart?",
    "o": [
     "Er ignoriert die Zeit völlig und konzentriert sich nur auf den Kurs",
     "Ein Renko-Chart ist nur im Forex anwendbar",
     "Zwischen beiden besteht kein wesentlicher Unterschied",
     "Ein Renko-Chart ist stets viel farbiger als ein normaler"
    ],
    "e": "Ein normaler Chart folgt der Zeit; Renko ignoriert sie völlig."
   },
   {
    "q": "Warum hilft er, Rauschen herauszufiltern?",
    "o": [
     "Weil ein Renko-Chart stets falsche, verzerrte Daten zeigt",
     "Weil ein Renko-Chart auf keine Kursbewegung reagiert",
     "Tut er nicht, er zeigt so viel Rauschen wie jeder andere Chart",
     "Ein neuer Baustein erscheint nur bei bedeutender Bewegung, kleine Schwankungen fallen weg"
    ],
    "e": "Weil ein Baustein nur bei bedeutender Bewegung erscheint, werden kleine, unbedeutende Schwankungen herausgefiltert."
   },
   {
    "q": "Was ist der Nachteil fehlender Zeitinformation?",
    "o": [
     "Kein Nachteil, für den Trader stets ein Vorteil",
     "Man verliert die Information, wie schnell eine Bewegung geschah",
     "Weil ein Renko-Chart den aktuellen Kurs nie zeigt",
     "Weil ein Renko-Chart dem Trader stets falsche Daten gibt"
    ],
    "e": "Ein Renko-Chart zeigt nicht, wie viel Zeit verging, wodurch die Information über das Bewegungstempo verloren geht."
   },
   {
    "q": "Wann erscheint ein neuer Baustein?",
    "o": [
     "Automatisch nach jeder festgelegten Zeiteinheit, stets",
     "Nur genau einmal am Tag, allein bei der Eröffnung",
     "Nur wenn der Kurs eine vorab festgelegte Schwelle erreicht",
     "Nie, die Bausteine bleiben für immer fest und unverändert"
    ],
    "e": "Ein neuer Baustein erscheint nur, wenn der Kurs eine vorab festgelegte Bewegungsschwelle erreicht."
   }
  ]
 },
 "130": {
  "t": "Diamond Top und Diamond Bottom",
  "s": "Das seltene, aber beachtenswerte Diamantmuster",
  "cards": [
   {
    "t": "Was ist ein Diamond Top?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Diamond Top</strong> (Diamant-Top) ist ein seltenes Umkehrmuster aus einer sich erst weitenden, dann verengenden Form — optisch wie ein Diamant, am Ende eines Aufwärtstrends.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"70.0\" x2=\"54.0\" y2=\"94.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"78.3\" width=\"16\" height=\"12.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"36.9\" x2=\"86.0\" y2=\"94.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"53.4\" width=\"16\" height=\"24.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"70.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"36.9\" width=\"16\" height=\"16.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"28.6\" x2=\"150.0\" y2=\"94.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"36.9\" width=\"16\" height=\"41.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"45.1\" x2=\"182.0\" y2=\"103.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"70.0\" width=\"16\" height=\"8.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"61.7\" x2=\"214.0\" y2=\"111.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"70.0\" width=\"16\" height=\"24.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"86.6\" x2=\"246.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"94.9\" width=\"16\" height=\"16.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Diamond Top: eine Formation, die sich erst weitet, dann verengt</p>"
   },
   {
    "t": "Das Muster hat zwei Phasen",
    "b": "<p>Die erste Hälfte eines Diamanten ähnelt einem <strong style=\"color:#CC66FF\">sich weitenden Dreieck</strong> (immer größere Ausschläge), die zweite einem <strong style=\"color:#CC66FF\">sich verengenden Dreieck</strong> (immer kleinere Ausschläge) — zusammen ergibt das die Diamantform.</p>"
   },
   {
    "t": "Warum ist dieses Muster selten?",
    "b": "<p>Der Diamant <strong style=\"color:#CC66FF\">kommt in sauberer Form relativ selten</strong> an echten Märkten vor — viele Trader begegnen ihm nie live, es lohnt sich aber, ihn zu erkennen, falls er erscheint.</p>"
   },
   {
    "t": "Was signalisiert ein Diamond Bottom?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Diamond Bottom</strong> ist sein Spiegelbild am Ende eines Abwärtstrends — ebenso selten, kann aber eine bullische Umkehr signalisieren, wenn er sich bildet und bestätigt wird.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet ein Diamond Top optisch?",
    "o": [
     "Nur ein scharfes Hoch ohne weiteres charakteristisches Element",
     "Kurs in einem gleichmäßig engen Band mit unveränderten Ausschlägen",
     "Ein Kanal zwischen zwei parallelen Linien",
     "Eine Formation, die sich erst weitet, dann verengt und einem Diamanten ähnelt"
    ],
    "e": "Ein Diamond Top besteht aus einer sich erst weitenden, dann verengenden Form, die optisch einem Diamanten ähnelt."
   },
   {
    "q": "Welche zwei Phasen hat das Diamantmuster?",
    "o": [
     "Einen sich weitenden, dann einen sich verengenden dreiecksartigen Teil",
     "Nur eine Phase, ganz ohne getrennte Abschnitte",
     "Zwei gleich große parallele Linien, die sich nie treffen",
     "Nur zufällige, musterlose Bewegung, ganz ohne Logik"
    ],
    "e": "Die erste Hälfte eines Diamanten ähnelt einem sich weitenden, die zweite einem sich verengenden Dreieck."
   },
   {
    "q": "Warum ist das Diamantmuster selten?",
    "o": [
     "Weil es nur theoretisch ist und praktisch nie existiert",
     "Weil es nur bei Kryptowährungen vorkommt, nie in anderen Anlageklassen",
     "Es kommt in sauberer Form an echten Märkten relativ selten vor",
     "Ist es nicht, es erscheint täglich bei jedem Wert ausnahmslos"
    ],
    "e": "Der Diamant kommt in sauberer Form an echten Märkten relativ selten vor."
   },
   {
    "q": "Was signalisiert ein Diamond Top typischerweise?",
    "o": [
     "Stets einen sofortigen, scharfen Sturz in der nächsten Minute, garantiert",
     "Eine mögliche Umkehr am Ende eines Aufwärtstrends",
     "Stets ausnahmslos einen weiteren Anstieg",
     "Nichts, es ist nur Chartdekoration ohne echte Bedeutung"
    ],
    "e": "Ein Diamond Top ist ein Umkehrmuster am Ende eines Aufwärtstrends und signalisiert eine mögliche Wende nach unten."
   },
   {
    "q": "Was ist ein Diamond Bottom?",
    "o": [
     "Ein Maß des Tagesdurchschnittskurses, das auch die Brokerprovision beeinflusst",
     "Das Spiegelbild des Diamond Top, am Ende eines Abwärtstrends, mit bullischem Signal",
     "Ein technischer Indikator, der den Tagesdurchschnittskurs stets genau verfolgt",
     "In jeder Hinsicht genau dasselbe wie ein Diamond Top"
    ],
    "e": "Ein Diamond Bottom spiegelt den Diamond Top, erscheint am Ende eines Abwärtstrends und kann eine bullische Umkehr signalisieren."
   }
  ]
 },
 "131": {
  "t": "Die Begriffe Throwback und Pullback",
  "s": "Zwei Arten von Retests nach einem Ausbruch",
  "cards": [
   {
    "t": "Was ist ein Pullback?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Pullback</strong> liegt vor, wenn der Kurs nach dem Bruch einer UNTERSTÜTZUNG (nach unten) zurückkommt und die frühere Unterstützung (jetzt Widerstand) von unten testet, bevor er weiter fällt.</p>"
   },
   {
    "t": "Was ist ein Throwback?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Throwback</strong> ist sein Spiegelbild: Nach dem Bruch eines WIDERSTANDS (nach oben) kommt der Kurs zurück und testet den früheren Widerstand (jetzt Unterstützung) von oben, bevor er weiter steigt.</p>"
   },
   {
    "t": "Warum zählt das als praktische Anwendung des Rollentauschs?",
    "b": "<p>Beide Phänomene zeigen das früher gelernte Prinzip des <strong style=\"color:#CC66FF\">Rollentauschs</strong> in Aktion — ob der Retest gelingt (ob das Niveau seine neue Rolle hält), kann bestätigen oder infrage stellen, ob der Ausbruch echt war.</p>"
   },
   {
    "t": "Warum kann das einen besseren Einstieg bieten als der Ausbruch selbst?",
    "b": "<p>Viele Trader steigen <strong style=\"color:#CC66FF\">im Moment des Pullbacks/Throwbacks</strong> statt beim Ausbruch ein — das kann einen engeren Stop-Loss und ein besseres Chance-Risiko-Verhältnis erlauben als ein Einstieg mitten im Ausbruch.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Pullback?",
    "o": [
     "Wenn der Kurs nach einem Widerstand von oben zurückkommt",
     "Wenn der Kurs nach dem Bruch einer Unterstützung zurückkommt und sie von unten testet",
     "Die pflichtmäßige monatliche Prüfung der Backtest-Ergebnisse",
     "Der Tagesbericht des Brokers"
    ],
    "e": "Ein Pullback liegt vor, wenn der Kurs nach dem Bruch einer Unterstützung nach unten zurückkommt und sie von unten testet."
   },
   {
    "q": "Was ist ein Throwback?",
    "o": [
     "Wenn der Kurs nach dem Bruch eines Widerstands zurückkommt und ihn von oben testet",
     "Die Bezeichnung für das Erreichen des Tageslimits",
     "Ein technischer Fehler im Chart",
     "Dasselbe wie ein Pullback"
    ],
    "e": "Ein Throwback liegt vor, wenn der Kurs nach dem Bruch eines Widerstands nach oben zurückkommt und ihn von oben testet."
   },
   {
    "q": "Welches Prinzip zeigen Pullbacks/Throwbacks?",
    "o": [
     "Den täglichen Wirtschaftskalender",
     "Das Prinzip des Rollentauschs",
     "Das Ausführungsmodell des Brokers",
     "Die Kelly-Formel zur Einsatzbemessung"
    ],
    "e": "Pullbacks und Throwbacks zeigen den Rollentausch: alte Unterstützung wird Widerstand und umgekehrt."
   },
   {
    "q": "Warum kann ein Retest einen besseren Einstieg bieten als der Ausbruch selbst?",
    "o": [
     "Weil er Gewinn garantiert",
     "Kann er nicht, er ist stets schlechter",
     "Weil man beim Ausbruch nie einsteigen kann",
     "Er kann einen engeren Stop und ein besseres Chance-Risiko erlauben"
    ],
    "e": "Ein Einstieg beim Retest kann einen engeren Stop und ein besseres Chance-Risiko-Verhältnis erlauben."
   },
   {
    "q": "Was bestätigt ein erfolgreicher Retest?",
    "o": [
     "Dass der Ausbruch echt war",
     "Nichts — Retests sind reiner Zufall",
     "Dass der Ausbruch falsch war",
     "Wie viel an einem durchschnittlichen Tag gehandelt wird"
    ],
    "e": "Ein erfolgreicher Retest kann bestätigen, dass der ursprüngliche Ausbruch echt war, wenn das Niveau seine neue Rolle hält."
   }
  ]
 },
 "138": {
  "t": "Grundlagen der Elliott-Wellen-Theorie",
  "s": "Fünf Wellen vor, drei zurück — der Rhythmus des Marktes",
  "cards": [
   {
    "t": "Was ist die Kernidee der Elliott-Wellen-Theorie?",
    "b": "<p>Nach der <strong style=\"color:#CC66FF\">Elliott-Wellen-Theorie</strong> bewegen sich Marktkurse in wiederkehrenden, erkennbaren Wellenmustern, die den Rhythmus der Massenpsychologie widerspiegeln.</p>"
   },
   {
    "t": "Die 5-Wellen-Impulsphase",
    "b": "<p>In Richtung des Haupttrends besteht die Bewegung aus <strong style=\"color:#CC66FF\">5 Wellen</strong> (1, 2, 3, 4, 5 — wobei 1, 3 und 5 mit dem Trend laufen und 2 und 4 als Korrekturwellen dagegen).</p>"
   },
   {
    "t": "Die 3-Wellen-Korrekturphase",
    "b": "<p>Auf den 5-Wellen-Impuls folgt eine <strong style=\"color:#CC66FF\">3-Wellen-Korrektur</strong> (A, B, C bezeichnet) — sie läuft gegen den Trend, bevor eine neue Impulsphase beginnt.</p>"
   },
   {
    "t": "Warum ist diese Theorie in der Praxis schwierig und umstritten?",
    "b": "<p>Das Zählen von Elliott-Wellen ist <strong style=\"color:#CC66FF\">extrem subjektiv</strong> — verschiedene Trader können denselben Chart unterschiedlich „zählen“, was eine objektive, beständige Anwendung schwer macht.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Kernidee der Elliott-Wellen-Theorie?",
    "o": [
     "Marktkurse bewegen sich in wiederkehrenden, erkennbaren Wellenmustern",
     "Der Markt bewegt sich völlig zufällig, nie mit Muster",
     "Der Markt zeigt in keinem Fall eine wiederkehrende Struktur",
     "Nur das Volumen bestimmt den Kurs, kein anderer Faktor"
    ],
    "e": "Die Elliott-Wellen-Theorie besagt, dass sich Marktkurse in wiederkehrenden, erkennbaren Wellenmustern bewegen."
   },
   {
    "q": "Aus wie vielen Wellen besteht die Impulsphase in Haupttrendrichtung?",
    "o": [
     "7 Wellen, die häufigste Standardzahl dieser Phase",
     "5 Wellen",
     "3 Wellen, keine andere Zahl kommt in dieser Phase vor",
     "Nur 1 Welle, ohne weiteres Element in der Impulsphase"
    ],
    "e": "In Haupttrendrichtung besteht die Bewegung aus 5 Wellen: 1, 3 und 5 mit dem Trend, 2 und 4 dagegen."
   },
   {
    "q": "Aus wie vielen Wellen besteht die Korrekturphase?",
    "o": [
     "Nur 1 Welle, ohne weiteres Element in der Korrekturphase",
     "3 Wellen (A, B, C)",
     "5 Wellen, genau so viele wie die Impulsphase",
     "10 Wellen, für diese Phase extrem viele"
    ],
    "e": "Die Korrekturphase hat 3 Wellen (A, B, C) und läuft gegen den Trend."
   },
   {
    "q": "Warum ist die praktische Anwendung der Elliott-Wellen-Theorie umstritten?",
    "o": [
     "Weil die Theorie auf keinen Markt praktisch anwendbar ist",
     "Das Wellenzählen ist sehr subjektiv; Trader können es unterschiedlich deuten",
     "Ist sie nicht, sie ist für jeden Trader stets klar und objektiv",
     "Weil sie nur im Forex sinnvoll ist, nie in anderen Anlageklassen"
    ],
    "e": "Das Zählen von Elliott-Wellen ist extrem subjektiv, was eine objektive, beständige Anwendung schwer macht."
   },
   {
    "q": "Welche Wellen laufen in einer Impulsphase in Trendrichtung?",
    "o": [
     "Keine Welle läuft mit dem Trend, alle dagegen",
     "Die Wellen 1, 3 und 5",
     "Nur die Wellen 2 und 4, keine andere läuft in diese Richtung",
     "Nur Welle 5, keine andere läuft je mit dem Trend"
    ],
    "e": "In der Impulsphase laufen die Wellen 1, 3 und 5 mit dem Trend, die Wellen 2 und 4 sind Korrekturen."
   }
  ]
 },
 "139": {
  "t": "Hammer und Shooting Star",
  "s": "Zwei konkrete, benannte Varianten des Pin Bar",
  "cards": [
   {
    "t": "Was ist ein Hammer?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Hammer</strong> ist eine Kerze mit langem unterem Docht und kleinem oberem Körper, die am ENDE eines Abwärtstrends erscheint — sie kann am Marktboden eine bullische Umkehr signalisieren.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"25.6\" width=\"16\" height=\"6.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Hammer: langer unterer Docht, am Ende eines Abwärtstrends</p>"
   },
   {
    "t": "Was ist ein Shooting Star?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Shooting Star</strong> (Sternschnuppe) ist sein Spiegelbild: eine Kerze mit langem oberem Docht und kleinem unterem Körper am ENDE eines Aufwärtstrends — er kann eine bärische Umkehr signalisieren.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"109.7\" width=\"16\" height=\"12.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Shooting Star: langer oberer Docht, am Ende eines Aufwärtstrends</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom umgekehrten Hammer?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">umgekehrter Hammer</strong> (Inverted Hammer) hat dieselbe Form wie ein Shooting Star (langer oberer Docht), erscheint aber am ENDE eines Abwärtstrends — der Unterschied liegt im KONTEXT, nicht in der Kerzenform.</p>"
   },
   {
    "t": "Warum ist die Lage im Trend entscheidend, nicht nur die Form?",
    "b": "<p>Dieselbe Kerzenform <strong style=\"color:#CC66FF\">kann völlig Verschiedenes bedeuten</strong>, je nachdem, wo sie im Trend erscheint — die Form allein reicht nie; der Kontext (wo wir im Trend stehen) zählt genauso.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wo erscheint das Hammer-Muster typischerweise?",
    "o": [
     "Mitten in einem Aufwärtstrend, nie in einer anderen Lage",
     "Nur in einem Seitwärtsmarkt, nie bei anderen Trendarten",
     "Am Ende eines Abwärtstrends",
     "Nur in der ersten Minute des Tages, nie zu anderer Zeit"
    ],
    "e": "Der Hammer erscheint typischerweise am Ende eines Abwärtstrends und signalisiert eine bullische Umkehr."
   },
   {
    "q": "Wo erscheint der Shooting Star typischerweise?",
    "o": [
     "Am Ende eines Aufwärtstrends",
     "Nur mitten am Tag, nie zu anderer Zeit",
     "Am Ende eines Abwärtstrends, nie in anderer Lage",
     "In keinem Kontext, ein rein theoretisches Muster"
    ],
    "e": "Der Shooting Star erscheint typischerweise am Ende eines Aufwärtstrends und signalisiert eine bärische Umkehr."
   },
   {
    "q": "Worin unterscheidet sich der umgekehrte Hammer vom Shooting Star?",
    "o": [
     "Gar nicht, beide sind in jeder Hinsicht genau gleich",
     "Der umgekehrte Hammer ist stets größer als der Shooting Star",
     "Gleiche Form, aber anderer Kontext (Lage im Trend)",
     "Der umgekehrte Hammer kommt nur im Forex vor, nie anderswo"
    ],
    "e": "Der umgekehrte Hammer hat dieselbe Form wie der Shooting Star, erscheint aber am Ende eines Abwärtstrends, im umgekehrten Kontext."
   },
   {
    "q": "Warum zählt der Kontext manchmal mehr als die Kerzenform?",
    "o": [
     "Tut er nicht, nur die Form zählt, ausnahmslos",
     "Weil der Kontext bei keinem Kerzenmuster zählt",
     "Weil jede Kerzenform unabhängig vom Kontext stets dasselbe bedeutet",
     "Dieselbe Form kann je nach Lage im Trend Verschiedenes bedeuten"
    ],
    "e": "Dieselbe Kerzenform kann je nach Position im Trend völlig Verschiedenes bedeuten."
   },
   {
    "q": "Welches Muster hat einen langen unteren Docht am Ende eines Abwärtstrends?",
    "o": [
     "Hammer",
     "Engulfing, das stets aus zwei Kerzen besteht, nicht aus einer",
     "Shooting Star, der eigentlich stets am Ende eines Aufwärtstrends erscheint",
     "Doji, der stets symmetrische Dochte auf beiden Seiten hat"
    ],
    "e": "Das Muster mit langem unterem Docht am Ende eines Abwärtstrends ist der Hammer, als bullisches Signal gedeutet."
   }
  ]
 },
 "140": {
  "t": "Tweezer Top und Tweezer Bottom",
  "s": "Zwei Kerzen mit gleichem Hoch oder Tief",
  "cards": [
   {
    "t": "Was ist ein Tweezer Top?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Tweezer Top</strong> (Pinzetten-Top) ist ein Zwei-Kerzen-Muster, bei dem die Hochs beider Kerzen NAHEZU GENAU gleich hoch sind — am Ende eines Aufwärtstrends als bärisches Signal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"48.2\" width=\"16\" height=\"72.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"120.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"41.0\" width=\"16\" height=\"58.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Tweezer Top: zwei Kerzen mit gleichem Hoch</p>"
   },
   {
    "t": "Was ist ein Tweezer Bottom?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Tweezer Bottom</strong> ist sein Spiegelbild: zwei Kerzen mit nahezu genau gleichen Tiefs — am Ende eines Abwärtstrends, als bullisches Signal.</p>"
   },
   {
    "t": "Warum signalisiert er ein starkes Niveau?",
    "b": "<p>Dass der Kurs <strong style=\"color:#CC66FF\">zweimal hintereinander genau am selben Niveau stoppte</strong>, deutet stark darauf hin, dass dort echte, bedeutende Unterstützung/Widerstand liegt — der Markt „versuchte es zweimal“ und stockte beide Male an derselben Stelle.</p>"
   },
   {
    "t": "Warum ist das Signal stärker, wenn die beiden Kerzen entgegengesetzte Farben haben?",
    "b": "<p>Ist beim Tweezer Top die erste Kerze <strong style=\"color:#CC66FF\">grün und die zweite rot</strong> (der Stimmungsumschwung zeigt sich auch im Farbwechsel), kann das Signal noch verlässlicher sein, als wenn beide dieselbe Farbe hätten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet einen Tweezer Top?",
    "o": [
     "Drei gleich große Kerzen derselben Farbe hintereinander",
     "Zwei Kerzen mit nahezu gleichem Hoch am Ende eines Aufwärtstrends",
     "Ein Muster aus nur einer einzelnen Kerze im Chart",
     "Zwei Kerzen mit völlig unterschiedlicher, unpassender Höhe"
    ],
    "e": "Ein Tweezer Top sind zwei Kerzen mit nahezu gleichem Hoch am Ende eines Aufwärtstrends."
   },
   {
    "q": "Warum signalisiert das Tweezer-Muster ein starkes Niveau?",
    "o": [
     "Der Kurs stockte zweimal an derselben Stelle, was auf ein echtes Niveau deutet",
     "Es signalisiert nichts, nur ein bedeutungsloser Zufall",
     "Weil es aus einer einzigen Kerze ohne eigene Bedeutung besteht",
     "Weil das Tweezer-Muster stets ein falsches, irreführendes Signal gibt"
    ],
    "e": "Stockt der Kurs zweimal am selben Niveau, kann das auf echte Unterstützung/Widerstand hindeuten."
   },
   {
    "q": "Warum ist es stärker, wenn die beiden Kerzen verschiedenfarbig sind?",
    "o": [
     "Weil gleichfarbige Kerzen stets ein stärkeres Signal geben",
     "Weil die Farbe eine rein ästhetische Frage ist",
     "Entgegengesetzte Farben können auch einen Stimmungsumschwung signalisieren",
     "Kann es nicht, die Farbe zählt in keinem Fall"
    ],
    "e": "Entgegengesetzte Farben können auch einen Stimmungsumschwung signalisieren und das Signal stärken."
   },
   {
    "q": "Was ist ein Tweezer Bottom?",
    "o": [
     "Der offizielle, angekündigte Schluss des Handelstags",
     "Das Spiegelbild des Tweezer Top, am Ende eines Abwärtstrends, mit bullischem Signal",
     "Zwei gleich hohe Hochs mit bärischem Signal",
     "In jeder Hinsicht genau dasselbe wie ein Tweezer Top"
    ],
    "e": "Ein Tweezer Bottom spiegelt den Tweezer Top, am Ende eines Abwärtstrends, mit bullischem Signal."
   },
   {
    "q": "In welchem Kontext ist dieses Muster am bedeutsamsten?",
    "o": [
     "Es ist stets unbedeutend und nie zu berücksichtigen",
     "An einem wichtigen Niveau, am Ende eines Trends",
     "Mitten in einem Seitwärtsmarkt, unabhängig vom Niveau",
     "Nur mitten in einem Seitwärtsmarkt, ohne Kontext"
    ],
    "e": "Wie andere Signale ist das Tweezer-Muster am Ende eines Trends an einem wichtigen Niveau am bedeutsamsten."
   }
  ]
 },
 "141": {
  "t": "Volumenklimax (Buying/Selling Climax)",
  "s": "Wenn das höchste Volumen das Ende einer Bewegung markieren kann",
  "cards": [
   {
    "t": "Was ist ein Buying Climax?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Buying Climax</strong> (Kaufhöhepunkt) tritt ein, wenn der Kurs am Ende eines langen Anstiegs bei EXTREM hohem Volumen ein neues Hoch erreicht — viele „flüchten“ dann panisch in den Markt, aus Angst, etwas zu verpassen.</p>"
   },
   {
    "t": "Warum kann er eher eine Umkehr als eine Fortsetzung signalisieren?",
    "b": "<p>Extrem hohes Volumen am Ende einer langen Bewegung bedeutet oft, dass <strong style=\"color:#CC66FF\">auch die letzten, späten Käufer eingestiegen sind</strong> — wenn alle, die hinein wollten, schon drin sind, wer treibt den Kurs dann noch höher?</p>"
   },
   {
    "t": "Was ist ein Selling Climax?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Selling Climax</strong> (Verkaufshöhepunkt) ist das Spiegelbild: Am Ende eines langen Falls erreicht der Kurs bei extrem hohem Volumen ein neues Tief — die Erschöpfung der Panikverkäufe kann oft eine nahende Umkehr signalisieren.</p>"
   },
   {
    "t": "Warum auch bei diesem Signal Vorsicht?",
    "b": "<p>Ein Klimax <strong style=\"color:#CC66FF\">garantiert keine sofortige Umkehr</strong> — es lohnt sich, auf Bestätigung zu warten (z. B. sinkendes Volumen in den Folgetagen oder eine Kerze in Gegenrichtung), bevor man allein darauf entscheidet.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Buying Climax?",
    "o": [
     "Ein neues Hoch bei extremem Volumen am Ende eines langen Anstiegs",
     "Ein langsamer Anstieg mit niedrigem Volumen nach einer Seitwärtsphase",
     "Die Bezeichnung des täglichen Eröffnungskurses",
     "Ein langsamer Anstieg bei niedrigem Volumen"
    ],
    "e": "Ein Buying Climax ist ein bei extremem Volumen erreichtes neues Hoch am Ende eines langen Anstiegs."
   },
   {
    "q": "Warum kann ein Buying Climax eine Umkehr signalisieren?",
    "o": [
     "Weil Volumen nie zählt",
     "Er signalisiert stets nur Fortsetzung",
     "Weil ein Klimax stets falsche Daten sind",
     "Die letzten Käufer sind eingestiegen, es bleiben weniger zum Weitertreiben"
    ],
    "e": "Extremes Volumen kann zeigen, dass die letzten Käufer eingestiegen sind und weniger übrig bleiben, um den Kurs höher zu treiben."
   },
   {
    "q": "Was ist ein Selling Climax?",
    "o": [
     "Ein langsamer Fall bei niedrigem Volumen",
     "Extremes Volumen am Ende eines langen Falls, bei einem neuen Tief",
     "Dasselbe wie ein Buying Climax",
     "Der Jahresbericht des Brokers"
    ],
    "e": "Ein Selling Climax ist ein bei extremem Volumen erreichtes neues Tief am Ende eines langen Falls."
   },
   {
    "q": "Warum nach einem Klimaxsignal auf Bestätigung warten?",
    "o": [
     "Unnötig, man kann sofort handeln",
     "Weil ein Klimax stets zwei Wochen dauert",
     "Weil das Gesetz Warten vorschreibt",
     "Eine sofortige Umkehr ist nicht garantiert, Warten lohnt sich"
    ],
    "e": "Ein Klimax garantiert keine sofortige Umkehr, daher auf Bestätigung warten (sinkendes Volumen, Gegenkerze)."
   },
   {
    "q": "Was verbindet die beiden Klimaxarten?",
    "o": [
     "Beide sind Brokermanipulation",
     "Beide sind mögliche Erschöpfungssignale durch extremes Volumen",
     "Nichts, völlig unverbundene Phänomene",
     "Beide kommen nur freitags vor"
    ],
    "e": "Beide Klimaxarten sind Ereignisse bei extremem Volumen, die eine mögliche Erschöpfung der Bewegung signalisieren."
   }
  ]
 },
 "142": {
  "t": "Das Megaphon-Muster (Broadening Formation)",
  "s": "Wenn der Markt immer unberechenbarer wird",
  "cards": [
   {
    "t": "Was ist das Megaphon-Muster?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Megaphon (Broadening Formation)</strong> ist das Gegenteil eines Dreiecks: Der Kurs bewegt sich in einer sich immer WEITENDEN Spanne, mit immer höheren Hochs und immer tieferen Tiefs.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"86.0\" y1=\"61.7\" x2=\"86.0\" y2=\"78.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"67.2\" width=\"16\" height=\"5.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"53.4\" x2=\"118.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"61.7\" width=\"16\" height=\"19.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"39.6\" x2=\"150.0\" y2=\"100.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"53.4\" width=\"16\" height=\"41.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"25.8\" x2=\"182.0\" y2=\"114.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"45.1\" width=\"16\" height=\"63.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"12.0\" x2=\"214.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"34.1\" width=\"16\" height=\"88.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Megaphon: eine sich immer weitende, weniger berechenbare Kursspanne</p>"
   },
   {
    "t": "Was signalisiert es über die Marktstimmung?",
    "b": "<p>Die sich weitende Spanne signalisiert <strong style=\"color:#CC66FF\">steigende Unsicherheit und emotionale Stimmungsschwankungen</strong> unter den Marktteilnehmern — eine immer größere Uneinigkeit über den echten Wert des Werts.</p>"
   },
   {
    "t": "Warum ist dieses Muster schwer zu handeln?",
    "b": "<p>Weil das Megaphon <strong style=\"color:#CC66FF\">keinen klaren, sich verengenden Ausbruchspunkt hat</strong>, ist das Timing eines Einstiegs viel schwerer als bei einem Dreieck — Unberechenbarkeit ist gerade das Wesen des Musters.</p>"
   },
   {
    "t": "Warum ist es für die meisten Trader riskanter?",
    "b": "<p>Wegen der steigenden Volatilität trägt das Megaphon <strong style=\"color:#CC66FF\">größeres Risiko</strong> als die meisten anderen Chartmuster — viele erfahrene Trader meiden Märkte mit solch unberechenbaren Mustern lieber.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Megaphon (Broadening Formation)?",
    "o": [
     "Nur flache, unveränderte Bewegung ohne weiteres Merkmal",
     "Zwei parallele Geraden, die nie auseinanderlaufen",
     "Eine sich immer weiter verengende Kursspanne",
     "Eine sich immer weitende Spanne mit höheren Hochs und tieferen Tiefs"
    ],
    "e": "Das Megaphon ist eine sich immer weitende Kursspanne mit immer höheren Hochs und tieferen Tiefs."
   },
   {
    "q": "Inwiefern ist das Megaphon das Gegenteil eines Dreiecks?",
    "o": [
     "Ist es nicht, beide sind in jeder Hinsicht gleich",
     "Ein Dreieck verengt sich, ein Megaphon weitet sich",
     "Ein Megaphon ist stets kleiner als jedes Dreieck",
     "Nur die Farben unterscheiden sich, alles andere ist gleich"
    ],
    "e": "Das Megaphon ist das Gegenteil eines Dreiecks: Ein Dreieck zeigt eine sich verengende Spanne, ein Megaphon eine sich weitende."
   },
   {
    "q": "Was signalisiert das Megaphon über die Marktstimmung?",
    "o": [
     "Nichts, nur zufällige Bewegung ohne Bedeutung im Chart",
     "Steigende Unsicherheit und Uneinigkeit unter den Teilnehmern",
     "Völlige Ruhe und Einigkeit unter den Marktteilnehmern",
     "Stets ausnahmslos eine sofortige Trendumkehr"
    ],
    "e": "Die sich weitende Spanne signalisiert steigende Unsicherheit und wachsende Uneinigkeit unter den Marktteilnehmern."
   },
   {
    "q": "Warum ist das Megaphon schwer zu handeln?",
    "o": [
     "Weil es rein theoretisch ist und praktisch nie vorkommt",
     "Ist es nicht, es ist stets so leicht wie jedes andere Muster",
     "Es gibt keinen klaren, sich verengenden Ausbruchspunkt, was das Timing erschwert",
     "Weil das Megaphon sich nie bewegt und auf festem Kurs bleibt"
    ],
    "e": "Das Megaphon hat keinen klaren, sich verengenden Ausbruchspunkt, was das Einstiegstiming viel schwerer macht."
   },
   {
    "q": "Warum meiden viele erfahrene Trader Megaphon-Märkte?",
    "o": [
     "Steigende Volatilität bedeutet höheres Risiko als bei anderen Mustern",
     "Weil das Gesetz den Handel solcher Muster überall verbietet",
     "Weil sie stets garantierten Gewinn bringen und daher zu leicht sind",
     "Weil das Megaphon an echten Märkten nie vorkommt"
    ],
    "e": "Wegen steigender Volatilität trägt das Megaphon größeres Risiko, daher meiden es viele erfahrene Trader."
   }
  ]
 },
 "149": {
  "t": "Das Abandoned-Baby-Muster",
  "s": "Das seltene, aber sehr starke Umkehrmuster mit zwei Lücken",
  "cards": [
   {
    "t": "Was ist das Abandoned-Baby-Muster?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Abandoned Baby</strong> (verlassenes Baby) ist ein Drei-Kerzen-Muster: Auf eine starke Richtungskerze folgt ein Doji, der auf beiden Seiten durch eine LÜCKE von seinen Nachbarn getrennt ist, dann eine starke Kerze in Gegenrichtung.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"80.7\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"16.3\" width=\"16\" height=\"55.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"93.6\" x2=\"150.0\" y2=\"110.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"102.2\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"37.8\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"46.4\" width=\"16\" height=\"77.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullisches Abandoned Baby: Lücke nach unten zum Doji, dann Lücke nach oben zur starken grünen Kerze</p>"
   },
   {
    "t": "Warum ist es seltener als Morning/Evening Star?",
    "b": "<p>Anders als beim Morning/Evening Star, wo fehlende Überlappung reicht, braucht das Abandoned Baby <strong style=\"color:#CC66FF\">echte, saubere LÜCKEN</strong> auf beiden Seiten — das macht es seltener, aber wenn es erscheint, gilt es als stärkeres Signal.</p>"
   },
   {
    "t": "Warum ist es ein so starkes Signal?",
    "b": "<p>Die doppelte Lücke zeigt, dass der Markt <strong style=\"color:#CC66FF\">seine Stimmung plötzlich und dramatisch wechselte</strong> — erst „brach er aus“ in eine Richtung, dann, nach einem Doji der Unentschlossenheit, wieder in die andere.</p>"
   },
   {
    "t": "Warum zählt auch hier die Volumenbestätigung?",
    "b": "<p>Wie bei jedem seltenen, starken Signal ist das Abandoned Baby <strong style=\"color:#CC66FF\">bei hohem Volumen verlässlicher</strong> — es bestätigt, dass echte, bedeutende Marktkraft hinter dem plötzlichen Stimmungsumschwung stand.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht das Abandoned-Baby-Muster?",
    "o": [
     "Aus zwei aufeinanderfolgenden Dojis ohne Lücke",
     "Aus fünf gleich großen Kerzen hintereinander",
     "Aus einer starken Kerze, einem durch Lücken getrennten Doji, dann einer Gegenkerze",
     "Aus einem passenden Paar gleichfarbiger Kerzen"
    ],
    "e": "Das Abandoned Baby ist eine starke Richtungskerze, ein beidseitig durch Lücken getrennter Doji, dann eine Gegenkerze."
   },
   {
    "q": "Inwiefern ist das Abandoned Baby seltener als Morning/Evening Star?",
    "o": [
     "Es braucht echte, saubere Lücken auf beiden Seiten, nicht nur fehlende Überlappung",
     "Weil das Abandoned Baby nur im Forex vorkommt, nie an anderen Märkten",
     "Weil das Abandoned Baby nur auf Wochencharts erscheint",
     "Ist es nicht, beide Muster sind an echten Märkten gleich häufig"
    ],
    "e": "Das Abandoned Baby braucht echte Lücken auf beiden Seiten, was das Muster seltener macht."
   },
   {
    "q": "Warum ist das Abandoned Baby ein so starkes Signal?",
    "o": [
     "Die doppelte Lücke zeigt einen dramatischen, plötzlichen Stimmungsumschwung",
     "Ist es nicht, Trader können es oft gefahrlos ignorieren",
     "Weil es stets einen sofortigen, fortlaufenden Trend signalisiert",
     "Weil es häufig und regelmäßig vorkommt"
    ],
    "e": "Die doppelte Lücke zeigt, dass der Markt seine Stimmung plötzlich und dramatisch wechselte."
   },
   {
    "q": "Warum zählt das Volumen auch beim Abandoned Baby?",
    "o": [
     "Niedriges Volumen gibt bei diesem Muster stets ein verlässlicheres Signal",
     "Hohes Volumen kann echte Marktkraft hinter dem Stimmungsumschwung bestätigen",
     "Volumen ist bei diesem Muster völlig egal",
     "Volumen zählt nur beim Doji, nicht bei den anderen Kerzen"
    ],
    "e": "Ein Abandoned Baby mit hohem Volumen ist verlässlicher, weil es echte Marktkraft bestätigt."
   },
   {
    "q": "Was kennzeichnet den Doji im Abandoned-Baby-Muster?",
    "o": [
     "Eine Kerze mit großem Körper und langem Docht, die aus dem Muster heraussticht",
     "Eine Kerze mit kleinem Körper, auf beiden Seiten durch Lücken getrennt",
     "Er erscheint nur, wenn der Markt an dem Tag offiziell geschlossen ist",
     "Er fehlt stets im Muster und existiert nur in der Beschreibung"
    ],
    "e": "Im Abandoned Baby hat der Doji einen kleinen Körper und ist beidseitig durch echte Lücken getrennt."
   }
  ]
 },
 "150": {
  "t": "Das Kicker-Muster",
  "s": "Eines der schnellsten, entschiedensten Umkehrsignale",
  "cards": [
   {
    "t": "Was ist das Kicker-Muster?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Kicker</strong> ist ein Zwei-Kerzen-Muster: Auf eine starke Richtungskerze folgt eine SOFORTIGE, ENTGEGENGESETZTE Kerze, die mit einer LÜCKE in die andere Richtung eröffnet und selbst stark und langkörperig ist.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"18.1\" x2=\"134.0\" y2=\"91.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"30.3\" width=\"16\" height=\"48.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"24.2\" width=\"16\" height=\"97.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullischer Kicker: nach einer roten Kerze eine starke grüne Kerze mit Lücke nach oben</p>"
   },
   {
    "t": "Warum ist dieses Signal so stark und unmittelbar?",
    "b": "<p>Der Kicker hängt oft mit <strong style=\"color:#CC66FF\">unerwarteten, bedeutenden Nachrichten</strong> zusammen, die die Marktstimmung über Nacht völlig ändern — kein allmählicher Übergang, nur ein sofortiger, scharfer Wechsel.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom Engulfing-Muster?",
    "b": "<p>Beim Kicker <strong style=\"color:#CC66FF\">eröffnet die zweite Kerze mit einer LÜCKE</strong> in die andere Richtung (keine Überlappung mit der vorherigen), während beim Engulfing die zweite Kerze dort anknüpft, wo die erste endete, und sie nur mit einem größeren Körper „umschließt“.</p>"
   },
   {
    "t": "Warum beobachten so viele Trader dieses Muster genau?",
    "b": "<p>Der Kicker gibt ein <strong style=\"color:#CC66FF\">sauberes, eindeutiges Signal</strong> — keine Mehrdeutigkeit oder allmählicher Übergang, was viele anspricht, obwohl, wie bei jedem Muster, auch hier Bestätigung (Volumen) zählt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Kicker-Muster?",
    "o": [
     "Zwei sich überlappende Kerzen derselben Farbe",
     "Zwei allmählich gleichgerichtete Kerzen, die sich langsam bilden",
     "Eine starke Kerze, dann eine sofortige Gegenkerze, die mit Lücke eröffnet",
     "Drei gleich große, gleichfarbige Kerzen in Folge"
    ],
    "e": "Der Kicker ist eine starke Richtungskerze, gefolgt von einer Gegenkerze, die mit einer Lücke eröffnet."
   },
   {
    "q": "Warum ist das Kicker-Signal so unmittelbar und stark?",
    "o": [
     "Weil es stets langsamen, allmählichen Wandel signalisiert",
     "Weil es sich stets allmählich über mehrere Tage bildet",
     "Es ist schwach — ein Kicker verdient selten Beachtung",
     "Es hängt oft mit unerwarteten, bedeutenden Nachrichten zusammen, die die Stimmung sofort drehen"
    ],
    "e": "Der Kicker hängt oft mit unerwarteten, bedeutenden Nachrichten zusammen, die die Marktstimmung sofort ändern."
   },
   {
    "q": "Worin unterscheidet sich der Kicker vom Engulfing-Muster?",
    "o": [
     "Der Kicker ist sicher stets kleiner als das Engulfing",
     "Kein wesentlicher Unterschied, praktisch identisch",
     "Beim Kicker gibt es eine Lücke zwischen den Kerzen, beim Engulfing nicht",
     "Das Engulfing signalisiert nie eine Umkehr, es bedeutet etwas anderes"
    ],
    "e": "Beim Kicker eröffnet die zweite Kerze mit einer Lücke, beim Engulfing gibt es keine Lücke, nur Umschließen."
   },
   {
    "q": "Warum spricht das Kicker-Muster viele Trader an?",
    "o": [
     "Weil es stets ein Fehlsignal gibt und daher leicht zu meiden ist",
     "Weil es oft irreführende, mehrdeutige Signale gibt",
     "Es gibt ein sauberes, klares Signal ohne Mehrdeutigkeit",
     "Weil es stets das schwächste Signal aller Muster ist"
    ],
    "e": "Der Kicker gibt ein sauberes, eindeutiges Signal, was viele Trader anspricht."
   },
   {
    "q": "Womit hängt die Bildung eines Kickers oft zusammen?",
    "o": [
     "Nur mit dem Wochenendschluss, keinem anderen Ereignis",
     "Mit Änderungen der Brokerprovision, keinem anderen Faktor",
     "Nur mit dem durchschnittlichen Tagesvolumen, keinem anderen Faktor",
     "Mit unerwarteten, bedeutenden Nachrichten oder Ereignissen"
    ],
    "e": "Das Kicker-Muster hängt oft mit unerwarteten, bedeutenden Nachrichten oder Ereignissen zusammen."
   }
  ]
 },
 "151": {
  "t": "Der Money Flow Index (MFI)",
  "s": "Der volumengewichtete Verwandte des RSI",
  "cards": [
   {
    "t": "Was ist der Money Flow Index?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Money Flow Index (MFI)</strong> ist ein Oszillator von 0–100, der ähnlich wie der RSI funktioniert, aber auch das VOLUMEN in die Berechnung einbezieht — daher wird er oft „volumengewichteter RSI“ genannt.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom einfachen RSI?",
    "b": "<p>Während der RSI nur die <strong style=\"color:#CC66FF\">Kursänderung</strong> betrachtet, berücksichtigt der MFI, WIE VIEL Volumen diese Kursänderung begleitete — eine zusätzliche Dimension zur Beurteilung überkaufter/überverkaufter Zustände.</p>"
   },
   {
    "t": "Wie deutet man MFI-Niveaus?",
    "b": "<p>Traditionell signalisiert <strong style=\"color:#CC66FF\">über 80 überkauft, unter 20 überverkauft</strong>, wie beim RSI — doch weil er das Volumen berücksichtigt, halten manche ihn in bestimmten Lagen für verlässlicher.</p>"
   },
   {
    "t": "Warum kann es nützlich sein, nach MFI-Divergenz zu suchen?",
    "b": "<p>Eine MFI-Divergenz (wenn sich Kurs und MFI entgegengesetzt bewegen) kann gegenüber einer RSI-Divergenz <strong style=\"color:#CC66FF\">zusätzliche Bestätigung</strong> geben, weil die Volumendimension andere Informationen spiegelt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Money Flow Index?",
    "o": [
     "Ein Momentum-Oszillator ohne Volumen",
     "Ein rein kursbasierter Oszillator, der das Volumen ignoriert",
     "Ein volumengewichteter Oszillator ähnlich dem RSI",
     "Ein einfaches, eigenständiges Maß des durchschnittlichen Tagesvolumens"
    ],
    "e": "Der MFI ist ein volumengewichteter Oszillator, der wie der RSI funktioniert, aber auch das Volumen berücksichtigt."
   },
   {
    "q": "Worin unterscheidet er sich vom einfachen RSI?",
    "o": [
     "Zwischen beiden gibt es nie einen wesentlichen Unterschied",
     "Der RSI liefert stets viel genauere Ergebnisse als der MFI",
     "Er berücksichtigt, wie viel Volumen die Bewegung begleitete",
     "Der MFI lässt sich nur im Forex berechnen, nirgends sonst"
    ],
    "e": "Während der RSI nur die Kursänderung betrachtet, berücksichtigt der MFI auch das Volumen dahinter."
   },
   {
    "q": "Ab welchem Niveau gilt er als überkauft?",
    "o": [
     "Über 80",
     "Über 50, dem Mittelpunkt",
     "Über 10, eine extrem niedrige Schwelle",
     "Es gibt kein überkauftes Niveau, der MFI bewegt sich unbegrenzt"
    ],
    "e": "Traditionell gilt ein MFI-Wert über 80 als überkauft."
   },
   {
    "q": "Warum lohnt es sich, neben dem RSI nach MFI-Divergenz zu suchen?",
    "o": [
     "Sie kann dank der Volumendimension zusätzliche Bestätigung geben",
     "Weil der MFI in keinem Fall Divergenz zeigen kann",
     "Lohnt sich nicht, eine unnötige Doppelung zweier identischer Signale",
     "Weil der MFI stets genau dasselbe zeigt wie der RSI"
    ],
    "e": "MFI-Divergenz kann zusätzliche Bestätigung geben, weil die Volumendimension andere Informationen spiegelt."
   },
   {
    "q": "Warum nennt man ihn manchmal „volumengewichteten RSI“?",
    "o": [
     "Weil seine Formel genau der des klassischen RSI entspricht",
     "Weil er mit ähnlicher Logik arbeitet, aber auch das Volumen einbezieht",
     "Weil er nur das Volumen misst und den Kurs völlig ignoriert",
     "Weil der Erfinder des RSI ihn zufällig durch einen Rechenfehler entdeckte"
    ],
    "e": "Der MFI heißt so, weil er mit ähnlicher Logik wie der RSI arbeitet, aber auch das Volumen einbezieht."
   }
  ]
 }
});

// ---- Teil 5: Lektionen 152–184 ----
Object.assign(window.LESSONS_DE, {
 "152": {
  "t": "Die Philosophie des Price-Action-Tradings",
  "s": "Wenn du dich auf den Chart selbst statt auf Indikatoren stützt",
  "cards": [
   {
    "t": "Was ist Price-Action-Trading?",
    "b": "<p><strong style=\"color:#CC66FF\">Price-Action-Trading</strong> ist eine Philosophie, nach der die reine Kursbewegung (Kerzen, Muster, Unterstützung/Widerstand) genug Information für Entscheidungen liefert, ganz ohne Indikatoren.</p>"
   },
   {
    "t": "Warum wählen manche diesen „indikatorfreien“ Ansatz?",
    "b": "<p>Price-Action-Befürworter argumentieren, dass <strong style=\"color:#CC66FF\">Indikatoren nur NACHLAUFENDE, abgeleitete</strong> Information aus dem Kurs liefern — warum nicht den Kurs selbst betrachten, wenn er die primären, echten Daten sind?</p>"
   },
   {
    "t": "Was spricht stattdessen für Indikatoren?",
    "b": "<p>Indikator-Befürworter argumentieren, dass zusätzliche Werkzeuge <strong style=\"color:#CC66FF\">objektivere, weniger subjektive</strong> Bestätigung geben — das Lesen reiner Price Action hängt stark von Erfahrung und Deutung des Traders ab.</p>"
   },
   {
    "t": "Warum schließen sich beide nicht aus?",
    "b": "<p>Die meisten erfahrenen Trader stehen irgendwo <strong style=\"color:#CC66FF\">dazwischen</strong> — sie kombinieren Price-Action-Grundlagen (Kerzen, Muster, Niveaus) mit einigen gut verstandenen Indikatoren, statt sich ausschließlich für ein Extrem zu entscheiden.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundphilosophie des Price-Action-Tradings?",
    "o": [
     "Die reine Kursbewegung liefert genug Information, auch ohne Indikatoren",
     "Sich nur auf die Empfehlungen des Brokers stützen, andere Quellen ignorieren",
     "Nie auf den Chart schauen, nur nach Nachrichten entscheiden",
     "Sich allein auf Indikatoren stützen und den Chart ignorieren"
    ],
    "e": "Price-Action-Trading geht davon aus, dass die reine Kursbewegung genug Information für Entscheidungen liefert."
   },
   {
    "q": "Warum wählen manche den indikatorfreien Ansatz?",
    "o": [
     "Weil Indikatoren auf manchen Plattformen in jeder Rechtsordnung verboten sind",
     "Weil Indikatoren stets mehr kosten als der Price-Action-Ansatz",
     "Weil Indikatoren in jedem Fall stets Fehlsignale geben",
     "Indikatoren liefern nur nachlaufende, aus dem Kurs abgeleitete Information"
    ],
    "e": "Price-Action-Befürworter argumentieren, dass Indikatoren nur nachlaufende, aus dem Kurs abgeleitete Information liefern."
   },
   {
    "q": "Was spricht für Indikatoren gegenüber reiner Price Action?",
    "o": [
     "Indikatoren sind stets überflüssig und lassen sich stets gefahrlos weglassen",
     "Indikatoren liefern in keinem Fall nützliche Information",
     "Nichts spricht für Indikatoren, sie sind stets völlig nutzlos",
     "Sie können objektivere, weniger subjektive Bestätigung geben"
    ],
    "e": "Indikator-Befürworter argumentieren, dass zusätzliche Werkzeuge objektivere, weniger subjektive Bestätigung geben."
   },
   {
    "q": "Wie gehen die meisten erfahrenen Trader an diese Frage heran?",
    "o": [
     "Sie kombinieren Price-Action-Grundlagen mit einigen gut verstandenen Indikatoren",
     "Sie wählen stets ausschließlich das eine oder das andere Extrem",
     "Sie stützen sich statt auf beide Ansätze nur auf Nachrichten",
     "Sie nutzen für keine Entscheidung je Chart oder Indikator"
    ],
    "e": "Die meisten erfahrenen Trader kombinieren Price-Action-Grundlagen mit einigen gut verstandenen Indikatoren."
   },
   {
    "q": "Worauf verweisen Price-Action-Befürworter gegen Indikatoren?",
    "o": [
     "Dass Indikatoren aus dem Kurs abgeleitete, nachlaufende Information liefern",
     "Dass es Indikatoren in der Trading-Praxis nie gab",
     "Dass Indikatoren nur im Forex verlässlich funktionieren",
     "Dass Indikatoren stets genauer sind als der reine Kurs"
    ],
    "e": "Price-Action-Befürworter weisen darauf hin, dass Indikatoren aus dem Kurs abgeleitete, nachlaufende Information liefern."
   }
  ]
 },
 "153": {
  "t": "Unterstützung/Widerstand über mehrere Zeitrahmen",
  "s": "Warum ein Niveau stärker ist, wenn es auf mehreren Zeitrahmen erscheint",
  "cards": [
   {
    "t": "Was, wenn ein Niveau auf mehreren Zeitrahmen erscheint?",
    "b": "<p>Ist ein Unterstützungs-/Widerstandsniveau <strong style=\"color:#CC66FF\">nicht nur im 5-Minuten-Chart, sondern auch im Stunden- oder Tageschart</strong> klar sichtbar, bestätigt das seine Relevanz deutlich — Trader mit verschiedenen Horizonten beobachten es womöglich alle.</p>"
   },
   {
    "t": "Wie wenden wir das praktisch an?",
    "b": "<p>Vor dem Handel lohnt es sich, <strong style=\"color:#CC66FF\">auch den Chart des höheren Zeitrahmens zu prüfen</strong> und die dort wichtig wirkenden Niveaus zu markieren — sie verdienen auch bei Entscheidungen auf kürzeren Zeitrahmen mehr Gewicht.</p>"
   },
   {
    "t": "Warum reicht der eigene Handelszeitrahmen nicht?",
    "b": "<p>Konzentrierst du dich nur <strong style=\"color:#CC66FF\">auf deinen 1-Minuten-Chart</strong>, übersiehst du leicht eine wichtige Unterstützung/einen Widerstand auf Tagesebene, der auch kurzfristige Bewegungen deutlich beeinflussen kann.</p>"
   },
   {
    "t": "Ein Sonderfall der Konfluenz",
    "b": "<p>Die Übereinstimmung von Niveaus über Zeitrahmen ist eigentlich eine Sonderform des früher gelernten <strong style=\"color:#CC66FF\">Konfluenzprinzips</strong> — nur bestätigen hier nicht verschiedene INDIKATOREN, sondern verschiedene ZEITRAHMEN dasselbe Niveau.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was bedeutet es, wenn ein Niveau auf mehreren Zeitrahmen erscheint?",
    "o": [
     "Es bedeutet stets ein Fehlsignal, unabhängig von der Zahl der Zeitrahmen",
     "Es bestätigt seine Relevanz deutlich, da mehr Trader es beobachten können",
     "Nichts, nur ein Zufall über die Zeitrahmen hinweg",
     "Es zählt nur, wenn das Niveau am Wochenende erscheint"
    ],
    "e": "Erscheint ein Niveau auf mehreren Zeitrahmen, bestätigt das seine Relevanz deutlich, da mehr Trader es beobachten können."
   },
   {
    "q": "Wie wenden wir die Mehrzeitrahmenanalyse praktisch an?",
    "o": [
     "Nie einen anderen Zeitrahmen betrachten als den, den wir handeln",
     "Planlos willkürlich zwischen Charts hin- und herspringen",
     "Nur den kürzesten Zeitrahmen betrachten, sonst nichts",
     "Auch den höheren Zeitrahmen prüfen und die dortigen wichtigen Niveaus markieren"
    ],
    "e": "Vor dem Handel auch den höheren Zeitrahmen prüfen und die dort wichtigen Niveaus markieren."
   },
   {
    "q": "Warum reicht es nicht, sich nur auf den eigenen Handelszeitrahmen zu konzentrieren?",
    "o": [
     "Weil wirklich stets nur der niedrigste Zeitrahmen zählt",
     "Man übersieht leicht ein wichtiges Niveau eines höheren Zeitrahmens",
     "Es reicht, nie wird etwas anderes gebraucht",
     "Weil höhere Zeitrahmen für kurzfristigen Handel nie relevant sind"
    ],
    "e": "Wer sich nur auf den eigenen Zeitrahmen konzentriert, kann ein wichtiges Niveau eines höheren Zeitrahmens übersehen."
   },
   {
    "q": "Welches früher gelernte Prinzip hat die Mehrzeitrahmen-Übereinstimmung als Sonderfall?",
    "o": [
     "Fibonacci-Retracement, ein eigenständiges, getrenntes Konzept",
     "Das Kelly-Kriterium, das allein die Positionsgröße betrifft",
     "Trading-Tilt, ein psychologisches Konzept",
     "Das Konfluenzprinzip"
    ],
    "e": "Die Mehrzeitrahmen-Übereinstimmung ist eine Sonderform des Konfluenzprinzips."
   },
   {
    "q": "Warum ist eine auch im Tageschart sichtbare Unterstützung stärker?",
    "o": [
     "Ist sie nicht, sie ist auf jedem Zeitrahmen gleich bedeutsam",
     "Weil der Tageschart stets ungenauer ist als kürzere Zeitrahmen",
     "Weil der 1-Minuten-Chart praktisch nie echte Niveaus zeigt",
     "Mehr Trader mit verschiedenen Horizonten können sie beobachten und darauf reagieren"
    ],
    "e": "Eine im Tageschart sichtbare Unterstützung ist stärker, weil ein breiterer Kreis von Tradern sie beobachten kann."
   }
  ]
 },
 "160": {
  "t": "Grundlagen der Wyckoff-Methode",
  "s": "Die klassische Theorie der Akkumulations- und Distributionsphasen",
  "cards": [
   {
    "t": "Was ist die Kernidee der Wyckoff-Methode?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Wyckoff-Methode</strong> geht davon aus, dass große, „informierte“ Marktteilnehmer (der „Composite Man“) ihre Positionen bewusst in bestimmten Phasen auf- und abbauen, die sich an Chartmustern erkennen lassen.</p>"
   },
   {
    "t": "Was ist die Akkumulationsphase?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Akkumulation</strong> ist eine Seitwärtsphase, in der große Teilnehmer vermutlich still und schrittweise Positionen aufbauen, bevor ein deutlicher Anstieg beginnt — typischerweise nach einem langen Fall.</p>"
   },
   {
    "t": "Was ist die Distributionsphase?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Distribution</strong> ist ihr Spiegelbild: eine Seitwärtsphase nach einem langen Anstieg, in der große Teilnehmer vermutlich schrittweise verkaufen, bevor ein deutlicher Fall beginnt.</p>"
   },
   {
    "t": "Warum ist diese Methode schwierig und umstritten?",
    "b": "<p>Wie bei den Elliott-Wellen ist das Erkennen der Wyckoff-Phasen <strong style=\"color:#CC66FF\">sehr subjektiv</strong> — in Echtzeit lässt sich schwer objektiv sagen, ob wir in einer Akkumulation oder nur in einem gewöhnlichen Seitwärtsmarkt sind.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Kernidee der Wyckoff-Methode?",
    "o": [
     "Allein das Volumen bestimmt alles, kein anderer Faktor ist relevant",
     "Große, informierte Teilnehmer bauen ihre Positionen bewusst auf und ab",
     "Sie ist nur theoretisch und wird praktisch nie genutzt",
     "Kurse reagieren ausschließlich auf Nachrichten"
    ],
    "e": "Die Wyckoff-Methode geht davon aus, dass große, informierte Teilnehmer ihre Positionen bewusst in bestimmten Phasen aufbauen."
   },
   {
    "q": "Was kennzeichnet die Akkumulationsphase?",
    "o": [
     "Stets ein sofortiger, scharfer Anstieg, mit Sicherheit",
     "Eine Seitwärtsphase nach langem Fall, in der Große Positionen aufbauen",
     "Eine Seitwärtsphase nach langem Anstieg, die Fortsetzung signalisiert",
     "Sie tritt nur in der ersten Minute des Tages auf, nie zu anderer Zeit"
    ],
    "e": "Akkumulation ist eine Seitwärtsphase nach langem Fall, in der große Teilnehmer vermutlich Positionen aufbauen."
   },
   {
    "q": "Was kennzeichnet die Distributionsphase?",
    "o": [
     "Eine Seitwärtsphase nach langem Anstieg, in der Große verkaufen",
     "Eine Seitwärtsphase nach langem Fall, die weiteren Rückgang signalisiert",
     "Sie kommt nur im Forex vor, nie in anderen Anlageklassen",
     "Sie bedeutet stets einen sofortigen, scharfen Fall, mit Sicherheit"
    ],
    "e": "Distribution ist eine Seitwärtsphase nach langem Anstieg, in der große Teilnehmer ihre Positionen verkaufen."
   },
   {
    "q": "Warum ist die praktische Anwendung der Wyckoff-Methode umstritten?",
    "o": [
     "Weil sich die Wyckoff-Methode praktisch auf keinen Markt anwenden lässt",
     "Ist sie nicht, sie ist für jeden Trader stets objektiv und klar",
     "Weil sie nur für Aktien funktioniert, nie für andere Anlageklassen",
     "Das Erkennen der Phasen ist sehr subjektiv und in Echtzeit schwer zu beurteilen"
    ],
    "e": "Das Erkennen der Wyckoff-Phasen ist sehr subjektiv und in Echtzeit schwer objektiv zu beurteilen."
   },
   {
    "q": "Wen stellt der „Composite Man“ in der Wyckoff-Methode dar?",
    "o": [
     "Den CEO des Brokers, der jede Entscheidung persönlich trifft",
     "Einen technischen Indikator, der das Tagesmomentum genau misst",
     "Ein theoretisches Konstrukt für das Verhalten der großen Teilnehmer",
     "Eine bestimmte, reale, identifizierbare Person, die aktiv am Markt handelt"
    ],
    "e": "Der „Composite Man“ ist ein theoretisches Konstrukt für das gemeinsame Verhalten großer, informierter Teilnehmer."
   }
  ]
 },
 "161": {
  "t": "Marktstruktur und Break of Structure (BOS)",
  "s": "Moderner Trading-Jargon: wenn der Trend offiziell bricht",
  "cards": [
   {
    "t": "Was ist Marktstruktur?",
    "b": "<p><strong style=\"color:#CC66FF\">Marktstruktur</strong> ist die Abfolge aufeinanderfolgender Hochs und Tiefs, die den Charakter des Trends bestimmt — steigende Hochs/Tiefs (Higher Highs/Higher Lows) im Aufwärtstrend, umgekehrt im Abwärtstrend.</p>"
   },
   {
    "t": "Was ist ein Break of Structure (BOS)?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Break of Structure</strong> liegt vor, wenn der Kurs das bisherige Trendmuster überzeugend in BESTÄTIGENDER Richtung bricht — z. B. ein neues, höheres Hoch im Aufwärtstrend, das das Muster fortsetzt.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom klassischen Trendlinienbruch?",
    "b": "<p>Das BOS-Konzept konzentriert sich <strong style=\"color:#CC66FF\">auf die Struktur der Hochs/Tiefs</strong>, nicht auf eine gezeichnete Trendlinie — ein modernerer Ansatz aus den „Smart Money“-Konzepten, der objektivere Bezugspunkte (konkrete Kursniveaus) nutzt.</p>"
   },
   {
    "t": "Warum zählt das zur Bestätigung der Trendfortsetzung?",
    "b": "<p>Ein BOS <strong style=\"color:#CC66FF\">bestätigt, dass der Trend noch intakt ist</strong> — schafft der Kurs kein neues Hoch/Tief in Trendrichtung, kann das ein Warnzeichen sein, dass der Trend schwächer wird.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Marktstruktur?",
    "o": [
     "Der offizielle Eröffnungsplan der Börse an jedem Handelstag",
     "Der veröffentlichte Tagesbericht des Brokers zur Marktlage",
     "Schriftart und optische Darstellung der Handelsplattform",
     "Die Abfolge aufeinanderfolgender Hochs und Tiefs"
    ],
    "e": "Marktstruktur ist die Abfolge aufeinanderfolgender Hochs und Tiefs, die den Charakter des Trends bestimmt."
   },
   {
    "q": "Was ist ein Break of Structure (BOS)?",
    "o": [
     "Wenn der Kurs den Trend mit einem neuen Hoch in seiner Richtung bestätigt",
     "Wenn der Trend sich in jedem Fall sofort und vollständig umkehrt",
     "Eine Art Formel zur Positionsgröße, die das Risiko berechnet",
     "Die monatliche Wartungspause der Brokerplattform"
    ],
    "e": "Ein BOS liegt vor, wenn der Kurs das bisherige Muster überzeugend in bestätigender Richtung bricht."
   },
   {
    "q": "Worin unterscheidet sich ein BOS vom klassischen Trendlinienbruch?",
    "o": [
     "Ein Trendlinienbruch setzt stets einen BOS voraus",
     "Er konzentriert sich auf die konkrete Struktur der Hochs/Tiefs, nicht auf eine gezeichnete Linie",
     "Kein Unterschied, zwei Namen für dasselbe Phänomen",
     "Ein BOS ergibt nur bei Rohstoff-Futures Sinn"
    ],
    "e": "Ein BOS konzentriert sich auf die Struktur der Hochs/Tiefs und nutzt objektivere Bezugspunkte."
   },
   {
    "q": "Was bestätigt ein BOS über den Trend?",
    "o": [
     "Nur den Eröffnungskurs des Brokers an dem Tag, sonst nichts",
     "Das Niveau des Tageslimits, eine andere Funktion hat er nicht",
     "In jedem Fall eine sofortige, sichere Trendumkehr",
     "Dass der Trend noch intakt ist"
    ],
    "e": "Ein Break of Structure bestätigt, dass der Trend noch intakt ist."
   },
   {
    "q": "Warum ist es ein Warnzeichen, wenn der Kurs kein neues Hoch in Trendrichtung schafft?",
    "o": [
     "Ist es nicht, stets ein neutrales, bedeutungsloses Ereignis im Chart",
     "Es bedeutet stets, dass bald eine Marktpause kommt",
     "Es kann auf einen schwächer werdenden oder auslaufenden Trend hindeuten",
     "Es signalisiert stets nur ein technisches Problem beim Broker"
    ],
    "e": "Schafft der Kurs kein neues Extrem in Trendrichtung, kann das auf einen schwächer werdenden Trend hindeuten."
   }
  ]
 },
 "162": {
  "t": "Change of Character (CHoCH)",
  "s": "Das erste Zeichen, dass sich im Trend etwas geändert hat",
  "cards": [
   {
    "t": "Was ist ein Change of Character (CHoCH)?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Change of Character</strong> ist das ERSTE Zeichen, dass ein Trend sich umkehren könnte — wenn der Kurs ein bedeutendes Strukturniveau ENTGEGEN der bisherigen Trendrichtung bricht.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom Break of Structure?",
    "b": "<p>Während ein <strong style=\"color:#CC66FF\">BOS die Trendfortsetzung bestätigt</strong>, signalisiert ein CHoCH genau das GEGENTEIL — den ersten bedeutenden Bruch der bestehenden Trendstruktur.</p>"
   },
   {
    "t": "Warum ist ein CHoCH nur eine „Warnung“, kein sicheres Signal?",
    "b": "<p>Ein CHoCH <strong style=\"color:#CC66FF\">garantiert keine</strong> vollständige Trendumkehr — er zeigt nur, dass die bisherige Struktur gebrochen ist und man wachsamer sein sollte, etwa darauf achten, ob sich eine neue Struktur in Gegenrichtung bildet.</p>"
   },
   {
    "t": "Wie nutzen Trader CHoCH in der Praxis?",
    "b": "<p>Erscheint ein CHoCH, werden viele <strong style=\"color:#CC66FF\">vorsichtiger mit Positionen in Trendrichtung</strong> und warten auf ein bestätigendes Signal (z. B. einen weiteren BOS in die neue Richtung), bevor sie ganz auf die neue Richtung umschwenken.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Change of Character?",
    "o": [
     "Das erste Zeichen, dass der Trend sich beschleunigt",
     "Das erste Zeichen, dass ein Trend sich umkehren könnte",
     "Die Bestätigung, dass der Trend weiterläuft",
     "Automatische Berechnung der Positionsgröße nach Kelly"
    ],
    "e": "Ein Change of Character ist das erste Zeichen, dass ein Trend sich umkehren könnte."
   },
   {
    "q": "Worin unterscheidet er sich von einem BOS?",
    "o": [
     "Gar nicht, sie sind völlig identisch",
     "Ein CHoCH ist stets stärker als ein BOS",
     "Ein BOS signalisiert Fortsetzung, ein CHoCH Umkehr",
     "Einen BOS gibt es nie"
    ],
    "e": "Ein BOS bestätigt die Trendfortsetzung, ein CHoCH signalisiert den ersten Bruch der Struktur."
   },
   {
    "q": "Warum ist ein CHoCH nur eine Warnung?",
    "o": [
     "Weil er stets eine Umkehr garantiert",
     "Weil er stets ein Fehlsignal ist",
     "Weil er nie wirklich vorkommt",
     "Er garantiert keine volle Umkehr, nur dass die Struktur gebrochen ist"
    ],
    "e": "Ein CHoCH garantiert keine volle Umkehr; er zeigt nur, dass die bisherige Struktur gebrochen ist."
   },
   {
    "q": "Wie reagieren viele auf einen CHoCH?",
    "o": [
     "Indem sie ihn völlig ignorieren",
     "Indem sie die Position sofort ganz umdrehen",
     "Indem sie das Engagement in Trendrichtung maximieren",
     "Indem sie vorsichtiger werden und auf Bestätigung warten"
    ],
    "e": "Viele werden mit Positionen in Trendrichtung vorsichtiger und warten auf ein bestätigendes Signal."
   },
   {
    "q": "Was könnte den Umkehrverdacht nach einem CHoCH weiter stärken?",
    "o": [
     "Eine Änderung der Brokerprovision",
     "Nichts, es lässt sich nie entscheiden",
     "Anstehende Makrodatenveröffentlichungen",
     "Ein weiterer BOS in die neue Richtung"
    ],
    "e": "Ein BOS in die neue Richtung nach einem CHoCH kann den Verdacht auf eine echte Umkehr weiter stärken."
   }
  ]
 },
 "163": {
  "t": "Fair Value Gap (FVG)",
  "s": "Die „Lücke“, die der Markt später gern füllt",
  "cards": [
   {
    "t": "Was ist ein Fair Value Gap?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Fair Value Gap (FVG)</strong> ist eine „Lücke“ in einem Drei-Kerzen-Muster — wenn die mittlere Kerze sich so kräftig bewegt, dass zwischen den Spannen der ersten und dritten Kerze ein ungefüllter, „fehlender“ Kursbereich bleibt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"99.0\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"110.6\" width=\"16\" height=\"5.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"17.8\" x2=\"150.0\" y2=\"116.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"29.4\" width=\"16\" height=\"81.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"41.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.6\" width=\"16\" height=\"5.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullisches FVG: die Lücke zwischen dem Hoch der 1. und dem Tief der 3. Kerze</p>"
   },
   {
    "t": "Warum heißt es „Fair Value“-Lücke?",
    "b": "<p>Die Theorie besagt, dass die Lücke zeigt, dass der Kurs <strong style=\"color:#CC66FF\">eine Zone zu schnell durchlaufen hat</strong> und eine „Ineffizienz“ hinterließ — der Markt neigt dazu, später zurückzukehren und diese Zone zu „füllen“.</p>"
   },
   {
    "t": "Wie nutzt man es zum Handeln?",
    "b": "<p>Viele Trader beobachten die FVG-Zone als <strong style=\"color:#CC66FF\">mögliche Unterstützung/Widerstand</strong> — kehrt der Kurs zur Lücke zurück, reagiert er dort oft (Abprall oder Durchbruch), bevor er weiterläuft.</p>"
   },
   {
    "t": "Warum ähnelt es dem früher gelernten Gap-Fill-Konzept?",
    "b": "<p>Das FVG ist im Grunde eine <strong style=\"color:#CC66FF\">feinere Anwendung der Gap-Fill-Theorie auf Kerzenebene</strong> — keine volle tägliche Kurslücke, sondern eine kleine fehlende Zone in einem Drei-Kerzen-Muster.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Fair Value Gap?",
    "o": [
     "Die Lücke zwischen Tageseröffnung und Tagesschluss",
     "Eine Art Stop-Loss-Niveau, das der Broker automatisch setzt",
     "Die Tagesmarge des Brokers, die Grundlage der Provisionsberechnung",
     "Ein ungefüllter Kursbereich in einem Drei-Kerzen-Muster"
    ],
    "e": "Ein Fair Value Gap ist eine Lücke in einem Drei-Kerzen-Muster, die einen ungefüllten Kursbereich hinterlässt."
   },
   {
    "q": "Warum heißt es „Fair Value“-Lücke?",
    "o": [
     "Weil es jedem Trader stets einen fairen Kurs garantiert",
     "Weil der Broker jedem betroffenen Kunden dafür Entschädigung zahlt",
     "Für den Namen gibt es keinen echten Grund, er entstand völlig zufällig",
     "Der Kurs bewegte sich zu schnell und hinterließ eine Ineffizienz"
    ],
    "e": "Die Lücke zeigt, dass der Kurs eine Zone zu schnell durchlief, die der Markt später gern füllt."
   },
   {
    "q": "Wofür wird das FVG im Trading genutzt?",
    "o": [
     "Zur Prognose des Tagesschlusses, sonst überhaupt kein praktischer Zweck",
     "Es wird als mögliche Unterstützung/Widerstand beobachtet",
     "Zur Berechnung der Brokerprovision, nie für etwas anderes",
     "Reine Ästhetik, eine andere praktische Funktion hat es nicht"
    ],
    "e": "Viele Trader beobachten die FVG-Zone als mögliche Unterstützung/Widerstand, an der der Kurs bei Rückkehr reagieren kann."
   },
   {
    "q": "Welchem früheren Konzept ähnelt das FVG?",
    "o": [
     "Dem Ausführungsmodell des Brokers, bei dem es allein um Gebühren geht",
     "Der Gap-Fill-Theorie, auf feinerer Kerzenebene angewandt",
     "Dem Tagesverlustlimit, das ganz das Risikomanagement betrifft",
     "Der Kelly-Bemessung, einer Formel für die Einsatzhöhe"
    ],
    "e": "Das FVG ist eine feinere Anwendung der Gap-Fill-Theorie innerhalb eines Drei-Kerzen-Musters."
   },
   {
    "q": "Woraus besteht das FVG-Muster?",
    "o": [
     "Aus einer einzigen Kerze, ohne weiteres Element im Muster",
     "Nur aus Tageseröffnung und -schluss, ohne weiteres Kerzenelement",
     "Aus zehn Kerzen, für dieses Muster extrem viele",
     "Aus drei Kerzen, mit einer Lücke zwischen der ersten und dritten"
    ],
    "e": "Ein FVG ist ein Drei-Kerzen-Muster, bei dem eine starke mittlere Kerze eine Lücke zwischen erster und dritter hinterlässt."
   }
  ]
 },
 "164": {
  "t": "Liquidity Grab",
  "s": "Wenn der Kurs ein Niveau bewusst überschießt, bevor er umkehrt",
  "cards": [
   {
    "t": "Was ist ein Liquidity Grab?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Liquidity Grab</strong> ist das Phänomen bzw. die Theorie, dass der Kurs ein klar sichtbares Niveau (z. B. ein früheres Hoch/Tief) kurz ÜBERSCHIESST, die dort platzierten Stop-Loss- und Ausbruchsorders auslöst und dann plötzlich umkehrt.</p>"
   },
   {
    "t": "Warum hängt das mit der früher gelernten Stop-Loss-Jagd zusammen?",
    "b": "<p>Das Liquidity-Grab-Konzept ist <strong style=\"color:#CC66FF\">eng verwandt mit der Theorie der Stop-Loss-Jagd</strong> — beide gehen davon aus, dass große Teilnehmer gezielt Niveaus ansteuern, an denen sich Orders bündeln.</p>"
   },
   {
    "t": "Warum ist es schwer von einem echten Ausbruch zu unterscheiden?",
    "b": "<p>Zunächst <strong style=\"color:#CC66FF\">sieht ein Liquidity Grab genau wie ein echter Ausbruch aus</strong> — erst nach der schnellen, plötzlichen Umkehr wird klar, dass es eine Falle war und keine echte Fortsetzung.</p>"
   },
   {
    "t": "Wie versuchen manche, es zu handeln?",
    "b": "<p>Manche Trader <strong style=\"color:#CC66FF\">warten gezielt auf die Umkehr</strong> nach einem verdächtigen, plötzlichen Überschießen eines Niveaus, statt in Ausbruchsrichtung einzusteigen — ein fortgeschrittener, konträrer Ansatz, der viel Erfahrung erfordert.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Liquidity Grab?",
    "o": [
     "Das Phänomen, dass Stops in keinem Fall ausgelöst werden",
     "Eine plötzliche Ausweitung der Liquidität nach Nachrichten",
     "Die Theorie, dass große Teilnehmer den Kurs gezielt in Stop-Ballungen treiben",
     "Die Art, wie die gesamte Tagesprovision des Brokers berechnet wird"
    ],
    "e": "Die Liquidity-Grab-Theorie besagt, dass große Teilnehmer den Kurs dorthin treiben können, wo sich Stops bündeln."
   },
   {
    "q": "Mit welcher früher gelernten Theorie ist es eng verwandt?",
    "o": [
     "Mit der Trenddefinition der Dow-Theorie",
     "Mit dem Fibonacci-Retracement, einem getrennten Konzept",
     "Mit der Theorie der Fibonacci-Extensionen",
     "Mit der Theorie der Stop-Loss-Jagd"
    ],
    "e": "Das Liquidity-Grab-Konzept ist eng mit der Theorie der Stop-Loss-Jagd verwandt."
   },
   {
    "q": "Warum ist ein Liquidity Grab schwer von einem echten Ausbruch zu unterscheiden?",
    "o": [
     "Zunächst sieht er genau wie ein echter Ausbruch aus",
     "Weil ein echter Ausbruch ihm nie ähnelt und stets leicht zu erkennen ist",
     "Ist er nicht, der Unterschied ist stets sofort klar",
     "Weil Liquidity Grabs praktisch nie wirklich vorkommen"
    ],
    "e": "Zunächst sieht ein Liquidity Grab genau wie ein echter Ausbruch aus."
   },
   {
    "q": "Wie versuchen manche, nach der Liquidity-Grab-Theorie zu handeln?",
    "o": [
     "Indem sie nie irgendein Überschießen eines Niveaus handeln",
     "Indem sie sofort und ohne Zögern in Ausbruchsrichtung einsteigen",
     "Indem sie beim Überschießen stets sofort den Maximaleinsatz eröffnen",
     "Indem sie nach einem verdächtigen, plötzlichen Überschießen auf die Umkehr warten"
    ],
    "e": "Manche Trader warten gezielt auf die Umkehr nach einem verdächtigen, plötzlichen Überschießen eines Niveaus."
   },
   {
    "q": "Warum erfordert das Handeln von Liquidity Grabs viel Erfahrung?",
    "o": [
     "Weil es nur theoretisch ist und praktisch nie genutzt wird",
     "Tut es nicht, ein einfacher Ansatz, auch für Anfänger geeignet",
     "Weil der Erfolg stets garantiert ist, ganz ohne Risiko",
     "Es ist ein konträrer Ansatz, schwer von einem echten Ausbruch zu trennen"
    ],
    "e": "Das Handeln von Liquidity Grabs erfordert viel Erfahrung, weil es ein konträrer Ansatz ist."
   }
  ]
 },
 "171": {
  "t": "Bollinger Band Width",
  "s": "Die Bandbreite als eigenständiges Volatilitätsmaß",
  "cards": [
   {
    "t": "Was ist Bollinger Band Width?",
    "b": "<p><strong style=\"color:#CC66FF\">Bollinger Band Width</strong> misst den Abstand zwischen oberem und unterem Bollinger-Band und zeigt ihn als eigenständigen Indikator — so lassen sich Volatilitätsänderungen direkt verfolgen, ohne den Kurs selbst betrachten zu müssen.</p>"
   },
   {
    "t": "Warum hilft sie beim Erkennen eines Squeeze?",
    "b": "<p>Statt optisch abzuschätzen, wie eng die Bollinger-Bänder geworden sind, <strong style=\"color:#CC66FF\">liefert Band Width einen objektiven Zahlenwert</strong> — so lässt sich leichter erkennen, wann die Bänder auf einem historischen Tief sind (Squeeze).</p>"
   },
   {
    "t": "Wie lässt sie sich nutzen, um Ausbrüche vorwegzunehmen statt Trends zu folgen?",
    "b": "<p>Fällt Band Width <strong style=\"color:#CC66FF\">auf ein niedriges Niveau</strong> (enge Bänder), ist das oft ein Vorbote eines kommenden Ausbruchs mit höherer Volatilität — genau auf dieses Signal ist dieser Indikator spezialisiert.</p>"
   },
   {
    "t": "Warum ist sie objektiver als die optische Beurteilung der Bänder?",
    "b": "<p>Weil Band Width eine <strong style=\"color:#CC66FF\">konkrete Zahl</strong> ist, lassen sich leichter objektive Alarmschwellen setzen (z. B. „Alarm, wenn Band Width in den untersten 10 % der letzten 6 Monate liegt“) als mit dem subjektiven „sieht eng genug aus“.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst Bollinger Band Width?",
    "o": [
     "Die Brokerprovision; für nichts anderes taugt dieser Indikator",
     "Den Abstand zwischen oberem und unterem Bollinger-Band",
     "Den täglichen Eröffnungskurs, andere Information liefert er nicht",
     "Das Tagesvolumen, eine andere Funktion hat dieser Indikator nicht"
    ],
    "e": "Bollinger Band Width misst den Abstand zwischen oberem und unterem Bollinger-Band."
   },
   {
    "q": "Warum ist Band Width zum Erkennen eines Squeeze nützlich?",
    "o": [
     "Sie liefert eine objektive Zahl, die das Minimum der Bänder leichter erkennbar macht",
     "Weil Band Width sich nie ändert und ein fester Wert bleibt",
     "Weil sich ein Squeeze nur optisch, nie mit einer Zahl beurteilen lässt",
     "Ist sie nicht, ein überflüssiger Indikator zum Erkennen von Squeezes"
    ],
    "e": "Band Width liefert einen objektiven Zahlenwert, der Squeezes leichter erkennbar macht."
   },
   {
    "q": "Was kann es signalisieren, wenn Band Width auf ein niedriges Niveau fällt?",
    "o": [
     "Nichts, nur zufällige Schwankung ohne Bedeutung",
     "Eine vollständige Marktschließung bei allen Werten zugleich",
     "In jedem Fall stets eine sofortige Trendumkehr",
     "Einen Vorboten eines kommenden Ausbruchs mit höherer Volatilität"
    ],
    "e": "Fällt Band Width tief, ist das oft ein Vorbote eines kommenden Ausbruchs mit höherer Volatilität."
   },
   {
    "q": "Warum ist Band Width objektiver als die optische Beurteilung der Bänder?",
    "o": [
     "Ist sie nicht, sie ist so subjektiv wie eine bloße Sichtschätzung",
     "Weil die optische Beurteilung stets genauer ist als eine Zahlenmessung",
     "Weil Band Width für jeden Wert stets denselben Wert zeigt",
     "Als konkrete Zahl lassen sich objektive Alarmschwellen darauf setzen"
    ],
    "e": "Als konkrete Zahl erlaubt Band Width objektive Alarmschwellen."
   },
   {
    "q": "Mit welchem früheren Phänomen ist Bollinger Band Width eng verwandt?",
    "o": [
     "Mit der Divergenz des MACD-Histogramms",
     "Mit dem früher gelernten Bollinger-Band-Squeeze",
     "Mit der Nackenlinie einer Schulter-Kopf-Schulter-Formation",
     "Mit dem Fibonacci-Retracement, das ein getrenntes Konzept bleibt"
    ],
    "e": "Bollinger Band Width ist eng mit dem früher gelernten Bollinger-Band-Squeeze verwandt."
   }
  ]
 },
 "172": {
  "t": "Der RSI Failure Swing",
  "s": "Wenn der RSI sich selbst „widerspricht“",
  "cards": [
   {
    "t": "Was ist ein RSI Failure Swing?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Failure Swing</strong> ist ein RSI-Muster, bei dem der Indikator in die überkaufte/überverkaufte Zone eintritt, leicht zurückkommt und dann — ohne in die Extremzone zurückzukehren — ein früheres lokales Hoch/Tief bricht und so das Umkehrsignal bestätigt.</p>"
   },
   {
    "t": "Bullischer Failure Swing",
    "b": "<p>Beim <strong style=\"color:#CC66FF\">bullischen Failure Swing</strong> fällt der RSI unter die überverkaufte Zone (unter 30), steigt etwas, bildet dann ein weiteres, aber HÖHERES Tief (ohne unter 30 zurückzukehren) — das bestätigt, dass das Abwärtsmomentum nachlässt.</p>"
   },
   {
    "t": "Warum ist er ein stärkeres Signal als ein bloßes Überkauft/Überverkauft?",
    "b": "<p>Ein Failure Swing gibt <strong style=\"color:#CC66FF\">zusätzliche Bestätigung</strong> gegenüber einem bloßen „RSI ist überverkauft“ — er zeigt, dass das Momentum tatsächlich nachgelassen hat und nicht nur theoretisch „zu weit gelaufen“ ist.</p>"
   },
   {
    "t": "Warum braucht er keine Kursdivergenz?",
    "b": "<p>Ein wichtiger Unterschied zur klassischen Divergenz: Der Failure Swing ist <strong style=\"color:#CC66FF\">ein Muster rein innerhalb des RSI</strong>, ohne Vergleich mit dem Kurs — er lässt sich allein im RSI-Chart erkennen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein RSI Failure Swing?",
    "o": [
     "Wenn der RSI ununterbrochen, ohne Halt steigt",
     "Das mathematische Produkt aus RSI und Volumen, eine komplexe Formel",
     "Ein Muster, bei dem der RSI ein lokales Extrem bricht, ohne in die Extremzone zurückzukehren",
     "Eine Art Kerzenmuster im Chart, das dem Doji stark ähnelt"
    ],
    "e": "Ein Failure Swing ist ein RSI-Muster, bei dem der Indikator ein lokales Extrem bricht, ohne in die Extremzone zurückzukehren."
   },
   {
    "q": "Was kennzeichnet einen bullischen Failure Swing?",
    "o": [
     "Der RSI erreicht unter keinen Marktbedingungen das Niveau 30",
     "Der RSI bleibt lange ununterbrochen unter der überverkauften Zone",
     "Der RSI fällt unter überverkauft und bildet dann ein höheres Tief, ohne dorthin zurückzukehren",
     "RSI und Kurs bewegen sich in jedem Fall stets entgegengesetzt"
    ],
    "e": "Beim bullischen Failure Swing fällt der RSI unter überverkauft und bildet dann ein höheres Tief."
   },
   {
    "q": "Warum ist ein Failure Swing ein stärkeres Signal als ein bloßes Überkauft/Überverkauft?",
    "o": [
     "Er zeigt, dass das Momentum tatsächlich, messbar nachgelassen hat",
     "Weil der RSI in solchen Fällen stets über 100 steigt",
     "Ist er nicht, er ist in jedem Fall genau gleichwertig",
     "Weil der Failure Swing sich in keiner Weise auf den Trend bezieht"
    ],
    "e": "Ein Failure Swing gibt zusätzliche Bestätigung, da er zeigt, dass das Momentum tatsächlich nachgelassen hat."
   },
   {
    "q": "Worin unterscheidet sich ein Failure Swing von klassischer Divergenz?",
    "o": [
     "Gar nicht, beide sind in jeder Hinsicht buchstäblich dasselbe",
     "Der Failure Swing ergibt nur auf Wochencharts Sinn, nie auf anderen Zeitrahmen",
     "Er ist ein Muster rein innerhalb des RSI, erkennbar ohne Kursvergleich",
     "Divergenz nutzt nie den RSI und braucht einen anderen Indikator"
    ],
    "e": "Der Failure Swing ist ein Muster rein innerhalb des RSI, das sich für sich erkennen lässt."
   },
   {
    "q": "Was kann es bedeuten, wenn der RSI nach einem Rücksetzer nicht in die Extremzone zurückkehrt?",
    "o": [
     "Nachlassendes Momentum in dieser Richtung",
     "Stets eine unveränderte Fortsetzung des Trends, mit Sicherheit",
     "Dass der nächste Tag ein offiziell angekündigter Börsenfeiertag ist",
     "Dass der Datenanbieter einen Fehler machte, ein technisches Problem"
    ],
    "e": "Kehrt der RSI nicht in die Extremzone zurück, kann das nachlassendes Momentum in dieser Richtung signalisieren."
   }
  ]
 },
 "173": {
  "t": "Das Three-Line-Strike-Muster",
  "s": "Vier Kerzen, wobei die letzte die drei vorigen in einem Zug „auslöscht“",
  "cards": [
   {
    "t": "Was ist ein Three Line Strike?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Three Line Strike</strong> ist ein Vier-Kerzen-Muster: Auf drei aufeinanderfolgende gleichgerichtete Kerzen (jede weiter als die vorige) folgt eine VIERTE, gegenläufige Kerze, die alle drei vorigen Bewegungen vollständig „auslöscht“.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"82.9\" x2=\"102.0\" y2=\"121.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"89.3\" width=\"16\" height=\"25.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"50.7\" x2=\"134.0\" y2=\"95.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"57.1\" width=\"16\" height=\"32.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"63.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"18.4\" width=\"16\" height=\"38.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"121.6\" x2=\"198.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"12.0\" width=\"16\" height=\"103.1\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullischer Three Line Strike: 3 grüne Kerzen, dann eine große rote, die zum Start zurückkehrt</p>"
   },
   {
    "t": "Warum ist dieses Muster überraschend?",
    "b": "<p>Obwohl die vierte Kerze <strong style=\"color:#CC66FF\">gegenläufig und scheinbar bärisch</strong> ist (beim bullischen Three Line Strike), kann das Muster nach klassischer Theorie oft eine FORTSETZUNG der FRÜHEREN Richtung (der ersten drei Kerzen) signalisieren, keine Umkehr.</p>"
   },
   {
    "t": "Warum ist dieses Muster umstritten?",
    "b": "<p>Der Three Line Strike ist <strong style=\"color:#CC66FF\">eines der umstrittensten</strong> Kerzenmuster — manche Trader lesen ihn als Fortsetzungs-, andere als Umkehrsignal, was zeigt, wie wichtig eigene, getestete Erfahrung bei der Musterdeutung ist.</p>"
   },
   {
    "t": "Warum zählt diese Lektion, wenn das Muster so umstritten ist?",
    "b": "<p>Es ist ein gutes Beispiel dafür, dass <strong style=\"color:#CC66FF\">nicht jedes benannte Muster gleich verlässlich ist</strong> — teste es stets selbst (Backtesting), bevor du den Behauptungen einer Theorie blind vertraust.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht das Three-Line-Strike-Muster?",
    "o": [
     "Aus zwei gleich hohen Kerzen, ähnlich dem Tweezer-Muster",
     "Aus vier gleich großen Dojis, alle gleich geformt",
     "Aus nur einer Kerze, ohne weiteres Element im Muster",
     "Aus drei Kerzen in eine Richtung, dann einer vierten in Gegenrichtung"
    ],
    "e": "Der Three Line Strike hat vier Kerzen: drei gleichgerichtete, gefolgt von einer vierten, gegenläufigen."
   },
   {
    "q": "Warum ist die Deutung des Three Line Strike überraschend?",
    "o": [
     "Trotz der vierten Kerze kann das Muster oft eine Fortsetzung der früheren Richtung signalisieren",
     "Weil es in jedem Fall stets klar eine Umkehr signalisiert",
     "Weil das Muster in der echten Marktpraxis nie vorkommt",
     "Weil es nur theoretisch ist und Trader es praktisch nie nutzen"
    ],
    "e": "Obwohl die vierte Kerze eine Umkehr nahelegt, kann das Muster oft eine Fortsetzung der früheren Richtung signalisieren."
   },
   {
    "q": "Warum ist das Three-Line-Strike-Muster umstritten?",
    "o": [
     "Weil das Muster an echten Märkten nie erscheint",
     "Ist es nicht, über seine Deutung sind sich alle völlig einig",
     "Manche Trader lesen es als Fortsetzung, andere als Umkehr",
     "Weil es nur eine richtige Lesart gibt, die alle kennen und akzeptieren"
    ],
    "e": "Der Three Line Strike ist eines der umstrittensten Muster, weil Trader ihn unterschiedlich deuten."
   },
   {
    "q": "Was ist die Lehre aus diesem umstrittenen Muster?",
    "o": [
     "Jedes benannte Muster ist gleich verlässlich und lässt sich stets blind befolgen",
     "Kerzenmuster sind nie nützlich und lassen sich völlig gefahrlos ignorieren",
     "Nicht jedes benannte Muster ist gleich verlässlich; eigenes Testen lohnt sich",
     "Chartmuster sollte man nie studieren, weil sie alle nutzlos sind"
    ],
    "e": "Die Lehre: Nicht jedes benannte Muster ist gleich verlässlich, daher lohnt sich eigenes Testen."
   },
   {
    "q": "Warum zählt bei einem so umstrittenen Muster das eigene Testen?",
    "o": [
     "Weil Backtesting bei keinem Muster nützliche Information liefert",
     "Tut es nicht, es reicht, jeder Theorie unkritisch zu glauben",
     "Weil der Three Line Strike sich an jedem Markt stets gleich verhält",
     "Es hilft objektiv zu entscheiden, welche Lesart bei deinem Wert öfter zutrifft"
    ],
    "e": "Eigenes Testen hilft objektiv zu entscheiden, welche Lesart beim gehandelten Wert öfter zutrifft."
   }
  ]
 },
 "174": {
  "t": "Der gescheiterte Cup and Handle",
  "s": "Wenn ein vielversprechendes Muster doch nicht liefert",
  "cards": [
   {
    "t": "Was, wenn ein Cup and Handle nicht „ausbricht“?",
    "b": "<p>Nicht jedes <strong style=\"color:#CC66FF\">Cup-and-Handle-Muster</strong> führt zu einem erfolgreichen Ausbruch — bricht der Kurs nach dem Henkel den Tassenrand NICHT, sondern fällt in die Tasse zurück, wird das Muster ungültig.</p>"
   },
   {
    "t": "Warum ist es wichtig, das rechtzeitig zu erkennen?",
    "b": "<p>Bist du <strong style=\"color:#CC66FF\">früh eingestiegen</strong>, am Ende des Henkels in Erwartung eines Ausbruchs, und er kommt nicht, ist es wichtig, das Scheitern schnell zu erkennen und auszusteigen, bevor der Verlust wächst.</p>"
   },
   {
    "t": "Was kann die Scheiterwahrscheinlichkeit vorab signalisieren?",
    "b": "<p>Ist das <strong style=\"color:#CC66FF\">Volumen im Henkel verdächtig niedrig</strong> oder fällt der Henkel ungewöhnlich tief (kein milder, flacher Rücksetzer), kann das die Scheiterwahrscheinlichkeit erhöhen — schon vor dem Einstieg beachtenswert.</p>"
   },
   {
    "t": "Was ist die allgemeine Lehre für jedes Chartmuster?",
    "b": "<p>Kein Chartmuster ist <strong style=\"color:#CC66FF\">100 % verlässlich</strong> — habe stets einen vorab festgelegten, klaren Invalidierungspunkt, an dem du akzeptierst, dass das erwartete Muster nicht eingetreten ist, und aussteigst.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was passiert, wenn auf die Henkelphase des Cup and Handle kein Ausbruch folgt?",
    "o": [
     "Das kann nie passieren, jedes Muster vollendet sich am Ende stets",
     "Ein Scheitern ist bei diesem Muster stets unmöglich, Erfolg ist garantiert",
     "Das Muster kann ungültig werden, wenn der Kurs in die Tasse zurückfällt",
     "Das Muster wird automatisch trotzdem erfolgreich, ausnahmslos"
    ],
    "e": "Fällt der Kurs nach dem Henkel in die Tasse zurück, kann der Cup and Handle ungültig werden."
   },
   {
    "q": "Warum ist es wichtig, das Scheitern eines Cup and Handle rechtzeitig zu erkennen?",
    "o": [
     "Bist du früh eingestiegen, hilft schnelles Erkennen, einen größeren Verlust zu vermeiden",
     "Weil ein Scheitern dem Trader stets sofortigen Gewinn bringt",
     "Es ist egal, später läuft es stets in die ursprüngliche Richtung weiter",
     "Weil sich ein Scheitern nie rechtzeitig erkennen lässt, es ist unvorhersehbar"
    ],
    "e": "Kommt der erwartete Ausbruch nicht, ist es wichtig, das Scheitern schnell zu erkennen und auszusteigen."
   },
   {
    "q": "Was kann vorab eine höhere Scheiterwahrscheinlichkeit signalisieren?",
    "o": [
     "Eine perfekt gerundete Tassenform, die stets Erfolg bedeutet",
     "Nichts kann es vorab signalisieren, Scheitern kommt stets unerwartet",
     "Hohes Volumen in der Henkelphase, das stets einen erfolgreichen Ausbruch garantiert",
     "Verdächtig niedriges Volumen oder ein ungewöhnlich tiefer Rücksetzer im Henkel"
    ],
    "e": "Verdächtig niedriges Volumen oder ein tiefer Rücksetzer im Henkel erhöht die Scheiterwahrscheinlichkeit."
   },
   {
    "q": "Was ist die allgemeine Lehre aus dem Scheitern von Chartmustern?",
    "o": [
     "Chartmuster lohnen nie das Studium, weil sie alle nutzlos sind",
     "Nur der Cup and Handle kann scheitern, kein anderes Muster je",
     "Jedes Chartmuster ist 100 % verlässlich und scheitert in keinem Fall",
     "Kein Muster ist 100 % verlässlich, daher braucht man stets einen Invalidierungspunkt"
    ],
    "e": "Kein Chartmuster ist 100 % verlässlich, daher braucht man stets einen vorab festgelegten Invalidierungspunkt."
   },
   {
    "q": "Welche Rolle hat ein Invalidierungspunkt?",
    "o": [
     "Er garantiert in jedem Fall jedes Mal Gewinn",
     "Ein vorab festgelegter Punkt, an dem wir akzeptieren, dass das Muster nicht eintrat",
     "Er ist stets identisch mit dem Take-Profit-Niveau, dasselbe Konzept",
     "Er ist nur Chartdekoration ohne echte praktische Bedeutung"
    ],
    "e": "Ein Invalidierungspunkt ist ein vorab festgelegter Punkt, an dem wir akzeptieren, dass das erwartete Muster nicht eintrat."
   }
  ]
 },
 "180": {
  "t": "Andrews' Pitchfork",
  "s": "Ein dynamisches Kanalwerkzeug auf Basis dreier Punkte",
  "cards": [
   {
    "t": "Was ist Andrews' Pitchfork?",
    "b": "<p><strong style=\"color:#CC66FF\">Andrews' Pitchfork</strong> (Andrews-Heugabel) ist ein Werkzeug auf Basis dreier Punkte (typischerweise ein Hoch und zwei Tiefs oder umgekehrt), das eine Mittellinie und zwei dazu parallele Außenlinien zeichnet und so eine kanalartige Struktur bildet.</p>"
   },
   {
    "t": "Wie wählt man die drei Punkte?",
    "b": "<p>Trader wählen typischerweise ein <strong style=\"color:#CC66FF\">bedeutendes Hoch oder Tief</strong>, dann die beiden darauffolgenden, abwechselnden lokalen Extreme — sie bilden die drei Zinken der „Heugabel“.</p>"
   },
   {
    "t": "Wofür nutzt man die Mittellinie?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Mittellinie</strong> verhält sich oft wie ein dynamisches Gleichgewichtsniveau — der Kurs neigt dazu, zu ihr „zurückzustreben“, bevor er im Kanal in eine der beiden Richtungen weiterläuft.</p>"
   },
   {
    "t": "Warum ist auch dieses Werkzeug subjektiv?",
    "b": "<p>Wie bei vielen anderen Analysewerkzeugen ist <strong style=\"color:#CC66FF\">die Wahl der drei Punkte der Andrews' Pitchfork subjektiv</strong> — verschiedene Trader können verschiedene Punkte wählen, was zu verschiedenen Kanallinien führt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Andrews' Pitchfork?",
    "o": [
     "Die Obergrenze der maximal erlaubten täglichen Positionsgröße",
     "Die täglichen Öffnungszeiten des Brokerkundendienstes",
     "Ein technischer Indikator für das Volumen",
     "Ein Drei-Punkte-Werkzeug, das Kanallinien zeichnet"
    ],
    "e": "Andrews' Pitchfork ist ein Drei-Punkte-Werkzeug, das eine Mittellinie und zwei parallele Außenlinien zeichnet."
   },
   {
    "q": "Wie werden die drei Punkte gewählt?",
    "o": [
     "Zufällig",
     "Ein bedeutendes Hoch/Tief, dann zwei abwechselnde Extreme",
     "Nur der höchste und der tiefste Kurs",
     "Nur die ersten drei Kerzen des Tages"
    ],
    "e": "Man wählt ein bedeutendes Extrem, dann die beiden darauffolgenden, abwechselnden lokalen Extreme."
   },
   {
    "q": "Wofür kann die Mittellinie genutzt werden?",
    "o": [
     "Für nichts, sie ist nur Dekoration",
     "Als festes Ziel, an dem man stets schließen muss",
     "Als dynamisches Gleichgewichtsniveau, zu dem der Kurs zurückkehren kann",
     "Nur zur Volumenmessung"
    ],
    "e": "Die Mittellinie kann als dynamisches Gleichgewichtsniveau dienen, zu dem der Kurs gern zurückkehrt."
   },
   {
    "q": "Warum ist dieses Werkzeug subjektiv?",
    "o": [
     "Weil es sich an einem echten Markt nie anwenden lässt",
     "Weil es nur eine einzige richtige Methode gibt",
     "Ist es nicht, es ist stets eindeutig",
     "Die Wahl der drei Punkte kann sich zwischen Tradern unterscheiden"
    ],
    "e": "Die Wahl der drei Punkte ist subjektiv; verschiedene Trader können verschiedene Punkte wählen."
   },
   {
    "q": "Welche Struktur bildet es?",
    "o": [
     "Nur Punkte, ohne Linien",
     "Eine einzige gerade Linie",
     "Einen Kreis",
     "Eine kanalartige Struktur mit Mittellinie"
    ],
    "e": "Das Werkzeug bildet eine kanalartige Struktur mit einer Mittellinie und zwei parallelen Außenlinien."
   }
  ]
 },
 "181": {
  "t": "Fibonacci-Zeitzonen",
  "s": "Wenn du die ZEIT nach vorn projizierst, nicht den Kurs",
  "cards": [
   {
    "t": "Was ist das Konzept der Fibonacci-Zeitzonen?",
    "b": "<p><strong style=\"color:#CC66FF\">Fibonacci-Zeitzonen</strong> wenden die klassischen Fibonacci-Verhältnisse NICHT auf den Kurs, sondern auf die ZEIT an — sie zeichnen senkrechte Linien nach der Fibonacci-Folge (1, 2, 3, 5, 8, 13 …), gezählt ab einem Startpunkt.</p>"
   },
   {
    "t": "Was nimmt diese Theorie an?",
    "b": "<p>Die Theorie besagt, dass bedeutende <strong style=\"color:#CC66FF\">Wendepunkte des Marktes gern</strong> auf diese Fibonacci-basierten Zeitpunkte fallen — sie versucht das TIMING vorherzusagen, nicht das Kursniveau.</p>"
   },
   {
    "t": "Warum ist dieses Werkzeug besonders spekulativ?",
    "b": "<p>Das Zeitzonen-Konzept ist <strong style=\"color:#CC66FF\">noch spekulativer als die anderen Fibonacci-Werkzeuge</strong> — weniger objektive Belege stützen es, und viele erfahrene Trader sind skeptisch, was seine Wirksamkeit angeht.</p>"
   },
   {
    "t": "Warum lohnt es sich trotzdem, es zu kennen?",
    "b": "<p>Auch wenn du es nicht aktiv nutzt, ist es nützlich <strong style=\"color:#CC66FF\">zu wissen, dass es das Konzept gibt</strong> — verweisen andere darauf, weißt du, was gemeint ist, und kannst selbst kritisch entscheiden, wie sehr du ihm traust.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf wendet die Theorie der Fibonacci-Zeitzonen die Fibonacci-Verhältnisse an?",
    "o": [
     "Nur auf das Volumen; auf keinen anderen Faktor lässt sich die Methode anwenden",
     "Auf Kursniveaus, wie beim klassischen Fibonacci in allen anderen Fällen",
     "Nur auf die Brokerprovision, nie auf eine andere Finanzkennzahl",
     "Auf die Zeit, mit senkrechten Linien ab einem Startpunkt"
    ],
    "e": "Fibonacci-Zeitzonen wenden die Fibonacci-Verhältnisse auf die Zeit an und zeichnen senkrechte Linien."
   },
   {
    "q": "Was nimmt die Theorie der Fibonacci-Zeitzonen an?",
    "o": [
     "Dass das Kursniveau nie zählt, in jeder Analyse nur die Zeit",
     "Dass das Volumen jeden Tag stets gleich ist, unabhängig von den Bedingungen",
     "Dass bedeutende Wendepunkte gern auf Fibonacci-basierte Zeitpunkte fallen",
     "Dass der Markt zu keiner Zeit je wendet, ausnahmslos"
    ],
    "e": "Die Theorie nimmt an, dass bedeutende Wendepunkte gern auf Fibonacci-basierte Zeitpunkte fallen."
   },
   {
    "q": "Warum gilt dieses Werkzeug als besonders spekulativ?",
    "o": [
     "Weil das Gesetz jedem die Nutzung dieser Methode vorschreibt",
     "Tut es nicht, es ist das verlässlichste aller Werkzeuge im Vergleich",
     "Weil es jedes Mal stets 100 % genau ist",
     "Weniger objektive Belege stützen es, und viele Trader sind skeptisch"
    ],
    "e": "Das Konzept der Fibonacci-Zeitzonen ist besonders spekulativ, mit wenig objektiven Belegen."
   },
   {
    "q": "Warum lohnt es sich, das Konzept zu kennen, auch wenn man es nicht aktiv nutzt?",
    "o": [
     "Es ist nützlich zu wissen, dass es existiert, um es zu beurteilen, wenn andere darauf verweisen",
     "Weil es die einzige funktionierende Timing-Methode ist, ohne Alternative",
     "Es lohnt sich gar nicht, es wäre völlig überflüssiges Wissen",
     "Weil jeder Trader verpflichtet ist, diese Methode aktiv zu nutzen"
    ],
    "e": "Es ist nützlich, das Konzept zu kennen, um sich ein eigenes Urteil zu bilden, wenn andere darauf verweisen."
   },
   {
    "q": "Worin unterscheiden sich Fibonacci-Zeitzonen grundlegend vom klassischen Fibonacci-Retracement?",
    "o": [
     "Zeitzonen gelten nur auf Wochencharts, nie auf anderen Zeitrahmen",
     "Retracement funktioniert nur bei Kryptowährungen, nie in anderen Anlageklassen",
     "Das eine konzentriert sich auf das Kursniveau, das andere auf die Zeit",
     "Sie unterscheiden sich gar nicht, sie sind in jeder Hinsicht gleich"
    ],
    "e": "Der Hauptunterschied: Das klassische Retracement konzentriert sich auf das Kursniveau, Zeitzonen auf die Zeit."
   }
  ]
 },
 "182": {
  "t": "Der Ichimoku-Kumo-Twist",
  "s": "Wenn die Wolke selbst eine Umkehr signalisiert",
  "cards": [
   {
    "t": "Was ist ein Kumo Twist?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Kumo Twist</strong> tritt im Ichimoku-System ein, wenn die beiden wolkenbildenden Linien (Senkou Span A und B) die Plätze TAUSCHEN — die Farbe der Wolke kippt.</p>"
   },
   {
    "t": "Was signalisiert er vorausschauend?",
    "b": "<p>Weil die Ichimoku-Wolke <strong style=\"color:#CC66FF\">nach vorn versetzt</strong> im Chart gezeichnet wird (sie „blickt“ in die Zukunft), kann ein bevorstehender Kumo Twist vorab signalisieren, dass sich die Marktstimmung ändern könnte, bis der Kurs dort ankommt.</p>"
   },
   {
    "t": "Warum ist dieser „vorausschauende“ Charakter interessant?",
    "b": "<p>Die meisten Indikatoren rechnen nur mit VERGANGENEN Daten und signalisieren im Nachhinein — die Ichimoku-Wolke <strong style=\"color:#CC66FF\">projiziert ungewöhnlicherweise</strong> auch ihren eigenen künftigen Zustand, was dieses Werkzeug einzigartig macht.</p>"
   },
   {
    "t": "Warum reicht ein Kumo Twist allein nicht für eine Entscheidung?",
    "b": "<p>Wie bei jedem vorausschauenden Werkzeug ist ein Kumo Twist nur <strong style=\"color:#CC66FF\">ein mögliches Signal</strong>, das man mit anderer Echtzeit-Bestätigung (z. B. tatsächlicher Kursbewegung, Volumen) kombinieren sollte, bevor man allein darauf entscheidet.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Kumo Twist?",
    "o": [
     "Eine monatliche Übersicht der vom Broker berechneten Gebühren",
     "Wenn der Kurs über die Wolke ausbricht",
     "Wenn der Kurs die Wolke von oben oder unten durchbricht",
     "Wenn die beiden wolkenbildenden Linien die Plätze tauschen und ihre Farbe kippt"
    ],
    "e": "Ein Kumo Twist tritt ein, wenn die beiden Wolkenlinien die Plätze tauschen und die Farbe der Wolke kippt."
   },
   {
    "q": "Was kann ein bevorstehender Kumo Twist vorab signalisieren?",
    "o": [
     "Stets eine sofortige, aktuelle Trendumkehr in der heutigen Sitzung",
     "Einen in jedem Fall garantierten Rückgang des Tagesvolumens",
     "Nichts, nur ein bedeutungsloser Zufall im Chart",
     "Dass sich die Marktstimmung ändern könnte, bis der Kurs dort ankommt"
    ],
    "e": "Weil die Wolke nach vorn versetzt ist, kann ein Kumo Twist eine künftige Stimmungsänderung signalisieren."
   },
   {
    "q": "Warum ist die Ichimoku-Wolke in dieser Hinsicht einzigartig?",
    "o": [
     "Ist sie nicht, jeder Indikator funktioniert stets genau gleich",
     "Die meisten Indikatoren rechnen mit der Vergangenheit; dieser zeigt auch seinen künftigen Zustand",
     "Weil sie nur mit künftigen Daten rechnet und die Vergangenheit ganz ignoriert",
     "Weil Ichimoku in keiner Berechnung je vergangene Daten nutzt"
    ],
    "e": "Die meisten Indikatoren rechnen nur mit der Vergangenheit, die Ichimoku-Wolke zeigt auch ihren eigenen künftigen Zustand."
   },
   {
    "q": "Warum reicht ein Kumo Twist allein nicht für eine Entscheidung?",
    "o": [
     "Weil ein Kumo Twist dem Trader nie nützliche Information gibt",
     "Er reicht, für die Entscheidung braucht es nichts weiter",
     "Er ist nur ein mögliches Signal; auch Echtzeit-Bestätigung ist nötig",
     "Weil ein Kumo Twist stets eine garantierte, sofortige Umkehr bedeutet"
    ],
    "e": "Ein Kumo Twist ist nur ein mögliches Signal, das man mit anderer Echtzeit-Bestätigung kombinieren sollte."
   },
   {
    "q": "Welche zwei Linien verursachen durch ihren Platztausch einen Kumo Twist?",
    "o": [
     "Das obere und untere Bollinger-Band, die einander kreuzen",
     "Die Tenkan-sen- und Kijun-sen-Linien, die einander kreuzen",
     "Die Linien Senkou Span A und Senkou Span B",
     "Nur die eigenständige Bewegung der Chikou Span im Chart"
    ],
    "e": "Ein Kumo Twist entsteht, wenn die wolkenbildenden Linien Senkou Span A und B die Plätze tauschen."
   }
  ]
 },
 "183": {
  "t": "Zeichen der Trenderschöpfung — eine Zusammenfassung",
  "s": "Wenn mehrere früher gelernte Signale gemeinsam warnen",
  "cards": [
   {
    "t": "Warum ist diese Synthese-Lektion nützlich?",
    "b": "<p>Bisher hast du viele Signale GETRENNT kennengelernt (fallendes Volumen, Divergenz, Ablehnungsdochte, Klimax) — diese Lektion <strong style=\"color:#CC66FF\">führt sie zusammen</strong>, damit du siehst, wie sie einander beim Erkennen der Trenderschöpfung bestätigen.</p>"
   },
   {
    "t": "Signal 1: fallendes Volumen bei weiterlaufendem Trend",
    "b": "<p>Läuft ein Trend weiter, aber <strong style=\"color:#CC66FF\">das Volumen fällt allmählich</strong>, kann das auf schwächer werdende Überzeugung dahinter hindeuten (die früher gelernte Volumenanalyse).</p>"
   },
   {
    "t": "Signal 2: Divergenz bei Indikatoren",
    "b": "<p>Macht der Kurs ein neues Hoch/Tief, aber <strong style=\"color:#CC66FF\">RSI, MACD oder MFI folgen nicht</strong> (Divergenz), kann auch das nachlassendes Momentum signalisieren.</p>"
   },
   {
    "t": "Signale 3–4: Ablehnungsdochte und Klimax",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">langer Ablehnungsdocht oder ein Volumenklimax</strong> am Ende eines Trends kann den Erschöpfungsverdacht weiter stärken — je MEHR solcher Signale zusammentreffen, desto verlässlicher das Signal (Konfluenz).</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum ist diese Synthese-Lektion nach dem Gelernten nützlich?",
    "o": [
     "Weil sie nur theoretisch ist, ohne jeden praktischen Nutzen im Trading",
     "Sie führt früher gelernte Signale zusammen und zeigt, wie sie einander bestätigen",
     "Weil sie alle vorigen Lektionen außer Kraft setzt und deren Inhalt entwertet",
     "Weil sie nur völlig neue, bisher ungesehene Begriffe einführt"
    ],
    "e": "Diese Lektion führt früher gelernte Signale zusammen und zeigt, wie sie einander bestätigen."
   },
   {
    "q": "Welches Erschöpfungssignal ist fallendes Volumen, während der Kurs noch in die ursprüngliche Richtung läuft?",
    "o": [
     "Keines, Volumen ist in der Trendanalyse nie ein relevanter Faktor",
     "Stets eine sofortige Fortsetzung des Trends, mit Sicherheit",
     "Immer weniger Teilnehmer stützen den Trend; die Überzeugung schwindet",
     "Eine wachsende Überzeugung in Trendrichtung"
    ],
    "e": "Fallendes Volumen bei weiterlaufendem Trend kann auf schwächer werdende Überzeugung dahinter hindeuten."
   },
   {
    "q": "Bei welchen Indikatoren können wir als Erschöpfungszeichen nach Divergenz suchen?",
    "o": [
     "Nur bei den Marktöffnungszeiten, keine anderen Daten sind beachtenswert",
     "Nur bei der Brokerprovision, keine andere Finanzkennzahl lohnt die Prüfung",
     "Nur beim täglichen Eröffnungskurs, kein anderer Indikator lohnt die Prüfung",
     "RSI, MACD oder MFI"
    ],
    "e": "Als Zeichen der Trenderschöpfung sucht man nach Divergenz bei RSI, MACD oder MFI."
   },
   {
    "q": "Welche zwei früher gelernten Phänomene können den Erschöpfungsverdacht weiter stärken?",
    "o": [
     "Nur die Arten von Marktteilnehmern, sonst nichts Prüfenswertes",
     "Ablehnungsdochte und Volumenklimax",
     "Nur der tägliche Wirtschaftskalender, kein anderer Faktor ist hier relevant",
     "Nur die Gebührenstruktur des Brokers, nichts anderes beeinflusst die Erschöpfung"
    ],
    "e": "Ein langer Ablehnungsdocht oder ein Volumenklimax kann den Erschöpfungsverdacht weiter stärken."
   },
   {
    "q": "Welches Prinzip verbindet diese Signale für ein verlässlicheres Erkennen?",
    "o": [
     "Die Signale widersprechen einander stets und bestätigen sich nie",
     "Je mehr Signale zusammentreffen, desto verlässlicher das Erschöpfungssignal",
     "Nur das jüngste Signal zählt, die übrigen sind völlig irrelevant",
     "Ein Signal genügt, die übrigen wären völlig redundant"
    ],
    "e": "Das Prinzip ist Konfluenz: Je mehr Signale zusammentreffen, desto verlässlicher das Erschöpfungssignal."
   }
  ]
 },
 "184": {
  "t": "Kerzenmuster nach Verlässlichkeit ordnen",
  "s": "Nicht jedes Muster ist gleich — welche verdienen mehr Aufmerksamkeit?",
  "cards": [
   {
    "t": "Warum ist nicht jedes Kerzenmuster gleich verlässlich?",
    "b": "<p>Die vielen früher gelernten Kerzenmuster (Doji, Engulfing, Hammer, Harami, Marubozu usw.) geben <strong style=\"color:#CC66FF\">unterschiedlich starke Signale</strong> — manche sind für sich stark genug, andere nur als ergänzende Bestätigung nützlich.</p>"
   },
   {
    "t": "Muster mit typischerweise stärkeren Signalen",
    "b": "<p>Die Muster <strong style=\"color:#CC66FF\">Engulfing, Three White Soldiers/Black Crows und Kicker</strong> geben typischerweise stärkere, für sich beachtenswerte Signale, weil sie aus klaren, großkörperigen Kerzen bestehen.</p>"
   },
   {
    "t": "Muster mit typischerweise schwächeren, ergänzenden Signalen",
    "b": "<p><strong style=\"color:#CC66FF\">Doji und Harami</strong> gelten für sich als schwächere Signale — sie zeigen eher Unentschlossenheit als Richtung und brauchen Bestätigung (die nächste Kerze, Volumen), bevor man sie ernst nimmt.</p>"
   },
   {
    "t": "Warum zählt der Kontext dennoch mehr als die Rangfolge?",
    "b": "<p>Auch wenn es eine Art „Stärkerangfolge“ gibt, <strong style=\"color:#CC66FF\">kann der Kontext (wo im Trend es erscheint, wie das Volumen ist) sie stets übertrumpfen</strong> — ein „schwächeres“ Muster in starkem Kontext kann verlässlicher sein als ein „stärkeres“ in schwachem.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum ist nicht jedes Kerzenmuster gleich verlässlich?",
    "o": [
     "Weil Kerzenmuster in keiner Handelssituation verlässlich sind",
     "Sie geben unterschiedlich starke Signale; manche sind für sich stark, manche nicht",
     "Jedes gibt in jedem Fall genau gleich starke Signale",
     "Weil nur ein Muster wirklich existiert, die anderen sind theoretische Konstrukte"
    ],
    "e": "Verschiedene Kerzenmuster geben unterschiedlich starke Signale; manche sind für sich stark, manche ergänzend."
   },
   {
    "q": "Welche Muster geben typischerweise stärkere, für sich beachtenswerte Signale?",
    "o": [
     "Kein Muster gibt allein ein starkes Signal; alles braucht stets Bestätigung",
     "Engulfing, Three White Soldiers/Black Crows, Kicker",
     "Nur der Marubozu allein, kein anderes Muster gibt je allein ein starkes Signal",
     "Doji und Harami, die beide für sich schwache, unentschlossene Signale geben"
    ],
    "e": "Engulfing, Three White Soldiers/Black Crows und Kicker geben typischerweise stärkere Signale."
   },
   {
    "q": "Welche Muster gelten typischerweise als schwächere Signale?",
    "o": [
     "Marubozu, stets das stärkste Signal aller Muster",
     "Three White Soldiers, das für sich stets ein starkes, klares Signal gibt",
     "Engulfing und Kicker, beides starke, für sich ausreichende Signale",
     "Doji und Harami"
    ],
    "e": "Doji und Harami gelten für sich als schwächere Signale, weil sie Unentschlossenheit zeigen."
   },
   {
    "q": "Warum zählt der Kontext mehr als die bloße Stärkerangfolge?",
    "o": [
     "Der Kontext kann die Rangfolge übertrumpfen; ein schwächeres Muster in gutem Kontext kann verlässlicher sein",
     "Weil jedes Muster unabhängig von der Trendlage stets gleich stark ist",
     "Weil das Umfeld einer Kerze stets irrelevant ist",
     "Tut er nicht, nur die Rangfolge zählt je, ausnahmslos"
    ],
    "e": "Der Kontext kann die allgemeine Stärkerangfolge übertrumpfen; ein schwächeres Muster kann in gutem Kontext verlässlicher sein."
   },
   {
    "q": "Was brauchen schwächere Muster wie der Doji typischerweise?",
    "o": [
     "Nur die Zustimmung des Brokers, sonst keinerlei Bestätigung",
     "Bestätigung, bevor wir sie bei einer Handelsentscheidung ernst nehmen",
     "Stets einen sofortigen Einstieg mit vollem Einsatz ohne Überlegung",
     "Gar keine zusätzliche Bestätigung, sie reichen in jedem Fall für sich"
    ],
    "e": "Schwächere Muster wie der Doji brauchen Bestätigung, bevor wir ihr Signal ernst nehmen."
   }
  ]
 }
});

// ---- Teil 6: Lektionen 191–229 ----
Object.assign(window.LESSONS_DE, {
 "191": {
  "t": "Das Rechteck-Muster",
  "s": "Die klassische Konsolidierung zwischen zwei waagerechten Linien",
  "cards": [
   {
    "t": "Was ist das Rechteck-Muster?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Rechteck</strong> (Rectangle) ist ein Konsolidierungsmuster, bei dem der Kurs zwischen zwei PARALLELEN, WAAGERECHTEN Linien (oberer Widerstand und untere Unterstützung) hin- und herpendelt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"70.0\" y1=\"12.0\" x2=\"70.0\" y2=\"110.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"38.8\" width=\"16\" height=\"62.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"110.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"38.8\" width=\"16\" height=\"53.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"20.9\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"56.6\" width=\"16\" height=\"35.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"110.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"56.6\" width=\"16\" height=\"26.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"20.9\" x2=\"198.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"65.5\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"12.0\" x2=\"230.0\" y2=\"110.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"65.5\" width=\"16\" height=\"8.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rechteck: Seitwärtsbewegung zwischen waagerechtem oberem Widerstand und unterer Unterstützung</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom früher gelernten Kanal?",
    "b": "<p>Während ein klassischer <strong style=\"color:#CC66FF\">Kanal</strong> auch geneigt sein kann (auf-/abwärts), besteht das Rechteck ausdrücklich aus WAAGERECHTEN Linien — also einer rein seitwärts gerichteten, richtungslosen Konsolidierung.</p>"
   },
   {
    "t": "Wie handeln Trader innerhalb eines Rechtecks?",
    "b": "<p>Wie beim Kanalhandel <strong style=\"color:#CC66FF\">kaufen viele an der unteren Linie und verkaufen/shorten an der oberen</strong> — solange das Rechteck gültig bleibt, ergibt das ein berechenbares, wiederkehrendes Muster.</p>"
   },
   {
    "t": "Was kann ein Ausbruch aus dem Rechteck signalisieren?",
    "b": "<p>Ein überzeugender <strong style=\"color:#CC66FF\">Ausbruch (in beide Richtungen)</strong> aus einem Rechteck kann oft den Beginn einer bedeutenden, anhaltenden Bewegung signalisieren — je länger die Konsolidierung dauerte, desto größer kann die Bewegung danach sein.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Rechteck-Muster?",
    "o": [
     "Zwei geneigte, sich schneidende Linien, die nie parallel bleiben",
     "Nur eine waagerechte Linie, ohne weiteres Element im Muster",
     "Ein ununterbrochen steigender Trend, der nirgends pausiert",
     "Seitwärtsbewegung zwischen zwei parallelen, waagerechten Linien"
    ],
    "e": "Das Rechteck ist ein Konsolidierungsmuster, bei dem sich der Kurs zwischen zwei parallelen, waagerechten Linien bewegt."
   },
   {
    "q": "Worin unterscheidet sich das Rechteck von einem klassischen Kanal?",
    "o": [
     "Kein wesentlicher Unterschied, beide sind genau gleich",
     "Ein Rechteck ist stets größer als ein Kanal",
     "Ein Kanal enthält in keinem Fall waagerechte Linien",
     "Ein Kanal kann geneigt sein; ein Rechteck besteht ausdrücklich aus waagerechten Linien"
    ],
    "e": "Ein Kanal kann auch geneigt sein, während ein Rechteck ausdrücklich aus waagerechten Linien besteht."
   },
   {
    "q": "Wie handeln Trader typischerweise innerhalb eines Rechtecks?",
    "o": [
     "Sie warten stets auf den Ausbruch und handeln nie darin",
     "Unten in der Box kaufen, oben verkaufen oder shorten",
     "Innerhalb eines Rechtecks wird nie gehandelt, nur der Ausbruch abgewartet",
     "Sie steigen stets nur in der Mitte des Rechtecks ein, nie anderswo"
    ],
    "e": "Viele Trader kaufen an der unteren Linie und verkaufen oder shorten an der oberen."
   },
   {
    "q": "Was kann ein Ausbruch nach einem lang andauernden Rechteck signalisieren?",
    "o": [
     "Eine bedeutende, anhaltende Bewegung — je länger die Konsolidierung, desto größer",
     "Nichts, ein Ausbruch sagt nie etwas über künftige Bewegung",
     "In jedem Fall stets eine schwache, unbedeutende Bewegung",
     "Stets eine sofortige Rückkehr ins Rechteck, ausnahmslos"
    ],
    "e": "Ein Ausbruch nach einem langen Rechteck kann eine bedeutende, anhaltende Bewegung signalisieren."
   }
  ]
 },
 "192": {
  "t": "Die ATR-Trailing-Stop-Technik",
  "s": "Ein praktischer, volatilitätsangepasster dynamischer Stop",
  "cards": [
   {
    "t": "Wie verbindet sich die ATR mit dem Trailing-Stop-Konzept?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">ATR-Trailing-Stop</strong> ist eine praktische Technik, bei der der Stop-Loss-Abstand nicht als fester Dollarbetrag oder Prozentsatz, sondern als <strong style=\"color:#CC66FF\">Vielfaches der ATR (Average True Range)</strong> festgelegt wird (z. B. 2× ATR).</p>"
   },
   {
    "t": "Warum ist er besser als ein Trailing Stop mit festem Abstand?",
    "b": "<p>Ein Trailing Stop mit festem Abstand <strong style=\"color:#CC66FF\">passt sich den Marktbedingungen nicht an</strong> — im volatilen Markt ist er vielleicht zu eng (früh ausgestoppt), im ruhigen zu weit (zu viel Gewinn zurückgegeben). Der ATR-basierte Stop passt sich automatisch an.</p>"
   },
   {
    "t": "Wie bewegt sich der ATR-Trailing-Stop in der Praxis?",
    "b": "<p>Bewegt sich der Kurs <strong style=\"color:#CC66FF\">zu deinen Gunsten</strong>, folgt der Stop und bleibt stets ein ATR-Vielfaches vom aktuellen Kurs entfernt — steigt die Volatilität inzwischen, rückt der Stop automatisch weiter weg.</p>"
   },
   {
    "t": "Welchen ATR-Multiplikator sollte man wählen?",
    "b": "<p>Es gibt keinen einzig „richtigen“ Multiplikator — <strong style=\"color:#CC66FF\">2–3× ATR</strong> ist ein gängiger Ausgangspunkt, aber stimme ihn per Backtesting auf deine Strategie, deinen Wert und deine Risikotoleranz ab.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Kern des ATR-Trailing-Stops?",
    "o": [
     "Der Stop bewegt sich nie, wie auch immer sich der Kurs entwickelt",
     "Der Stop-Abstand wird als Vielfaches der ATR festgelegt",
     "Der Stop schließt stets sofort, im Moment der Eröffnung",
     "Der Stop-Abstand wird stets als fester Dollarbetrag festgelegt"
    ],
    "e": "Der ATR-Trailing-Stop legt den Stop-Loss-Abstand als Vielfaches der ATR (Volatilität) fest."
   },
   {
    "q": "Warum ist ein ATR-basierter Trailing Stop besser als einer mit festem Abstand?",
    "o": [
     "Ist er nicht, ein fester Abstand ist stets genauso wirksam",
     "Er passt sich automatisch der Marktvolatilität an",
     "Weil ein Stop mit festem Abstand in keiner Marktlage funktioniert",
     "Weil ein ATR-basierter Stop stets billiger ist als ein fester Abstand"
    ],
    "e": "Der ATR-basierte Stop passt sich automatisch der Marktvolatilität an."
   },
   {
    "q": "Wie bewegt sich der ATR-Trailing-Stop in der Praxis?",
    "o": [
     "Er kehrt jeden Tag stets zum Anfangsniveau zurück, unabhängig vom Markt",
     "Er bewegt sich nie; einmal gesetzt bleibt er den ganzen Trade fest",
     "Er ändert sich nur zufällig, ohne Muster oder Logik",
     "Er bewegt sich mit dem Kurs und bleibt stets das aktuelle ATR-Vielfache entfernt"
    ],
    "e": "Der ATR-Trailing-Stop bewegt sich mit dem Kurs und bleibt das aktuelle ATR-Vielfache entfernt."
   },
   {
    "q": "Welcher ATR-Multiplikator ist ein gängiger Ausgangspunkt?",
    "o": [
     "0,1× ATR, was einen extrem engen Stop-Abstand ergibt",
     "2–3× ATR",
     "100× ATR, was praktisch einen extrem weiten Abstand ergibt",
     "Kein Multiplikator, nur der rohe ATR-Wert ohne Anpassung"
    ],
    "e": "2–3× ATR ist ein gängiger Ausgangspunkt für einen ATR-Trailing-Stop."
   },
   {
    "q": "Wie findest du den zu deiner Strategie passenden ATR-Multiplikator?",
    "o": [
     "Zufällig eine Zahl wählen, ganz ohne Analyse",
     "Per Backtesting, abgestimmt auf deinen Wert und deine Risikotoleranz",
     "Stets den höchstmöglichen Multiplikator wählen, ohne Risiko",
     "Der Standardmultiplikator darf in keinem Fall geändert werden"
    ],
    "e": "Den passenden Multiplikator per Backtesting finden, abgestimmt auf deinen Wert."
   }
  ]
 },
 "193": {
  "t": "Value Area und Point of Control im Detail",
  "s": "Die zwei wichtigsten Bezugspunkte des Volumenprofils",
  "cards": [
   {
    "t": "Was ist die Value Area?",
    "b": "<p>Innerhalb des früher gelernten Volumenprofils ist die <strong style=\"color:#CC66FF\">Value Area</strong> die Zone, in der sich etwa 70 % des Handelsvolumens konzentrierten — der „akzeptierte“, am aktivsten gehandelte Bereich des Kurses.</p>"
   },
   {
    "t": "Value Area High (VAH) und Value Area Low (VAL)",
    "b": "<p>Die Obergrenze der Value Area ist das <strong style=\"color:#CC66FF\">VAH (Value Area High)</strong>, die Untergrenze das <strong style=\"color:#CC66FF\">VAL (Value Area Low)</strong> — sie wirken oft als wichtige Intraday-Unterstützungs-/Widerstandsniveaus.</p>"
   },
   {
    "t": "Wie nutzt man VAH/VAL-Niveaus zum Handeln?",
    "b": "<p>Eröffnet der Kurs ÜBER der Value Area, beobachten viele, ob er <strong style=\"color:#CC66FF\">zum VAH zurückkommt</strong> (als Unterstützung) — eröffnet er DARUNTER, achten sie auf eine Rückkehr zum VAL (als Widerstand).</p>"
   },
   {
    "t": "Warum zählt daneben der POC (Point of Control)?",
    "b": "<p>Der früher gelernte <strong style=\"color:#CC66FF\">POC</strong> (das einzelne Kursniveau mit dem höchsten Volumen) liegt in oder nahe der „Mitte“ der Value Area — eine Rückkehr Richtung POC ist intraday einer der stärksten, meistbeachteten Magneteffekte.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Value Area?",
    "o": [
     "Der Durchschnitt aus Tageshoch und -tief, ohne weitere Daten",
     "Das vom Broker festgelegte offizielle Handelsband, das stets fest ist",
     "Die Zone, in der sich etwa 70 % des Volumens konzentrierten",
     "Eine feste, für jeden Wert gültige Bandbreite, unveränderlich groß"
    ],
    "e": "Die Value Area ist die Zone im Volumenprofil, in der sich etwa 70 % des Volumens konzentrierten."
   },
   {
    "q": "Was markiert das VAH (Value Area High)?",
    "o": [
     "Die Untergrenze der Value Area, ohne andere Funktion",
     "Die häufigste Tradegröße, die zu einer anderen Kennzahl gehört",
     "Die Obergrenze der Value Area",
     "Den täglichen Eröffnungskurs, andere Daten markiert es nicht"
    ],
    "e": "Das VAH markiert die Obergrenze der Value Area, die oft als wichtiger Intraday-Widerstand wirkt."
   },
   {
    "q": "Was markiert das VAL (Value Area Low)?",
    "o": [
     "Die Mindesteinsatzgröße des Brokers, die zu einem anderen Thema gehört",
     "Den Tagesschluss, andere Daten markiert diese Kennzahl nicht",
     "Die Untergrenze der Value Area",
     "Die Obergrenze der Value Area, was eigentlich die Rolle des VAH ist"
    ],
    "e": "Das VAL markiert die Untergrenze der Value Area, die oft als wichtige Intraday-Unterstützung wirkt."
   },
   {
    "q": "Worauf achten viele, wenn der Kurs über der Value Area eröffnet?",
    "o": [
     "Auf die Provisionsänderung des Brokers an dem Tag, ein fremdes Thema",
     "Nur auf den Schluss; sonst ist in dieser Lage nichts beachtenswert",
     "Ob er zum VAL zurückkehrt, was mit der Obergrenze weniger zu tun hat",
     "Ob er zum VAH zurückkehrt, als Unterstützung"
    ],
    "e": "Eröffnet der Kurs über der Value Area, achten viele darauf, ob er zum VAH zurückkehrt, das dann als Unterstützung wirken kann."
   },
   {
    "q": "Wo liegt der POC typischerweise innerhalb der Value Area?",
    "o": [
     "Stets ganz am Rand der Value Area, außerhalb, nie anderswo",
     "Nur am tiefsten Kurs des Tages, nie in anderer Lage",
     "In der vorbörslichen Sitzung, die zu einem anderen Zeitraum gehört",
     "In oder nahe der Mitte der Value Area"
    ],
    "e": "Der POC liegt typischerweise in oder nahe der Mitte der Value Area."
   }
  ]
 },
 "194": {
  "t": "Das Bump-and-Run-Muster",
  "s": "Ein weniger bekanntes, aber beachtenswertes Umkehrmuster",
  "cards": [
   {
    "t": "Was ist das Bump-and-Run-Reversal?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Bump-and-Run-Reversal</strong> ist ein dreiphasiges Muster: eine „Anlaufphase“ (normaler Trend), eine „Bump-Phase“ (übermäßig beschleunigter, spekulativer Anstieg/Fall), dann eine „Run-Phase“ (scharfe Umkehr und schneller Fall/Anstieg).</p>"
   },
   {
    "t": "Warum ist es gefährlich, die „Bump“-Phase nicht zu erkennen?",
    "b": "<p>In der Bump-Phase bewegt sich der Kurs mit <strong style=\"color:#CC66FF\">nicht haltbarem Tempo</strong> — hältst du sie für einen „starken Trend“ und setzt auf weiteres Momentum, gerätst du leicht nahe dem Hoch/Tief in die Falle, bevor die Run-Phase beginnt.</p>"
   },
   {
    "t": "Wie erkennt man die Bump-Phase?",
    "b": "<p>Die Bump-Phase zeigt sich typischerweise durch <strong style=\"color:#CC66FF\">einen immer größeren Abstand zur normalen Trendlinie</strong> — die Steigung des Kurses wird gegenüber dem früheren, „normalen“ Trend sichtbar, auffällig steiler.</p>"
   },
   {
    "t": "Warum ähnelt sie den früher gelernten parabolischen Bewegungen?",
    "b": "<p>Das Konzept der Bump-Phase ist <strong style=\"color:#CC66FF\">eng verwandt</strong> mit den früher gelernten parabolischen, FOMO-getriebenen Bewegungen — beide beschreiben das Muster einer nicht haltbaren Beschleunigung, gefolgt von einer scharfen Korrektur.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht das Bump-and-Run-Reversal-Muster?",
    "o": [
     "Aus nur einer Phase, ohne getrennte Abschnitte im Muster",
     "Aus einer Anlaufphase, einer „Bump“-Phase, dann einer „Run“-Phase",
     "Aus fünf gleich langen Abschnitten, alle gleich wichtig",
     "Aus zwei identischen Phasen, beide gleich lang"
    ],
    "e": "Das Bump-and-Run-Reversal hat drei Phasen: Anlauf, Bump, dann Run."
   },
   {
    "q": "Warum ist es gefährlich, die „Bump“-Phase für einen starken Trend zu halten?",
    "o": [
     "Ist es nicht, in solch einer Lage ist es stets sicher, dem Trend zu folgen",
     "Weil die Bump-Phase stets für immer ohne Halt weiterläuft",
     "Man gerät leicht nahe dem Hoch/Tief in die Falle, bevor die Run-Phase beginnt",
     "Weil die Bump-Phase in der echten Marktpraxis nie vorkommt"
    ],
    "e": "Hältst du die Bump-Phase für einen starken Trend, gerätst du leicht nahe dem Hoch in die Falle."
   },
   {
    "q": "Wie erkennt man die Bump-Phase typischerweise?",
    "o": [
     "Nur an fallendem Volumen; an keinem anderen Zeichen ist das Muster erkennbar",
     "An einem immer größeren Abstand zur normalen Trendlinie, mit auffälliger Steigung",
     "An einer sich stets verlangsamenden, abflachenden Bewegung, die einen schwächelnden Trend signalisiert",
     "Sie lässt sich nie vorab erkennen; sie kommt stets völlig unerwartet"
    ],
    "e": "Die Bump-Phase zeigt sich typischerweise durch einen immer größeren Abstand zur normalen Trendlinie."
   },
   {
    "q": "Mit welchem früher gelernten Phänomen ist die Bump-Phase eng verwandt?",
    "o": [
     "Mit der langsamen Akkumulationsphase",
     "Mit dem Ausführungsmodell des Brokers, das ein ganz anderes Thema betrifft",
     "Mit parabolischen, FOMO-getriebenen Bewegungen",
     "Mit der langsamen, schrittweisen Phase stiller Akkumulation"
    ],
    "e": "Die Bump-Phase ist eng mit den früher gelernten parabolischen, FOMO-getriebenen Bewegungen verwandt."
   },
   {
    "q": "Was kennzeichnet die „Run“-Phase im Bump-and-Run-Reversal?",
    "o": [
     "Eine langsame, schrittweise Fortsetzung in die ursprüngliche Richtung, ohne Halt",
     "Das vollständige Ende des Trends ohne Bewegung, also Stillstand",
     "Eine scharfe, schnelle Umkehr und ein Fall/Anstieg",
     "Ein schrittweiser, langsamer Volumenrückgang, der ein anderes Phänomen betrifft"
    ],
    "e": "Die Run-Phase bedeutet eine scharfe, schnelle Umkehr und einen Fall nach der nicht haltbaren Bump-Phase."
   }
  ]
 },
 "201": {
  "t": "Doji-Varianten",
  "s": "Long-Legged, Dragonfly und Gravestone — nicht jeder Doji ist gleich",
  "cards": [
   {
    "t": "Was ist ein Long-Legged Doji?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Long-Legged Doji</strong> ist ein Doji mit EXTREM LANGEN Dochten in beide Richtungen — er signalisiert extreme Unentschlossenheit und Volatilität: Käufer und Verkäufer drückten beide stark, aber keiner gewann einen dauerhaften Vorteil.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"66.8\" width=\"16\" height=\"3.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Long-Legged Doji: extrem lange Dochte in beide Richtungen</p>"
   },
   {
    "t": "Was ist ein Dragonfly Doji?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Dragonfly Doji</strong> (Libellen-Doji) hat einen langen UNTEREN Docht, aber praktisch keinen oberen — der Kurs fiel tief und erholte sich dann kräftig bis nahe Eröffnung/Schluss, am Ende eines Abwärtstrends als bullisches Signal lesbar.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"17.5\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Dragonfly Doji: langer unterer Docht, kein oberer Docht</p>"
   },
   {
    "t": "Was ist ein Gravestone Doji?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Gravestone Doji</strong> (Grabstein-Doji) ist sein Spiegelbild: ein langer OBERER Docht ohne unteren — der Kurs stieg hoch und fiel dann bis nahe Eröffnung/Schluss zurück, am Ende eines Aufwärtstrends ein bärisches Signal.</p>"
   },
   {
    "t": "Warum sollte man sie vom einfachen Doji unterscheiden?",
    "b": "<p>Während ein „einfacher“ Doji <strong style=\"color:#CC66FF\">symmetrische Unentschlossenheit</strong> signalisiert, geben die Varianten Dragonfly und Gravestone ein spezifischeres, RICHTUNGSWEISENDES Signal — es lohnt sich, sie an der Lage des Dochts unterscheiden zu lernen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet einen Long-Legged Doji?",
    "o": [
     "Er hat gar keine Dochte, nur der Körper ist sichtbar",
     "Nur einen oberen Docht, keinen unteren, was eine asymmetrische Form ergibt",
     "Extrem lange Dochte in beide Richtungen",
     "Nur einen unteren Docht, keinen oberen, ebenfalls eine asymmetrische Form"
    ],
    "e": "Ein Long-Legged Doji hat extrem lange Dochte in beide Richtungen und signalisiert extreme Unentschlossenheit."
   },
   {
    "q": "Was signalisiert ein Dragonfly Doji am Ende eines Abwärtstrends?",
    "o": [
     "Stets einen sofortigen, extremen Fall, der die Trendfortsetzung garantiert",
     "Die Fortsetzung des Falls mit neuen Tiefs nach dem Doji",
     "Eine bullische Umkehr, da der Kurs tief fiel und sich dann kräftig erholte",
     "Bärische Fortsetzung, die Abwärtsbewegung läuft also weiter"
    ],
    "e": "Ein Dragonfly Doji am Ende eines Abwärtstrends kann eine bullische Umkehr signalisieren, da sich der Kurs kräftig erholte."
   },
   {
    "q": "Was kennzeichnet einen Gravestone Doji?",
    "o": [
     "Einen langen unteren Docht ohne oberen, ähnlich dem Dragonfly",
     "Er hat weder Körper noch Docht, nur einen Punkt im Chart",
     "Einen langen oberen Docht ohne unteren Docht",
     "Gleich lange Dochte auf beiden Seiten, eine symmetrische Form"
    ],
    "e": "Ein Gravestone Doji hat einen langen oberen Docht und keinen unteren, als bärisches Signal."
   },
   {
    "q": "Warum Dragonfly/Gravestone Doji vom einfachen Doji unterscheiden?",
    "o": [
     "Dragonfly/Gravestone geben ein spezifischeres, richtungsweisendes Signal",
     "Weil im Trading nur Dragonfly und Gravestone wirklich existieren",
     "Weil der einfache Doji in der echten Marktpraxis nie vorkommt",
     "Es ist egal, sie bedeuten in jedem Fall alle dasselbe"
    ],
    "e": "Dragonfly/Gravestone geben ein spezifischeres, richtungsweisendes Signal als der symmetrische einfache Doji."
   },
   {
    "q": "Sieh dir diese Kerze an: langer unterer Docht, kein oberer — welches Muster ist es?",
    "o": [
     "Long-Legged Doji, der auf beiden Seiten lange Dochte hat",
     "Dragonfly Doji",
     "Kein Doji-Muster, sondern eine völlig andere Kerzenformation",
     "Gravestone Doji, bei dem es vor allem um den oberen Docht geht"
    ],
    "e": "Ein langer unterer Docht ohne oberen ist das Kennzeichen des Dragonfly Doji, eines bullischen Signals."
   }
  ]
 },
 "202": {
  "t": "Der Fibonacci-Fächer",
  "s": "Geneigte Linien auf Basis von Fibonacci-Verhältnissen",
  "cards": [
   {
    "t": "Was ist der Fibonacci-Fächer?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Fibonacci-Fächer</strong> (Fibonacci Fan) ist ein weniger bekanntes Fibonacci-Werkzeug, das auf Basis eines bedeutenden Hochs/Tiefs und einer Trendlinie GENEIGTE Linien nach Fibonacci-Verhältnissen zeichnet und so eine Fächerform bildet.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom klassischen Retracement?",
    "b": "<p>Während das klassische Fibonacci-Retracement <strong style=\"color:#CC66FF\">waagerechte Niveaus</strong> liefert, zeichnet der Fibonacci-Fächer GENEIGTE Linien in Trendrichtung — was theoretisch besser zu einem schrägen Trend passen kann.</p>"
   },
   {
    "t": "Warum ist dieses Werkzeug weniger beliebt?",
    "b": "<p>Der Fibonacci-Fächer ist <strong style=\"color:#CC66FF\">weniger verbreitet und weniger getestet</strong> als das klassische Retracement oder die Extension — viele Trader sind bei seiner Wirksamkeit skeptisch, teils weil er weniger bekannt ist.</p>"
   },
   {
    "t": "Warum lohnt es sich trotzdem, ihn zu kennen?",
    "b": "<p>Wie bei den Fibonacci-Zeitzonen ist es nützlich <strong style=\"color:#CC66FF\">zu wissen, dass es ihn gibt</strong> — begegnet er dir in einer Analyse, verstehst du ihn; im eigenen Trading solltest du ihn aber gründlich testen, bevor du ihm vertraust.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Fibonacci-Fächer?",
    "o": [
     "Ein technischer Indikator zur Volumenmessung, ohne andere Funktion",
     "Ein Fibonacci-Werkzeug, das aus Hoch/Tief und Trendlinie geneigte Linien zeichnet",
     "Die Bezeichnung der Brokerprovision, die zu einem anderen Thema gehört",
     "Ein Kühlgerät im Server, das den Plattformbetrieb unterstützt"
    ],
    "e": "Der Fibonacci-Fächer zeichnet geneigte Linien auf Basis eines Hochs/Tiefs und einer Trendlinie."
   },
   {
    "q": "Worin unterscheidet sich der Fibonacci-Fächer vom klassischen Retracement?",
    "o": [
     "Der Fächer ist in jedem Fall stets genauer als das Retracement",
     "Das Retracement funktioniert nur bei Kryptowährungen, nie bei anderen Werten",
     "Kein nennenswerter Unterschied, beide Werkzeuge sind praktisch identisch",
     "Das Retracement zeichnet waagerechte Niveaus, der Fächer geneigte Linien"
    ],
    "e": "Das Retracement zeichnet waagerechte Niveaus, der Fächer geneigte, trendfolgende Linien."
   },
   {
    "q": "Warum ist der Fibonacci-Fächer weniger beliebt als andere Fibonacci-Werkzeuge?",
    "o": [
     "Er ist für jeden Trader beliebter als jedes andere Fibonacci-Werkzeug",
     "Weil das Gesetz seine Nutzung in jeder Rechtsordnung gleich beschränkt",
     "Weil er nur auf kostenpflichtigen Plattformen verfügbar ist, nirgends sonst",
     "Er ist weniger verbreitet und getestet, und viele Trader sind skeptisch"
    ],
    "e": "Der Fibonacci-Fächer ist weniger verbreitet und getestet, daher sind viele Trader skeptisch."
   },
   {
    "q": "Warum lohnt es sich, das Konzept des Fibonacci-Fächers zu kennen, auch wenn man ihn nicht aktiv nutzt?",
    "o": [
     "Weil jeder Trader ausnahmslos verpflichtet ist, ihn aktiv zu nutzen",
     "Es ist nützlich zu wissen, dass es ihn gibt, wenn er in fremden Analysen auftaucht",
     "Weil er das einzige funktionierende Fibonacci-Werkzeug ist; andere Methoden sind unverlässlich",
     "Es lohnt sich nicht, ihn zu kennen, für jeden Trader völlig überflüssig"
    ],
    "e": "Es ist nützlich, das Konzept zu kennen, um es zu verstehen, wenn es in fremden Analysen auftaucht."
   },
   {
    "q": "Aus welchen Grundeingaben wird der Fibonacci-Fächer gezeichnet?",
    "o": [
     "Aus einer Kombination eines bedeutenden Hochs/Tiefs und einer Trendlinie",
     "Nur aus den Marktöffnungszeiten, kein anderer Faktor ist beachtenswert",
     "Aus dem Kreuzungspunkt zweier beliebiger gleitender Durchschnitte",
     "Nur aus dem Tagesvolumen; die Methode berücksichtigt keine anderen Daten"
    ],
    "e": "Der Fibonacci-Fächer zeichnet seine geneigten Linien aus einem bedeutenden Hoch/Tief und einer Trendlinie."
   }
  ]
 },
 "203": {
  "t": "Das Moving-Average-Band (Ribbon)",
  "s": "Viele gleitende Durchschnitte zusammen als optische Trendkarte",
  "cards": [
   {
    "t": "Was ist ein Moving-Average-Ribbon?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Moving-Average-Ribbon</strong> zeigt mehrere (oft 5–10) gleitende Durchschnitte verschiedener Perioden gleichzeitig im Chart — sie bilden ein optisches „Band“.</p>"
   },
   {
    "t": "Wie liest man die „Breite“ des Bandes?",
    "b": "<p>Laufen die gleitenden Durchschnitte des Bandes <strong style=\"color:#CC66FF\">eng beieinander</strong> (schmales Band), kann das Konsolidierung/einen schwachen Trend signalisieren; FÄCHERN sie sich AUF (breites Band), signalisiert das einen starken, klaren Trend.</p>"
   },
   {
    "t": "Wie liest man die „Ordnung“ des Bandes?",
    "b": "<p>Liegen die gleitenden Durchschnitte <strong style=\"color:#CC66FF\">sauber geordnet</strong> (vom schnellsten zum langsamsten, ohne sich zu kreuzen), signalisiert das einen sauberen, starken Trend; verheddern sie sich, signalisiert das Unentschlossenheit.</p>"
   },
   {
    "t": "Warum ist es für einen schnellen optischen Überblick nützlich?",
    "b": "<p>Das Ribbon gibt <strong style=\"color:#CC66FF\">auf einen Blick</strong> ein umfassendes Bild von Trendstärke und -ordnung, ohne jede einzelne Kreuzung gleitender Durchschnitte deuten zu müssen — das spart Zeit bei schnellen Daytrading-Entscheidungen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Moving-Average-Ribbon?",
    "o": [
     "Eine einzige Gesamtkennzahl des durchschnittlichen Tagesvolumens",
     "Ein einzelner gleitender Durchschnitt, hervorgehoben und allein gezeigt",
     "Mehrere gleitende Durchschnitte verschiedener Perioden zusammen dargestellt",
     "Ein gleitender Durchschnitt, als dicke Linie gezeichnet"
    ],
    "e": "Das Ribbon zeigt mehrere gleitende Durchschnitte verschiedener Perioden zusammen als optisches Band."
   },
   {
    "q": "Was signalisiert es, wenn die gleitenden Durchschnitte eng beieinander laufen?",
    "o": [
     "Konsolidierung oder einen schwachen Trend",
     "Den offiziellen, vorab angekündigten Tagesschluss des Marktes",
     "Stets einen sofortigen, scharfen Ausbruch in der nächsten Minute",
     "Einen starken, klaren, langfristigen Trend am Markt"
    ],
    "e": "Eng beieinander laufende gleitende Durchschnitte können Konsolidierung oder einen schwachen Trend signalisieren."
   },
   {
    "q": "Was signalisiert ein sich verbreiterndes Band?",
    "o": [
     "Einen sofortigen, verpflichtenden Handelsstopp überall",
     "Einen plötzlichen, deutlichen Anstieg der Brokerprovision",
     "Konsolidierung und sinkende Volatilität am Markt",
     "Einen starken, klaren Trend"
    ],
    "e": "Ein sich verbreiterndes Band (auseinanderlaufende Durchschnitte) signalisiert einen starken, klaren Trend."
   },
   {
    "q": "Was signalisiert eine geordnete Anordnung ohne Kreuzungen?",
    "o": [
     "Einen sauberen, starken Trend",
     "Dass der Tagesschluss unmittelbar bevorsteht",
     "Sie signalisiert stets klar einen richtungslosen Seitwärtsmarkt",
     "Stets Unentschlossenheit und einen wirren, unberechenbaren Trend"
    ],
    "e": "Eine geordnete Anordnung ohne Kreuzungen signalisiert einen sauberen, starken Trend."
   },
   {
    "q": "Warum ist es für einen schnellen optischen Überblick nützlich?",
    "o": [
     "Es zeigt Trendstärke und -ordnung auf einen Blick",
     "Ist es nicht, es verkompliziert den Analyseprozess",
     "Weil es sich nur auf dem Monatszeitrahmen darstellen lässt",
     "Weil es jeden anderen Indikator vollständig überflüssig macht"
    ],
    "e": "Das Ribbon gibt auf einen Blick ein umfassendes Bild von Trendstärke und -ordnung."
   }
  ]
 },
 "204": {
  "t": "Chikou Span — die nachlaufende Linie des Ichimoku",
  "s": "Der in die Vergangenheit versetzte Schlusskurs, der Bestätigung geben kann",
  "cards": [
   {
    "t": "Was ist die Chikou Span?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Chikou Span (nachlaufende Linie)</strong> ist eine Komponente des Ichimoku-Systems — sie versetzt den aktuellen Schlusskurs ZURÜCK in die Vergangenheit (typischerweise 26 Perioden) und vergleicht ihn mit dem damaligen Kurs.</p>"
   },
   {
    "t": "Wie nutzen wir sie als Bestätigungswerkzeug?",
    "b": "<p>Liegt die Chikou Span <strong style=\"color:#CC66FF\">ÜBER dem vergangenen Kurs</strong>, gilt das als bullische Bestätigung; liegt sie DARUNTER, als bärische — eine zusätzliche „Stimme“ neben den anderen Ichimoku-Komponenten.</p>"
   },
   {
    "t": "Warum ist dieser „zurückversetzte“ Ansatz einzigartig?",
    "b": "<p>Anders als die meisten Indikatoren, die sich auf Zukunft oder Gegenwart konzentrieren, <strong style=\"color:#CC66FF\">vergleicht die Chikou Span bewusst die Gegenwart mit der Vergangenheit</strong> — ein ungewöhnlicher Blickwinkel, der aber zur Philosophie des Ichimoku passt.</p>"
   },
   {
    "t": "Warum ist sie nur ein ergänzendes Werkzeug, kein eigenständiges Signal?",
    "b": "<p>Für sich ist die Chikou Span <strong style=\"color:#CC66FF\">selten primäre Entscheidungsgrundlage</strong> — man nutzt sie eher zusammen mit den anderen Ichimoku-Komponenten (Wolke, Tenkan/Kijun) als bestätigende „Endkontrolle“.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Chikou Span?",
    "o": [
     "Der in die Vergangenheit versetzte Schlusskurs, verglichen mit dem früheren Kurs",
     "Der gewichtete Gesamtdurchschnitt des Tagesvolumens",
     "Eine genaue mathematische Prognose des künftigen Kurses",
     "Einer der kostenpflichtigen Premiumdienste des Brokers"
    ],
    "e": "Die Chikou Span versetzt den aktuellen Schlusskurs in die Vergangenheit und vergleicht ihn mit dem früheren Kurs."
   },
   {
    "q": "Was bedeutet es, wenn sie über dem vergangenen Kurs liegt?",
    "o": [
     "Sie gibt im System eine bärische, negative Bestätigung",
     "Sie signalisiert stets eine sofortige, scharfe Trendumkehr",
     "Nichts, sie hat nie eine echte, praktische Bedeutung",
     "Bullische Bestätigung"
    ],
    "e": "Liegt die Chikou Span über dem vergangenen Kurs, gilt das als bullische Bestätigung."
   },
   {
    "q": "Warum ist dieser Ansatz gegenüber anderen Indikatoren einzigartig?",
    "o": [
     "Er vergleicht bewusst die Gegenwart mit der Vergangenheit",
     "Weil er nur künftige Kurse analysiert",
     "Weil er nur die Zukunft projiziert und nie auf die Vergangenheit schaut",
     "Er ist nicht einzigartig, jeder Indikator funktioniert genau so"
    ],
    "e": "Anders als die meisten Indikatoren vergleicht die Chikou Span bewusst die Gegenwart mit der Vergangenheit."
   },
   {
    "q": "Warum ist sie nur ein ergänzendes Werkzeug?",
    "o": [
     "Sie dient stets als eigenständige, primäre Entscheidungsgrundlage",
     "Weil sie nur theoretisch ist und praktisch kaum irgendwo genutzt wird",
     "Weil sie dem Trader nie nützliche, relevante Information gibt",
     "Sie ist als Bestätigung zusammen mit anderen Ichimoku-Komponenten nützlich"
    ],
    "e": "Die Chikou Span ist selten primäre Entscheidungsgrundlage; sie ist zusammen mit den anderen Komponenten nützlich."
   },
   {
    "q": "Um wie viele Perioden versetzt sie den Schlusskurs typischerweise zurück?",
    "o": [
     "100 Perioden, über den ganzen Zeitrahmen",
     "Nur 1 Periode, die der jüngsten Kerze",
     "Sie versetzt nie etwas zurück, sie blickt stets nach vorn",
     "26 Perioden"
    ],
    "e": "Die Chikou Span versetzt den Schlusskurs typischerweise um 26 Perioden zurück."
   }
  ]
 },
 "211": {
  "t": "Die Spinning-Top-Kerze",
  "s": "Kleiner Körper, zwei längere Dochte — das klassische Zeichen der Unentschlossenheit",
  "cards": [
   {
    "t": "Was ist ein Spinning Top?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Spinning Top</strong> (Kreisel) ist eine Kerze mit kleinem Körper und ÄHNLICH LANGEN Dochten auf beiden Seiten — anders als beim Doji gibt es einen kleinen, aber sichtbaren Körper, nicht nur einen dünnen Strich.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"54.2\" width=\"16\" height=\"21.1\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Spinning Top: kleiner Körper, ähnlich lange Dochte auf beiden Seiten</p>"
   },
   {
    "t": "Was signalisiert ein Spinning Top?",
    "b": "<p>Wie der Doji signalisiert der Spinning Top <strong style=\"color:#CC66FF\">Unentschlossenheit und einen ausgeglichenen Kampf</strong> zwischen Käufern und Verkäufern — keine Seite gewann in der Periode einen deutlichen Vorteil.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom Doji?",
    "b": "<p>Ein Spinning Top <strong style=\"color:#CC66FF\">hat einen kleinen, aber sichtbaren Körper</strong> (es gibt etwas Unterschied zwischen Eröffnung und Schluss), beim Doji ist dieser Unterschied praktisch null — der Spinning Top ist ein „milderes“ Zeichen der Unentschlossenheit.</p>"
   },
   {
    "t": "Wann ist dieses Muster am bedeutsamsten?",
    "b": "<p>Wie andere Unentschlossenheitssignale ist der Spinning Top <strong style=\"color:#CC66FF\">am Ende eines Trends an einem wichtigen Niveau</strong> am bedeutsamsten — mitten in einem starken Trend, ohne Kontext, ist er weniger aussagekräftig.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet einen Spinning Top?",
    "o": [
     "Eine Kerze mit kleinem Körper und ähnlich langen Dochten auf beiden Seiten",
     "Eine großkörperige Kerze mit minimalen, kaum sichtbaren Dochten",
     "Nur ein langer gerader Strich ohne Docht",
     "Eine großkörperige Kerze ganz ohne Dochte"
    ],
    "e": "Ein Spinning Top ist eine Kerze mit kleinem Körper und ähnlich langen Dochten auf beiden Seiten."
   },
   {
    "q": "Was signalisiert ein Spinning Top?",
    "o": [
     "Klare, einseitige Käuferdominanz",
     "Eine starke, klare, garantierte Trendfortsetzung",
     "Unentschlossenheit und einen ausgeglichenen Kampf zwischen Käufern und Verkäufern",
     "Stets eine sofortige, scharfe Umkehr in der nächsten Minute"
    ],
    "e": "Ein Spinning Top signalisiert Unentschlossenheit, da weder Käufer noch Verkäufer einen Vorteil gewannen."
   },
   {
    "q": "Worin unterscheidet er sich vom Doji?",
    "o": [
     "Ein Spinning Top ist stets viel größer als jeder Doji",
     "Er hat einen kleinen, aber sichtbaren Körper; beim Doji ist dieser Unterschied null",
     "Es gibt zwischen ihnen nie einen wesentlichen, praktischen Unterschied",
     "Der Doji kommt an echten Märkten nie vor"
    ],
    "e": "Ein Spinning Top hat einen kleinen, aber sichtbaren Körper, beim Doji ist er praktisch null."
   },
   {
    "q": "Wann ist dieses Muster am bedeutsamsten?",
    "o": [
     "Es ist stets völlig unbedeutend und nie beachtenswert",
     "Am Ende eines Trends an einem wichtigen Niveau",
     "Mitten in einem starken Trend, unabhängig von jedem Niveau",
     "Nur samstags und sonntags, wenn ohnehin nicht gehandelt wird"
    ],
    "e": "Ein Spinning Top ist am Ende eines Trends an einem wichtigen Niveau am bedeutsamsten; ohne Kontext ist er weniger aussagekräftig."
   },
   {
    "q": "Sieh hin: kleiner Körper, ähnliche Dochte auf beiden Seiten — was ist das?",
    "o": [
     "Eine Art Engulfing-Muster, das das vorige verschluckt",
     "Ein Marubozu, eine starke Kerze ohne Dochte",
     "Eine Piercing Line, die tief in den vorigen Körper eindringt",
     "Spinning Top"
    ],
    "e": "Ein kleiner Körper mit ähnlich langen Dochten auf beiden Seiten deutet auf einen klassischen Spinning Top."
   }
  ]
 },
 "212": {
  "t": "Das Belt-Hold-Muster",
  "s": "Eine starke Eröffnung, die die Richtung sofort zeigt",
  "cards": [
   {
    "t": "Was ist ein bullischer Belt Hold?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">bullischer Belt Hold</strong> ist eine Kerze, die am TIEFSTEN Punkt der Periode eröffnet (kein unterer Docht) und dann kräftig höher schließt, mit langem Körper — sie signalisiert sofortige, starke Käuferkontrolle ab der Eröffnung.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"21.3\" width=\"16\" height=\"106.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullischer Belt Hold: eröffnet am Tief, schließt kräftig höher, kein unterer Docht</p>"
   },
   {
    "t": "Was ist ein bärischer Belt Hold?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">bärischer Belt Hold</strong> ist sein Spiegelbild: Er eröffnet am HÖCHSTEN Punkt der Periode (kein oberer Docht) und schließt dann kräftig tiefer — er signalisiert sofortige, starke Verkäuferkontrolle.</p>"
   },
   {
    "t": "Warum zählt, dass er sofortige Kontrolle ab der Eröffnung zeigt?",
    "b": "<p>Während viele Muster das am ENDE der Periode entstandene Gleichgewicht zeigen, zeigt der Belt Hold, dass <strong style=\"color:#CC66FF\">vom Moment der Eröffnung an</strong> klar war, welche Seite (Käufer/Verkäufer) dominierte — ohne anfängliche Unentschlossenheit oder „Schlacht“.</p>"
   },
   {
    "t": "Warum zählt auch hier die Bestätigung?",
    "b": "<p>Wie jedes Kerzenmuster ist der Belt Hold <strong style=\"color:#CC66FF\">bei hohem Volumen verlässlicher</strong> und mit Bestätigung durch die nächste Kerze — allein und isoliert ist er ein schwächeres Signal als mit Kontext und Bestätigung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das bullische Belt-Hold-Muster?",
    "o": [
     "Es eröffnet am Tief der Periode und schließt kräftig höher",
     "Es besteht aus zwei gleich großen Kerzen, was der Definition widerspricht",
     "Nur eine winzige, unbedeutende Kerze ohne weiteres Merkmal",
     "Es eröffnet am Hoch der Periode und schließt tiefer, ein bärisches Muster"
    ],
    "e": "Ein bullischer Belt Hold eröffnet am tiefsten Punkt der Periode und schließt dann kräftig höher."
   },
   {
    "q": "Was kennzeichnet das bärische Belt-Hold-Muster?",
    "o": [
     "Es eröffnet am Hoch und schließt kräftig tiefer",
     "Es besteht stets aus zwei Kerzen, ebenfalls gegen die Ein-Kerzen-Definition",
     "Es besteht nur aus langen Dochten ohne Körper, gegen die Belt-Hold-Definition",
     "Es eröffnet am Tief und schließt höher, was die bullische Variante beschreibt"
    ],
    "e": "Ein bärischer Belt Hold eröffnet am höchsten Punkt der Periode und schließt dann kräftig tiefer."
   },
   {
    "q": "Warum ist der Belt Hold beim Anzeigen sofortiger Kontrolle besonders?",
    "o": [
     "Schon ab der Eröffnung war klar, welche Seite die Periode dominierte",
     "Weil er sich stets mitten in der Periode bildet, nicht bei der Eröffnung",
     "Ist er nicht, er ist wie jedes andere Kerzenmuster am Markt",
     "Weil er nur am Wochenende vorkommt, nie an Werktagen"
    ],
    "e": "Der Belt Hold zeigt, dass vom Moment der Eröffnung an klar war, welche Seite dominierte."
   },
   {
    "q": "Warum zählt auch beim Belt Hold die Bestätigung?",
    "o": [
     "Tut sie nicht, allein ist er in jedem Fall ein ausreichendes Signal",
     "Weil der Belt Hold dem Trader nie ein nützliches Signal gibt",
     "Er ist bei hohem Volumen und Bestätigung durch die nächste Kerze verlässlicher",
     "Weil die Bestätigung das ursprüngliche Signal stets übersteuert und entwertet"
    ],
    "e": "Wie jedes Kerzenmuster ist der Belt Hold bei hohem Volumen und mit Bestätigung verlässlicher."
   }
  ]
 },
 "213": {
  "t": "Runde Zahlen als psychologische Niveaus",
  "s": "Warum der Kurs oft bei 100 $ oder 50.000 $ „hängen bleibt“",
  "cards": [
   {
    "t": "Warum wirken runde Zahlen als Unterstützung/Widerstand?",
    "b": "<p>Runde Kurszahlen (z. B. 100 $, 50 $, 50.000 $ bei Bitcoin) wirken oft als <strong style=\"color:#CC66FF\">psychologische Niveaus</strong> — viele Trader platzieren (bewusst oder nicht) Orders an diesen „runden“ Niveaus, was eine echte, handelbare Bündelung erzeugt.</p>"
   },
   {
    "t": "Warum ist dieses Niveau eher psychologisch als „technisch“?",
    "b": "<p>Anders als ein früheres Hoch/Tief <strong style=\"color:#CC66FF\">stammt eine runde Zahl nicht aus dem vergangenen Marktverhalten</strong>, sondern schlicht aus der Neigung des menschlichen Gehirns, in runden, leicht merkbaren Zahlen zu denken.</p>"
   },
   {
    "t": "Wie kann man das praktisch nutzen?",
    "b": "<p>Liegt das Ziel oder der Stop-Loss eines Trades <strong style=\"color:#CC66FF\">direkt bei einer runden Zahl</strong>, rechne dort mit stärkerem Widerstand/stärkerer Unterstützung als bei einem „zufälligen“ Kurs — es lohnt sich, deine Niveaus etwas daneben zu setzen, nicht genau auf die runde Zahl.</p>"
   },
   {
    "t": "Warum sind manche runden Zahlen stärker als andere?",
    "b": "<p><strong style=\"color:#CC66FF\">„Rundere“ Zahlen</strong> (z. B. 100.000 $ gegenüber 99.850 $) haben typischerweise eine stärkere psychologische Wirkung — je runder und einprägsamer eine Zahl, desto wahrscheinlicher beobachten sie viele Trader.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum können runde Zahlen als Unterstützung/Widerstand wirken?",
    "o": [
     "Viele Trader platzieren Orders an diesen Niveaus, was eine Bündelung erzeugt",
     "Weil das Gesetz in jedem Fall den Handel an runden Zahlen vorschreibt",
     "Weil die Börse sie offiziell festlegt; das ist amtliche Praxis",
     "Weil runde Zahlen stets automatisch höheres Volumen bedeuten"
    ],
    "e": "Viele Trader platzieren Orders an runden, leicht merkbaren Zahlen, was eine echte Bündelung erzeugt."
   },
   {
    "q": "Warum ist ein Niveau an einer runden Zahl eher psychologisch als technisch?",
    "o": [
     "Weil es zwischen beiden keinen echten Unterschied gibt; praktisch dasselbe",
     "Es stammt nicht aus vergangenem Marktverhalten, sondern aus dem Denken in runden Zahlen",
     "Weil es technisch ist und wie ein Hoch oder Tief aus dem vergangenen Kurs stammt",
     "Weil runde Zahlen sich stets zufällig bilden, ohne jede Logik"
    ],
    "e": "Ein Niveau an einer runden Zahl stammt nicht aus vergangenem Marktverhalten, sondern aus dem Denken in runden Zahlen."
   },
   {
    "q": "Was solltest du tun, wenn das Ziel eines Trades direkt bei einer runden Zahl liegt?",
    "o": [
     "Das Niveau etwas daneben setzen, mit Rücksicht auf stärkeren Widerstand/stärkere Unterstützung",
     "Es genau auf die runde Zahl setzen, weil das stets optimal ist",
     "Stets jeden Handel nahe runden Zahlen meiden, risikolos",
     "Die Existenz runder Zahlen in jedem Fall völlig ignorieren"
    ],
    "e": "Das Niveau etwas daneben setzen, mit Rücksicht auf stärkeren Widerstand/stärkere Unterstützung dort."
   },
   {
    "q": "Warum sind manche runden Zahlen stärker als andere?",
    "o": [
     "Jede runde Zahl ist stets genau gleich stark, ausnahmslos",
     "„Rundere“, einprägsamere Zahlen haben eine stärkere psychologische Wirkung",
     "Weil die Stärke runder Zahlen zufällig ist, ohne Muster dahinter",
     "Weil kleinere Zahlen stets stärker sind als größere runde Zahlen"
    ],
    "e": "„Rundere“ und einprägsamere Zahlen haben typischerweise eine stärkere psychologische Wirkung."
   },
   {
    "q": "Mit welchen früher gelernten Konzepten hängt das Phänomen runder Zahlen zusammen?",
    "o": [
     "Mit der Theorie der Kerzenmuster",
     "Mit den Begriffen Hebel und Margin",
     "Nur mit dem Ausführungsmodell des Brokers, mit keinem anderen Konzept",
     "Mit Unterstützung/Widerstand und dem Konfluenzprinzip"
    ],
    "e": "Das Phänomen runder Zahlen ist eng mit Unterstützung/Widerstand und dem Konfluenzprinzip verbunden."
   }
  ]
 },
 "220": {
  "t": "Das Konzept des Volume Delta",
  "s": "Die Differenz zwischen Kauf- und Verkaufsdruck messen",
  "cards": [
   {
    "t": "Was ist Volume Delta?",
    "b": "<p><strong style=\"color:#CC66FF\">Volume Delta</strong> ist die DIFFERENZ zwischen dem Volumen marktbezogener (aggressiver) Kauf- und Verkaufsorders — ein positives Delta signalisiert mehr Kaufaggression, ein negatives mehr Verkaufsaggression.</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom klassischen Gesamtvolumen?",
    "b": "<p>Das klassische Volumen zeigt nur, <strong style=\"color:#CC66FF\">WIE VIEL gehandelt</strong> wurde — das Delta zeigt auch, wie viel davon aggressives Kaufen und wie viel aggressives Verkaufen war, und gibt so feineren Einblick.</p>"
   },
   {
    "t": "Warum ist Delta-Divergenz nützlich?",
    "b": "<p>Steigt der Kurs, <strong style=\"color:#CC66FF\">aber das Volume Delta wird negativ</strong> (mehr aggressives Verkaufen als Kaufen), kann das eine Divergenz signalisieren — schwächer werdende Kaufkraft dahinter, obwohl der Kurs noch steigt.</p>"
   },
   {
    "t": "Warum ist es für die meisten Anfänger ein fortgeschritteneres Werkzeug?",
    "b": "<p>Volume Delta erfordert <strong style=\"color:#CC66FF\">Echtzeitdaten auf Tick-Ebene</strong>, die nicht auf jeder Plattform verfügbar sind, und seine Deutung braucht mehr Erfahrung als die klassische Volumenanalyse.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Volume Delta?",
    "o": [
     "Die vom Broker berechnete durchschnittliche Tagesprovision",
     "Die Differenz zwischen dem Volumen von Markt-Kauf- und -Verkaufsorders",
     "Die tägliche Änderung der Marktkapitalisierung eines Unternehmens",
     "Die Differenz zwischen heutigem und gestrigem Volumen"
    ],
    "e": "Volume Delta ist die Differenz zwischen dem Volumen von Markt-Kauf- und -Verkaufsorders."
   },
   {
    "q": "Worin unterscheidet es sich vom klassischen Volumen?",
    "o": [
     "Es zeigt, wie viel aggressives Kaufen bzw. Verkaufen war",
     "Das klassische Volumen liefert stets genauere Daten",
     "Volume Delta hat nie etwas mit dem Handel zu tun",
     "Kein Unterschied, beide sind genau gleich"
    ],
    "e": "Das klassische Volumen zeigt nur die Menge; das Delta auch den Anteil aggressiven Kaufens gegenüber Verkaufens."
   },
   {
    "q": "Was kann ein negatives Delta bei steigendem Kurs signalisieren?",
    "o": [
     "Nichts, diese Lage kann tatsächlich nie eintreten",
     "Divergenz, schwächer werdende Kaufkraft dahinter",
     "Stets einen sofortigen, weiteren, garantierten Kursanstieg",
     "Wachsenden, gesunden Kaufdruck am Markt"
    ],
    "e": "Ein negatives Delta bei steigendem Kurs kann Divergenz signalisieren, schwächer werdende Kaufkraft."
   },
   {
    "q": "Warum ist es für Anfänger ein fortgeschritteneres Werkzeug?",
    "o": [
     "Ist es nicht, es ist für jeden sofort leicht zu verstehen",
     "Es braucht Echtzeitdaten auf Tick-Ebene, die selten verfügbar sind",
     "Weil Aufsichtsbehörden Privatanlegern Delta-Daten verwehren",
     "Weil es sich überhaupt nur im Forex berechnen lässt"
    ],
    "e": "Volume Delta erfordert Echtzeitdaten auf Tick-Ebene, die nicht auf jeder Plattform verfügbar sind."
   },
   {
    "q": "Was bedeutet ein positives Volume Delta?",
    "o": [
     "Es fand mehr aggressives Kaufen als Verkaufen statt",
     "Es fand mehr aggressives Verkaufen als Kaufen statt",
     "Den offiziellen, vollständigen Handelsstopp des Marktes für den Tag",
     "Ein Tagesvolumen von genau null"
    ],
    "e": "Ein positives Delta bedeutet, dass mehr aggressives Kaufen als Verkaufen stattfand."
   }
  ]
 },
 "221": {
  "t": "Das Absorptionsphänomen",
  "s": "Wenn selbst schweres Volumen den Kurs nicht weiterbewegen kann",
  "cards": [
   {
    "t": "Was ist Absorption?",
    "b": "<p><strong style=\"color:#CC66FF\">Absorption</strong> liegt vor, wenn an einem Kursniveau SCHWERES VOLUMEN gehandelt wird, der Kurs sich aber nicht nennenswert weiterbewegt — als würde jemand den Druck „aufsaugen“, ohne den Kurs ziehen zu lassen.</p>"
   },
   {
    "t": "Was nimmt dieses Phänomen an?",
    "b": "<p>Die Theorie besagt, dass hinter dem Niveau <strong style=\"color:#CC66FF\">eine große Gegenorder</strong> steht (z. B. ein institutioneller Käufer), die bereit ist, jeden Verkauf zu „absorbieren“, ohne den Kurs fallen zu lassen — was auf starke Unterstützung/starken Widerstand hindeuten kann.</p>"
   },
   {
    "t": "Warum ist sie in Echtzeit schwer verlässlich zu erkennen?",
    "b": "<p>Absorption lässt sich sicher nur <strong style=\"color:#CC66FF\">im Nachhinein erkennen, indem man hohes Volumen und geringe Kursbewegung zusammen beobachtet</strong> — in Echtzeit ist sie schwer von einer einfachen, vorübergehenden Pause zu unterscheiden.</p>"
   },
   {
    "t": "Wie hängt sie mit dem früher gelernten Volumenprofil zusammen?",
    "b": "<p>Absorption erzeugt im Volumenprofil oft <strong style=\"color:#CC66FF\">High Volume Nodes (HVN)</strong> — diese Niveaus, an denen „Absorption“ stattfand, können später als wichtige Unterstützung/Widerstand wirken.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Absorption?",
    "o": [
     "Schweres Volumen, und doch bewegt sich der Kurs nicht weiter",
     "Die monatliche Gesamtstatistik des Trading-Journals",
     "Schnelle Bewegung bei niedrigem Volumen",
     "Eine feste, verpflichtende Regel für das Stop-Loss/Take-Profit-Verhältnis"
    ],
    "e": "Absorption liegt vor, wenn sich der Kurs trotz schweren Volumens nicht nennenswert weiterbewegt."
   },
   {
    "q": "Was nimmt dieses Phänomen an?",
    "o": [
     "Volumen beeinflusst den Kurs nie",
     "Der Markt bewegt sich zufällig",
     "Eine große Gegenorder saugt den Druck auf",
     "Der Broker manipuliert den Kurs"
    ],
    "e": "Eine große Gegenorder kann den Druck aufsaugen, ohne den Kurs ziehen zu lassen."
   },
   {
    "q": "Warum ist sie in Echtzeit schwer zu erkennen?",
    "o": [
     "Weil Absorption überhaupt nie stattfindet",
     "Nur im Nachhinein, durch gemeinsame Betrachtung von Volumen und Kursbewegung",
     "Ist sie nicht, sie ist sofort sichtbar",
     "Sie kommt nur im Devisenhandel vor"
    ],
    "e": "Absorption lässt sich nur im Nachhinein erkennen, indem man hohes Volumen und geringe Kursbewegung zusammen beobachtet."
   },
   {
    "q": "Mit welchem Konzept hängt sie zusammen?",
    "o": [
     "Mit den Fibonacci-Zeitzonen",
     "Mit den High Volume Nodes des Volumenprofils",
     "Mit dem Tageskalender",
     "Mit dem Modell des Brokers"
    ],
    "e": "Absorption erzeugt im Volumenprofil oft High Volume Nodes (HVN)."
   },
   {
    "q": "Was kann Absorption an einem Niveau signalisieren?",
    "o": [
     "Ein schwaches, unbedeutendes Niveau",
     "Starke Unterstützung/starken Widerstand",
     "Eine sofortige, scharfe Bewegung",
     "Einen vollständigen Marktstillstand"
    ],
    "e": "Absorption kann starke Unterstützung/starken Widerstand signalisieren, weil dort jemand große Mengen aufzunehmen bereit ist."
   }
  ]
 },
 "222": {
  "t": "RSI über mehrere Zeitrahmen schichten",
  "s": "Wenn du kurz- und langfristiges Momentum gleichzeitig beobachtest",
  "cards": [
   {
    "t": "Was ist das Konzept der RSI-Schichtung über Zeitrahmen?",
    "b": "<p>Statt den RSI nur auf EINEM Zeitrahmen (z. B. 5 Minuten) zu betrachten, untersucht die <strong style=\"color:#CC66FF\">Mehrzeitrahmen-Schichtung</strong> den RSI zugleich auf kürzeren (z. B. 5 Minuten) UND längeren (z. B. Stunde, Tag) Zeitrahmen.</p>"
   },
   {
    "t": "Warum ist es ein stärkeres Signal, wenn der RSI mehrerer Zeitrahmen übereinstimmt?",
    "b": "<p>Zeigen der <strong style=\"color:#CC66FF\">kurz- UND langfristige RSI</strong> in dieselbe Richtung (z. B. beide überverkauft oder beide mit steigendem Momentum), ist das ein weit verlässlicheres Signal als der Blick auf einen einzelnen Zeitrahmen.</p>"
   },
   {
    "t": "Was, wenn sich der RSI verschiedener Zeitrahmen widerspricht?",
    "b": "<p>Ist der kurzfristige RSI <strong style=\"color:#CC66FF\">überkauft, der langfristige aber weit davon entfernt</strong>, kann das nahelegen, dass nur eine kurzfristige Korrektur innerhalb des längeren Trends wahrscheinlich ist, keine volle Umkehr.</p>"
   },
   {
    "t": "Warum hängt das mit der früher gelernten Mehrzeitrahmenanalyse zusammen?",
    "b": "<p>Diese Technik ist eine konkrete, RSI-spezifische Anwendung der früher gelernten <strong style=\"color:#CC66FF\">Mehrzeitrahmenanalyse</strong> — dasselbe Prinzip (kleines und großes Bild zusammen betrachten), auf einen bestimmten Indikator angewandt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Konzept der RSI-Schichtung über Zeitrahmen?",
    "o": [
     "Nur den Tages-RSI betrachten, andere Zeitrahmen nie untersuchen",
     "Den RSI ganz weglassen und stets einen anderen Indikator nutzen",
     "Den RSI stets auf einem einzigen Zeitrahmen betrachten, andere ignorieren",
     "Den RSI zugleich auf kürzeren und längeren Zeitrahmen untersuchen"
    ],
    "e": "RSI-Schichtung über Zeitrahmen bedeutet, den RSI zugleich auf kürzeren und längeren Zeitrahmen zu untersuchen."
   },
   {
    "q": "Warum ist es ein stärkeres Signal, wenn der RSI mehrerer Zeitrahmen übereinstimmt?",
    "o": [
     "Ist es nicht, es ist stets so verlässlich wie ein einzelner Zeitrahmen",
     "Zeigt der RSI mehrerer Zeitrahmen in dieselbe Richtung, ist das Signal weit verlässlicher",
     "Weil sich der RSI nie auf mehreren Zeitrahmen nutzen lässt, nur auf einem",
     "Weil sich mehrere Zeitrahmen in der Praxis stets widersprechen"
    ],
    "e": "Zeigt der RSI mehrerer Zeitrahmen in dieselbe Richtung, ist das Signal weit verlässlicher als bei einem einzelnen Zeitrahmen."
   },
   {
    "q": "Was kann es signalisieren, wenn der kurzfristige RSI überkauft, der langfristige aber weit davon entfernt ist?",
    "o": [
     "Dass nur eine kurzfristige Korrektur innerhalb des längeren Trends wahrscheinlich ist",
     "Dass der RSI defekt ist, ein technischer Fehler in der Berechnung",
     "Dass jede Position sofort zu schließen ist, unabhängig von den Bedingungen",
     "Stets eine volle Trendumkehr, der langfristige Trend ändert sich also"
    ],
    "e": "Ist der kurzfristige RSI überkauft, der langfristige aber nicht, kann das nur eine kurzfristige Korrektur signalisieren."
   },
   {
    "q": "Mit welchem früher gelernten Konzept hängt diese Technik zusammen?",
    "o": [
     "Mit dem Lesen des Orderbuchs",
     "Mit der Theorie der Short Squeezes",
     "Mit dem Timing von Positionseinstiegen",
     "Mit der Mehrzeitrahmenanalyse"
    ],
    "e": "Diese Technik ist eine konkrete, RSI-spezifische Anwendung der früher gelernten Mehrzeitrahmenanalyse."
   },
   {
    "q": "Welches Prinzip teilen Mehrzeitrahmenanalyse und RSI-Schichtung?",
    "o": [
     "Nur der kürzeste Zeitrahmen zählt wirklich; die anderen ignorieren",
     "Der lange Zeitrahmen übersteuert den kurzen stets automatisch",
     "Sie teilen kein Prinzip; es bleiben völlig unabhängige Konzepte",
     "Kleines und großes Bild zusammen zu betrachten führt zu stärkeren Entscheidungen"
    ],
    "e": "Das gemeinsame Prinzip: Kleines und großes Bild zusammen zu betrachten führt zu stärkeren, verlässlicheren Entscheidungen."
   }
  ]
 },
 "228": {
  "t": "Harmonische Muster — der Gartley",
  "s": "Geometrische Muster auf Basis exakter Fibonacci-Verhältnisse",
  "cards": [
   {
    "t": "Was ist das Konzept harmonischer Muster?",
    "b": "<p><strong style=\"color:#CC66FF\">Harmonische Muster</strong> (Gartley, Butterfly, Bat und andere) sind geometrisch genau definierte Muster auf Basis aufeinanderfolgender, exakter Fibonacci-Verhältnisse, die mögliche Wendepunkte signalisieren.</p>"
   },
   {
    "t": "Wie ist der Gartley grundlegend aufgebaut?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Gartley</strong> hat fünf Punkte (X, A, B, C, D), wobei jeder Schenkel (XA, AB, BC, CD) in einem festgelegten Fibonacci-Verhältnis zum vorigen steht — Punkt „D“ ist die mögliche Einstiegs-/Umkehrzone.</p>"
   },
   {
    "t": "Warum verlangen diese Muster hohe Präzision?",
    "b": "<p>Harmonische Muster verlangen <strong style=\"color:#CC66FF\">strenge, mathematisch exakte Verhältnisse</strong> — liegen die Verhältnisse nicht nah genug an den Fibonacci-Zielen, gilt das Muster als ungültig, anders als viele lockerer definierte Chartmuster.</p>"
   },
   {
    "t": "Warum als fortgeschrittenes Werkzeug mit viel Übungsbedarf behandeln?",
    "b": "<p>Harmonische Muster genau zu erkennen und zu vermessen erfordert <strong style=\"color:#CC66FF\">viel Übung und spezielle Softwareunterstützung</strong> — ein Werkzeug für fortgeschrittenere, darauf spezialisierte Trader, keine Anfängertechnik.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Konzept harmonischer Muster?",
    "o": [
     "Zufällige, musterlose Chartformen ohne Logik oder System",
     "Formen, die nur über das Volumen definiert sind und andere Faktoren ignorieren",
     "Geometrisch genaue Muster auf Basis exakter Fibonacci-Verhältnisse",
     "Ein Maß des Tagesdurchschnittskurses, das zu einem anderen Thema gehört"
    ],
    "e": "Harmonische Muster sind geometrisch genau definierte Muster auf Basis exakter Fibonacci-Verhältnisse."
   },
   {
    "q": "Aus wie vielen Punkten besteht der Grundaufbau des Gartley?",
    "o": [
     "5 Punkte (X, A, B, C, D)",
     "Nur 2 Punkte, zu wenig, um ein komplexes Muster zu beschreiben",
     "Nur 1 Punkt, der im Chart keine echte Struktur bilden würde",
     "10 Punkte, zu viele für ein klassisches harmonisches Muster"
    ],
    "e": "Der Gartley hat fünf Punkte (X, A, B, C, D) mit festgelegten Fibonacci-Verhältnissen."
   },
   {
    "q": "Welcher Punkt ist die mögliche Einstiegs-/Umkehrzone des Gartley?",
    "o": [
     "Punkt D",
     "Punkt X, der Ausgangsbezugspunkt des Musters",
     "Es gibt keinen bestimmten Einstiegspunkt; das Muster gibt kein solches Signal",
     "Punkt A, nur das erste Zwischenelement des Musters"
    ],
    "e": "Punkt „D“ ist die mögliche Einstiegs-/Umkehrzone des Gartley, an der sich das Muster vollendet."
   },
   {
    "q": "Warum verlangen harmonische Muster hohe Präzision?",
    "o": [
     "Weil sie nur theoretisch sind und im echten Trading nicht existieren",
     "Weil sich harmonische Muster nie auf echte Märkte anwenden lassen",
     "Sie verlangen strenge Fibonacci-Verhältnisse, sonst ist das Muster ungültig",
     "Tun sie nicht, jedes ungefähre Verhältnis bleibt akzeptabel"
    ],
    "e": "Harmonische Muster verlangen strenge, mathematisch exakte Verhältnisse."
   },
   {
    "q": "Warum gilt die Analyse harmonischer Muster als fortgeschrittene Technik?",
    "o": [
     "Weil harmonische Muster stets einfacher sind als klassische Chartmuster",
     "Weil jeder sie sofort beherrscht, ohne Übung oder Vorwissen",
     "Weil sie nur Anfängern empfohlen wird und erfahrenen Tradern nichts nützt",
     "Genaues Erkennen braucht viel Übung und spezielle Software"
    ],
    "e": "Das Erkennen harmonischer Muster erfordert viel Übung und spezielle Softwareunterstützung."
   }
  ]
 },
 "229": {
  "t": "Das AB=CD-Muster",
  "s": "Das einfachste harmonische Muster, ein guter Ausgangspunkt",
  "cards": [
   {
    "t": "Was ist das AB=CD-Muster?",
    "b": "<p><strong style=\"color:#CC66FF\">AB=CD</strong> ist die einfachste Form harmonischer Muster — zwei aufeinanderfolgende Kursschenkel (AB und CD), wobei LÄNGE und meist auch DAUER des CD-Schenkels ungefähr dem AB-Schenkel entsprechen.</p>"
   },
   {
    "t": "Warum ist es gegenüber dem komplexeren Gartley ein guter Ausgangspunkt?",
    "b": "<p>AB=CD hat <strong style=\"color:#CC66FF\">weniger Punkte und einfachere Regeln</strong> als ein vollständiger Gartley oder Butterfly — ein gutes Übungsfeld, bevor man die komplexeren 5-Punkte-Muster versucht.</p>"
   },
   {
    "t": "Welches Fibonacci-Verhältnis kennzeichnet das BC-Retracement?",
    "b": "<p>Das Retracement zwischen den Punkten B und C beträgt typischerweise <strong style=\"color:#CC66FF\">61,8 % oder 78,6 %</strong> des AB-Schenkels — das hilft zu bestätigen, dass es ein echtes AB=CD-Muster ist.</p>"
   },
   {
    "t": "Warum zählt auch hier die Bestätigung?",
    "b": "<p>Wie jedes harmonische Muster ist AB=CD <strong style=\"color:#CC66FF\">nur ein Wahrscheinlichkeitssignal</strong> — ist Punkt „D“ erreicht, lohnt es sich, auf eine bestätigende Kerze oder ein Volumensignal zu warten, bevor man sich voll auf die Position festlegt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das AB=CD-Muster?",
    "o": [
     "Das komplexeste harmonische Muster überhaupt",
     "Einer der kostenpflichtigen Abo-Dienste des Brokers",
     "Eine Art Indikator, der das Volumen genau misst",
     "Die einfachste Form harmonischer Muster, mit zwei ähnlichen Schenkeln"
    ],
    "e": "AB=CD ist das einfachste harmonische Muster, mit zwei aufeinanderfolgenden, ähnlich langen Schenkeln."
   },
   {
    "q": "Warum ist es ein guter Ausgangspunkt für komplexere Muster?",
    "o": [
     "Ist es nicht, man sollte stets mit dem Gartley zu lernen beginnen",
     "Weil das AB=CD-Muster an echten Märkten nie vorkommt",
     "Es hat weniger Punkte und einfachere Regeln",
     "Weil AB=CD stets viel weniger verlässlich ist als der Gartley"
    ],
    "e": "Es hat weniger Punkte und einfachere Regeln, ein gutes Übungsfeld vor komplexeren Mustern."
   },
   {
    "q": "Welches Verhältnis kennzeichnet das BC-Retracement?",
    "o": [
     "Stets genau 50 %, ausnahmslos",
     "61,8 % oder 78,6 %",
     "Stets genau 100 %, nie weniger",
     "Für diesen Schenkel gibt es nie ein festgelegtes Verhältnis"
    ],
    "e": "Das BC-Retracement beträgt typischerweise 61,8 % oder 78,6 % des AB-Schenkels."
   },
   {
    "q": "Warum zählt auch an Punkt „D“ die Bestätigung?",
    "o": [
     "Weil das AB=CD-Muster stets ein Fehlsignal gibt",
     "Weil Punkt „D“ stets genau am Hoch liegt",
     "Tut sie nicht, das Muster allein ist stets ausreichende Garantie",
     "Es ist nur ein Wahrscheinlichkeitssignal, daher lohnt sich das Warten auf Kerze oder Volumen"
    ],
    "e": "AB=CD ist nur ein Wahrscheinlichkeitssignal, daher lohnt sich das Warten auf Bestätigung an Punkt „D“."
   },
   {
    "q": "Worin ähnelt AB=CD dem Gartley?",
    "o": [
     "Beide sind geometrische Muster auf Basis von Fibonacci-Verhältnissen",
     "Sie ähneln einander nicht im Geringsten",
     "Der Gartley enthält an keiner Stelle Fibonacci-Verhältnisse",
     "AB=CD ist stets größer als das Gartley-Muster"
    ],
    "e": "Beide gehören zur Familie harmonischer Muster, auf Basis von Fibonacci-Verhältnissen."
   }
  ]
 }
});

// ---- Teil 7: Lektionen 233–270 ----
Object.assign(window.LESSONS_DE, {
 "233": {
  "t": "Fallstudie: Wenn alle Signale übereinstimmen",
  "s": "Eine starke Konfluenzzone, Schritt für Schritt",
  "cards": [
   {
    "t": "Die Ausgangslage",
    "b": "<p>Ein Wert befindet sich im Aufwärtstrend. Der Kurs beginnt zurückzusetzen, und <strong style=\"color:#CC66FF\">vier verschiedene Signale</strong> zeigen gleichzeitig auf dieselbe enge Kurszone.</p>"
   },
   {
    "t": "Signal 1: Fibonacci-Retracement",
    "b": "<p>Der Rücksetzer erreicht genau das <strong style=\"color:#CC66FF\">61,8-%-Fibonacci-Niveau</strong> — eines der stärksten, meistbeachteten Retracement-Verhältnisse.</p>"
   },
   {
    "t": "Signale 2–3: gleitender Durchschnitt und frühere Unterstützung",
    "b": "<p>Am selben Niveau liegen <strong style=\"color:#CC66FF\">der 200-Tage-Durchschnitt UND eine frühere, klar sichtbare waagerechte Unterstützung</strong> — zwei völlig unabhängige technische Werkzeuge bestätigen denselben Punkt.</p>"
   },
   {
    "t": "Signal 4: ein bullischer Pin Bar + die Entscheidung",
    "b": "<p>Erreicht der Kurs diese Zone, erscheint ein <strong style=\"color:#CC66FF\">Pin Bar mit langem unterem Docht</strong> bei hohem Volumen. Das ist die vierte, unabhängige Bestätigung — die gemeinsame Stärke von vier Signalen ist weit verlässlicher als jedes einzelne für sich.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wie viele unabhängige Signale stimmen in dieser Fallstudie überein?",
    "o": [
     "Nur 1, was für eine starke Konfluenzzone nicht reichen würde",
     "4 (Fibonacci, gleitender Durchschnitt, frühere Unterstützung, Pin Bar)",
     "Nur 2, weniger als beschrieben",
     "Mehr als 10, eine Übertreibung für den gezeigten Fall"
    ],
    "e": "Vier unabhängige Signale stimmen überein: ein Fibonacci-Niveau, ein gleitender Durchschnitt, eine frühere Unterstützung und ein Pin Bar."
   },
   {
    "q": "Warum ist diese vierfache Übereinstimmung stärker als jedes Signal allein?",
    "o": [
     "Weil nur das Fibonacci-Niveau zählt; die anderen Signale sind egal",
     "Weil vier Signale stets den vierfachen Gewinn garantieren",
     "Ist sie nicht, die Zahl übereinstimmender Signale beeinflusst das Ergebnis nicht",
     "Durch Konfluenz erhöhen mehrere unabhängige Bestätigungen die Verlässlichkeit"
    ],
    "e": "Nach dem Konfluenzprinzip gilt: Je mehr unabhängige Signale ein Niveau bestätigen, desto verlässlicher das Signal."
   },
   {
    "q": "Welche Rolle spielt das Volumen beim Erscheinen des Pin Bar?",
    "o": [
     "Hohes Volumen schwächt das Signal stets, gegen die Marktlogik",
     "Auch in diesem Fall spielt das Volumen keine Rolle",
     "Volumen ist bei Kerzenmustern in jedem Fall stets irrelevant",
     "Hohes Volumen stärkt die Verlässlichkeit des Pin-Bar-Signals weiter"
    ],
    "e": "Ein Pin Bar bei hohem Volumen ist verlässlicher, weil er echte Marktkraft signalisiert."
   },
   {
    "q": "Warum zählt, dass gleitender Durchschnitt und frühere Unterstützung unabhängig sind?",
    "o": [
     "Weil Unabhängigkeit nur eine ästhetische Frage ohne praktische Bedeutung ist",
     "Unabhängigkeit heißt, sie stammen aus anderer Logik, was stärkere Bestätigung gibt",
     "Weil abhängige Signale stets stärker sind als unabhängige",
     "Tut es nicht, zwei beliebige Signale wären für die Entscheidung gleich gut"
    ],
    "e": "Unabhängigkeit heißt, sie entstehen aus unterschiedlicher Analyselogik, was stärkere Bestätigung gibt."
   },
   {
    "q": "Was ist die Lehre, wenn alle Signale übereinstimmen?",
    "o": [
     "Konfluenz hat im echten Trading keine praktische Bedeutung",
     "Die stärksten Entscheidungen beruhen oft auf mehreren übereinstimmenden unabhängigen Signalen",
     "Je weniger Signale man nutzt, desto besser und verlässlicher die Entscheidung",
     "Ein einziges Signal genügt für jede Entscheidung; andere sind überflüssig"
    ],
    "e": "Die stärksten, verlässlichsten Handelsentscheidungen beruhen oft auf mehreren übereinstimmenden unabhängigen technischen Signalen."
   }
  ]
 },
 "237": {
  "t": "Fallstudie: Plötzliche Nachrichten bei offener Position",
  "s": "Wenn mitten im Trade eine unerwartete Meldung kommt",
  "cards": [
   {
    "t": "Die Lage: offene Position, unerwartete Nachricht",
    "b": "<p>Zsófi hält eine offene Long-Position, als eine <strong style=\"color:#CC66FF\">unerwartete, negative Nachricht</strong> zum Wert erscheint. Der Kurs beginnt sofort scharf zu fallen.</p>"
   },
   {
    "t": "Die erste Reaktion: Der Stop-Loss ist schon da",
    "b": "<p>Weil Zsófi <strong style=\"color:#CC66FF\">den Stop-Loss gleich beim Eröffnen der Position auf dem Brokerserver gesetzt hat</strong> (statt nur manuell „aufzupassen“), löst der Stop aus, bevor sie überhaupt reagieren muss.</p>"
   },
   {
    "t": "Was wäre ohne Stop-Loss passiert?",
    "b": "<p>Hätte Zsófi keinen Stop vorab gesetzt und <strong style=\"color:#CC66FF\">versucht, manuell auf die Nachricht zu reagieren</strong>, hätte der Kurs in den Sekunden des Entscheidens viel weiter fallen können, bevor sie die Position schließen konnte.</p>"
   },
   {
    "t": "Die Nachbetrachtung: die Nachrichtenkerze erkennen",
    "b": "<p>Zsófi <strong style=\"color:#CC66FF\">markiert diesen Trade</strong> in ihrem Journal als nachrichtenbetroffen — das hilft ihr, dieses externe, ihre Statistik verzerrende Ereignis von der Leistung ihrer „normalen“ Setups zu trennen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum löste Zsófis Stop-Loss beim Erscheinen der Nachricht sofort aus?",
    "o": [
     "Weil der Broker ihn per menschlichem Eingriff manuell schloss",
     "Zufällig; mit dem Stop hatte es nichts zu tun, nur ein Zufall",
     "Weil Nachrichten in jedem Fall automatisch alle Positionen löschen",
     "Weil sie den Stop vorab auf dem Brokerserver gesetzt hatte, der sofort reagierte"
    ],
    "e": "Zsófi hatte den Stop vorab auf dem Brokerserver gesetzt, der automatisch auf die Bewegung reagierte."
   },
   {
    "q": "Was hätte passieren können, wenn Zsófi keinen Stop-Loss vorab gesetzt hätte?",
    "o": [
     "Der Broker hätte die Position sicher ohne jedes Zutun geschützt",
     "Der Kurs hätte viel weiter fallen können, während sie manuell reagierte",
     "Die Position wäre stets automatisch im Gewinn geblieben, risikolos",
     "Kein Unterschied, das Ergebnis wäre in jedem Fall dasselbe gewesen"
    ],
    "e": "Ohne Stop-Loss hätte der Kurs während der manuellen Reaktionszeit viel weiter fallen können."
   },
   {
    "q": "Was vermerkt Zsófi danach in ihrem Journal zu diesem Trade?",
    "o": [
     "Sie löscht ihn ganz, als hätte es den Trade nie gegeben",
     "Sie markiert ihn als nachrichtenbetroffen und trennt ihn von „normalen“ Setups",
     "Sie nutzt nur diesen Trade als Grundlage für ihre künftige Strategie",
     "Nichts, nachrichtenbetroffene Trades lohnen keinen Journaleintrag"
    ],
    "e": "Zsófi markiert den Trade als nachrichtenbetroffen und trennt ihn so von der Leistung ihrer normalen Setups."
   },
   {
    "q": "Mit welchen Konzepten hängt diese Fallstudie vor allem zusammen?",
    "o": [
     "Nur mit dem Kelly-Kriterium, das allein die Positionsgröße betrifft",
     "Nur mit dem Ausführungsmodell des Brokers, das ebenfalls zu einem anderen Bereich gehört",
     "Mit der Bedeutung des Stop-Loss und dem Erkennen von Nachrichtenkerzen",
     "Nur mit der täglichen Saisonalität, die grundsätzlich ein anderes Thema betrifft"
    ],
    "e": "Der Fall hängt mit der Bedeutung des Stop-Loss und dem nachträglichen Erkennen von Nachrichtenkerzen zusammen."
   },
   {
    "q": "Was ist die Lehre, wenn plötzliche Nachrichten eine offene Position treffen?",
    "o": [
     "Stop-Losses lohnen sich nie, weil sie den Gewinn begrenzen",
     "Ein vorab auf dem Server gesetzter Stop-Loss gibt entscheidenden Schutz",
     "Nachrichten beeinflussen offene Positionen in keinem Fall",
     "Ein Journal ist bei nachrichtengetriebenen Trades überflüssig, in anderen Fällen nützlich"
    ],
    "e": "Ein vorab auf dem Server gesetzter Stop-Loss gibt entscheidenden Schutz gegen unerwartete, schnelle Bewegungen."
   }
  ]
 },
 "238": {
  "t": "Fallstudie: Einen Trendtag erkennen",
  "s": "Wenn der Markt den ganzen Tag in eine Richtung läuft, und warum man nicht dagegen kämpft",
  "cards": [
   {
    "t": "Die Lage: ein ungewöhnlich gleichmäßiger Anstieg",
    "b": "<p>Márk bemerkt, dass ein Wert seit der Eröffnung <strong style=\"color:#CC66FF\">gleichmäßig, ohne Pause steigt</strong> — keine nennenswerten Rücksetzer, jede kleine Korrektur wird schnell aufgesogen.</p>"
   },
   {
    "t": "Das Erkennen: ADX und Marktstruktur",
    "b": "<p>Márk prüft den <strong style=\"color:#CC66FF\">ADX-Indikator</strong> — ein hoher Wert über 40, der einen starken Trend signalisiert. Auch die Marktstruktur zeigt fortlaufend höhere Hochs und höhere Tiefs.</p>"
   },
   {
    "t": "Die Versuchung: shorten, weil es „zu weit gelaufen“ ist",
    "b": "<p>Viele in Márks Trading-Community beginnen zu shorten, mit der Begründung, der Anstieg sei <strong style=\"color:#CC66FF\">„übertrieben“ und „müsse bald fallen“</strong>. Márk erkennt den klassischen, früher gelernten Fehler: an einem Trendtag gegen den Trend handeln.</p>"
   },
   {
    "t": "Die Entscheidung und das Ergebnis",
    "b": "<p>Márk <strong style=\"color:#CC66FF\">schließt sich dem Trend mit Long-Positionen bei Rücksetzern an</strong>, statt dagegen zu handeln. Am Tagesende läuft der Trend weiter, und die frühen Shorts erleiden im squeezeartig fortgesetzten Anstieg deutliche Verluste.</p>"
   }
  ],
  "qs": [
   {
    "q": "Welcher ADX-Wert bestätigte Márks Verdacht auf einen starken Trend?",
    "o": [
     "Ein Wert über 40",
     "Genau 0, was gar keinen Trend bedeuten würde",
     "Ein Wert unter 10, was eher einen schwachen Trend oder Seitwärtsmarkt bedeuten würde",
     "Der ADX ist in dieser konkreten Handelssituation ohne Bedeutung"
    ],
    "e": "Ein ADX über 40 signalisiert einen starken Trend und bestätigt Márks Beobachtung des gleichmäßigen Anstiegs."
   },
   {
    "q": "Welche Marktstruktur kennzeichnete den Trendtag?",
    "o": [
     "Zufällige, musterlose Sprünge, die nicht zur Beschreibung eines Trendtags passen",
     "Höhere Hochs und höhere Tiefs",
     "Tiefere Hochs und tiefere Tiefs, was auf einen Abwärtstrend deuten würde",
     "Völlig flache Seitwärtsbewegung, im Widerspruch zum starken Trend"
    ],
    "e": "Die Marktstruktur zeigte fortlaufend höhere Hochs und höhere Tiefs, was auf einen gesunden Aufwärtstrend deutet."
   },
   {
    "q": "Welchen klassischen Fehler erkennt Márk in seiner Community?",
    "o": [
     "Zu strenges Festhalten am Tageslimit, was nicht zu dieser Lage passt",
     "Zu kleine Positionsgrößen, was ein anderes Problem wäre",
     "Zu frühe Gewinnmitnahme, was eher zu einem anderen Thema gehört",
     "Gegen den Trend zu handeln, nur weil er „zu weit gelaufen“ ist"
    ],
    "e": "Márk erkennt den klassischen Fehler: An einem starken Trendtag beginnen viele, gegen den Trend zu handeln."
   },
   {
    "q": "Was tut Márk mit seinen eigenen Positionen?",
    "o": [
     "Er eröffnet sofort einen Maximaleinsatz in zufälliger Richtung, ohne Analyse",
     "Er shortet auch und schließt sich Meinung und Panik der Menge an",
     "Er schließt sich dem Trend mit Long-Positionen bei Rücksetzern an",
     "Er bleibt den ganzen Tag ganz außerhalb des Marktes und meidet jede Entscheidung"
    ],
    "e": "Márk schließt sich dem Trend mit Long-Positionen bei Rücksetzern an, statt der Menge gegen den Trend zu folgen."
   },
   {
    "q": "Was passiert bis Tagesende mit den frühen Shorts?",
    "o": [
     "Der Markt dreht und gibt ihnen recht, was ihre Entscheidung bestätigt",
     "Sie machen deutliche Gewinne, was ihre konträre Strategie rechtfertigt",
     "Sie enden bei genau null, ihr Risiko ist völlig neutralisiert",
     "Sie erleiden deutliche Verluste, während der Anstieg weiterläuft"
    ],
    "e": "Die frühen Shorts erleiden deutliche Verluste, weil der Trend gegen sie weiterläuft."
   }
  ]
 },
 "242": {
  "t": "Harmonische Muster — der Butterfly",
  "s": "Der erweiterte Verwandte des Gartley, mit tieferem Retracement",
  "cards": [
   {
    "t": "Was ist das Butterfly-Muster?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Butterfly</strong> (Schmetterling) ist ein weiteres harmonisches Fünf-Punkte-Muster (X, A, B, C, D) mit ähnlichem Aufbau wie der Gartley, doch Punkt „D“ REICHT ÜBER Punkt „X“ HINAUS, statt nur bis dorthin zurückzusetzen.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom Gartley?",
    "b": "<p>Während Punkt „D“ beim Gartley typischerweise bei <strong style=\"color:#CC66FF\">einem 78,6-%-Retracement des X-A-Schenkels</strong> liegt, reicht Punkt „D“ beim Butterfly DARÜBER HINAUS, typischerweise bis zu einer 127–161,8-%-Extension, was eine extremere Bewegung signalisiert.</p>"
   },
   {
    "t": "Warum zählt dieser Unterschied in der Praxis?",
    "b": "<p>Der Butterfly signalisiert eine mögliche Umkehr <strong style=\"color:#CC66FF\">nach einer größeren, extremeren Bewegung</strong> als der Gartley — was bedeuten kann, dass man beim Butterfly zugleich auch auf anderen Indikatoren einen stärkeren Überkauft-/Überverkauft-Zustand sieht.</p>"
   },
   {
    "t": "Warum verlangt auch er hohe Präzision?",
    "b": "<p>Wie der Gartley verlangt der Butterfly <strong style=\"color:#CC66FF\">strenge Fibonacci-Verhältnisse</strong> — sind sie nicht exakt genug, kann man nicht von einem echten Butterfly sprechen, sondern nur von zufälliger Kursbewegung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet den Butterfly gegenüber dem Gartley?",
    "o": [
     "Er hat weniger Punkte, was einen einfacheren Aufbau ergibt",
     "Punkt „D“ reicht über Punkt „X“ hinaus, statt nur bis dorthin zurückzusetzen",
     "Er signalisiert stets eine kleinere Bewegung als der Gartley, was seine Wirkung begrenzt",
     "Er enthält nie Fibonacci-Verhältnisse, anders als der Gartley"
    ],
    "e": "Beim Butterfly reicht Punkt „D“ über Punkt „X“ hinaus, anders als beim Retracement des Gartley."
   },
   {
    "q": "Welches Verhältnis kennzeichnet typischerweise Punkt „D“ des Butterfly?",
    "o": [
     "Eine 127–161,8-%-Extension",
     "Es gibt kein festgelegtes Verhältnis; der Trader kann frei wählen",
     "50 %, was eher das Retracement-Niveau des Gartley ist",
     "Stets genau 100 %, also die gesamte ursprüngliche Bewegung"
    ],
    "e": "Punkt „D“ des Butterfly liegt typischerweise bei einer 127–161,8-%-Extension."
   },
   {
    "q": "Warum kann der Butterfly einen extremeren Marktzustand signalisieren als der Gartley?",
    "o": [
     "Weil der Butterfly stets bei kleineren Bewegungen erscheint",
     "Seine größere Extension geht wohl auch anderswo mit stärkerem Überkauft-Zustand einher",
     "Tut er nicht, er zeigt stets dieselbe moderate Bewegung",
     "Weil der Butterfly sich in keiner Weise auf andere Indikatoren bezieht"
    ],
    "e": "Der Butterfly signalisiert eine Umkehr nach einer größeren, extremeren Bewegung, wohl mit stärkerem Überkauft-Zustand."
   },
   {
    "q": "Warum verlangt auch der Butterfly hohe Präzision?",
    "o": [
     "Er verlangt strenge Fibonacci-Verhältnisse, sonst ist er kein echter Butterfly",
     "Weil er nur theoretisch ist und in echten Marktdaten nicht existiert",
     "Weil sich der Butterfly im praktischen Trading nie anwenden lässt",
     "Tut er nicht, jedes ungefähre Verhältnis ist zur Erkennung akzeptabel"
    ],
    "e": "Auch der Butterfly verlangt strenge Fibonacci-Verhältnisse, sonst gilt er nicht als echtes Muster."
   },
   {
    "q": "Was haben Gartley- und Butterfly-Muster gemeinsam?",
    "o": [
     "Beide sind Fünf-Punkte-Strukturen auf Basis von Fibonacci-Verhältnissen",
     "Der Gartley enthält nie einen Punkt D, anders als der Butterfly",
     "Nur der Butterfly existiert wirklich; der Gartley bleibt theoretisch",
     "Beide sind völlig zufällige, musterlose Chartformationen"
    ],
    "e": "Beide sind Fünf-Punkte-Strukturen auf Basis von Fibonacci-Verhältnissen und unterscheiden sich nur in der Lage von Punkt D."
   }
  ]
 },
 "245": {
  "t": "Das Harami-Cross-Muster",
  "s": "Eine besondere Harami-Variante, bei der die zweite Kerze ein Doji ist",
  "cards": [
   {
    "t": "Was ist das Harami Cross?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Harami Cross</strong> ist eine besondere Variante des früher gelernten Harami, bei der die kleine zweite Kerze nicht nur klein, sondern tatsächlich ein <strong style=\"color:#CC66FF\">Doji</strong> ist — Eröffnung und Schluss fast identisch.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"23.0\" width=\"16\" height=\"99.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"67.2\" x2=\"166.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"72.8\" width=\"16\" height=\"5.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Harami Cross: die winzige zweite Kerze ist Doji-förmig</p>"
   },
   {
    "t": "Warum ist es ein stärkeres Signal als ein einfaches Harami?",
    "b": "<p>Weil ein Doji <strong style=\"color:#CC66FF\">schon für sich Unentschlossenheit signalisiert</strong>, vereint das Harami Cross die Stärke beider Muster — die Harami-Struktur (kleine Kerze in einer großen) UND die extreme Unentschlossenheit des Doji ergeben zusammen eine stärkere Warnung.</p>"
   },
   {
    "t": "Wie passt es in die früher gelernte Rangfolge der Muster?",
    "b": "<p>In der früher gelernten <strong style=\"color:#CC66FF\">Rangfolge der Kerzenmuster</strong> galt das einfache Harami als schwächeres Signal — das Harami Cross gleicht diese Schwäche durch den Doji teilweise aus, braucht aber weiterhin Bestätigung.</p>"
   },
   {
    "t": "Wann ist dieses Muster am bedeutsamsten?",
    "b": "<p>Wie jedes Unentschlossenheitssignal ist das Harami Cross <strong style=\"color:#CC66FF\">an einem wichtigen Niveau am Ende eines Trends</strong> am bedeutsamsten — warte auf die Bestätigung der nächsten Kerze, bevor du dich voll festlegst.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Harami Cross?",
    "o": [
     "Eine besondere Variante des Harami, bei der die zweite Kerze ein Doji ist",
     "Ein völlig neues Muster ohne Bezug zum Harami",
     "Eine Art Engulfing-Muster, das den Körper der vorigen Kerze verschluckt",
     "Ein anderer Name für den Marubozu, eine starke Kerze ohne Dochte"
    ],
    "e": "Das Harami Cross ist eine besondere Variante des Harami, bei der die zweite Kerze ein Doji ist."
   },
   {
    "q": "Warum ist das Harami Cross ein stärkeres Signal als ein einfaches Harami?",
    "o": [
     "Harami-Struktur und Unentschlossenheit des Doji ergeben zusammen ein stärkeres Signal",
     "Weil ein Doji nie Unentschlossenheit signalisiert, entgegen seiner Definition",
     "Weil das Harami Cross stets größer ist als ein einfaches Harami",
     "Ist es nicht, es bleibt in jedem Fall genau gleich bedeutsam"
    ],
    "e": "Durch die Verbindung von Harami-Struktur und Doji-Unentschlossenheit gibt das Harami Cross ein stärkeres Signal."
   },
   {
    "q": "Wie passt das Harami Cross in die früher gelernte Rangfolge der Muster?",
    "o": [
     "Es ist in jedem Vergleich stets stärker als das Engulfing",
     "Es hat keinen Platz in der Rangfolge und fällt ganz aus den früheren Kategorien",
     "Es gleicht die Schwäche des einfachen Harami teilweise aus, braucht aber weiterhin Bestätigung",
     "Es gilt ausnahmslos stets als schwächstes Signal aller Muster"
    ],
    "e": "Das Harami Cross gleicht die Schwäche des Harami teilweise aus, braucht aber weiterhin Bestätigung."
   },
   {
    "q": "Warum nach einem Harami Cross auf eine bestätigende Kerze warten?",
    "o": [
     "Weil das Harami-Muster an keinem Markt je funktioniert",
     "Nicht nötig; man kann stets sofort ohne Überlegung oder Analyse einsteigen",
     "Auch mit Doji bleibt die Harami-Familie ein bescheidenes Signal",
     "Weil das Warten auf eine bestätigende Kerze den Trade risikolos macht"
    ],
    "e": "Das Harami gilt als schwächeres Signal, daher lohnt sich das Warten auf eine bestätigende Kerze."
   },
   {
    "q": "Worin ähnelt das bärische Harami Cross dem einfachen bärischen Harami?",
    "o": [
     "Es ist ein Indikator zur genauen Volumenmessung, kein Kerzenmuster",
     "Beide erscheinen nach einer großen grünen Kerze, als bärisches Signal",
     "Es ist in jeder Hinsicht gleich dem bullischen Harami, ohne Unterschied",
     "Eine Kerze mit kleinem Körper nach einer großen roten, was ein bullisches Signal gäbe"
    ],
    "e": "Beide folgen auf eine große grüne Kerze mit einer kleineren und geben ein bärisches Signal."
   }
  ]
 },
 "248": {
  "t": "Piercing Line und Dark Cloud Cover",
  "s": "Zwei-Kerzen-Muster, die tief in den vorigen Körper eindringen",
  "cards": [
   {
    "t": "Was ist eine Piercing Line?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Piercing Line</strong> ist ein bullisches Muster: Auf eine große rote Kerze folgt eine grüne, die ÜBER DER MITTE des vorigen Körpers schließt (aber dessen Eröffnung nicht erreicht) — sie zeigt eine teilweise, aber deutliche Erholung.</p>"
   },
   {
    "t": "Was ist eine Dark Cloud Cover?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Dark Cloud Cover</strong> (dunkle Wolkendecke) ist ihr Spiegelbild: Auf eine große grüne Kerze folgt eine rote, die UNTER der Mitte des vorigen Körpers schließt — ein bärisches Signal.</p>"
   },
   {
    "t": "Worin unterscheidet sie sich vom Engulfing-Muster?",
    "b": "<p>Beim Engulfing-Muster <strong style=\"color:#CC66FF\">umschließt die zweite Kerze die erste VOLLSTÄNDIG</strong> — bei Piercing Line/Dark Cloud Cover dringt die zweite Kerze nur TEILWEISE ein (bis zur Körpermitte), was ein schwächeres, aber dennoch bedeutsames Signal gibt.</p>"
   },
   {
    "t": "Warum zählt die Regel „mindestens über die Mitte“?",
    "b": "<p>Erreicht die zweite Kerze <strong style=\"color:#CC66FF\">die Mitte des vorigen Körpers nicht</strong>, ist das Muster keine gültige Piercing Line oder Dark Cloud Cover — eine konkrete, messbare Schwelle, die es von einem schwächeren, unbedeutenden Rücksetzer trennt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist eine Piercing Line?",
    "o": [
     "Ein bärisches Muster, das stets tief und niedrig schließt",
     "Ein bärisches Muster, bei dem die zweite Kerze unter dem Körper schließt",
     "Ein bullisches Muster, bei dem die zweite Kerze über der Körpermitte schließt",
     "Die vom Broker festgelegte Mindesteinsatzgröße"
    ],
    "e": "Die Piercing Line ist ein bullisches Muster, bei dem die zweite Kerze über der Mitte des vorigen Körpers schließt."
   },
   {
    "q": "Was ist eine Dark Cloud Cover?",
    "o": [
     "Das Spiegelbild der Piercing Line, mit bärischem Signal",
     "Ein bullisches Muster, eine Variante der Piercing Line",
     "Ein technischer Indikator, der das Volumen verfolgt",
     "In jeder Hinsicht genau dasselbe wie die Piercing Line"
    ],
    "e": "Die Dark Cloud Cover spiegelt die Piercing Line: ein bärisches Signal mit einer Kerze, die unter der Körpermitte schließt."
   },
   {
    "q": "Worin unterscheidet sie sich vom Engulfing?",
    "o": [
     "Das Engulfing-Muster hat nie eine echte Bedeutung",
     "Das Engulfing umschließt vollständig; dieses Muster reicht nur bis zur Mitte",
     "Die Piercing Line hat stets einen größeren Körper als das Engulfing",
     "Piercing Line und Engulfing unterscheiden sich in nichts"
    ],
    "e": "Beim Engulfing umschließt die zweite Kerze die erste vollständig; hier reicht sie nur bis zur Mitte."
   },
   {
    "q": "Warum zählt die Regel „mindestens bis zur Mitte“?",
    "o": [
     "Weil sich diese Regel an einem echten Markt nie anwenden lässt",
     "Tut sie nicht, jedes kleine Eindringen reicht stets",
     "Sie gibt eine konkrete Schwelle, die es von einem unbedeutenden Rücksetzer trennt",
     "Weil sich die Mitte mit keinem Werkzeug genau messen lässt"
    ],
    "e": "Die Regel gibt eine konkrete, messbare Schwelle, die ein gültiges Muster von einem unbedeutenden Rücksetzer trennt."
   },
   {
    "q": "Was signalisiert eine Dark Cloud Cover?",
    "o": [
     "Mit Sicherheit einen weiter starken Anstieg in den nächsten Tagen",
     "Nichts, sie ist nur ästhetische Dekoration im Chart",
     "Ein bärisches Signal, eine mögliche Umkehr nach einem Aufwärtstrend",
     "Stets einen sofortigen, extremen, garantierten Kursrückgang"
    ],
    "e": "Die Dark Cloud Cover ist ein bärisches Signal und deutet am Ende eines Aufwärtstrends auf eine mögliche Umkehr."
   }
  ]
 },
 "250": {
  "t": "Harmonische Muster — der Bat",
  "s": "Die dritte häufige harmonische Form, mit flacherem Retracement",
  "cards": [
   {
    "t": "Was ist das Bat-Muster?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Bat</strong> (Fledermaus) ist das dritte häufige harmonische Fünf-Punkte-Muster — wie beim Gartley bleibt Punkt „D“ INNERHALB von Punkt „X“, aber bei einem FLACHEREN Retracement, typischerweise 88,6 %.</p>"
   },
   {
    "t": "Worin unterscheidet er sich von Gartley und Butterfly?",
    "b": "<p>Die drei Muster unterscheiden sich in der Lage von Punkt „D“: <strong style=\"color:#CC66FF\">Gartley ~78,6 %, Bat ~88,6 % (beide innerhalb von X), Butterfly ~127–161,8 % (jenseits von X)</strong> — dieses Spektrum hilft, sie zu unterscheiden.</p>"
   },
   {
    "t": "Warum zählt die genaue Unterscheidung?",
    "b": "<p>Verwechselst du die Muster, setzt du womöglich <strong style=\"color:#CC66FF\">ein falsches Ziel- oder Stop-Niveau</strong> — jedes harmonische Muster hat eigene, spezifische Verhältnisse, die sich nicht austauschen lassen.</p>"
   },
   {
    "t": "Warum musst du als Anfänger nicht alle drei auswendig lernen?",
    "b": "<p>Die meisten Trading-Programme <strong style=\"color:#CC66FF\">erkennen und markieren</strong> diese Muster automatisch — es geht darum, das Konzept zu VERSTEHEN (exakte Fibonacci-Verhältnisse, die X-A-B-C-D-Struktur), nicht jedes Verhältnis aus dem Kopf zu berechnen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Bat-Muster?",
    "o": [
     "Punkt D reicht stets über X hinaus, was eher das Merkmal des Butterfly ist",
     "Punkt D bleibt innerhalb von X, typischerweise bei einem 88,6-%-Retracement",
     "Es kommt nur bei Kryptowährungen vor, nie in anderen Anlageklassen",
     "Es enthält nie Fibonacci-Verhältnisse, gegen das Wesen harmonischer Muster"
    ],
    "e": "Beim Bat bleibt Punkt D innerhalb von X, typischerweise bei einem 88,6-%-Retracement."
   },
   {
    "q": "Wie lassen sich die drei Muster nach der Lage von Punkt D ordnen?",
    "o": [
     "Alle liegen auf genau demselben Niveau, ohne Unterschied",
     "Butterfly, Bat, Gartley, alle in derselben Lage",
     "Gartley (~78,6 %), Bat (~88,6 %), Butterfly (~127–161,8 %, jenseits von X)",
     "Kein Unterschied; die drei sind im Aufbau praktisch identisch"
    ],
    "e": "Die drei unterscheiden sich in der Lage von Punkt D: Gartley, Bat und Butterfly mit immer größerer Ausdehnung."
   },
   {
    "q": "Warum zählt die genaue Unterscheidung harmonischer Muster?",
    "o": [
     "Weil eine Unterscheidung nie möglich ist; sie sind zu ähnlich",
     "Weil in der Marktpraxis nur ein harmonisches Muster wirklich existiert",
     "Eine Verwechslung kann zu falschem Ziel- oder Stop-Niveau führen",
     "Für die Handelsentscheidung ist egal, welches man erkennt"
    ],
    "e": "Eine Verwechslung kann ein falsches Ziel- oder Stop-Niveau ergeben, weil jedes eigene Verhältnisse hat."
   },
   {
    "q": "Warum müssen Anfänger nicht jedes harmonische Verhältnis aus dem Kopf berechnen?",
    "o": [
     "Die meisten Trading-Programme erkennen und markieren diese Muster automatisch",
     "Weil sich harmonische Muster nie ohne exakte Berechnung nutzen lassen",
     "Weil harmonische Muster veraltet sind und praktisch niemand sie nutzt",
     "Weil diese Muster keine Präzision brauchen; jedes Verhältnis ist akzeptabel"
    ],
    "e": "Die meisten Trading-Programme erkennen und markieren harmonische Muster automatisch."
   },
   {
    "q": "Was haben alle drei harmonischen Muster gemeinsam?",
    "o": [
     "Jedes bleibt eine völlig zufällige, musterlose Chartformation",
     "Jedes beruht auf genau demselben Verhältnis, ohne Unterschied",
     "Jedes folgt der X-A-B-C-D-Struktur mit exakten Fibonacci-Verhältnissen",
     "Nur der Butterfly enthält Fibonacci-Verhältnisse; die anderen beiden nicht"
    ],
    "e": "Alle drei folgen derselben X-A-B-C-D-Struktur, mit exakten, aber unterschiedlichen Verhältnissen."
   }
  ]
 },
 "252": {
  "t": "Der Williams-%R-Indikator",
  "s": "Ein dem Stochastik ähnlicher Momentum-Oszillator, aber auf umgekehrter Skala",
  "cards": [
   {
    "t": "Was ist Williams %R?",
    "b": "<p><strong style=\"color:#CC66FF\">Williams %R</strong> ist ein Momentum-Oszillator, der misst, wo der Schlusskurs innerhalb der jüngsten Kursspanne liegt — wie der Stochastik, aber auf einer <strong style=\"color:#CC66FF\">umgekehrten Skala von 0 bis −100</strong>.</p>"
   },
   {
    "t": "Welcher Bereich ist die Überkauft-/Überverkauft-Zone?",
    "b": "<p>Traditionell gilt ein Wert über −20 als <strong style=\"color:#CC66FF\">überkauft</strong>, unter −80 als <strong style=\"color:#CC66FF\">überverkauft</strong>.</p>"
   },
   {
    "t": "Warum ist die Skala gegenüber dem Stochastik umgekehrt?",
    "b": "<p>Die ursprüngliche Formel von Larry Williams liefert <strong style=\"color:#CC66FF\">negative Werte</strong>, von 0 bis −100 — reine Rechenkonvention; die zugrunde liegende Logik ist dieselbe wie beim Stochastik.</p>"
   },
   {
    "t": "Warum kann er schneller signalisieren als der RSI?",
    "b": "<p>Williams %R reagiert <strong style=\"color:#CC66FF\">empfindlicher und schneller</strong> auf Kursbewegungen als der RSI — ein Vorteil für schnelle Signale, aber auch ein Nachteil, da er mehr Fehlsignale geben kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst Williams %R?",
    "o": [
     "Das gesamte tägliche Handelsvolumen, andere Daten ignorierend",
     "Was dir der Broker pro Tag berechnet",
     "Die genaue Bestimmung der offiziellen Marktöffnungszeit",
     "Die Lage des Schlusskurses in der jüngsten Kursspanne, auf umgekehrter Skala"
    ],
    "e": "Williams %R misst, wo der Schlusskurs in der jüngsten Kursspanne liegt, auf einer Skala von 0 bis −100."
   },
   {
    "q": "Welcher Wert signalisiert traditionell einen überkauften Zustand?",
    "o": [
     "0, was theoretisch in der Praxis nie vorkommen kann",
     "Genau −50, der neutrale Mittelpunkt der Skala",
     "Ein Wert über −20",
     "Ein Wert unter −80, was eher die überverkaufte Zone bedeutet"
    ],
    "e": "Traditionell gilt auf der Williams-%R-Skala ein Wert über −20 als überkauft."
   },
   {
    "q": "Worin ähnelt Williams %R dem Stochastik-Oszillator?",
    "o": [
     "Beide messen die Lage des Schlusskurses in der jüngsten Kursspanne",
     "Der Stochastik nutzt nie eine Kursspanne und stützt sich ganz auf andere Daten",
     "Williams %R misst nur das Volumen, überhaupt nicht den Kurs",
     "Gar nicht, es sind Indikatoren mit völlig unabhängiger Logik"
    ],
    "e": "Beide Indikatoren messen, wo der Schlusskurs in der jüngsten Kursspanne liegt, nur auf verschiedenen Skalen."
   },
   {
    "q": "Warum kann Williams %R empfindlicher sein als der RSI?",
    "o": [
     "Weil der RSI praktisch nie auf eine Kursbewegung reagiert",
     "Ist er nicht, beide Indikatoren reagieren genau gleich schnell",
     "Weil sich Williams %R nur auf Wochencharts berechnen lässt",
     "Er reagiert schneller auf Kursbewegungen, kann daher aber mehr Fehlsignale geben"
    ],
    "e": "Williams %R reagiert empfindlicher und schneller als der RSI — ein Vorteil, aber durch mehr Fehlsignale auch ein Nachteil."
   },
   {
    "q": "Wer hat den Williams-%R-Indikator entwickelt?",
    "o": [
     "Das Technikteam des Brokers, als interne Entwicklung",
     "Ein unbekannter, nicht identifizierter Trader im frühen 20. Jahrhundert",
     "Larry Williams",
     "J. Welles Wilder, der eigentlich für andere Indikatoren bekannter ist"
    ],
    "e": "Williams %R wurde von Larry Williams entwickelt, nach dem der Indikator benannt ist."
   }
  ]
 },
 "253": {
  "t": "CCI — Commodity Channel Index",
  "s": "Misst, wie weit der Kurs von seinem statistischen Durchschnitt abweicht",
  "cards": [
   {
    "t": "Was ist die Grundidee des CCI?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Commodity Channel Index (CCI)</strong> misst, wie weit der aktuelle Kurs vom <strong style=\"color:#CC66FF\">statistischen Durchschnittskurs</strong> abweicht — ursprünglich wurde er entwickelt, um Zyklen an Rohstoffmärkten zu erkennen.</p>"
   },
   {
    "t": "Welches Niveau signalisiert einen Extremzustand?",
    "b": "<p>Ein Wert <strong style=\"color:#CC66FF\">über +100</strong> kann überkauft, <strong style=\"color:#CC66FF\">unter −100</strong> überverkauft signalisieren, obwohl sich der CCI theoretisch in einem <strong style=\"color:#CC66FF\">unbegrenzten Bereich</strong> bewegen kann.</p>"
   },
   {
    "t": "Wie unterscheidet sich das von der 0–100-Skala des RSI?",
    "b": "<p>Der RSI ist stets zwischen 0 und 100 <strong style=\"color:#CC66FF\">begrenzt</strong>, während der CCI <strong style=\"color:#CC66FF\">theoretisch unbegrenzt ausschlagen</strong> kann — was hilft, die Stärke extremer Trends zu messen.</p>"
   },
   {
    "t": "Wofür nutzt man ihn heute in der Praxis?",
    "b": "<p>Obwohl ursprünglich für Rohstoffe gedacht, wird er heute auf <strong style=\"color:#CC66FF\">jeden Wert</strong> angewandt — nützlich sowohl zur Trendfolge als auch zum Erkennen von Divergenzen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst der CCI?",
    "o": [
     "Wie weit der aktuelle Kurs vom statistischen Durchschnitt abweicht",
     "Das Verhältnis von Tagesvolumen zu Durchschnittsvolumen",
     "Die durchschnittliche Länge der Kerzendochte",
     "Die Trendrichtung auf Basis zweier gleitender Durchschnitte"
    ],
    "e": "Der CCI misst, wie weit der aktuelle Kurs vom statistischen Durchschnitt eines Zeitraums abweicht."
   },
   {
    "q": "Für welchen Markt wurde der CCI ursprünglich entwickelt?",
    "o": [
     "Nur für den Anleihemarkt, unter Ausschluss anderer Anlageklassen",
     "Für Rohstoffmärkte",
     "Nur für Forex, nie auf eine andere Anlageklasse angewandt",
     "Nur für Kryptowährungen, die es damals noch gar nicht gab"
    ],
    "e": "Der CCI wurde ursprünglich zum Erkennen von Zyklen an Rohstoffmärkten entwickelt, daher sein Name."
   },
   {
    "q": "Wie unterscheidet sich die CCI-Skala von der des RSI?",
    "o": [
     "Der RSI ist theoretisch unbegrenzt, der CCI bleibt stets in 0–100",
     "Kein wesentlicher Unterschied, beide sind genau auf 0–100 begrenzt",
     "Der CCI kann sich theoretisch unbegrenzt bewegen; der RSI ist auf 0–100 begrenzt",
     "Der CCI kann nie über 100 steigen, anders als der unbegrenzte RSI"
    ],
    "e": "Der RSI ist stets auf 0–100 begrenzt, während sich der CCI theoretisch unbegrenzt bewegen kann."
   },
   {
    "q": "Welcher Wert kann beim CCI einen extrem überkauften Zustand signalisieren?",
    "o": [
     "50, was in einer echten Berechnung theoretisch nie vorkommen kann",
     "Ein Wert unter −100, was eher die überverkaufte Zone bedeutet",
     "Ein Wert über +100",
     "Genau 0, der neutrale Mittelpunkt der Skala"
    ],
    "e": "Ein CCI-Wert über +100 kann traditionell einen überkauften Zustand signalisieren."
   },
   {
    "q": "Wofür lässt sich der CCI heute über seinen ursprünglichen Rohstoffzweck hinaus nutzen?",
    "o": [
     "Nur zur Bestimmung täglicher Öffnungszeiten, kein anderer Zweck",
     "Weiterhin streng nur für Rohstoffe, für nichts anderes",
     "Nur zum Aufaddieren von Handelsgebühren",
     "Zur Trendfolge und zum Erkennen von Divergenzen bei jedem Wert"
    ],
    "e": "Heute lässt sich der CCI auf jeden Wert zur Trendfolge und zum Erkennen von Divergenzen anwenden."
   }
  ]
 },
 "254": {
  "t": "Der Aroon-Indikator",
  "s": "Misst Stärke und Beginn eines Trends in Abhängigkeit von der Zeit",
  "cards": [
   {
    "t": "Was ist die Grundidee des Aroon-Indikators?",
    "b": "<p><strong style=\"color:#CC66FF\">Aroon</strong> misst, wie viel Zeit seit dem letzten Hoch oder Tief vergangen ist — der Name stammt aus dem Sanskrit und bedeutet <strong style=\"color:#CC66FF\">„erstes Licht der Morgendämmerung“</strong>, ein Verweis auf den Beginn eines neuen Trends.</p>"
   },
   {
    "t": "Woraus besteht das Aroon-System?",
    "b": "<p>Aus zwei Linien: <strong style=\"color:#CC66FF\">Aroon Up</strong> (auf Basis der Zeit seit dem jüngsten Hoch) und <strong style=\"color:#CC66FF\">Aroon Down</strong> (auf Basis der Zeit seit dem jüngsten Tief), beide auf einer Skala von 0–100.</p>"
   },
   {
    "t": "Was signalisiert ein hohes Aroon Up bei niedrigem Aroon Down?",
    "b": "<p>Es signalisiert einen <strong style=\"color:#CC66FF\">starken Aufwärtstrend</strong> — ein frisches Hoch, ein altes Tief, eine typisch bullische Konstellation.</p>"
   },
   {
    "t": "Wann kreuzen sich die Aroon-Linien?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Kreuzung</strong> von Aroon Up und Down gilt oft als Zeichen eines Trendwechsels, ganz ähnlich wie eine Kreuzung gleitender Durchschnitte.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst der Aroon-Indikator?",
    "o": [
     "Die durchschnittliche Breite der täglichen Kursspanne",
     "Den Abstand zwischen Volumenspitzen",
     "Wie viel Zeit seit dem letzten Hoch oder Tief vergangen ist",
     "Die Divergenz zwischen Volumen und Kurs"
    ],
    "e": "Aroon misst, wie viel Zeit innerhalb eines Zeitraums seit dem letzten Hoch oder Tief vergangen ist."
   },
   {
    "q": "Woraus besteht das Aroon-System?",
    "o": [
     "Nur aus Zahlen, ohne sichtbare Linie im Chart",
     "Aus einer einzigen Linie; der Indikator hat keine weitere Komponente",
     "Aus den Linien Aroon Up und Aroon Down",
     "Aus drei Linien, was den Indikator unnötig verkomplizieren würde"
    ],
    "e": "Das Aroon-System besteht aus zwei Linien, Aroon Up und Aroon Down, beide auf einer Skala von 0–100."
   },
   {
    "q": "Was signalisiert ein hohes Aroon Up zusammen mit einem niedrigen Aroon Down?",
    "o": [
     "Einen starken Abwärtstrend, im Widerspruch zur Bedeutung eines hohen Aroon Up",
     "Einen starken Aufwärtstrend",
     "Nichts, diese Kombination hat am Markt nie echte Bedeutung",
     "Völlige Unsicherheit über die Marktrichtung, ohne Muster"
    ],
    "e": "Ein hohes Aroon Up bei niedrigem Aroon Down signalisiert einen starken Aufwärtstrend."
   },
   {
    "q": "Was kann eine Kreuzung der Linien Aroon Up und Down signalisieren?",
    "o": [
     "Nichts, Kreuzungen zählen in der Marktanalyse nie",
     "Stets sofortige, extreme, garantierte Volatilität am Markt",
     "Einen möglichen Trendwechsel",
     "Dass die Börse für den Rest der Sitzung schließen muss"
    ],
    "e": "Eine Aroon-Kreuzung gilt oft als Zeichen eines möglichen Trendwechsels."
   },
   {
    "q": "Woher stammt der Name Aroon?",
    "o": [
     "Aus einem Sanskrit-Wort, das „erstes Licht der Morgendämmerung“ bedeutet",
     "Vom Namen einer Entwicklerfirma, die den Marktstandard des Indikators setzte",
     "Aus einer zufälligen Buchstabenkombination ohne Bedeutung",
     "Vom offiziellen Produktnamen des Brokers, zu Marketingzwecken"
    ],
    "e": "Der Name Aroon stammt aus einem Sanskrit-Wort für „erstes Licht der Morgendämmerung“, ein Verweis auf den Beginn eines neuen Trends."
   }
  ]
 },
 "260": {
  "t": "Equal Highs und Equal Lows",
  "s": "Wenn der Kurs zweimal dasselbe Niveau trifft und Liquidität sammelt",
  "cards": [
   {
    "t": "Was ist das Equal-Highs-Phänomen (EQH)?",
    "b": "<p><strong style=\"color:#CC66FF\">Equal Highs</strong> (gleiche Hochs) entstehen, wenn der Kurs dasselbe Hochniveau <strong style=\"color:#CC66FF\">zweimal oder öfter</strong> erreicht, ohne es nennenswert zu brechen.</p>"
   },
   {
    "t": "Warum zählt das im Licht des früher gelernten Liquidity Grab?",
    "b": "<p>Am Equal-Highs-Niveau platzieren viele Trader <strong style=\"color:#CC66FF\">Stop-Losses</strong> für Shorts — diese gebündelte Liquidität kann ein attraktives Ziel für einen Liquidity Grab sein.</p>"
   },
   {
    "t": "Was ist das Gegenstück Equal Lows?",
    "b": "<p><strong style=\"color:#CC66FF\">Equal Lows</strong> sind dasselbe Phänomen nach unten — ein zweimal berührtes Tief, an dem sich die Stops von Long-Haltern bündeln können.</p>"
   },
   {
    "t": "Warum beobachten Trader diese Niveaus?",
    "b": "<p>Nachdem ein Equal-High/Low-Niveau „abgeräumt“ wurde, kann oft eine <strong style=\"color:#CC66FF\">starke Umkehr</strong> folgen, weil die gebündelte Liquidität „aufgebraucht“ ist.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Equal-Highs-Phänomen?",
    "o": [
     "Wenn der Kurs immer höhere Hochs erreicht",
     "Wenn der Kurs ununterbrochen ohne Halt steigt",
     "Wenn zwei aufeinanderfolgende Hochs auf verschiedener Höhe schließen",
     "Wenn der Kurs dasselbe Hochniveau zweimal oder öfter erreicht"
    ],
    "e": "Equal Highs entstehen, wenn der Kurs dasselbe Hochniveau zweimal oder öfter erreicht."
   },
   {
    "q": "Warum hängen Equal Highs mit der früher gelernten Liquidity-Grab-Theorie zusammen?",
    "o": [
     "Weil ein Liquidity Grab sich nie auf ein bestimmtes Kursniveau bezieht",
     "Am EQH-Niveau gebündelte Stops können ein attraktives Liquidity-Grab-Ziel sein",
     "Tun sie nicht, es bleiben völlig unabhängige Konzepte",
     "Weil Equal Highs einen Liquidity Grab stets völlig ausschließen"
    ],
    "e": "Die am Equal-Highs-Niveau gebündelte Liquidität (Stops) kann ein attraktives Ziel für einen Liquidity Grab sein."
   },
   {
    "q": "Was ist das Equal-Lows-Phänomen?",
    "o": [
     "Ein zweimal berührtes Tief, an dem sich die Stops von Long-Haltern bündeln können",
     "Der offizielle, vorab angekündigte Schluss des Tageshandels",
     "Eine Folge immer tieferer Tiefs",
     "In jeder Hinsicht dasselbe wie Equal Highs, ohne Unterschied"
    ],
    "e": "Equal Lows sind ein zweimal berührtes Tief, an dem sich die Stops von Long-Haltern bündeln können."
   },
   {
    "q": "Was erwarten viele, nachdem diese Niveaus abgeräumt wurden?",
    "o": [
     "Nichts, auf ein Abräumen folgt nie eine nennenswerte Bewegung",
     "Eine weitere Bewegung in Richtung des Abräumens",
     "Eine starke Umkehr, weil die gebündelte Liquidität „aufgebraucht“ ist",
     "Dass der Markt für diesen Handelstag offiziell angehalten wird"
    ],
    "e": "Nach dem Abräumen eines Equal High/Low kann oft eine starke Umkehr folgen, weil die gebündelte Liquidität aufgebraucht ist."
   },
   {
    "q": "Warum brechen Equal-High/Low-Niveaus oft nicht viel weiter?",
    "o": [
     "Weil der Kurs diese Niveaus im echten Handel nie erreicht",
     "Bei der zweiten Berührung holt sich der Kurs oft nur die Liquidität, bevor er umkehrt",
     "Weil das Gesetz das Brechen solcher Niveaus an jedem Markt verbietet",
     "Weil Trader ihre Positionen stets bei der ersten Berührung schließen"
    ],
    "e": "Bei der zweiten Berührung holt sich der Kurs oft nur die Liquidität und kehrt dann um, ohne viel weiter zu brechen."
   }
  ]
 },
 "261": {
  "t": "Premium- und Discount-Zonen",
  "s": "Ein relatives Preiskonzept, gemessen am Gleichgewicht des Marktes",
  "cards": [
   {
    "t": "Was ist die Premium-Zone?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Premium-Zone</strong> ist die obere Hälfte einer bestimmten Bewegung, in der der Kurs relativ zu dieser Spanne als „teuer“ gilt — typischerweise über dem 50-%-Niveau.</p>"
   },
   {
    "t": "Was ist die Discount-Zone?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Discount-Zone</strong> ist die untere Hälfte der Bewegung, in der der Kurs relativ zur Spanne als „billig“ gilt — typischerweise unter dem 50-%-Niveau.</p>"
   },
   {
    "t": "Wie nutzt man dieses Konzept praktisch?",
    "b": "<p>Viele suchen Kaufgelegenheiten in der <strong style=\"color:#CC66FF\">Discount-Zone</strong> und Verkaufs-/Short-Gelegenheiten in der <strong style=\"color:#CC66FF\">Premium-Zone</strong>, ganz ähnlich wie beim Fibonacci-Retracement.</p>"
   },
   {
    "t": "Worin ähnelt es dem Fibonacci-Retracement?",
    "b": "<p>Beide Konzepte untersuchen die <strong style=\"color:#CC66FF\">relative Lage</strong> innerhalb einer Bewegung — das 50-%-Niveau ist die Basis der Premium/Discount-Teilung, ganz wie das 50-%-Retracement-Niveau bei Fibonacci.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Premium-Zone?",
    "o": [
     "Jedes Kursband, in dem das Volumen überdurchschnittlich ist",
     "Die obere Hälfte einer Bewegung, in der der Kurs relativ zur Spanne als teuer gilt",
     "Die untere Hälfte einer Bewegung, in der der Kurs als billig gilt",
     "Die untere Hälfte der Bewegung, in der der Kurs günstig ist"
    ],
    "e": "Die Premium-Zone ist die obere Hälfte einer Bewegung, in der der Kurs relativ zur Spanne als teuer gilt."
   },
   {
    "q": "Was ist die Discount-Zone?",
    "o": [
     "Der obere Rand der Spanne, wo der Kurs am teuersten ist",
     "Die obere Hälfte der Bewegung, in der der Kurs teuer ist",
     "Die untere Hälfte einer Bewegung, in der der Kurs relativ zur Spanne als billig gilt",
     "Das mittlere Drittel der gesamten Kursspanne"
    ],
    "e": "Die Discount-Zone ist die untere Hälfte einer Bewegung, in der der Kurs relativ zur Spanne als billig gilt."
   },
   {
    "q": "Wo suchen viele mit diesem Konzept Kaufgelegenheiten?",
    "o": [
     "In der Premium-Zone, was eher Verkaufsgelegenheiten bedeutet",
     "Stets genau in der Mitte der Spanne, unabhängig von der Zone",
     "In der Discount-Zone",
     "Mit diesem Konzept sucht man nie Kaufgelegenheiten"
    ],
    "e": "Viele suchen Kaufgelegenheiten in der Discount-Zone (der unteren Hälfte der Bewegung)."
   },
   {
    "q": "Worin ähnelt das Premium/Discount-Konzept dem Fibonacci-Retracement?",
    "o": [
     "Das Fibonacci-Retracement bezieht sich nie auf die Lage innerhalb einer Bewegung",
     "Keine nennenswerte Ähnlichkeit; sie sind völlig unabhängig",
     "Das Premium/Discount-Konzept gilt nur für Forex",
     "Beide untersuchen die relative Lage innerhalb einer Bewegung, um das 50-%-Niveau"
    ],
    "e": "Beide untersuchen die relative Lage innerhalb einer Bewegung; das 50-%-Niveau ist jeweils die Basis der Teilung."
   },
   {
    "q": "Welches Niveau trennt typischerweise Premium- und Discount-Zone?",
    "o": [
     "Das 100-%-Niveau, das das Ende der gesamten Bewegung markieren würde",
     "Das 50-%-Niveau",
     "Es gibt kein bestimmtes Trennniveau; die Teilung ist völlig subjektiv",
     "Das 0-%-Niveau, das den Startpunkt der Bewegung markieren würde"
    ],
    "e": "Das 50-%-Niveau trennt typischerweise die Premium-Zone (darüber) von der Discount-Zone (darunter)."
   }
  ]
 },
 "262": {
  "t": "Matching Low und Matching High",
  "s": "Zwei Kerzen mit fast gleichem Schluss — der körperbezogene Verwandte des Tweezer",
  "cards": [
   {
    "t": "Was ist ein Matching Low?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Matching Low</strong> besteht aus zwei Kerzen, deren <strong style=\"color:#CC66FF\">Schlusskurse fast identisch</strong> sind — am Ende eines Abwärtstrends ein bullisches Signal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"20.3\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"36.9\" width=\"16\" height=\"82.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"28.6\" width=\"16\" height=\"8.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Matching Low: zwei Kerzen mit gleichem Schluss</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom Tweezer Bottom?",
    "b": "<p>Der Tweezer konzentriert sich auf die <strong style=\"color:#CC66FF\">Tiefs</strong> (Dochte), das Matching Low auf den <strong style=\"color:#CC66FF\">Schluss</strong> — eng verwandte, aber nicht identische Muster.</p>"
   },
   {
    "t": "Was ist ein Matching High?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Matching High</strong> ist das Gegenstück: zwei Kerzen mit fast identischem Schluss am Ende eines Aufwärtstrends, als bärisches Signal.</p>"
   },
   {
    "t": "Warum zählt auch hier der Kontext?",
    "b": "<p>Wie jedes ähnliche Muster ist das Matching Low/High <strong style=\"color:#CC66FF\">an einem wichtigen Niveau am Ende eines Trends</strong> am bedeutsamsten und braucht Bestätigung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Matching-Low-Muster?",
    "o": [
     "Zwei Kerzen mit fast identischem Schluss, am Ende eines Abwärtstrends",
     "Ein Muster aus nur einer Kerze, ohne weiteres Element",
     "Vier gleich große Kerzen derselben Farbe in Folge",
     "Zwei Kerzen mit völlig unterschiedlichen, unpassenden Schlusskursen"
    ],
    "e": "Ein Matching Low sind zwei Kerzen mit fast identischem Schluss, am Ende eines Abwärtstrends ein bullisches Signal."
   },
   {
    "q": "Worin unterscheidet sich das Matching Low vom Tweezer Bottom?",
    "o": [
     "Der Tweezer kommt in der echten Marktpraxis nie vor",
     "Das Matching Low hat stets einen größeren Körper als jeder Tweezer",
     "Der Tweezer konzentriert sich auf die Tiefs (Dochte), das Matching Low auf den Schluss",
     "Das Matching Low konzentriert sich auf die Dochte, der Tweezer auf den Schluss"
    ],
    "e": "Der Tweezer konzentriert sich auf die Tiefs (Dochte), das Matching Low auf den Schluss — verwandt, aber nicht identisch."
   },
   {
    "q": "Was ist ein Matching High?",
    "o": [
     "Zwei Kerzen mit gleicher Eröffnung, mit bullischem Signal",
     "Das Gegenstück des Matching Low, am Ende eines Aufwärtstrends, mit bärischem Signal",
     "In jeder Hinsicht genau dasselbe wie das Matching Low",
     "Zwei gleiche Tiefs in einem Abwärtstrend"
    ],
    "e": "Ein Matching High sind zwei Kerzen mit fast identischem Schluss am Ende eines Aufwärtstrends, ein bärisches Signal."
   },
   {
    "q": "Wann ist dieses Musterpaar am bedeutsamsten?",
    "o": [
     "Mitten in einem starken Trend, unabhängig vom Kontext",
     "In einem Seitwärtsmarkt, unabhängig vom Niveau",
     "Am Ende eines Trends, an einem wichtigen Unterstützungs- oder Widerstandsniveau",
     "Mitten in einem starken, weiterlaufenden Trend"
    ],
    "e": "Wie viele andere Signale ist das Matching Low/High an einem wichtigen Niveau am Ende eines Trends am bedeutsamsten."
   },
   {
    "q": "Was solltest du nach dem Erscheinen eines Matching Low/High tun?",
    "o": [
     "Sofort risikolos in die Gegenrichtung handeln",
     "Sofort ohne Bestätigung den vollen Einsatz eröffnen",
     "Auf die Bestätigung durch die nächste Kerze warten",
     "Es ganz ignorieren, weil es nie echte Bedeutung hat"
    ],
    "e": "Wie bei den meisten Kerzenmustern nach einem Matching Low/High auf die Bestätigung der nächsten Kerze warten."
   }
  ]
 },
 "263": {
  "t": "Das Separating-Lines-Muster",
  "s": "Zwei Kerzen ab derselben Eröffnung, in entgegengesetzte Richtungen",
  "cards": [
   {
    "t": "Was kennzeichnet das Separating-Lines-Muster?",
    "b": "<p><strong style=\"color:#CC66FF\">Separating Lines</strong> (trennende Linien) bestehen aus zwei Kerzen, die <strong style=\"color:#CC66FF\">vom selben Eröffnungskurs</strong> starten, sich aber in entgegengesetzte Richtungen bewegen.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"73.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"19.7\" width=\"16\" height=\"50.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"15.9\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"70.0\" width=\"16\" height=\"50.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Separating Lines: gleiche Eröffnung, zweite Kerze in Gegenrichtung</p>"
   },
   {
    "t": "Was signalisieren bullische Separating Lines?",
    "b": "<p>Im Aufwärtstrend eröffnet nach einer <strong style=\"color:#CC66FF\">roten Kerze</strong> eine <strong style=\"color:#CC66FF\">grüne Kerze</strong> auf demselben Niveau und steigt weiter — das signalisiert die Fortsetzung des Trends.</p>"
   },
   {
    "t": "Warum ist es ein Fortsetzungs- und kein Umkehrsignal?",
    "b": "<p>Trotz identischer Eröffnung <strong style=\"color:#CC66FF\">bestätigt die zweite Kerze die Richtung des Haupttrends erneut</strong>, als würde sie sich von der vorigen, gegenläufigen Kerze „abtrennen“.</p>"
   },
   {
    "t": "Warum ist es ein selteneres, weniger bekanntes Muster?",
    "b": "<p>Separating Lines sind <strong style=\"color:#CC66FF\">seltener und weniger erforscht</strong> als die Hauptmuster — nützlich zu kennen, aber keine Basis für eine primäre Strategie.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Separating-Lines-Muster?",
    "o": [
     "Zwei Kerzen mit völlig verschiedenen Eröffnungen, gegen die Definition",
     "Vier gleich große Kerzen in Folge, die sich gleich bewegen",
     "Eine einzelne, alleinstehende Kerze ohne alles andere",
     "Zwei Kerzen ab derselben Eröffnung, die sich entgegengesetzt bewegen"
    ],
    "e": "Separating Lines sind zwei Kerzen, die von derselben Eröffnung starten, sich aber entgegengesetzt bewegen."
   },
   {
    "q": "Was signalisieren bullische Separating Lines?",
    "o": [
     "Eine sofortige, vollständige Trendumkehr nach unten, gegen ihren Namen",
     "Eine bärische Umkehr nach einer grünen Kerze",
     "Die Fortsetzung des Trends nach oben nach einer Gegenkerze",
     "Eine Trendumkehr nach unten"
    ],
    "e": "Bullische Separating Lines signalisieren die Fortsetzung des Trends nach oben, mit einer grünen Kerze nach einer roten."
   },
   {
    "q": "Warum sind Separating Lines eher ein Fortsetzungs- als ein Umkehrsignal?",
    "o": [
     "Weil das Muster stets nur in einem richtungslosen Seitwärtsmarkt erscheint",
     "Weil Separating Lines sich in keiner Weise auf die Trendrichtung beziehen",
     "Weil es stets eine Umkehr signalisiert, gegen den eigenen Namen",
     "Die zweite Kerze bestätigt den Haupttrend erneut und trennt sich von der ersten"
    ],
    "e": "Die zweite Kerze bestätigt die Richtung des Haupttrends erneut und trennt sich von der gegenläufigen ersten Kerze."
   },
   {
    "q": "Warum sind Separating Lines weniger bekannt als andere Muster?",
    "o": [
     "Weil Separating Lines in der echten Marktpraxis nie vorkommen",
     "Es kommt seltener vor und ist weniger erforscht als die Hauptmuster",
     "Weil es nur theoretisch ist und Trader es praktisch nicht nutzen",
     "Ist es nicht; es ist für jeden Trader das meistgenutzte Muster"
    ],
    "e": "Separating Lines sind seltener und weniger erforscht als die bekannteren Haupt-Kerzenmuster."
   },
   {
    "q": "Wie solltest du das Separating-Lines-Muster in der Praxis behandeln?",
    "o": [
     "Es völlig ignorieren, weil es im Trading nie nützlich ist",
     "Eine primäre, eigenständige Strategie allein auf dieses Muster bauen",
     "Es ist nützlich zu kennen, taugt aber nicht als Basis einer primären Strategie",
     "Jedes andere Muster verwerfen und sich nur darauf konzentrieren"
    ],
    "e": "Separating Lines sind nützlich zu kennen, aber als weniger bekanntes und getestetes Muster keine Basis für eine primäre Strategie."
   }
  ]
 },
 "264": {
  "t": "Das Stick-Sandwich-Muster",
  "s": "Eine grüne Kerze, „eingeklemmt“ zwischen zwei roten mit gleichem Schluss",
  "cards": [
   {
    "t": "Was kennzeichnet das Stick-Sandwich-Muster?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Stick Sandwich</strong> hat drei Kerzen: eine grüne Kerze, „eingeklemmt“ zwischen <strong style=\"color:#CC66FF\">zwei roten Kerzen mit gleichem Schluss</strong>.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"85.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"20.6\" width=\"16\" height=\"55.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"72.1\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"80.7\" width=\"16\" height=\"38.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"20.6\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"24.9\" width=\"16\" height=\"98.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Stick Sandwich: eine grüne Kerze zwischen zwei roten mit gleichem Schluss</p>"
   },
   {
    "t": "Was signalisiert dieses Muster?",
    "b": "<p>Das Stick Sandwich kann eine <strong style=\"color:#CC66FF\">bullische Umkehr</strong> signalisieren — der identische Schluss der beiden roten Kerzen zeigt, dass der Fall zweimal am selben Niveau stockte.</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom Tweezer Bottom?",
    "b": "<p>Das Stick Sandwich hat <strong style=\"color:#CC66FF\">drei Kerzen</strong>, mit einer Gegenkerze dazwischen — ein Tweezer hat nur zwei Kerzen, direkt nebeneinander.</p>"
   },
   {
    "t": "Warum gilt ein zweimal berührter Schluss als starkes Niveau?",
    "b": "<p>Wenn der Kurs <strong style=\"color:#CC66FF\">zweimal am selben Niveau schließt</strong>, kann das auf starke, echte Unterstützung hindeuten — ganz ähnlich wie beim früher gelernten Equal-Lows-Konzept.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Stick-Sandwich-Muster?",
    "o": [
     "Drei rote Kerzen, jede tiefer schließend",
     "Drei aufeinanderfolgende grüne Kerzen",
     "Eine rote Kerze zwischen zwei grünen mit verschiedenen Schlusskursen",
     "Eine grüne Kerze zwischen zwei roten mit gleichem Schluss"
    ],
    "e": "Das Stick Sandwich sind drei Kerzen: eine grüne zwischen zwei roten mit gleichem Schluss."
   },
   {
    "q": "Was signalisiert das Stick-Sandwich-Muster?",
    "o": [
     "Eine bullische Umkehr, da der Fall zweimal am selben Niveau stockte",
     "Bärische Fortsetzung nach der zweiten roten Kerze",
     "Ein sicheres weiteres Abrutschen in den kommenden Sitzungen",
     "Nichts — das Sandwich ist bedeutungsloses Chartrauschen"
    ],
    "e": "Das Stick Sandwich kann eine bullische Umkehr signalisieren, da die beiden identischen Schlusskurse zeigen, dass der Fall zweimal stockte."
   },
   {
    "q": "Worin unterscheidet sich das Stick Sandwich vom Tweezer Bottom?",
    "o": [
     "Das Stick Sandwich besteht nur aus zwei Kerzen",
     "Das Stick Sandwich hat stets einen kleineren Körper als jeder Tweezer",
     "Es hat drei Kerzen mit einer Gegenkerze dazwischen; der Tweezer nur zwei",
     "Kein wesentlicher Unterschied; praktisch dasselbe Muster"
    ],
    "e": "Das Stick Sandwich hat drei Kerzen mit einer Gegenkerze dazwischen, der Tweezer nur zwei benachbarte Kerzen."
   },
   {
    "q": "Warum gilt ein zweimal berührter Schluss als starkes Niveau?",
    "o": [
     "Es ist egal; der Schluss hat nie echten Bezug zur Stärke eines Niveaus",
     "Weil zweimaliges Berühren die echte Relevanz des Niveaus stets schwächt",
     "Schließt der Kurs zweimal am selben Niveau, kann das auf starke, echte Unterstützung hindeuten",
     "Weil der Schluss die Stärke von Unterstützungs-/Widerstandsniveaus nie beeinflusst"
    ],
    "e": "Schließt der Kurs zweimal am selben Niveau, kann das auf starke, echte Unterstützung hindeuten, wie bei Equal Lows."
   },
   {
    "q": "Welchem früher gelernten Konzept ähnelt die Logik des Stick Sandwich?",
    "o": [
     "Dem Bull-Flag-Muster",
     "Der Schulter-Kopf-Schulter-Formation",
     "Dem Cup-and-Handle-Muster",
     "Dem Equal-Lows-Konzept"
    ],
    "e": "Die Logik des Stick Sandwich ähnelt dem Equal-Lows-Konzept, bei dem zweimaliges Berühren das Niveau stärkt."
   }
  ]
 },
 "270": {
  "t": "Der Donchian-Kanal",
  "s": "Eines der ältesten Trendfolgewerkzeuge, nur auf Extremen aufgebaut",
  "cards": [
   {
    "t": "Worauf beruht der Donchian-Kanal?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Donchian-Kanal</strong> markiert den <strong style=\"color:#CC66FF\">höchsten und tiefsten Kurs</strong> eines Zeitraums als oberes und unteres Band — eines der einfachsten, ältesten Trendfolgewerkzeuge.</p>"
   },
   {
    "t": "Warum ist dieser Indikator so einfach?",
    "b": "<p>Dahinter steht keine komplexe Formel — er markiert nur die <strong style=\"color:#CC66FF\">rohen, extremsten Kurse</strong>, und doch bauten berühmte Trader (z. B. die Turtle Traders) ganze Strategien darauf.</p>"
   },
   {
    "t": "Wie handeln Trader den Donchian-Ausbruch?",
    "b": "<p>Die klassische Strategie: kaufen, wenn der Kurs <strong style=\"color:#CC66FF\">das obere Band bricht</strong> (ein neues N-Tage-Hoch), shorten, wenn das untere Band bricht.</p>"
   },
   {
    "t": "Warum beeinflusst die Periodenlänge die Signale stark?",
    "b": "<p>Eine kürzere Periode (z. B. 10 Tage) gibt <strong style=\"color:#CC66FF\">häufigere, weniger bedeutsame</strong> Signale, eine längere (z. B. 55 Tage) <strong style=\"color:#CC66FF\">seltenere, gewichtigere</strong> Signale.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht der Donchian-Kanal?",
    "o": [
     "Auf dem exponentiellen Durchschnitt der Schlusskurse eines Zeitraums",
     "Auf einer komplexen Formel, die das durchschnittliche Tagesvolumen berechnet",
     "Auf dem einfachen Durchschnitt der Schlusskurse des Zeitraums",
     "Auf dem höchsten und tiefsten Kurs eines Zeitraums"
    ],
    "e": "Der Donchian-Kanal markiert den höchsten und tiefsten Kurs eines Zeitraums als oberes und unteres Band."
   },
   {
    "q": "Warum ist der Donchian-Kanal einfach und doch berühmt?",
    "o": [
     "Weil er auf einer extrem komplexen Formel beruht, was ihm Glaubwürdigkeit gibt",
     "Weil er nur theoretisch ist und Trader ihn nie wirklich nutzten",
     "Weil er nur bei Kryptowährungen funktioniert, nie in anderen Anlageklassen",
     "Dahinter steht keine komplexe Formel, und doch bauten berühmte Trader Strategien darauf"
    ],
    "e": "Der Donchian-Kanal beruht auf einer einfachen, rohen Kursspanne, und doch bauten berühmte Trader (z. B. die Turtle Traders) Strategien darauf."
   },
   {
    "q": "Was ist die klassische Donchian-Ausbruchsstrategie?",
    "o": [
     "Beim Bruch des unteren Bandes kaufen, beim Bruch des oberen shorten",
     "Bandbrüche nie handeln, nur innerhalb des Kanals",
     "Beim Bruch des oberen Bandes kaufen, beim Bruch des unteren shorten",
     "Stets in der Kanalmitte einsteigen, unabhängig von Brüchen"
    ],
    "e": "Die klassische Strategie kauft beim Bruch des oberen Bandes (neues Hoch) und shortet beim Bruch des unteren."
   },
   {
    "q": "Wie beeinflusst die Periodenlänge die Donchian-Signale?",
    "o": [
     "Nur die längste Periode (365 Tage) kann ein echtes, gültiges Signal geben",
     "Die Periodenlänge beeinflusst nur das Tagesvolumen, nicht die Signale",
     "Eine kürzere Periode gibt häufige, kleinere Signale; eine längere seltenere, gewichtigere",
     "Gar nicht; jede Periode gibt stets genau dasselbe Signal"
    ],
    "e": "Eine kürzere Periode gibt häufigere, weniger bedeutsame Signale, eine längere seltenere, gewichtigere."
   },
   {
    "q": "Welche berühmte Tradergruppe baute eine Strategie auf Donchian-Prinzipien?",
    "o": [
     "Die Turtle Traders",
     "Wall-Street-Banker, die vor allem mit institutionellem Kapital handelten",
     "Der hauseigene Handelstisch des Brokers, der das Werkzeug entwickelte",
     "Moderne Krypto-Trader, die mit den neuesten Werkzeugen arbeiten"
    ],
    "e": "Die berühmten Turtle Traders bauten ihre Ausbruchsstrategie auf Prinzipien des Donchian-Kanals."
   }
  ]
 }
});

// ---- Teil 8: Lektionen 279–325 ----
Object.assign(window.LESSONS_DE, {
 "279": {
  "t": "Volumengewichteter gleitender Durchschnitt (VWMA)",
  "s": "Der gleitende Durchschnitt, der das Volumen in die Berechnung einbezieht",
  "cards": [
   {
    "t": "Was ist der VWMA?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">volumengewichtete gleitende Durchschnitt (VWMA)</strong> ist ein gleitender Durchschnitt, der <strong style=\"color:#CC66FF\">Perioden mit höherem Volumen mehr Gewicht gibt</strong>, anders als der einfache SMA, der jeden Tag gleich behandelt.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom VWAP?",
    "b": "<p>Der VWAP <strong style=\"color:#CC66FF\">setzt sich jeden Tag zurück</strong>, während der VWMA ein <strong style=\"color:#CC66FF\">fortlaufender, rollierender gleitender Durchschnitt</strong> über mehrere Perioden ist, wie SMA/EMA.</p>"
   },
   {
    "t": "Warum zählt die Volumengewichtung?",
    "b": "<p>Bewegte sich der Kurs an einem Tag mit hohem Volumen stark, spiegelt das <strong style=\"color:#CC66FF\">einen bedeutsameren Marktkonsens</strong> als eine ähnliche Bewegung an einem Tag mit niedrigem Volumen — der VWMA berücksichtigt diesen Unterschied.</p>"
   },
   {
    "t": "Wofür nutzt man ihn in der Praxis?",
    "b": "<p>Der VWMA <strong style=\"color:#CC66FF\">lässt sich wie</strong> jeder andere gleitende Durchschnitt nutzen — zur Trendfolge, als dynamische Unterstützung/Widerstand oder für Kreuzungen mit einem anderen gleitenden Durchschnitt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der VWMA?",
    "o": [
     "Ein gleitender Durchschnitt, der jeder Periode gleiches Gewicht gibt",
     "Ein gleitender Durchschnitt, der den ältesten Perioden mehr Gewicht gibt",
     "Schlicht ein eigenständiges Maß des gesamten täglichen Handelsvolumens",
     "Ein gleitender Durchschnitt, der Perioden mit höherem Volumen mehr Gewicht gibt"
    ],
    "e": "Der VWMA ist ein gleitender Durchschnitt, der Perioden mit höherem Volumen mehr Gewicht gibt, anders als der einfache SMA."
   },
   {
    "q": "Worin unterscheidet sich der VWMA vom VWAP?",
    "o": [
     "Der VWAP hat nie mit Volumen zu tun, entgegen seinem Namen",
     "Kein wesentlicher Unterschied; praktisch derselbe Indikator",
     "Der VWAP setzt sich täglich zurück; der VWMA ist ein fortlaufender, rollierender Durchschnitt",
     "Der VWMA setzt sich stets täglich zurück, genau wie der VWAP"
    ],
    "e": "Der VWAP setzt sich jeden Tag zurück, während der VWMA ein fortlaufender, rollierender Durchschnitt über mehrere Perioden ist."
   },
   {
    "q": "Warum zählt beim VWMA die Volumengewichtung?",
    "o": [
     "Weil Volumengewichtung die Genauigkeit des Durchschnitts stets verzerrt, nie verbessert",
     "Tut sie nicht; Volumen hat mit der Berechnung eines gleitenden Durchschnitts nie zu tun",
     "Weil Tage mit niedrigem Volumen stets mehr zählen als solche mit hohem",
     "Eine Bewegung an einem Tag mit hohem Volumen spiegelt einen bedeutsameren Marktkonsens"
    ],
    "e": "Eine Bewegung an einem Tag mit hohem Volumen spiegelt einen bedeutsameren Marktkonsens und bekommt im VWMA daher mehr Gewicht."
   },
   {
    "q": "Wofür lässt sich der VWMA in der Praxis nutzen?",
    "o": [
     "Zur Trendfolge, als dynamische Unterstützung/Widerstand und für Kreuzungen mit einem anderen Durchschnitt",
     "Nur zur Bestimmung der Brokerprovision, für anderes ungeeignet",
     "Nur zur Berechnung der durchschnittlichen täglichen Tradezahl, sonst nichts",
     "Zur Bestimmung der offiziellen Marktöffnungszeiten, sonst nichts"
    ],
    "e": "Der VWMA lässt sich wie jeder gleitende Durchschnitt nutzen: zur Trendfolge, als dynamisches Niveau oder für Kreuzungen."
   },
   {
    "q": "Worin ähnelt der VWMA den früher gelernten einfachen gleitenden Durchschnitten (SMA/EMA)?",
    "o": [
     "SMA/EMA berücksichtigen stets das Volumen, der VWMA dagegen nie",
     "Der VWMA lässt sich nie zur Trendfolge nutzen, anders als SMA und EMA",
     "Alle versuchen den Durchschnittskurs eines Zeitraums zu bestimmen, mit anderer Gewichtung",
     "Gar nicht; er beruht auf völlig anderer, unvergleichbarer Logik"
    ],
    "e": "Wie SMA/EMA versucht der VWMA den Durchschnittskurs eines Zeitraums zu bestimmen, nur mit anderer Gewichtungslogik."
   }
  ]
 },
 "282": {
  "t": "Der Supertrend-Indikator",
  "s": "Eine ATR-basierte Trendfolgelinie mit einfachen Kauf-/Verkaufssignalen",
  "cards": [
   {
    "t": "Worauf beruht der Supertrend?",
    "b": "<p><strong style=\"color:#CC66FF\">Supertrend</strong> nutzt die ATR, um eine dynamische Linie zu zeichnen, die unter oder über dem Kurs liegt und ein einfaches, optisches Trendsignal gibt.</p>"
   },
   {
    "t": "Was signalisiert der Farbwechsel der Linie?",
    "b": "<p>Wandert die Supertrend-Linie <strong style=\"color:#CC66FF\">unter den Kurs und wird grün</strong>, ist das ein bullisches Signal; wandert sie darüber und wird rot, ein bärisches.</p>"
   },
   {
    "t": "Warum ist er bei Anfängern beliebt?",
    "b": "<p>Supertrend ist <strong style=\"color:#CC66FF\">extrem leicht</strong> zu lesen — keine komplexe Analyse nötig; die Farbe der Linie gibt das Signal ganz allein.</p>"
   },
   {
    "t": "Was ist sein Hauptnachteil im Seitwärtsmarkt?",
    "b": "<p>Wie viele Trendfolgewerkzeuge kann Supertrend in seitwärts gerichteten, richtungslosen Marktphasen <strong style=\"color:#CC66FF\">viele Fehlsignale</strong> geben.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was nutzt Supertrend zum Zeichnen seiner Linie?",
    "o": [
     "Die Breite der Bollinger-Bänder",
     "Den RSI",
     "Die ATR (Average True Range)",
     "Die offizielle, verpflichtende Obergrenze der täglichen Tradezahl"
    ],
    "e": "Supertrend nutzt die ATR (Average True Range), um seine dynamische Linie zu zeichnen."
   },
   {
    "q": "Was signalisiert es, wenn die Supertrend-Linie unter dem Kurs grün wird?",
    "o": [
     "Ein bärisches Signal",
     "Ein bärisches Signal, das im System eher mit Rot käme",
     "Ein bullisches Aufwärtssignal",
     "Nichts, der Farbwechsel hat am Markt nie echte Bedeutung"
    ],
    "e": "Wandert die Supertrend-Linie unter den Kurs und wird grün, gilt das als bullisches Signal."
   },
   {
    "q": "Warum ist Supertrend bei Anfängern beliebt?",
    "o": [
     "Er gibt ein extrem einfaches, optisch leicht lesbares Signal",
     "Weil er nur auf professionellen, kostenpflichtigen Plattformen verfügbar ist",
     "Weil er extrem komplex ist und seine Nutzung daher Prestige bringt",
     "Weil er bei jedem einzelnen Trade Gewinn garantiert"
    ],
    "e": "Supertrend gibt ein extrem einfaches, optisch leicht lesbares Signal, was Anfänger anspricht."
   },
   {
    "q": "Was ist der Hauptnachteil von Supertrend im Seitwärtsmarkt?",
    "o": [
     "Er kann viele Fehlsignale geben",
     "Er lässt sich bei Seitwärtsbedingungen überhaupt nicht anzeigen",
     "Die Linie verschwindet in Seitwärtsphasen automatisch aus dem Chart",
     "Kein Nachteil; er gibt auch im Seitwärtsmarkt stets genaue Signale"
    ],
    "e": "Wie viele Trendfolgewerkzeuge kann Supertrend in seitwärts gerichteten, richtungslosen Märkten viele Fehlsignale geben."
   }
  ]
 },
 "284": {
  "t": "Der TRIX-Indikator",
  "s": "Ein dreifach geglätteter Momentum-Oszillator, der Rauschen herausfiltert",
  "cards": [
   {
    "t": "Was ist die Grundidee des TRIX?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">TRIX</strong> misst die prozentuale Änderung eines dreifach geglätteten exponentiellen gleitenden Durchschnitts — dank der wiederholten Glättung <strong style=\"color:#CC66FF\">filtert er kurzfristiges Rauschen sehr sauber heraus</strong>.</p>"
   },
   {
    "t": "Warum ist diese Rauschfilterung nützlich?",
    "b": "<p>Viele andere Indikatoren können bei kleinen Kursbewegungen <strong style=\"color:#CC66FF\">Fehlsignale</strong> geben — die dreifache Glättung des TRIX hilft, sie herauszufiltern, und liefert ein saubereres Trendsignal.</p>"
   },
   {
    "t": "Wie lässt sich der TRIX praktisch nutzen?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Kreuzung</strong> der Nulllinie dient oft als Signal: darüber bullisches, darunter bärisches Momentum.</p>"
   },
   {
    "t": "Was ist der Hauptnachteil wiederholter Glättung?",
    "b": "<p>Der TRIX gibt ein <strong style=\"color:#CC66FF\">deutlich nachlaufendes</strong> Signal — bis er signalisiert, kann ein Teil der Bewegung schon stattgefunden haben.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht der TRIX?",
    "o": [
     "Auf der einfachen Differenz zweier gleitender Durchschnitte",
     "Auf der prozentualen Änderung eines dreifach geglätteten exponentiellen gleitenden Durchschnitts",
     "Auf dem Tageswert eines einfachen, ungeglätteten gleitenden Durchschnitts",
     "Auf einem einfachen Maß des gesamten täglichen Handelsvolumens"
    ],
    "e": "Der TRIX misst die prozentuale Änderung eines dreifach geglätteten exponentiellen gleitenden Durchschnitts."
   },
   {
    "q": "Warum ist die dreifache Glättung des TRIX nützlich?",
    "o": [
     "Ist sie nicht, sie schwächt stets die Genauigkeit des Indikators",
     "Sie hilft, kurzfristiges Rauschen herauszufiltern, und liefert ein saubereres Trendsignal",
     "Weil der TRIX dem Trader nie echte Information signalisiert",
     "Weil dreifache Glättung das Signal stets deutlich beschleunigt"
    ],
    "e": "Die dreifache Glättung hilft, kurzfristiges Rauschen herauszufiltern, und liefert ein saubereres, verlässlicheres Trendsignal."
   },
   {
    "q": "Wie lässt sich die Nulllinienkreuzung beim TRIX nutzen?",
    "o": [
     "Sie dient allein zur Bestimmung der offiziellen Marktöffnungszeiten",
     "Darüber signalisiert sie bullisches, darunter bärisches Momentum",
     "Sie lässt sich nie als Signal nutzen; für Entscheidungen irrelevant",
     "Sie eignet sich nur zur Berechnung des durchschnittlichen Tagesvolumens"
    ],
    "e": "Eine Nulllinienkreuzung dient oft als Signal: darüber bullisches, darunter bärisches Momentum."
   },
   {
    "q": "Was ist der Hauptnachteil des TRIX?",
    "o": [
     "Sein Signal läuft wegen der wiederholten Glättung deutlich nach",
     "Kein Nachteil; er gibt stets sofortige Echtzeitsignale",
     "Weil sich der TRIX praktisch auf keinen Wert anwenden lässt",
     "Weil der TRIX stets falsche, unverlässliche Rechenergebnisse liefert"
    ],
    "e": "Der TRIX gibt ein deutlich nachlaufendes Signal, da die dreifache Glättung ihn langsamer reagieren lässt."
   }
  ]
 },
 "288": {
  "t": "Kreuzungen der Ichimoku-Chikou-Span",
  "s": "Wo die nachlaufende Linie die Kurshistorie schneidet",
  "cards": [
   {
    "t": "Was passiert, wenn die Chikou Span den vergangenen Kurs kreuzt?",
    "b": "<p>Kreuzt die <strong style=\"color:#CC66FF\">Chikou Span</strong> den Kurs von vor 26 Perioden von unten nach oben, kann das eine zusätzliche <strong style=\"color:#CC66FF\">bullische Bestätigung</strong> geben.</p>"
   },
   {
    "t": "Warum ist das stärker als die bloße Lage der Chikou?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Moment der Kreuzung</strong> liefert ein konkretes, zeitlich bestimmbares Ereignis, nicht nur einen statischen „darüber/darunter“-Zustand.</p>"
   },
   {
    "t": "Mit welchen anderen Ichimoku-Signalen lohnt sich die Kombination?",
    "b": "<p>Viele betrachten die Chikou-Kreuzung zusammen mit der <strong style=\"color:#CC66FF\">Tenkan/Kijun-Kreuzung</strong> und der Lage der Wolke, auf der Suche nach voller Konfluenz.</p>"
   },
   {
    "t": "Warum ist sie in Echtzeit schwer zu verfolgen?",
    "b": "<p>Die Chikou Span ist eine <strong style=\"color:#CC66FF\">zurückversetzte</strong> Linie, was schnelle Echtzeitdeutung ohne Übung schwer machen kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kann es signalisieren, wenn die Chikou Span den vergangenen Kurs von unten nach oben kreuzt?",
    "o": [
     "Ein starkes bärisches Signal",
     "Ein bärisches Signal, im Widerspruch zur beschriebenen Kreuzungsrichtung",
     "Nichts, Kreuzungen haben in der Marktanalyse nie echte Bedeutung",
     "Zusätzliche bullische Bestätigung"
    ],
    "e": "Kreuzt die Chikou Span den vergangenen Kurs von unten nach oben, kann das zusätzliche bullische Bestätigung geben."
   },
   {
    "q": "Warum ist eine Kreuzung ein stärkeres Signal als die bloße Lage der Chikou?",
    "o": [
     "Der Kreuzungsmoment liefert ein konkretes, zeitlich bestimmbares Ereignis, keinen statischen Zustand",
     "Weil eine Kreuzung stets ein schwächeres Signal ist als eine statische Lage",
     "Weil eine Kreuzung nie etwas mit der Funktion der Chikou Span zu tun hat",
     "Ist sie nicht, sie entspricht in jedem Fall genau der statischen Lage"
    ],
    "e": "Der Kreuzungsmoment liefert ein konkretes, zeitlich bestimmbares Ereignis, anders als ein statischer „darüber/darunter“-Zustand."
   },
   {
    "q": "Mit welchen anderen Ichimoku-Signalen lohnt es sich, die Chikou-Kreuzung zu kombinieren?",
    "o": [
     "Nur für sich, ohne andere Ichimoku-Signale einzubeziehen",
     "Mit der Tenkan/Kijun-Kreuzung und der Lage der Wolke",
     "Nur mit dem Tagesvolumen, alle anderen Ichimoku-Elemente ignorierend",
     "Mit nichts, weil die anderen Ichimoku-Elemente nie mit der Chikou zusammenhängen"
    ],
    "e": "Viele betrachten die Chikou-Kreuzung mit der Tenkan/Kijun-Kreuzung und der Lage der Wolke, auf der Suche nach voller Konfluenz."
   },
   {
    "q": "Warum ist die Chikou Span in Echtzeit schwer zu verfolgen?",
    "o": [
     "Ihre zurückversetzte Natur kann schnelle Echtzeitdeutung erschweren",
     "Weil sich die Chikou Span nie in Echtzeitcharts anzeigen lässt",
     "Weil sie nur im Wochenchart gezeichnet wird",
     "Weil sie sich nur auf den Monatszeitrahmen anwenden lässt"
    ],
    "e": "Die zurückversetzte Natur der Chikou Span kann schnelle Echtzeitdeutung ohne Übung erschweren."
   }
  ]
 },
 "290": {
  "t": "Der Elder-Ray-Index",
  "s": "Zwei getrennte Maße, die die Stärke von Käufern und Verkäufern isolieren",
  "cards": [
   {
    "t": "Was ist die Grundidee des Elder-Ray-Index?",
    "b": "<p>Alexander Elders Indikator hat zwei Teile: <strong style=\"color:#CC66FF\">Bull Power</strong> (Stärke der Käufer) und <strong style=\"color:#CC66FF\">Bear Power</strong> (Stärke der Verkäufer), beide an einem EMA gemessen.</p>"
   },
   {
    "t": "Wie wird Bull Power berechnet?",
    "b": "<p>Als Differenz zwischen dem <strong style=\"color:#CC66FF\">Tageshoch</strong> und dem EMA — je größer sie ist, desto stärker war der Kaufdruck an dem Tag.</p>"
   },
   {
    "t": "Wie wird Bear Power berechnet?",
    "b": "<p>Als Differenz zwischen dem <strong style=\"color:#CC66FF\">Tagestief</strong> und dem EMA — je negativer sie ist, desto stärker war der Verkaufsdruck.</p>"
   },
   {
    "t": "Warum ist die getrennte Messung beider Kräfte nützlich?",
    "b": "<p>Statt die Information in ein einziges Maß zu pressen, <strong style=\"color:#CC66FF\">zeigt Elder Ray getrennt</strong>, wie sich Kauf- und Verkaufsdruck entwickeln, was ein nuancierteres Bild gibt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Woraus besteht der Elder-Ray-Index?",
    "o": [
     "Aus einer Aufstellung der täglichen Handelsgebühren",
     "Aus zwei getrennten Maßen, Bull Power und Bear Power",
     "Aus einem einzigen Maß, ohne weitere Komponente im System",
     "Nur aus der Summe der täglich gehandelten Aktien"
    ],
    "e": "Der Elder-Ray-Index hat zwei Teile: Bull Power (Stärke der Käufer) und Bear Power (Stärke der Verkäufer)."
   },
   {
    "q": "Wie wird Bull Power berechnet?",
    "o": [
     "Als Differenz zwischen Tageshoch und EMA",
     "Als Differenz zwischen Tagestief und EMA, so funktioniert Bear Power",
     "Als genaue Tagesprovision des Brokers in Forint",
     "Als genaue Bestimmung der offiziellen Marktöffnungszeit"
    ],
    "e": "Bull Power wird als Differenz zwischen Tageshoch und EMA (exponentiellem gleitendem Durchschnitt) berechnet."
   },
   {
    "q": "Wer hat den Elder-Ray-Index entwickelt?",
    "o": [
     "John Bollinger",
     "Donald Lambert",
     "Alexander Elder",
     "Gerald Appel"
    ],
    "e": "Der Elder-Ray-Index wurde von Alexander Elder entwickelt, nach dem das Werkzeug benannt ist."
   },
   {
    "q": "Warum ist die getrennte Messung von Kauf- und Verkaufsdruck nützlich?",
    "o": [
     "Sie gibt ein nuancierteres, detaillierteres Bild als ein kombiniertes Maß",
     "Weil sich die beiden Kräfte nie unterscheiden können und identisch sein müssen",
     "Ist sie nicht, ein einziges kombiniertes Maß wäre stets aussagekräftiger",
     "Weil getrenntes Messen stets irreführende, verzerrte Ergebnisse liefert"
    ],
    "e": "Die getrennte Messung von Kauf- und Verkaufsdruck gibt ein nuancierteres, detaillierteres Bild als ein kombiniertes Maß."
   }
  ]
 },
 "293": {
  "t": "Scheiterquoten von Chartmustern im Blick behalten",
  "s": "Warum kein Chartmuster 100 % verlässlich ist",
  "cards": [
   {
    "t": "Was ist die Scheiterquote eines Chartmusters?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Scheiterquote</strong> zeigt, in welchem Anteil ein bestimmtes Chartmuster laut historischen Daten <strong style=\"color:#CC66FF\">nicht wie erwartet aufgeht</strong>.</p>"
   },
   {
    "t": "Warum sie bei jedem Muster im Kopf behalten?",
    "b": "<p>Selbst die besten Muster haben eine <strong style=\"color:#CC66FF\">bedeutende, von null verschiedene</strong> Scheiterquote — deshalb ist richtiges Risikomanagement bei jedem einzelnen Trade entscheidend.</p>"
   },
   {
    "t": "Wie kann die Scheiterquote je nach Markt variieren?",
    "b": "<p>Dasselbe Muster kann bei verschiedenen Anlageklassen oder Marktbedingungen <strong style=\"color:#CC66FF\">unterschiedlich verlässlich</strong> aufgehen — eigene Tests lohnen sich.</p>"
   },
   {
    "t": "Was ist die praktische Lehre?",
    "b": "<p>Verlass dich nie <strong style=\"color:#CC66FF\">blind</strong> auf ein Muster — habe stets einen vorab festgelegten Stop und realistische Erwartungen an die Erfolgsquote.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Scheiterquote eines Chartmusters?",
    "o": [
     "Die durchschnittliche Dauer des Musters in Tagen",
     "Die Zahl der Kerzen, die das Muster zur Bildung braucht",
     "Der Anteil, in dem das Muster nicht wie erwartet aufgeht",
     "Der Anteil, in dem das Muster stets genau wie erwartet aufgeht"
    ],
    "e": "Die Scheiterquote zeigt, in welchem Anteil ein bestimmtes Chartmuster nicht wie erwartet aufgeht."
   },
   {
    "q": "Warum ist es wichtig, die Scheiterquote bei jedem Muster im Kopf zu behalten?",
    "o": [
     "Selbst die besten Muster haben eine bedeutende Scheiterquote, daher ist Risikomanagement entscheidend",
     "Ist es nicht, die besten Muster sind in jedem Fall stets 100 % verlässlich",
     "Weil die Scheiterquote die Qualität von Handelsentscheidungen nie beeinflusst",
     "Weil Chartmuster in der echten Marktpraxis nie scheitern können"
    ],
    "e": "Selbst die besten Muster haben eine bedeutende, von null verschiedene Scheiterquote, daher ist richtiges Risikomanagement entscheidend."
   },
   {
    "q": "Wie kann die Scheiterquote je nach Markt variieren?",
    "o": [
     "Es kann je nach Anlageklasse oder Bedingungen unterschiedlich verlässlich aufgehen",
     "Sie variiert nie und bleibt an jedem Markt und in jeder Anlageklasse genau gleich",
     "Die Scheiterquote hängt allein vom Brokertyp ab, von nichts anderem",
     "Sie ist bei Krypto stets niedriger und bei anderen Anlageklassen stets höher"
    ],
    "e": "Dasselbe Muster kann bei verschiedenen Anlageklassen oder Marktbedingungen unterschiedlich verlässlich aufgehen."
   },
   {
    "q": "Was ist die praktische Lehre aus dem Wissen um Scheiterquoten?",
    "o": [
     "Sich nie blind auf ein Muster verlassen; stets einen vorab festgelegten Stop haben",
     "Chartmuster lohnen sich nie, weil sie alle unverlässlich sind",
     "Stets die Muster mit der höchsten Scheiterquote suchen und befolgen",
     "Das Wissen um die Scheiterquote beeinflusst praktische Handelsentscheidungen nie"
    ],
    "e": "Die Lehre: Sich nie blind auf ein Muster verlassen; stets einen vorab festgelegten Stop und realistische Erwartungen haben."
   }
  ]
 },
 "296": {
  "t": "Three Inside Up und Three Inside Down",
  "s": "Die bestätigte Drei-Kerzen-Erweiterung des Harami-Musters",
  "cards": [
   {
    "t": "Was ist das Three-Inside-Up-Muster?",
    "b": "<p><strong style=\"color:#CC66FF\">Three Inside Up</strong> ist ein bullisches Harami, gefolgt von einer <strong style=\"color:#CC66FF\">dritten, bestätigenden grünen Kerze</strong>, die über dem Schluss der ersten Kerze schließt.</p>"
   },
   {
    "t": "Warum ist es stärker als das Harami allein?",
    "b": "<p>Die dritte Kerze liefert <strong style=\"color:#CC66FF\">konkrete Bestätigung</strong> — genau das, was frühere Lektionen nach dem schwachen Harami-Signal empfahlen.</p>"
   },
   {
    "t": "Was ist Three Inside Down?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Spiegelbild</strong> von Three Inside Up: ein bärisches Harami, gefolgt von einer dritten, bestätigenden roten Kerze, die tiefer schließt.</p>"
   },
   {
    "t": "Warum ist dieses Muster ein gutes Beispiel für die Anwendung früheren Wissens?",
    "b": "<p>Dieses Muster <strong style=\"color:#CC66FF\">setzt konkret um</strong>, was früher gelernt wurde: „nach einem schwachen Signal auf Bestätigung warten“ — hier ist die Bestätigung selbst Teil des Musters.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Three-Inside-Up-Muster?",
    "o": [
     "Ein bullisches Harami, gefolgt von einer dritten, bestätigenden grünen Kerze",
     "Drei grüne Kerzen, jede höher schließend",
     "Ein bärisches Harami, das im Muster nie Bestätigung braucht",
     "Ein Muster aus nur einer alleinstehenden Kerze, ohne weiteres Element"
    ],
    "e": "Three Inside Up ist ein bullisches Harami, gefolgt von einer dritten, bestätigenden grünen Kerze, die über dem Schluss der ersten Kerze schließt."
   },
   {
    "q": "Warum ist Three Inside Up ein stärkeres Signal als das Harami allein?",
    "o": [
     "Weil das Harami stets Fehlsignale gibt, Three Inside Up nie",
     "Die dritte Kerze liefert dem Muster konkrete Bestätigung",
     "Nein — die dritte Kerze fügt dem Harami nichts hinzu",
     "Weil die dritte Kerze das ursprüngliche Signal stets schwächt statt stärkt"
    ],
    "e": "Die dritte, bestätigende Kerze liefert konkrete Bestätigung — genau das, was nach einem schwachen Harami-Signal empfohlen wurde."
   },
   {
    "q": "Was ist Three Inside Down?",
    "o": [
     "In jeder Hinsicht genau dasselbe wie Three Inside Up",
     "Ein bullisches Engulfing mit einer bestätigenden grünen Kerze",
     "Das Spiegelbild von Three Inside Up: ein bärisches Harami mit bestätigender roter Kerze",
     "Drei grüne Kerzen, die jeweils höher schließen"
    ],
    "e": "Three Inside Down spiegelt Three Inside Up: ein bärisches Harami, gefolgt von einer dritten, bestätigenden roten Kerze."
   },
   {
    "q": "Warum ist dieses Muster ein gutes Beispiel für die Anwendung früheren Wissens?",
    "o": [
     "Weil dieses Muster mit keinem früher gelernten Konzept zusammenhängt",
     "Es setzt das Prinzip „nach schwachem Signal auf Bestätigung warten“ konkret um",
     "Ist es nicht, weil es allen früher gelernten Prinzipien widerspricht",
     "Weil der Begriff der Bestätigung hier zum ersten Mal auftaucht, ohne Vorläufer"
    ],
    "e": "Dieses Muster setzt das frühere Prinzip konkret um: Die Bestätigung ist selbst Teil des Musters."
   }
  ]
 },
 "300": {
  "t": "Der Chande Momentum Oscillator (CMO)",
  "s": "Eine RSI-Alternative, die Extreme weniger glättet",
  "cards": [
   {
    "t": "Was ist die Grundidee des CMO?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Chande Momentum Oscillator</strong> dient einem ähnlichen Zweck wie der RSI, <strong style=\"color:#CC66FF\">wendet aber keine Glättung</strong> in seiner Berechnung an und zeigt so schärfere Ausschläge.</p>"
   },
   {
    "t": "Auf welcher Skala bewegt sich der CMO?",
    "b": "<p>Der CMO bewegt sich zwischen <strong style=\"color:#CC66FF\">−100 und +100</strong>, anders als die 0–100-Skala des RSI — hier ist die Nulllinie der neutrale Mittelpunkt.</p>"
   },
   {
    "t": "Warum kann er schärfer signalisieren als der RSI?",
    "b": "<p>Ohne Glättung reagiert der CMO <strong style=\"color:#CC66FF\">schneller und schärfer</strong> auf Momentumänderungen, kann dadurch aber auch verrauschter sein.</p>"
   },
   {
    "t": "Wer hat den CMO entwickelt?",
    "b": "<p>Er wurde von Tushar Chande entwickelt, der auch <strong style=\"color:#CC66FF\">mehrere andere Indikatoren</strong> schuf — als alternativen Ansatz zur Momentummessung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptunterschied des CMO zum RSI?",
    "o": [
     "Der CMO reagiert in jedem Fall stets langsamer als der RSI",
     "Der CMO wendet keine Glättung an und zeigt schärfere Ausschläge",
     "Der RSI wendet nie Glättung an, anders als der CMO",
     "Kein wesentlicher Unterschied; sie rechnen praktisch mit derselben Formel"
    ],
    "e": "Der CMO dient einem ähnlichen Zweck wie der RSI, wendet aber keine Glättung an und zeigt daher schärfere Ausschläge."
   },
   {
    "q": "Auf welcher Skala bewegt sich der CMO?",
    "o": [
     "Ein konstanter Wert, der sich nie von null wegbewegt",
     "Zwischen 0 und 100, genau wie die klassische RSI-Skala",
     "Zwischen −100 und +100",
     "Nur positive ganze Zahlen, ohne Obergrenze der Skala"
    ],
    "e": "Der CMO bewegt sich auf einer Skala von −100 bis +100, anders als die 0–100-Skala des RSI."
   },
   {
    "q": "Warum kann der CMO schärfer signalisieren als der RSI?",
    "o": [
     "Weil der CMO auf keine Momentumänderung am Markt reagiert",
     "Ohne Glättung reagiert er schneller und schärfer auf Momentumänderungen",
     "Weil sich der CMO nur auf dem Wochenzeitrahmen berechnen lässt",
     "Tut er nicht; er zeigt stets weichere, glattere Bewegung"
    ],
    "e": "Ohne Glättung reagiert der CMO schneller und schärfer auf Momentumänderungen, kann aber verrauschter sein."
   },
   {
    "q": "Wer hat den CMO entwickelt?",
    "o": [
     "Martin Pring",
     "Tushar Chande",
     "Alexander Elder, der eigentlich für den Elder-Ray-Index bekannter ist",
     "Welles Wilder"
    ],
    "e": "Der Chande Momentum Oscillator wurde von Tushar Chande entwickelt, der auch mehrere andere Indikatoren schuf."
   }
  ]
 },
 "303": {
  "t": "Grundlagen der Volume Spread Analysis (VSA)",
  "s": "Kerzenkörper, Docht und Volumen zusammen lesen",
  "cards": [
   {
    "t": "Was ist Volume Spread Analysis (VSA)?",
    "b": "<p><strong style=\"color:#CC66FF\">VSA</strong> analysiert Kerzenkörpergröße (Spread), Lage des Schlusskurses und <strong style=\"color:#CC66FF\">Volumen zusammen</strong>, um die Spuren professioneller Marktteilnehmer zu erkennen.</p>"
   },
   {
    "t": "Was kennzeichnet ein „No Demand“-Signal in der VSA?",
    "b": "<p>Eine Aufwärtskerze mit kleinem Körper und <strong style=\"color:#CC66FF\">niedrigem Volumen</strong> — in der VSA kann das fehlendes echtes Kaufinteresse signalisieren und eine geringe Fortsetzungschance nahelegen.</p>"
   },
   {
    "t": "Was kennzeichnet ein „No Supply“-Signal in der VSA?",
    "b": "<p>Eine Abwärtskerze mit kleinem Körper und <strong style=\"color:#CC66FF\">niedrigem Volumen</strong> — sie kann fehlenden Verkaufsdruck signalisieren, was als bullisches Zeichen gelten kann.</p>"
   },
   {
    "t": "Warum braucht VSA Übung?",
    "b": "<p>VSA verlangt, <strong style=\"color:#CC66FF\">drei Faktoren zugleich</strong> zu deuten (Körper, Schlusslage, Volumen), was anfangs schwer sein kann, sich mit Übung aber verbessert.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was analysiert die Volume Spread Analysis (VSA)?",
    "o": [
     "Nur das Volumen, unabhängig vom Kurs",
     "Allein Kreuzungen gleitender Durchschnitte",
     "Allein den Tagesdurchschnittskurs, alle anderen Daten ignorierend",
     "Kerzenkörpergröße, Schlusslage und Volumen zusammen"
    ],
    "e": "VSA analysiert Kerzenkörpergröße (Spread), Lage des Schlusskurses und Volumen zusammen."
   },
   {
    "q": "Was kennzeichnet ein „No Demand“-Signal in der VSA?",
    "o": [
     "Eine Aufwärtskerze mit kleinem Körper und niedrigem Volumen, die fehlendes echtes Kaufinteresse signalisiert",
     "Eine Abwärtskerze mit kleinem Körper und hohem Volumen, die als bärisches Signal gilt",
     "Eine Aufwärtskerze mit großem Körper und hohem Volumen, die starke Fortsetzung signalisiert",
     "Eine Abwärtskerze mit großem Körper und niedrigem Volumen, die Verkaufsdruck signalisiert"
    ],
    "e": "„No Demand“ ist eine Aufwärtskerze mit kleinem Körper und niedrigem Volumen, die fehlendes echtes Kaufinteresse signalisieren kann."
   },
   {
    "q": "Was kennzeichnet ein „No Supply“-Signal in der VSA?",
    "o": [
     "Eine Abwärtskerze mit kleinem Körper und niedrigem Volumen, die fehlenden Verkaufsdruck signalisiert",
     "Eine Aufwärtskerze mit großem Körper und niedrigem Volumen, mit schwachem Kaufinteresse",
     "Eine Aufwärtskerze mit kleinem Körper und hohem Volumen, die als bärisches Signal gilt",
     "Eine Abwärtskerze mit großem Körper und hohem Volumen, mit starkem Verkaufsdruck"
    ],
    "e": "„No Supply“ ist eine Abwärtskerze mit kleinem Körper und niedrigem Volumen, die fehlenden Verkaufsdruck signalisieren kann, als bullisches Zeichen."
   },
   {
    "q": "Warum braucht das Beherrschen der VSA Übung?",
    "o": [
     "Sie verlangt, drei Faktoren (Körper, Schlusslage, Volumen) zugleich zu deuten",
     "Tut sie nicht, sie ist für jeden sofort leicht zu verstehen",
     "Weil VSA nur theoretisch und praktisch unmöglich anzuwenden ist",
     "Weil VSA allein auf mathematischen Formeln beruht, die ohne Übung nicht zu fassen sind"
    ],
    "e": "VSA verlangt, drei Faktoren (Körper, Schlusslage, Volumen) zugleich zu deuten, was anfangs schwer sein kann."
   }
  ]
 },
 "306": {
  "t": "Marubozu und Doji gemeinsam analysieren",
  "s": "Warum sich das Lernen der zwei extremen Kerzenformen ergänzt",
  "cards": [
   {
    "t": "Was ist der grundlegende Gegensatz zwischen Marubozu und Doji?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Marubozu</strong> verkörpert vollständige, klare Dominanz (keine Dochte), während der <strong style=\"color:#CC66FF\">Doji</strong> vollständige Unentschlossenheit verkörpert (kein nennenswerter Körper).</p>"
   },
   {
    "t": "Warum ist es nützlich, beide Extreme zusammen zu studieren?",
    "b": "<p>Verstehst du <strong style=\"color:#CC66FF\">beide Enden</strong> des Spektrums, lassen sich die Zwischenformen (Spinning Top, Hammer, Pin Bar) leichter auf der Skala Dominanz–Unentschlossenheit einordnen.</p>"
   },
   {
    "t": "Was bedeutet es, wenn auf einen Marubozu ein Doji folgt?",
    "b": "<p>Ein Doji nach einer starken, einseitigen Kerze kann <strong style=\"color:#CC66FF\">plötzliche Unentschlossenheit</strong> signalisieren — die frühere Dominanz könnte ins Wanken geraten sein.</p>"
   },
   {
    "t": "Warum zählt dieses kontextbezogene Denken?",
    "b": "<p>Eine einzelne Kerze für sich zu betrachten reicht nicht — <strong style=\"color:#CC66FF\">die Beziehung zwischen benachbarten Kerzen</strong> liefert oft mehr Information als jede Kerze allein.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der grundlegende Gegensatz zwischen Marubozu und Doji?",
    "o": [
     "Beide zeigen genau denselben Grad an Dominanz am Markt",
     "Der Marubozu signalisiert stets Unentschlossenheit, der Doji stets Dominanz",
     "Kein wesentlicher Unterschied; sie bedeuten in jedem Fall praktisch dasselbe",
     "Der Marubozu verkörpert vollständige Dominanz, der Doji vollständige Unentschlossenheit"
    ],
    "e": "Der Marubozu verkörpert vollständige, klare Dominanz (keine Dochte), der Doji vollständige Unentschlossenheit (kein nennenswerter Körper)."
   },
   {
    "q": "Warum ist es nützlich, die beiden extremen Kerzenformen zusammen zu studieren?",
    "o": [
     "Zwischenformen (Spinning Top, Hammer) lassen sich leichter auf der Skala einordnen",
     "Ist es nicht, sie bleiben völlig unabhängige, unverbundene Muster",
     "Weil nur eine davon lernenswert ist; die andere wäre überflüssig",
     "Weil Zwischenformen sich in keiner Weise auf die beiden Extreme beziehen"
    ],
    "e": "Wer beide Enden des Spektrums versteht, kann Zwischenformen leichter auf der Skala Dominanz–Unentschlossenheit einordnen."
   },
   {
    "q": "Was kann es bedeuten, wenn auf einen Marubozu ein Doji folgt?",
    "o": [
     "Weiterhin starke einseitige Dominanz in der nächsten Periode",
     "Stets eine sofortige, garantierte Umkehr in der nächsten Minute",
     "Nichts, ihr Aufeinanderfolgen hat nie eine Bedeutung",
     "Plötzliche Unentschlossenheit; die frühere Dominanz könnte ins Wanken geraten sein"
    ],
    "e": "Ein Doji nach einer starken, einseitigen Kerze (Marubozu) kann plötzliche Unentschlossenheit signalisieren, die frühere Dominanz könnte wanken."
   },
   {
    "q": "Warum zählt kontextbezogenes Denken in der Kerzenanalyse?",
    "o": [
     "Tut es nicht, eine einzelne Kerze für sich zu betrachten reicht stets",
     "Weil benachbarte Kerzen die Bedeutung der anderen nie beeinflussen",
     "Weil jede Kerze unabhängig vom Kontext stets dasselbe bedeutet",
     "Die Beziehung zwischen benachbarten Kerzen sagt oft mehr als eine Kerze allein"
    ],
    "e": "Die Beziehung zwischen benachbarten Kerzen (nicht nur eine Kerze allein) liefert oft nuanciertere Information über die Stimmung."
   }
  ]
 },
 "309": {
  "t": "Der Force-Index-Indikator",
  "s": "Verbindet Kursänderung und Volumen zu einem einzigen Maß",
  "cards": [
   {
    "t": "Was ist die Grundidee des Force Index?",
    "b": "<p>Alexander Elders <strong style=\"color:#CC66FF\">Force Index</strong> verbindet Richtung und Größe der Kursänderung mit dem <strong style=\"color:#CC66FF\">Volumen</strong> in einer einfachen Formel, als einzige Zahl.</p>"
   },
   {
    "t": "Wie wird er berechnet?",
    "b": "<p>Die Formel: (heutiger Schluss − gestriger Schluss) × <strong style=\"color:#CC66FF\">Volumen</strong> — ein großer positiver Wert signalisiert starke Kaufkraft, ein großer negativer starke Verkaufskraft.</p>"
   },
   {
    "t": "Warum ist dieser kombinierte Ansatz nützlich?",
    "b": "<p>Eine große Kursänderung bei <strong style=\"color:#CC66FF\">niedrigem Volumen</strong> ist weniger überzeugend als dieselbe Änderung bei hohem Volumen — der Force Index erfasst diesen Unterschied in einer einzigen Zahl.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Er wird oft in <strong style=\"color:#CC66FF\">geglätteter Form</strong> genutzt (z. B. mit einem 13-Tage-EMA), sowohl zum Erkennen von Divergenzen als auch zur Trendbestätigung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Force Index?",
    "o": [
     "Er verbindet Richtung und Größe der Kursänderung mit dem Volumen",
     "Er misst nur das Tagesvolumen und ignoriert die Kursänderung",
     "Er misst nur die Volumenänderung von Tag zu Tag",
     "Er misst nur die Richtung der Kursänderung und ignoriert das Volumen"
    ],
    "e": "Der Force Index verbindet Richtung und Größe der Kursänderung mit dem Volumen in einem einzigen Maß."
   },
   {
    "q": "Wie lautet die Force-Index-Formel?",
    "o": [
     "Die monatliche Gesamtprovision des Brokers in Forint",
     "Nur der Tagesdurchschnittskurs, ohne weiteren Faktor",
     "(heutiger Schluss − gestriger Schluss) × Volumen",
     "Die minutengenau berechnete offizielle Marktöffnungszeit"
    ],
    "e": "Die Force-Index-Formel: (heutiger Schluss minus gestriger Schluss) mal Volumen."
   },
   {
    "q": "Warum ist die Verbindung von Kursänderung und Volumen nützlich?",
    "o": [
     "Weil das Volumen für die Bewertung der Kursänderung stets irrelevant ist",
     "Eine große Kursänderung bei niedrigem Volumen ist weniger überzeugend als bei hohem",
     "Ist sie nicht, das Volumen verzerrt die Bedeutung der Kursänderung",
     "Weil die Kursänderung nie mit der Volumengröße zusammenhängt"
    ],
    "e": "Eine große Kursänderung bei niedrigem Volumen ist weniger überzeugend als bei hohem — der Force Index erfasst das."
   },
   {
    "q": "Wie wird der Force Index oft genutzt?",
    "o": [
     "Allein zur Berechnung der Brokerprovision, sonst nichts",
     "In geglätteter Form (z. B. mit 13-Tage-EMA), um Divergenzen zu erkennen",
     "In roher, ungeglätteter Form als einzelner Tageswert",
     "Stets streng roh, ohne jede Veränderung"
    ],
    "e": "Er wird oft in geglätteter Form (z. B. 13-Tage-EMA) zum Erkennen von Divergenzen und zur Trendbestätigung genutzt."
   }
  ]
 },
 "311": {
  "t": "Das Concealing-Baby-Swallow-Muster",
  "s": "Ein seltenes, bärisches Vier-Kerzen-Fortsetzungsmuster",
  "cards": [
   {
    "t": "Was kennzeichnet die Concealing Baby Swallow?",
    "b": "<p>Ein seltenes, <strong style=\"color:#CC66FF\">bärisches Vier-Kerzen</strong>-Fortsetzungsmuster, bei dem die letzten Kerzen einen Teil der früheren Bewegung „verbergen“ (umschließen).</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"70.0\" x2=\"134.0\" y2=\"93.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"73.9\" width=\"16\" height=\"15.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"73.9\" width=\"16\" height=\"46.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Vereinfachte Darstellung: ein kleiner Marubozu, dann eine große umschließende Kerze</p>"
   },
   {
    "t": "Warum ist dieses Muster selten?",
    "b": "<p>Die genaue, aus vier aufeinanderfolgenden Kerzen bestehende <strong style=\"color:#CC66FF\">Bedingungskette</strong> ist in echten Marktdaten selten perfekt erfüllt.</p>"
   },
   {
    "t": "Warum auch seltene Muster kennen?",
    "b": "<p>Obwohl sie selten vorkommt, ist die Concealing Baby Swallow <strong style=\"color:#CC66FF\">eine gute Übung</strong>, um die Erkennungslogik komplexerer, mehrkerziger Muster zu verstehen.</p>"
   },
   {
    "t": "Was ist die praktische Lehre über seltene Muster?",
    "b": "<p>Fürs Trading musst du nicht jedes seltene Muster <strong style=\"color:#CC66FF\">aktiv auswendig lernen</strong> — es reicht zu wissen, dass es sie gibt, und Software erkennt sie ohnehin automatisch.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Concealing-Baby-Swallow-Muster?",
    "o": [
     "Fünf gleich große Kerzen in Folge, die sich gleich bewegen",
     "Ein Muster aus nur einer Kerze, ganz ohne weiteres Element",
     "Ein bärisches Vier-Kerzen-Fortsetzungsmuster",
     "Ein bullisches Zwei-Kerzen-Fortsetzungsmuster, im Widerspruch zur Beschreibung"
    ],
    "e": "Die Concealing Baby Swallow ist ein seltenes, bärisches Vier-Kerzen-Fortsetzungsmuster."
   },
   {
    "q": "Warum ist dieses Muster in echten Marktdaten selten?",
    "o": [
     "Es ist nicht selten; es kommt ausnahmslos jeden Tag bei jedem Wert vor",
     "Weil es nur auf Minutencharts erscheinen kann",
     "Die genaue Vier-Kerzen-Bedingungskette ist selten perfekt erfüllt",
     "Weil das Muster nur theoretisch ist und praktisch nie genutzt wird"
    ],
    "e": "Die genaue Bedingungskette aus vier aufeinanderfolgenden Kerzen ist in echten Marktdaten selten perfekt erfüllt."
   },
   {
    "q": "Warum lohnt es sich, seltene Muster wie dieses zu kennen?",
    "o": [
     "Es ist eine gute Übung für die Erkennungslogik komplexer, mehrkerziger Muster",
     "Weil seltene Muster stets verlässlicher sind als häufige",
     "Es ist egal; für jeden Trader überflüssiges Wissen",
     "Weil jedes seltene Muster im Trading aktiv angewandt werden muss"
    ],
    "e": "Obwohl selten, ist es eine gute Übung, um die Erkennungslogik komplexerer, mehrkerziger Muster zu verstehen."
   },
   {
    "q": "Was ist die praktische Lehre über seltene Muster?",
    "o": [
     "Strategien nur auf seltene, nicht auf häufige Muster bauen",
     "Seltene Muster lohnen nie die Mühe, weil sie alle nutzlos sind",
     "Jedes seltene Muster muss aktiv auswendig gelernt und beim Handeln gesucht werden",
     "Es reicht zu wissen, dass es sie gibt; Software erkennt sie ohnehin automatisch"
    ],
    "e": "Man muss nicht jedes seltene Muster aktiv auswendig lernen — es reicht zu wissen, dass es sie gibt; Software erkennt sie ohnehin."
   }
  ]
 },
 "315": {
  "t": "Chaikin Money Flow (CMF)",
  "s": "Misst den Geldfluss aus der Lage des Schlusskurses in der Spanne",
  "cards": [
   {
    "t": "Worauf beruht Chaikin Money Flow?",
    "b": "<p><strong style=\"color:#CC66FF\">CMF</strong> misst, wo der Schlusskurs innerhalb der täglichen Kursspanne liegt, und summiert dies <strong style=\"color:#CC66FF\">volumengewichtet</strong> über mehrere Perioden.</p>"
   },
   {
    "t": "In welchem Bereich bewegt sich der CMF?",
    "b": "<p>Der CMF kann Werte <strong style=\"color:#CC66FF\">zwischen −1 und +1</strong> annehmen — ein positiver Wert signalisiert Kaufdruck, ein negativer Verkaufsdruck.</p>"
   },
   {
    "t": "Warum zählt die Lage des Schlusskurses in der Spanne?",
    "b": "<p>Liegt der Schluss <strong style=\"color:#CC66FF\">oben in der Tagesspanne</strong>, signalisiert das starken Kaufdruck, selbst wenn sich der Kurs gegenüber der Eröffnung kaum bewegt hat.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Viele beobachten die <strong style=\"color:#CC66FF\">Nulllinienkreuzungen</strong> des CMF oder suchen damit nach Divergenz zum Kurs.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht Chaikin Money Flow (CMF)?",
    "o": [
     "Auf der einfachen Differenz zwischen Eröffnung und Schluss",
     "Auf der Lage des Schlusskurses in der Tagesspanne, volumengewichtet",
     "Auf dem Produkt aus Tagesvolumen und Tageseröffnung",
     "Er misst nur die Tageseröffnung und ignoriert alle anderen Daten"
    ],
    "e": "CMF misst, wo der Schlusskurs in der Tagesspanne liegt, volumengewichtet aufsummiert."
   },
   {
    "q": "In welchem Bereich bewegt sich der CMF?",
    "o": [
     "0 bis 100, ähnlich der klassischen RSI-Skala",
     "Ein begrenzter Prozentsatz von 0 % bis 100 %",
     "−1 bis +1, wobei ein positiver Wert Kaufdruck bedeutet",
     "Stets genau null, ein fester Wert, der sich in der Berechnung nie ändert"
    ],
    "e": "Der CMF kann Werte zwischen −1 und +1 annehmen; positiv bedeutet Kaufdruck, negativ Verkaufsdruck."
   },
   {
    "q": "Warum zählt es, wenn der Schluss oben in der Tagesspanne liegt?",
    "o": [
     "Tut es nicht, die Lage des Schlusses beeinflusst den CMF-Wert nie",
     "Es kann starken Kaufdruck signalisieren, auch wenn sich der Kurs gegenüber der Eröffnung kaum bewegte",
     "Es ist nur relevant, wenn der Markt an dem Tag offiziell geschlossen ist",
     "Es gibt stets ein bärisches Signal, gegen die Logik des Kaufdrucks"
    ],
    "e": "Ein Schluss oben in der Tagesspanne kann starken Kaufdruck signalisieren, auch wenn sich der Kurs kaum bewegte."
   },
   {
    "q": "Wofür lässt sich der CMF praktisch nutzen?",
    "o": [
     "Zum Festlegen der offiziellen, verpflichtenden Obergrenze der täglichen Tradezahl",
     "Zur genauen Prognose des Tagesschlusses",
     "Zur genauen Prognose des Tageszielkurses",
     "Zum Beobachten von Nulllinienkreuzungen oder zur Suche nach Divergenz"
    ],
    "e": "Viele beobachten die Nulllinienkreuzungen des CMF oder suchen damit nach Divergenz zum Kurs."
   }
  ]
 },
 "319": {
  "t": "Der Klinger Volume Oscillator",
  "s": "Vergleicht lang- und kurzfristigen Geldfluss",
  "cards": [
   {
    "t": "Was ist die Grundidee des Klinger Volume Oscillator?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Klinger-Oszillator</strong> vergleicht zwei volumenbasierte gleitende Durchschnitte verschiedener Perioden, um die Lücke zwischen <strong style=\"color:#CC66FF\">lang- und kurzfristigem Geldfluss</strong> zu erkennen.</p>"
   },
   {
    "t": "Wozu taugt bei diesem Indikator die Nulllinienkreuzung?",
    "b": "<p>Ein Wechsel über/unter die <strong style=\"color:#CC66FF\">Nulllinie</strong> kann eine Änderung im Verhältnis zwischen kurz- und langfristigem Trend signalisieren.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom OBV?",
    "b": "<p>Während der OBV eine einzige <strong style=\"color:#CC66FF\">kumulative</strong> Linie liefert, beruht der Klinger auf dem Vergleich zweier Linien verschiedener Horizonte, was ein nuancierteres Signal gibt.</p>"
   },
   {
    "t": "Wer hat diesen Indikator entwickelt?",
    "b": "<p>Er wurde von Stephen Klinger entwickelt — <strong style=\"color:#CC66FF\">daher sein Name</strong>, wie bei anderen nach ihren Erfindern benannten Indikatoren.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Klinger Volume Oscillator?",
    "o": [
     "Er vergleicht zwei gleitende Durchschnitte des Kurses, ohne Volumen",
     "Er liefert eine einzige kumulative Volumenlinie, wie der OBV",
     "Ein einzelnes, ungeglättetes Verhältnis von Kurs zu Volumen",
     "Er vergleicht zwei volumenbasierte gleitende Durchschnitte verschiedener Perioden"
    ],
    "e": "Der Klinger-Oszillator vergleicht zwei volumenbasierte gleitende Durchschnitte verschiedener Perioden."
   },
   {
    "q": "Wozu taugt die Nulllinienkreuzung beim Klinger-Indikator?",
    "o": [
     "Sie dient allein zur Berechnung der Brokerprovision",
     "Sie kann eine Änderung im Verhältnis von kurz- zu langfristigem Trend signalisieren",
     "Zu nichts, die Nulllinie hat bei diesem Indikator nie echte Bedeutung",
     "Sie eignet sich allein zur Bestimmung der offiziellen Marktöffnungszeiten"
    ],
    "e": "Ein Wechsel über/unter die Nulllinie kann eine Änderung im Verhältnis zwischen kurz- und langfristigem Trend signalisieren."
   },
   {
    "q": "Worin unterscheidet sich der Klinger-Oszillator vom OBV?",
    "o": [
     "Der OBV liefert zwei Linien, der Klinger eine einzige kumulative Linie",
     "Der OBV nutzt stets zwei Linien verschiedener Horizonte, wie der Klinger",
     "Der Klinger hat nie mit Volumen zu tun, anders als der OBV",
     "Der OBV liefert eine einzige kumulative Linie; der Klinger vergleicht zwei Linien"
    ],
    "e": "Der OBV liefert eine einzige kumulative Linie, der Klinger vergleicht zwei Linien verschiedener Horizonte und gibt ein nuancierteres Signal."
   },
   {
    "q": "Wer hat den Klinger Volume Oscillator entwickelt?",
    "o": [
     "Tushar Chande, bekannter für den Chande Momentum Oscillator",
     "Marc Chaikin",
     "Joseph Granville",
     "Stephen Klinger"
    ],
    "e": "Der Klinger Volume Oscillator wurde von Stephen Klinger entwickelt, nach dem er benannt ist."
   }
  ]
 },
 "321": {
  "t": "Das Ladder-Bottom-Muster",
  "s": "Ein bullisches Vier-Kerzen-Muster, das einen schrittweisen Fall beendet",
  "cards": [
   {
    "t": "Was kennzeichnet das Ladder-Bottom-Muster?",
    "b": "<p>Vier aufeinanderfolgende <strong style=\"color:#CC66FF\">rote Kerzen</strong>, jede mit tieferem Schluss (wie eine „Leiter“), gefolgt von einer <strong style=\"color:#CC66FF\">kräftig nach oben drehenden</strong> grünen Kerze.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"58.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"23.6\" width=\"16\" height=\"29.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"52.6\" x2=\"134.0\" y2=\"93.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"58.4\" width=\"16\" height=\"29.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"87.4\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"93.2\" width=\"16\" height=\"29.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"70.0\" x2=\"198.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"81.6\" width=\"16\" height=\"40.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Ladder Bottom: ein schrittweise tieferer Fall, dann eine kräftige Umkehr</p>"
   },
   {
    "t": "Was signalisiert dieses Muster?",
    "b": "<p>Das Ladder Bottom kann nach dem schrittweisen, stufigen Fall eine <strong style=\"color:#CC66FF\">bullische Umkehr</strong> signalisieren — der Markt schaltet plötzlich um.</p>"
   },
   {
    "t": "Worin unterscheidet es sich von einer scharfen, plötzlichen Umkehr?",
    "b": "<p>Das Muster zeigt auch den Prozess der <strong style=\"color:#CC66FF\">schrittweisen Erschöpfung</strong>, nicht nur die finale Wende — die „Leitersprossen“ spiegeln den nachlassenden Verkaufsdruck.</p>"
   },
   {
    "t": "Warum zählt die Größe der vierten Kerze?",
    "b": "<p>Je <strong style=\"color:#CC66FF\">größer und kräftiger</strong> die abschließende, nach oben drehende Kerze, desto überzeugender das Umkehrsignal.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Ladder-Bottom-Muster?",
    "o": [
     "Vier aufeinanderfolgende rote Kerzen, dann eine kräftig nach oben drehende grüne",
     "Vier grüne Kerzen, dann eine rote Umkehrkerze",
     "Eine Reihe steigender grüner Kerzen, gekrönt von einem roten Balken",
     "Vier gleich große Kerzen derselben Richtung nacheinander"
    ],
    "e": "Das Ladder Bottom sind vier aufeinanderfolgende rote Kerzen mit immer tieferem Schluss, gefolgt von einer kräftig nach oben drehenden grünen Kerze."
   },
   {
    "q": "Was signalisiert das Ladder-Bottom-Muster?",
    "o": [
     "Eine Beschleunigung des Falls nach der vierten Kerze",
     "Eine bullische Umkehr nach dem schrittweisen, stufigen Fall",
     "Bärische Fortsetzung nach dem stufigen Fall",
     "Einen sich beschleunigenden Ausverkauf"
    ],
    "e": "Das Ladder Bottom kann nach dem schrittweisen, stufigen Fall eine bullische Umkehr signalisieren, da der Markt plötzlich umschaltet."
   },
   {
    "q": "Worin unterscheidet sich das Ladder Bottom von einer scharfen, plötzlichen Umkehr?",
    "o": [
     "Es zeigt auch den Prozess schrittweiser Erschöpfung, nicht nur die finale Wende",
     "Kein wesentlicher Unterschied; praktisch derselbe Prozess",
     "Eine scharfe Umkehr besteht stets aus vier Kerzen, wie das Ladder Bottom",
     "Das Ladder Bottom ist stets viel schärfer als eine plötzliche Umkehr"
    ],
    "e": "Das Muster zeigt auch schrittweise Erschöpfung, nicht nur die finale Wende; die Sprossen spiegeln nachlassenden Verkaufsdruck."
   },
   {
    "q": "Warum zählt beim Ladder Bottom die Größe der vierten Kerze?",
    "o": [
     "Weil die vierte Kerze nie größer sein kann als eine der drei vorigen",
     "Weil nur die ersten drei Kerzen zählen; die vierte ist irrelevant",
     "Je größer und kräftiger sie ist, desto überzeugender das Umkehrsignal",
     "Tut sie nicht, die Größe der vierten Kerze beeinflusst das Signal nie"
    ],
    "e": "Je größer und kräftiger die abschließende, nach oben drehende Kerze, desto überzeugender das Umkehrsignal."
   }
  ]
 },
 "325": {
  "t": "Der Ease-of-Movement-Indikator (EMV)",
  "s": "Misst, wie „leicht“ sich der Kurs im Verhältnis zum Volumen ändert",
  "cards": [
   {
    "t": "Was ist die Grundidee von Ease of Movement?",
    "b": "<p><strong style=\"color:#CC66FF\">Ease of Movement</strong> misst, wie viel Volumen eine bestimmte Kursbewegung erforderte — eine große Bewegung bei wenig Volumen gilt als „leichte“ Bewegung.</p>"
   },
   {
    "t": "Was signalisiert ein hoher EMV-Wert?",
    "b": "<p>Ein hoher, positiver EMV zeigt, dass der Kurs <strong style=\"color:#CC66FF\">leicht, mit wenig Widerstand</strong> stieg — was einen starken, gesunden Trend nahelegt.</p>"
   },
   {
    "t": "Was signalisiert ein niedriger, nahe null liegender EMV?",
    "b": "<p>Ein niedriger EMV zeigt, dass für eine kleine Bewegung <strong style=\"color:#CC66FF\">schweres Volumen nötig war</strong> — was auf schwierige, widerständige Marktbedingungen hindeutet.</p>"
   },
   {
    "t": "Warum ist diese Analyse an der Nulllinie nützlich?",
    "b": "<p>Die Bewegung des EMV <strong style=\"color:#CC66FF\">um die Nulllinie</strong> hilft, „gesunde“ Trendbewegung von „sich abmühender“, widerstandsreicher Bewegung zu unterscheiden.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee von Ease of Movement?",
    "o": [
     "Er misst nur den Tagesdurchschnittskurs und ignoriert andere Faktoren",
     "Er misst, wie viel Volumen eine bestimmte Kursbewegung erforderte",
     "Er misst, wie viele Tage der Kurs braucht, um zu seinem Durchschnitt zurückzukehren",
     "Er misst, wie viele Kerzen ein bestimmter Trend dauerte"
    ],
    "e": "Ease of Movement misst, wie viel Volumen eine bestimmte Kursbewegung erforderte."
   },
   {
    "q": "Was signalisiert ein hoher, positiver EMV-Wert?",
    "o": [
     "Der Kurs konnte sich nur mühsam, bei schwerem Volumen bewegen",
     "Nichts, der EMV-Wert hat am Markt nie echte Bedeutung",
     "Der Kurs stieg leicht, mit wenig Widerstand, was einen starken Trend nahelegt",
     "Schwierige, widerständige Marktbedingungen, die schweres Volumen erfordern"
    ],
    "e": "Ein hoher, positiver EMV zeigt, dass der Kurs leicht, mit wenig Widerstand stieg, was einen starken, gesunden Trend nahelegt."
   },
   {
    "q": "Was signalisiert ein niedriger, nahe null liegender EMV-Wert?",
    "o": [
     "Der Kurs bewegte sich leicht bei wenig Volumen",
     "Einen starken, gesunden Trend, der wenig Volumen zur Bewegung braucht",
     "Für eine kleine Bewegung war schweres Volumen nötig, was auf schwierige Bedingungen deutet",
     "Nichts, ein niedriger Wert beeinflusst Handelsentscheidungen nie"
    ],
    "e": "Ein niedriger EMV zeigt, dass für eine kleine Bewegung schweres Volumen nötig war, was auf schwierige, widerständige Bedingungen deutet."
   },
   {
    "q": "Warum ist die Nulllinienanalyse des EMV nützlich?",
    "o": [
     "Sie hilft, gesunde Trendbewegung von sich abmühender Bewegung zu unterscheiden",
     "Weil die Nulllinie stets das durchschnittliche Tagesvolumen markiert, ohne andere Funktion",
     "Weil sich der EMV in der echten Praxis nie um die Nulllinie bewegen kann",
     "Ist sie nicht, die Nulllinie hat bei diesem Indikator nie Bedeutung"
    ],
    "e": "Die Bewegung des EMV um die Nulllinie hilft, gesunde Trendbewegung von sich abmühender, widerstandsreicher Bewegung zu unterscheiden."
   }
  ]
 }
});

// ---- Teil 9: Lektionen 328–378 ----
Object.assign(window.LESSONS_DE, {
 "328": {
  "t": "Die Coppock-Kurve",
  "s": "Ein Momentum-Maß, ursprünglich für langfristige Kaufsignale entworfen",
  "cards": [
   {
    "t": "Was war der ursprüngliche Zweck der Coppock-Kurve?",
    "b": "<p>Edwin Coppock entwarf den Indikator ursprünglich für Kaufsignale auf <strong style=\"color:#CC66FF\">langfristigen Monatscharts</strong>, um Wenden nach Bärenmärkten zu erkennen.</p>"
   },
   {
    "t": "Woraus wird die Coppock-Kurve berechnet?",
    "b": "<p>Aus einem gewichteten Durchschnitt zweier <strong style=\"color:#CC66FF\">Momentum-Maße</strong> verschiedener Perioden, anschließend geglättet.</p>"
   },
   {
    "t": "Warum ist sie für reines Daytrading weniger relevant?",
    "b": "<p>Die ursprüngliche Coppock-Kurve wurde für den <strong style=\"color:#CC66FF\">Monatszeitrahmen</strong> entworfen — für den Intraday-Handel ist ihr Signal zu langsam, um praktisch zu sein.</p>"
   },
   {
    "t": "Warum lohnt es sich trotzdem, diesen Indikator zu kennen?",
    "b": "<p>Er ist ein gutes Beispiel dafür, dass manche Werkzeuge für einen <strong style=\"color:#CC66FF\">bestimmten Zeithorizont</strong> entworfen wurden — was auf einem Zeitrahmen nützt, kann auf einem anderen nutzlos sein.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was war der ursprüngliche Zweck der Coppock-Kurve?",
    "o": [
     "Kaufsignale auf langfristigen Monatscharts nach Bärenmärkten geben",
     "Ausschließlich schnelle Intraday-Handelssignale erzeugen",
     "Kurzfristige Scalping-Signale auf Minutenebene geben",
     "Scalping-Hinweise für Seitwärtssitzungen liefern"
    ],
    "e": "Edwin Coppock entwarf sie für Kaufsignale auf langfristigen Monatscharts, um Wenden nach Bärenmärkten zu erkennen."
   },
   {
    "q": "Woraus wird die Coppock-Kurve berechnet?",
    "o": [
     "Allein aus der Brokerprovision, ohne andere Daten",
     "Allein aus dem Tagesvolumen, alle anderen Faktoren ignorierend",
     "Aus der genauen Länge der offiziellen Marktöffnungszeiten in Minuten",
     "Aus einem geglätteten gewichteten Durchschnitt zweier Momentum-Maße verschiedener Perioden"
    ],
    "e": "Die Coppock-Kurve wird aus einem gewichteten Durchschnitt zweier Momentum-Maße verschiedener Perioden berechnet und dann geglättet."
   },
   {
    "q": "Warum ist die Coppock-Kurve für reines Daytrading weniger relevant?",
    "o": [
     "Weil sich die Coppock-Kurve praktisch auf keinen Wert anwenden lässt",
     "Weil sie allein auf digitale Münzen beschränkt ist",
     "Sie wurde für den Monatszeitrahmen entworfen; intraday ist ihr Signal zu langsam",
     "Ist sie nicht, sie eignet sich auch perfekt für den Intraday-Handel"
    ],
    "e": "Die ursprüngliche Coppock-Kurve wurde für den Monatszeitrahmen entworfen, daher ist ihr Signal für den Intraday-Handel zu langsam."
   },
   {
    "q": "Warum lohnt es sich trotzdem, die Coppock-Kurve zu kennen?",
    "o": [
     "Weil jeder Daytrader verpflichtet ist, diesen Indikator aktiv zu nutzen",
     "Sie ist ein gutes Beispiel dafür, dass manche Werkzeuge für einen bestimmten Zeithorizont gebaut wurden",
     "Sie ist nutzlos, völlig überflüssiges Wissen für jeden Daytrader",
     "Weil die Coppock-Kurve das einzige wirklich verlässliche Momentum-Maß ist"
    ],
    "e": "Sie ist ein gutes Beispiel dafür, dass manche Werkzeuge für einen bestimmten Horizont entworfen wurden: auf einem Zeitrahmen nützlich, auf einem anderen nutzlos."
   }
  ]
 },
 "333": {
  "t": "Der Trend Intensity Index (TII)",
  "s": "Misst die statistische Stärke der Abweichung des Kurses von einem gleitenden Durchschnitt",
  "cards": [
   {
    "t": "Was ist die Grundidee des Trend Intensity Index?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">TII</strong> misst, welcher Prozentsatz der Kurse in einem Zeitraum über dem gleitenden Durchschnitt liegt — das gibt dem Trend einen statistischen Stärkewert.</p>"
   },
   {
    "t": "In welchem Bereich bewegt sich der TII?",
    "b": "<p>Auf einer Skala von 0–100 — <strong style=\"color:#CC66FF\">über 80</strong> kann einen starken Aufwärtstrend, <strong style=\"color:#CC66FF\">unter 20</strong> einen starken Abwärtstrend signalisieren.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom ADX?",
    "b": "<p>Während sich der ADX auf <strong style=\"color:#CC66FF\">die Größe der Kursbewegung</strong> konzentriert, betrachtet der TII, wie viele Perioden auf einer Seite des gleitenden Durchschnitts liegen — er misst Stärke aus einem anderen Blickwinkel.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Er kann helfen, einen <strong style=\"color:#CC66FF\">starken, beständigen Trend</strong> von unruhiger, unsicherer Bewegung zu unterscheiden, und ergänzt andere Trendstärkemaße.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Trend Intensity Index?",
    "o": [
     "Die durchschnittliche Breite der täglichen Kursspanne in Punkten",
     "Das Verhältnis des durchschnittlichen Tagesvolumens zum gleitenden Durchschnitt",
     "Er misst, welcher Prozentsatz der Kurse in einem Zeitraum über dem gleitenden Durchschnitt liegt",
     "Er misst nur das Tagesvolumen und ignoriert alle anderen Faktoren"
    ],
    "e": "Der TII misst, welcher Prozentsatz der Kurse in einem Zeitraum über dem gleitenden Durchschnitt liegt, und gibt dem Trend so eine statistische Stärke."
   },
   {
    "q": "Welches Niveau kann beim TII einen starken Aufwärtstrend signalisieren?",
    "o": [
     "Ein TII-Wert über 80",
     "Ein negativer Wert, der in einer echten Berechnung theoretisch nie vorkommen kann",
     "Ein Wert unter 20, der eher einen Abwärtstrend signalisieren würde",
     "Genau 50, der neutrale Mittelpunkt der Skala"
    ],
    "e": "Ein TII-Wert über 80 kann traditionell einen starken Aufwärtstrend signalisieren."
   },
   {
    "q": "Worin unterscheidet sich der TII vom ADX?",
    "o": [
     "Der ADX misst nie Trendstärke, anders als der TII",
     "Der ADX konzentriert sich auf die Bewegungsgröße, der TII auf die Lage zum gleitenden Durchschnitt",
     "Der TII misst Volumen, der ADX den Kurs",
     "Der TII liefert in jedem Fall stets dasselbe Ergebnis wie der ADX"
    ],
    "e": "Der ADX konzentriert sich auf die Größe der Kursbewegung, der TII darauf, wie viele Perioden auf einer Seite des Durchschnitts liegen."
   },
   {
    "q": "Wofür lässt sich der TII praktisch nutzen?",
    "o": [
     "Zur genauen Prognose der täglichen Kursspanne",
     "Zur genauen Prognose, wann tägliche Volumenspitzen auftreten",
     "Um einen starken, beständigen Trend von unruhiger, unsicherer Bewegung zu unterscheiden",
     "Zum Einstellen des Hebels"
    ],
    "e": "Der TII kann helfen, einen starken, beständigen Trend von unruhiger, unsicherer Bewegung zu unterscheiden."
   }
  ]
 },
 "338": {
  "t": "Der Mass-Index-Indikator",
  "s": "Misst Änderungen der Spannenbreite und signalisiert Trendwenden",
  "cards": [
   {
    "t": "Was ist die Grundidee des Mass Index?",
    "b": "<p>Donald Dorseys <strong style=\"color:#CC66FF\">Mass Index</strong> misst die <strong style=\"color:#CC66FF\">Ausweitung der Spanne</strong> zwischen Tageshoch und -tief, nicht die Richtung.</p>"
   },
   {
    "t": "Was signalisiert die „Reversal Bulge“?",
    "b": "<p>Steigt der Mass Index <strong style=\"color:#CC66FF\">über eine festgelegte Schwelle</strong> und fällt dann wieder darunter, kann das eine mögliche Trendwende signalisieren.</p>"
   },
   {
    "t": "Warum gibt er für sich keine Richtung an?",
    "b": "<p>Der Mass Index signalisiert nur, <strong style=\"color:#CC66FF\">dass</strong> eine Wende kommen könnte, nicht in welche Richtung — zur Richtungsbestimmung braucht er ein anderes Werkzeug.</p>"
   },
   {
    "t": "Warum ist dieses Werkzeug weniger verbreitet?",
    "b": "<p>Der Mass Index ist <strong style=\"color:#CC66FF\">komplexer und weniger intuitiv</strong> als viele andere Indikatoren, was seine breitere Verbreitung begrenzt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Mass Index?",
    "o": [
     "Er misst die Kursrichtung, wie die meisten Trendfolgewerkzeuge",
     "Er misst die Ausweitung der Tagesspanne, nicht die Richtung",
     "Er zeigt die Trendrichtung mit einem einzigen Pfeil",
     "Er zeigt Trendrichtung und -stärke mit einer einzigen Zahl"
    ],
    "e": "Der Mass Index misst die Ausweitung der Spanne zwischen Tageshoch und -tief, nicht die Richtung."
   },
   {
    "q": "Was signalisiert die „Reversal Bulge“ beim Mass Index?",
    "o": [
     "Eine Trendverstärkung ohne Richtungswechsel",
     "Nichts, das Konzept der Reversal Bulge hat in der Analyse nie echte Bedeutung",
     "Eine mögliche Wende, wenn der Index über eine Schwelle steigt und dann zurückfällt",
     "Einen weiterlaufenden einseitigen Trend, der jede Wende ausschließt"
    ],
    "e": "Steigt der Mass Index über eine festgelegte Schwelle und fällt dann darunter zurück, kann das eine mögliche Wende signalisieren."
   },
   {
    "q": "Warum gibt der Mass Index für sich keine Richtung an?",
    "o": [
     "Weil er stets auch klar die Richtung zeigt, ohne anderes Werkzeug",
     "Weil der Mass Index nur das Tagesvolumen misst und keine andere Funktion hat",
     "Er signalisiert nur, dass eine Wende kommen könnte, nicht in welche Richtung",
     "Weil der Mass Index nie mit dem Begriff der Trendwende zusammenhängt"
    ],
    "e": "Der Mass Index signalisiert nur, dass eine Wende kommen könnte, nicht in welche Richtung, daher braucht er ein anderes Werkzeug."
   },
   {
    "q": "Warum ist der Mass Index weniger verbreitet als andere Indikatoren?",
    "o": [
     "Weil sich der Mass Index praktisch auf keinen Wert anwenden lässt",
     "Weil er nur auf kostenpflichtigen Premiumplattformen verfügbar ist, nirgends sonst",
     "Er ist komplexer und weniger intuitiv als viele andere Indikatoren",
     "Weil das Gesetz seine Nutzung auf den meisten Handelsplattformen beschränkt"
    ],
    "e": "Der Mass Index ist komplexer und weniger intuitiv als viele andere Indikatoren, was seine Verbreitung begrenzt."
   }
  ]
 },
 "341": {
  "t": "Das Tri-Star-Muster",
  "s": "Drei aufeinanderfolgende Dojis — ein seltenes und starkes Umkehrsignal",
  "cards": [
   {
    "t": "Was kennzeichnet das Tri-Star-Muster?",
    "b": "<p>Ein extrem seltenes Muster: <strong style=\"color:#CC66FF\">drei aufeinanderfolgende Dojis</strong>, wobei der mittlere Doji durch eine Lücke von den anderen beiden isoliert ist.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"94.9\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"111.4\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"45.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"28.6\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"94.9\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"111.4\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Tri-Star: drei aufeinanderfolgende Dojis, der mittlere hebt sich ab</p>"
   },
   {
    "t": "Warum signalisiert dieses Muster eine starke Umkehr?",
    "b": "<p>Drei aufeinanderfolgende Dojis signalisieren <strong style=\"color:#CC66FF\">extreme, anhaltende Unentschlossenheit</strong> — das Momentum des Trends könnte völlig erschöpft sein.</p>"
   },
   {
    "t": "Warum ist es seltener als ein einfacher Doji?",
    "b": "<p>Die genauen Bedingungen (drei aufeinanderfolgende Dojis, <strong style=\"color:#CC66FF\">durch Lücken getrennt</strong>) sind in echten Marktdaten selten alle zugleich erfüllt.</p>"
   },
   {
    "t": "Warum seltene Muster kennen, um das Spektrum zu verstehen?",
    "b": "<p>Der Tri-Star ist ein gutes Beispiel dafür, dass <strong style=\"color:#CC66FF\">mehrere schwächere Signale</strong> (einzeln unsichere Dojis) zusammen ein viel stärkeres Signal geben können.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Tri-Star-Muster?",
    "o": [
     "Ein einzelner, alleinstehender Doji",
     "Vier gleich große Kerzen derselben Richtung in Folge",
     "Drei grüne Kerzen mit immer größeren Körpern",
     "Drei aufeinanderfolgende Dojis, der mittlere durch Lücken isoliert"
    ],
    "e": "Der Tri-Star ist ein extrem seltenes Muster: drei aufeinanderfolgende Dojis, der mittlere durch Lücken getrennt."
   },
   {
    "q": "Warum signalisiert der Tri-Star eine starke Umkehr?",
    "o": [
     "Weil er nur Chartdekoration ohne praktische Bedeutung ist",
     "Er gibt kein starkes Signal; Trader können ihn oft ignorieren",
     "Weil er stets eine sofortige, garantierte Trendfortsetzung signalisiert",
     "Drei aufeinanderfolgende Dojis signalisieren extreme, anhaltende Unentschlossenheit"
    ],
    "e": "Drei aufeinanderfolgende Dojis signalisieren extreme, anhaltende Unentschlossenheit, das Momentum des Trends könnte erschöpft sein."
   },
   {
    "q": "Warum ist der Tri-Star seltener als ein einfacher Doji?",
    "o": [
     "Weil der Tri-Star nur theoretisch ist und praktisch nie vorkommt",
     "Ist er nicht; er ist an echten Märkten so häufig wie ein einfacher Doji",
     "Weil der Tri-Star nur im Forex vorkommt, nie in anderen Anlageklassen",
     "Seine genauen Bedingungen (drei aufeinanderfolgende, durch Lücken getrennte Dojis) sind selten erfüllt"
    ],
    "e": "Die genauen Bedingungen (drei aufeinanderfolgende, durch Lücken getrennte Dojis) sind in echten Daten selten alle zugleich erfüllt."
   },
   {
    "q": "Was lehrt der Tri-Star über das Kombinieren von Mustern?",
    "o": [
     "Das Kombinieren schwacher Signale verbessert die Verlässlichkeit eines Signals nie",
     "Mehrere schwächere Signale (einzeln unsichere Dojis) können zusammen ein viel stärkeres Signal geben",
     "Doji-Muster lassen sich in echter Analyse nie miteinander kombinieren",
     "Ein schwaches Signal ist stets stärker als eine Kombination mehrerer"
    ],
    "e": "Der Tri-Star zeigt, dass mehrere schwächere Signale (einzeln unsichere Dojis) zusammen ein viel stärkeres Signal geben können."
   }
  ]
 },
 "344": {
  "t": "Die Bedeutung des 78,6-%-Fibonacci-Niveaus",
  "s": "Ein weniger bekanntes, aber oft starkes Retracement-Niveau",
  "cards": [
   {
    "t": "Auf welche Niveaus konzentrieren sich Trader am meisten?",
    "b": "<p>Die am häufigsten genannten Niveaus sind <strong style=\"color:#CC66FF\">38,2 %, 50 % und 61,8 %</strong> — 78,6 % ist weniger bekannt, aber dennoch ein wichtiges Niveau.</p>"
   },
   {
    "t": "Warum ist 78,6 % dennoch ein starkes Niveau?",
    "b": "<p>78,6 % ist die <strong style=\"color:#CC66FF\">Quadratwurzel von 61,8 %</strong> und mathematisch mit dem Goldenen Schnitt verbunden — es kann ein tiefes, aber noch trendinternes Retracement signalisieren.</p>"
   },
   {
    "t": "Was signalisiert es, wenn der Kurs über 78,6 % hinaus zurücksetzt?",
    "b": "<p><strong style=\"color:#CC66FF\">Übersteigt das Retracement 78,6 %</strong>, legt das oft nahe, dass die gesamte ursprüngliche Bewegung infrage stehen könnte, nicht nur eine Korrektur.</p>"
   },
   {
    "t": "Warum lohnt es sich, auch dieses Niveau zu beachten?",
    "b": "<p>78,6 % ist <strong style=\"color:#CC66FF\">oft der letzte vernünftige Punkt</strong>, an dem ein Trendfolger noch sinnvoll nach einem Einstieg suchen kann, bevor der Trend ungültig wird.</p>"
   }
  ],
  "qs": [
   {
    "q": "Auf welche Fibonacci-Niveaus konzentrieren sich Trader am meisten?",
    "o": [
     "38,2 %, 50 % und 61,8 %",
     "Auf das, was der Broker pro Sitzung berechnet",
     "Nur auf 100 %, jedes andere Retracement-Niveau ganz ignorierend",
     "Nur auf 78,6 %, jedes andere Niveau völlig ignorierend"
    ],
    "e": "Die am häufigsten genannten Niveaus sind 38,2 %, 50 % und 61,8 % — 78,6 % ist weniger bekannt, aber wichtig."
   },
   {
    "q": "Warum ist 78,6 % dennoch ein starkes Niveau?",
    "o": [
     "Weil der Broker dieses Niveau zufällig als wichtig markiert hat",
     "Es ist die Quadratwurzel von 61,8 % und mathematisch mit dem Goldenen Schnitt verbunden",
     "Weil es stets das höchstmögliche Fibonacci-Niveau ist",
     "Es hat keine mathematische Grundlage; ein völlig willkürliches Niveau"
    ],
    "e": "78,6 % ist die Quadratwurzel von 61,8 %, mit dem Goldenen Schnitt verbunden, und signalisiert ein tiefes, aber trendinternes Retracement."
   },
   {
    "q": "Was kann es signalisieren, wenn der Kurs über 78,6 % hinaus zurücksetzt?",
    "o": [
     "Dass die Korrektur sicher beendet ist",
     "Die gesamte ursprüngliche Bewegung könnte infrage stehen, nicht nur eine Korrektur",
     "Nichts, Bewegungen über 78,6 % hinaus haben nie echte Bedeutung",
     "Es garantiert stets ausnahmslos die Trendfortsetzung"
    ],
    "e": "Übersteigt das Retracement 78,6 %, legt das oft nahe, dass die gesamte ursprüngliche Bewegung infrage stehen könnte."
   },
   {
    "q": "Warum lohnt es sich, das 78,6-%-Niveau zu beachten?",
    "o": [
     "Es ist oft der letzte vernünftige Punkt, an dem ein Trendfolger noch einsteigen kann",
     "Weil dieses Niveau in jedem Fall stets Gewinn garantiert",
     "Weil es stets das Ende des Trends markiert",
     "Lohnt sich nicht, ein völlig überflüssiges Niveau ohne praktischen Nutzen"
    ],
    "e": "78,6 % ist oft der letzte vernünftige Punkt, an dem ein Trendfolger noch sinnvoll nach einem Einstieg suchen kann."
   }
  ]
 },
 "346": {
  "t": "Pivot-Punkte — die Camarilla-Methode",
  "s": "Eine alternative Pivot-Berechnung mit engeren, gezielten Niveaus",
  "cards": [
   {
    "t": "Was ist das Besondere an der Camarilla-Pivot-Methode?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Camarilla</strong>-Methode nutzt eine andere Formel als klassische Pivot-Punkte, um <strong style=\"color:#CC66FF\">acht Niveaus</strong> zu berechnen, die dem Tageskurs oft enger folgen.</p>"
   },
   {
    "t": "Wofür werden Camarilla-Niveaus vor allem genutzt?",
    "b": "<p>Viele nutzen sie als <strong style=\"color:#CC66FF\">intraday, kurzfristige</strong> Abprall- oder Ausbruchsniveaus, gezielter als klassische Pivots.</p>"
   },
   {
    "t": "Worin unterscheidet sie sich von klassischen Pivot-Punkten?",
    "b": "<p>Camarilla-Niveaus liegen <strong style=\"color:#CC66FF\">enger</strong> um den Schlusskurs des Vortags, während klassische Pivots eine größere Spanne abdecken.</p>"
   },
   {
    "t": "Warum zählen auch hier eigene Tests?",
    "b": "<p>Wie bei jedem mathematischen Indikator können Camarilla-Niveaus <strong style=\"color:#CC66FF\">je nach Wert unterschiedlich verlässlich</strong> funktionieren — es lohnt sich, sie an eigenen Daten zu prüfen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Besondere an der Camarilla-Pivot-Methode?",
    "o": [
     "Sie stützt sich allein auf das Tagesvolumen, ohne andere Kursdaten",
     "Sie ermittelt, was der Broker am jeweiligen Tag an Gebühren verlangt",
     "Sie nutzt eine andere Formel für acht Niveaus, die dem Tageskurs enger folgen",
     "Sie nutzt dieselbe Formel wie klassische Pivots, ohne Unterschied"
    ],
    "e": "Die Camarilla-Methode nutzt eine andere Formel als klassische Pivots, um acht Niveaus zu berechnen, die dem Tageskurs oft enger folgen."
   },
   {
    "q": "Wofür werden Camarilla-Niveaus vor allem genutzt?",
    "o": [
     "Allein für langfristige Monatsanalyse, nie für den Intraday-Handel",
     "Als intraday, kurzfristige Abprall- oder Ausbruchsniveaus",
     "Als langfristige, jährliche Anlageziele",
     "Allein zur Bestimmung der Brokerprovision"
    ],
    "e": "Viele nutzen Camarilla-Niveaus als intraday, kurzfristige Abprall- oder Ausbruchsniveaus."
   },
   {
    "q": "Worin unterscheidet sich Camarilla von klassischen Pivot-Punkten?",
    "o": [
     "Die Camarilla-Methode lässt sich unter echten Marktbedingungen nie anwenden",
     "Camarilla-Niveaus liegen enger um den Schlusskurs des Vortags",
     "Klassische Pivots sind in jedem Fall stets enger als Camarilla",
     "Camarilla-Niveaus liegen weiter außen, an den Rändern der Tagesspanne"
    ],
    "e": "Camarilla-Niveaus liegen enger um den Schlusskurs des Vortags, während klassische Pivots eine größere Spanne abdecken."
   },
   {
    "q": "Warum zählen auch bei Camarilla-Niveaus eigene Tests?",
    "o": [
     "Weil die Camarilla-Methode praktisch bei keinem Wert funktioniert",
     "Die Niveaus können je nach Wert unterschiedlich verlässlich sein, also testen",
     "Weil eigene Tests die Verlässlichkeit der Niveaus nie verbessern",
     "Tun sie nicht, jeder mathematische Indikator ist stets gleich verlässlich"
    ],
    "e": "Wie bei jedem mathematischen Indikator kann die Verlässlichkeit von Camarilla-Niveaus je nach Wert variieren, daher lohnt sich Testen."
   }
  ]
 },
 "349": {
  "t": "Mehrere Inside Bars",
  "s": "Wenn mehrere aufeinanderfolgende Inside Bars eine noch stärkere Konsolidierung signalisieren",
  "cards": [
   {
    "t": "Was kennzeichnet eine Inside-Bar-Serie?",
    "b": "<p>Mehrere aufeinanderfolgende <strong style=\"color:#CC66FF\">Inside Bars</strong>, jede innerhalb der vorigen — sie zeigen eine sich immer weiter verengende Kursspanne.</p>"
   },
   {
    "t": "Warum ist sie ein stärkeres Signal als eine einzelne Inside Bar?",
    "b": "<p>Je <strong style=\"color:#CC66FF\">mehr aufeinanderfolgende</strong> Inside Bars erscheinen, desto mehr aufgestaute Energie steht bei einem Ausbruch zur Entladung bereit.</p>"
   },
   {
    "t": "Wie hängt das mit den früher gelernten Dreiecksmustern zusammen?",
    "b": "<p>Eine Inside-Bar-Serie ist im Grunde eine <strong style=\"color:#CC66FF\">mikroskopische, auf Kerzenebene</strong> stattfindende Konsolidierung, mit ähnlicher Logik wie größere Dreiecksmuster.</p>"
   },
   {
    "t": "Worauf beim Ausbruch nach der Serie achten?",
    "b": "<p>Wie bei jedem Ausbruch nach einer Konsolidierung zählt hier die <strong style=\"color:#CC66FF\">Volumenbestätigung</strong> — auch hier kann es Fehlausbrüche geben.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet eine Inside-Bar-Serie?",
    "o": [
     "Mehrere aufeinanderfolgende Inside Bars mit sich immer weiter verengender Kursspanne",
     "Eine Serie von Kerzen mit sich immer weiter ausweitender Kursspanne",
     "Eine einzelne Kerze mit sehr breiter Kursspanne",
     "Eine einzelne, alleinstehende Inside Bar ohne andere Kerze im Muster"
    ],
    "e": "Eine Inside-Bar-Serie besteht aus mehreren aufeinanderfolgenden Inside Bars, jede innerhalb der vorigen, mit sich verengender Spanne."
   },
   {
    "q": "Warum ist eine Inside-Bar-Serie ein stärkeres Signal als eine einzelne Inside Bar?",
    "o": [
     "Weil mehrere Inside Bars das sichere Ende des Trends markieren",
     "Weil die Serie die Gültigkeit des Ausbruchs stets schwächt",
     "Weil eine Inside-Bar-Serie nie eine künftige Bewegung signalisiert",
     "Je mehr aufeinanderfolgende Inside Bars erscheinen, desto mehr aufgestaute Energie"
    ],
    "e": "Je mehr aufeinanderfolgende Inside Bars erscheinen, desto mehr aufgestaute Energie wird bei einem Ausbruch frei."
   },
   {
    "q": "Wie hängt eine Inside-Bar-Serie mit den früher gelernten Dreiecksmustern zusammen?",
    "o": [
     "Die Inside Bar ist das ausschließliche Signal eines Dreiecksausbruchs",
     "Dreiecksmuster hängen nie mit einem Kerzenmuster zusammen",
     "Sie ist eine mikroskopische Konsolidierung auf Kerzenebene mit ähnlicher Logik wie Dreiecke",
     "Eine Inside-Bar-Serie ist stets großräumiger als jedes Dreiecksmuster"
    ],
    "e": "Eine Inside-Bar-Serie ist im Grunde eine mikroskopische Konsolidierung auf Kerzenebene, mit ähnlicher Logik wie größere Dreiecksmuster."
   },
   {
    "q": "Worauf ist beim Ausbruch nach der Serie zu achten?",
    "o": [
     "Nur auf den Tagesdurchschnittskurs; kein anderer Faktor ist beachtenswert",
     "Auf Volumenbestätigung, weil es auch hier Fehlausbrüche geben kann",
     "Nur auf die Ausbruchsrichtung, das Volumen ganz ignorierend",
     "Auf nichts, jeder Ausbruch ist automatisch echt und verlässlich"
    ],
    "e": "Wie bei jedem Ausbruch nach einer Konsolidierung zählt die Volumenbestätigung, da es auch hier Fehlausbrüche geben kann."
   }
  ]
 },
 "352": {
  "t": "Der Detrended Price Oscillator (DPO)",
  "s": "Entfernt den langfristigen Trend, um sich auf zyklische Bewegung zu konzentrieren",
  "cards": [
   {
    "t": "Was ist die Grundidee des DPO?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Detrended Price Oscillator</strong> <strong style=\"color:#CC66FF\">entfernt bewusst den langfristigen Trend</strong> aus dem Kurs, um sich auf kürzerfristige, zyklische Bewegung zu konzentrieren.</p>"
   },
   {
    "t": "Warum ist dieser Ansatz nützlich?",
    "b": "<p>Das Entfernen des Trends macht es leichter, <strong style=\"color:#CC66FF\">wiederkehrende Zyklen</strong> zu erkennen, die ein roher Kurstrend verdecken würde.</p>"
   },
   {
    "t": "Warum eignet sich der DPO nicht für frische Echtzeitsignale?",
    "b": "<p>Die DPO-Berechnung nutzt einen <strong style=\"color:#CC66FF\">zurückversetzten gleitenden Durchschnitt</strong>, daher fehlen am Chartende die neuesten Daten — eine inhärente Einschränkung.</p>"
   },
   {
    "t": "Wofür ist er dennoch praktisch nützlich?",
    "b": "<p>Er ist ein nützliches Werkzeug zur Analyse <strong style=\"color:#CC66FF\">vergangener Zykluslängen</strong>, was helfen kann abzuschätzen, wann eine künftige Wende kommen könnte.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Detrended Price Oscillator (DPO)?",
    "o": [
     "Den langfristigen Trend hervorheben und kurze Zyklen weglassen",
     "Er betont den langfristigen Trend und verwirft die Zyklen",
     "Er verstärkt den langfristigen Trend und lässt die Zyklen weg",
     "Er entfernt bewusst den langfristigen Trend, um sich auf zyklische Bewegung zu konzentrieren"
    ],
    "e": "Der DPO entfernt bewusst den langfristigen Trend aus dem Kurs, um sich auf kürzerfristige, zyklische Bewegung zu konzentrieren."
   },
   {
    "q": "Warum ist das Entfernen des Trends beim DPO nützlich?",
    "o": [
     "Weil das Entfernen des Trends die Sichtbarkeit der Zyklen nie beeinflusst",
     "Weil es den langfristigen Trend sichtbarer macht",
     "Weil der DPO unabhängig vom Trend stets dasselbe zeigt",
     "Wiederkehrende Zyklen, die der rohe Trend verbergen würde, werden leichter erkennbar"
    ],
    "e": "Das Entfernen des Trends macht es leichter, wiederkehrende Zyklen zu erkennen, die ein roher Kurstrend verdecken würde."
   },
   {
    "q": "Warum eignet sich der DPO nicht für frische Echtzeitsignale?",
    "o": [
     "Weil sich der DPO nur auf den Wochenzeitrahmen anwenden lässt",
     "Tut er, er gibt in jedem Fall stets sofortige Echtzeitsignale",
     "Er nutzt einen zurückversetzten gleitenden Durchschnitt, daher fehlen am Chartende die neuesten Daten",
     "Weil der DPO in seiner Berechnung nie einen gleitenden Durchschnitt nutzt"
    ],
    "e": "Die DPO-Berechnung nutzt einen zurückversetzten gleitenden Durchschnitt, daher fehlen am Chartende die neuesten Daten."
   },
   {
    "q": "Wofür lässt sich der DPO praktisch nutzen?",
    "o": [
     "Zur Bestätigung der Richtung des langfristigen Trends",
     "Zur Messung der Trendstärke",
     "Zur Analyse vergangener Zykluslängen, was hilft, eine künftige Wende abzuschätzen",
     "Zur Prognose des Tagesvolumens"
    ],
    "e": "Der DPO ist nützlich zur Analyse vergangener Zykluslängen, was helfen kann abzuschätzen, wann eine künftige Wende kommen könnte."
   }
  ]
 },
 "354": {
  "t": "Upside/Downside Gap Two Crows",
  "s": "Ein Zwei-Kerzen-Muster nach einer Lücke, das den Ausbruch infrage stellt",
  "cards": [
   {
    "t": "Was kennzeichnet das Upside-Gap-Two-Crows-Muster?",
    "b": "<p>Nach einer Lücke nach oben folgen <strong style=\"color:#CC66FF\">zwei rote Kerzen</strong>, wobei die zweite in die erste hineinreicht, die Lücke aber nicht vollständig füllt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"62.4\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"72.5\" width=\"16\" height=\"50.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"72.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"22.1\" width=\"16\" height=\"45.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Vereinfachte Darstellung: eine Lücke nach oben, dann zwei aufeinanderfolgende rote Kerzen</p>"
   },
   {
    "t": "Was signalisiert dieses Muster?",
    "b": "<p>Das Muster <strong style=\"color:#CC66FF\">stellt infrage</strong>, ob die ursprüngliche Lücke nach oben echt war — die zwei roten Kerzen deuten auf nachlassende Kaufkraft.</p>"
   },
   {
    "t": "Warum zählt bei diesem Muster der Kontext der Lücke?",
    "b": "<p>Ohne diese Lücke <strong style=\"color:#CC66FF\">wären die zwei roten Kerzen für sich weniger bedeutsam</strong> — der Kontext gibt dem Muster sein eigentliches Gewicht.</p>"
   },
   {
    "t": "Mit welchem früher gelernten Prinzip hängt dieses Muster zusammen?",
    "b": "<p>Dieses Muster ist eine konkrete Erscheinungsform der früher gelernten <strong style=\"color:#CC66FF\">Gap-Fill-Theorie</strong>, bei der Trader beobachten, ob sich die Lücke füllt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Upside-Gap-Two-Crows-Muster?",
    "o": [
     "Drei grüne Kerzen nach einer Lücke nach oben",
     "Zwei grüne Kerzen nach einer Lücke nach unten, im Widerspruch zur Beschreibung",
     "Ein Paar grüner Kerzen nach einer Abwärtslücke",
     "Zwei rote Kerzen nach einer Lücke nach oben, die zweite reicht in die erste hinein"
    ],
    "e": "Upside Gap Two Crows sind zwei rote Kerzen nach einer Lücke nach oben, wobei die zweite in die erste hineinreicht, ohne die Lücke zu füllen."
   },
   {
    "q": "Was signalisiert das Upside-Gap-Two-Crows-Muster?",
    "o": [
     "Es stellt die Gültigkeit der Lücke nach oben infrage, bei nachlassender Kaufkraft",
     "Einen sicheren weiteren Anstieg in den kommenden Sitzungen",
     "Bestätigung der Lücke nach oben und starken Kaufdruck",
     "Eine sichere Fortsetzung des Aufwärtstrends"
    ],
    "e": "Das Muster stellt die Gültigkeit der ursprünglichen Lücke infrage, da die zwei roten Kerzen nachlassende Kaufkraft nahelegen."
   },
   {
    "q": "Warum zählt bei diesem Muster der Kontext der Lücke?",
    "o": [
     "Tut er nicht, das Signal wäre ohne Lücke genauso stark",
     "Weil die Lücke die eigentliche Bedeutung des Musters nie beeinflusst",
     "Ohne die Lücke wären die zwei roten Kerzen für sich weniger bedeutsam",
     "Weil die Lücke das Signal des Musters stets schwächt, nie stärkt"
    ],
    "e": "Ohne die Lücke wären die zwei roten Kerzen weniger bedeutsam; der Kontext gibt dem Muster sein Gewicht."
   },
   {
    "q": "Mit welchem früher gelernten Prinzip hängt dieses Muster zusammen?",
    "o": [
     "Mit dem Konzept des R-Multiples",
     "Mit der Dow-Theorie",
     "Mit der Elliott-Wellen-Theorie",
     "Mit der Gap-Fill-Theorie"
    ],
    "e": "Dieses Muster ist eine konkrete Erscheinungsform der früher gelernten Gap-Fill-Theorie, bei der man beobachtet, ob sich die Lücke füllt."
   }
  ]
 },
 "358": {
  "t": "Der Qstick-Indikator",
  "s": "Ein einfaches Maß, das die Richtung der Kerzenkörper zusammenfasst",
  "cards": [
   {
    "t": "Was ist die Grundidee von Qstick?",
    "b": "<p><strong style=\"color:#CC66FF\">Qstick</strong> berechnet schlicht einen <strong style=\"color:#CC66FF\">gleitenden Durchschnitt</strong> der Differenzen zwischen Schluss und Eröffnung — er zeigt die durchschnittliche Richtung der Kerzenkörper.</p>"
   },
   {
    "t": "Was signalisiert ein positiver Qstick-Wert?",
    "b": "<p>Ein positiver Wert zeigt, dass es zuletzt <strong style=\"color:#CC66FF\">mehr/größere grüne Kerzen</strong> als rote gab — was bullische Stimmung nahelegt.</p>"
   },
   {
    "t": "Worin unterscheidet er sich von gleitenden Durchschnitten?",
    "b": "<p>Qstick glättet nicht <strong style=\"color:#CC66FF\">den Kurs selbst</strong>, sondern die Richtung der Kerzenkörper — er zeigt die Marktstimmung aus einem anderen Blickwinkel.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Kreuzung</strong> der Nulllinie kann als Signal dienen, wie bei anderen momentumbasierten Werkzeugen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee von Qstick?",
    "o": [
     "Die durchschnittliche Differenz zwischen Tageshoch und -tief",
     "Ein gleitender Durchschnitt der Dochtlängen",
     "Die durchschnittliche Länge oberer und unterer Dochte",
     "Ein gleitender Durchschnitt der Differenzen Schluss minus Eröffnung, der die Richtung der Kerzenkörper zeigt"
    ],
    "e": "Qstick berechnet einen gleitenden Durchschnitt der Differenzen Schluss minus Eröffnung und zeigt die durchschnittliche Richtung der Kerzenkörper."
   },
   {
    "q": "Was signalisiert ein positiver Qstick-Wert?",
    "o": [
     "Zuletzt mehr/größere rote Kerzen, was bärische Stimmung nahelegt",
     "Zuletzt mehr/größere grüne Kerzen, was bullische Stimmung nahelegt",
     "Nichts, der Qstick-Wert hat am Markt nie echte Bedeutung",
     "Ein Übergewicht roter Körper und eine bärische Stimmung"
    ],
    "e": "Ein positiver Qstick-Wert zeigt zuletzt mehr/größere grüne als rote Kerzen, was bullische Stimmung nahelegt."
   },
   {
    "q": "Worin unterscheidet sich Qstick von klassischen gleitenden Durchschnitten?",
    "o": [
     "Gleitende Durchschnitte glätten nie irgendwelche Daten, anders als Qstick",
     "Qstick glättet den Kurs, der gleitende Durchschnitt die Kerzenkörper",
     "Qstick liefert stets dasselbe Ergebnis wie jeder gleitende Durchschnitt",
     "Er glättet die Richtung der Kerzenkörper statt des Kurses und gibt so einen anderen Blick"
    ],
    "e": "Qstick glättet die Richtung der Kerzenkörper statt des Kurses selbst und zeigt die Stimmung aus einem anderen Blickwinkel."
   },
   {
    "q": "Wofür lässt sich Qstick praktisch nutzen?",
    "o": [
     "Zum Beobachten von Nulllinienkreuzungen, wie bei anderen Momentum-Werkzeugen",
     "Zur Volatilitätsmessung",
     "Zur genauen Prognose des Trendendes",
     "Er misst die Länge der Kerzendochte"
    ],
    "e": "Eine Qstick-Nulllinienkreuzung kann als Signal dienen, wie bei anderen momentumbasierten Werkzeugen."
   }
  ]
 },
 "362": {
  "t": "Der Vortex-Indikator",
  "s": "Zwei Linien, die positive und negative Trendbewegung getrennt messen",
  "cards": [
   {
    "t": "Worauf beruht der Vortex-Indikator?",
    "b": "<p>Er besteht aus zwei Linien: <strong style=\"color:#CC66FF\">VI+</strong> (positive Trendbewegung) und <strong style=\"color:#CC66FF\">VI−</strong> (negative Trendbewegung), die die Richtung getrennt messen.</p>"
   },
   {
    "t": "Was signalisiert eine VI+/VI−-Kreuzung?",
    "b": "<p>Steigt <strong style=\"color:#CC66FF\">VI+ über</strong> VI−, kann das ein bullisches Signal sein; umgekehrt ein bärisches — wie bei anderen Zwei-Linien-Systemen.</p>"
   },
   {
    "t": "Warum heißt er „Vortex“?",
    "b": "<p>Sein Erfinder ließ sich von <strong style=\"color:#CC66FF\">Wirbelbewegungen in der Natur</strong> inspirieren, bei denen zwei Kräfte gegenläufig umeinander kreisen.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Viele betrachten die Kreuzung als frühes <strong style=\"color:#CC66FF\">Signal</strong> eines Trendwechsels und kombinieren sie mit anderen Werkzeugen, um die Verlässlichkeit zu erhöhen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht der Vortex-Indikator?",
    "o": [
     "Auf einer einzigen kumulativen Linie, ohne weitere Komponente im System",
     "Auf zwei Linien: VI+ (positive Trendbewegung) und VI− (negative Trendbewegung)",
     "Auf einer einzigen Linie, die die Richtung des Volumens zeigt",
     "Auf einer Linie, die allein das Volumen abbildet"
    ],
    "e": "Der Vortex-Indikator hat zwei Linien, VI+ (positive Trendbewegung) und VI− (negative Trendbewegung), die die Richtung getrennt messen."
   },
   {
    "q": "Was signalisiert eine VI+/VI−-Kreuzung?",
    "o": [
     "Steigt VI+ über VI−, kann das bullisch sein; umgekehrt bärisch",
     "Nur steigende Volatilität, ohne Richtung",
     "Nichts, Kreuzungen haben bei diesem Indikator nie echte Bedeutung",
     "Sinkende Volatilität, ohne Richtung"
    ],
    "e": "Steigt VI+ über VI−, kann das bullisch sein; umgekehrt bärisch, wie bei anderen Zwei-Linien-Systemen."
   },
   {
    "q": "Warum heißt dieser Indikator „Vortex“?",
    "o": [
     "Weil sein Erfinder zufällig Vortex hieß",
     "Weil der Indikator nur für wirbelnde Märkte gilt",
     "Sein Erfinder ließ sich von Wirbelbewegungen in der Natur inspirieren",
     "Weil das Wort Vortex vom offiziellen Produktnamen des Brokers stammt"
    ],
    "e": "Sein Erfinder ließ sich von natürlichen Wirbelbewegungen inspirieren, bei denen zwei Kräfte gegenläufig umeinander kreisen."
   },
   {
    "q": "Wofür lässt sich der Vortex-Indikator praktisch nutzen?",
    "o": [
     "Allein zum Erkennen von Volumendivergenz",
     "Zur Vorhersage, wie viel täglich gehandelt wird",
     "Zur Berechnung der täglichen Kursspanne",
     "Als frühes Trendwechselsignal, mit anderen Werkzeugen kombiniert für Verlässlichkeit"
    ],
    "e": "Viele betrachten die VI+/VI−-Kreuzung als frühes Trendwechselsignal und kombinieren sie mit anderen Werkzeugen für Verlässlichkeit."
   }
  ]
 },
 "363": {
  "t": "Das Homing-Pigeon-Muster",
  "s": "Der Verwandte des Harami, bei dem beide Kerzen rot sind",
  "cards": [
   {
    "t": "Was kennzeichnet das Homing-Pigeon-Muster?",
    "b": "<p>Zwei <strong style=\"color:#CC66FF\">rote Kerzen</strong> im Abwärtstrend, wobei der Körper der zweiten, kleineren Kerze im Körper der ersten liegt — beide zeigen in dieselbe Richtung.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"22.5\" width=\"16\" height=\"94.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"75.3\" x2=\"166.0\" y2=\"122.7\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"85.8\" width=\"16\" height=\"26.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Homing Pigeon: zwei rote Kerzen, die zweite innerhalb der ersten</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom klassischen (bullischen) Harami?",
    "b": "<p>Das klassische bullische Harami besteht aus Kerzen <strong style=\"color:#CC66FF\">entgegengesetzter Farbe</strong> — beide Homing-Pigeon-Kerzen sind rot, und doch kann es ein bullisches Signal geben.</p>"
   },
   {
    "t": "Was signalisiert die Homing Pigeon?",
    "b": "<p>Obwohl beide Kerzen rot sind, kann sie <strong style=\"color:#CC66FF\">nachlassendes Abwärtsmomentum</strong> signalisieren — die zweite, kleinere rote Kerze zeigt weniger Verkaufsdruck.</p>"
   },
   {
    "t": "Warum zählt auch hier die Bestätigung?",
    "b": "<p>Wie die meisten Harami-artigen Muster gilt sie für sich als <strong style=\"color:#CC66FF\">schwächeres Signal</strong> und braucht Bestätigung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Homing-Pigeon-Muster?",
    "o": [
     "Eine einzelne lange rote Kerze ohne Dochte",
     "Zwei grüne Kerzen im Aufwärtstrend, im Widerspruch zum bärischen Kontext",
     "Zwei grüne Kerzen im Aufwärtstrend, die zweite größer",
     "Zwei rote Kerzen im Abwärtstrend, die zweite kleiner und im Körper der ersten"
    ],
    "e": "Die Homing Pigeon sind zwei rote Kerzen im Abwärtstrend, wobei der Körper der zweiten, kleineren im Körper der ersten liegt."
   },
   {
    "q": "Worin unterscheidet sich die Homing Pigeon vom klassischen bullischen Harami?",
    "o": [
     "Das bullische Harami hat Kerzen entgegengesetzter Farbe; beide Homing-Pigeon-Kerzen sind rot",
     "Beide Homing-Pigeon-Kerzen sind grün",
     "Die Homing Pigeon hat stets einen größeren Körper als jedes Harami",
     "Das bullische Harami kommt in der echten Marktpraxis nie vor"
    ],
    "e": "Das klassische bullische Harami hat Kerzen entgegengesetzter Farbe, während beide Homing-Pigeon-Kerzen rot sind und es dennoch bullisch sein kann."
   },
   {
    "q": "Was kann das Homing-Pigeon-Muster signalisieren?",
    "o": [
     "Nachlassendes Abwärtsmomentum, da die kleinere zweite Kerze weniger Verkaufsdruck zeigt",
     "Den Beginn einer neuen, starken Verkaufswelle",
     "Einen sich verstärkenden Abwärtstrend",
     "Einen sich beschleunigenden Fall und wachsenden Verkaufsdruck"
    ],
    "e": "Die Homing Pigeon kann nachlassendes Abwärtsmomentum signalisieren, da die kleinere zweite rote Kerze weniger Verkaufsdruck zeigt."
   },
   {
    "q": "Warum zählt auch bei der Homing Pigeon die Bestätigung?",
    "o": [
     "Weil die Homing Pigeon stets ein Fehlsignal gibt und stets zu ignorieren ist",
     "Weil Bestätigung das ursprüngliche Signal stets schwächt, nie stärkt",
     "Wie die meisten Harami-artigen Muster gilt sie für sich als schwächeres Signal",
     "Weil die Homing Pigeon stets ein starkes, eigenständiges Signal ist"
    ],
    "e": "Wie die meisten Harami-artigen Muster gilt die Homing Pigeon für sich als schwächeres Signal und braucht Bestätigung."
   }
  ]
 },
 "368": {
  "t": "Der Percentage Price Oscillator (PPO)",
  "s": "Eine prozentuale, vergleichbare Version des MACD",
  "cards": [
   {
    "t": "Was ist die Grundidee des PPO?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Percentage Price Oscillator</strong> ähnelt dem MACD, drückt die Differenz der beiden gleitenden Durchschnitte aber <strong style=\"color:#CC66FF\">in Prozent</strong> aus, nicht in rohen Kurseinheiten.</p>"
   },
   {
    "t": "Warum ist der Ausdruck in Prozent nützlich?",
    "b": "<p>Der PPO macht die Momentumstärke über Werte mit unterschiedlichen Kursen <strong style=\"color:#CC66FF\">vergleichbar</strong> — der rohe MACD-Wert taugt dafür nicht.</p>"
   },
   {
    "t": "Warum lässt sich der MACD nicht direkt zwischen zwei verschiedenen Werten vergleichen?",
    "b": "<p>Die MACD-Werte eines 10-$- und eines 1.000-$-Werts sind roh <strong style=\"color:#CC66FF\">nicht vergleichbar</strong> — der PPO löst das mit seinem Prozentausdruck.</p>"
   },
   {
    "t": "Wofür nutzt man den PPO praktisch?",
    "b": "<p>Er ist nützlich, wenn man <strong style=\"color:#CC66FF\">das Momentum mehrerer Werte</strong> vergleichen will, um zu sehen, welcher einen relativ stärkeren Trend zeigt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des PPO?",
    "o": [
     "Eine MACD-Variante, die nur das Volumen berücksichtigt",
     "Eine prozentuale Version des RSI",
     "Eine absolute, punktbasierte Version des MACD",
     "Wie der MACD, drückt aber die Lücke zwischen zwei gleitenden Durchschnitten in Prozent aus"
    ],
    "e": "Der PPO ähnelt dem MACD, drückt die Differenz der beiden gleitenden Durchschnitte aber in Prozent aus, nicht im rohen Kurs."
   },
   {
    "q": "Warum ist der Prozentausdruck beim PPO nützlich?",
    "o": [
     "Weil er Signale stets schneller macht als beim MACD",
     "Weil der rohe Wert stets genauer ist als ein Prozentsatz",
     "Weil ein Prozentausdruck nie mit der Momentummessung zusammenhängt",
     "Er macht die Momentumstärke über Werte mit unterschiedlichen Kursen vergleichbar"
    ],
    "e": "Der Prozentausdruck macht die Momentumstärke über unterschiedlich bepreiste Werte vergleichbar, was der rohe MACD nicht kann."
   },
   {
    "q": "Warum lässt sich der MACD nicht direkt zwischen zwei verschiedenen Werten vergleichen?",
    "o": [
     "Weil sich der MACD für unterschiedlich bepreiste Werte nie berechnen lässt",
     "Lässt er sich, der MACD bewegt sich für jeden Wert stets auf derselben Skala",
     "Weil der MACD nur für einen einzelnen Wert gilt, nie für Vergleiche",
     "Die MACD-Werte eines 10-$- und eines 1.000-$-Werts sind roh nicht vergleichbar"
    ],
    "e": "Die MACD-Werte eines 10-$- und eines 1.000-$-Werts sind roh nicht vergleichbar, weil sie vom absoluten Kurs abhängen."
   },
   {
    "q": "Wofür lässt sich der PPO praktisch nutzen?",
    "o": [
     "Zur Berechnung des genauen Einstiegszeitpunkts",
     "Zur Wahl des Ordertyps",
     "Zum Vergleich des Momentums mehrerer Werte, um zu sehen, welcher Trend relativ stärker ist",
     "Zur Berechnung der optimalen Hebelhöhe"
    ],
    "e": "Der PPO ist nützlich, um das Momentum mehrerer Werte zu vergleichen und zu sehen, welcher einen relativ stärkeren Trend zeigt."
   }
  ]
 },
 "371": {
  "t": "Der Relative Vigor Index (RVI)",
  "s": "Misst die Stärke des Schlusses gegenüber der Eröffnung, geglättet",
  "cards": [
   {
    "t": "Was ist die Grundidee des Relative Vigor Index?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">RVI</strong> misst, wie kräftig der Kurs innerhalb der Tagesspanne gegenüber der Eröffnung schließt, in geglätteter Form.</p>"
   },
   {
    "t": "Warum ähnelt er dem früher gelernten Stochastik?",
    "b": "<p>Beide messen die <strong style=\"color:#CC66FF\">Lage</strong> des Schlusskurses innerhalb einer Spanne — der RVI betrachtet die Differenz Eröffnung–Schluss, der Stochastik die Hoch-Tief-Spanne.</p>"
   },
   {
    "t": "Was zeigt eine Kreuzung der RVI-Signallinie an?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Signallinienkreuzung</strong> des RVI spielt eine ähnliche Rolle wie die Signallinie des MACD — sie kann Ein-/Ausstiegssignale geben.</p>"
   },
   {
    "t": "Warum heißt er „Vigor“?",
    "b": "<p>Der Name versucht den <strong style=\"color:#CC66FF\">„Schwung“, die Lebenskraft</strong> des Marktes einzufangen — wie entschieden er sich in eine Richtung bewegt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Relative Vigor Index?",
    "o": [
     "Er misst die Breite der täglichen Kursspanne",
     "Er misst das Tagesvolumen im Verhältnis zum Durchschnitt",
     "Er misst, wie kräftig der Kurs gegenüber der Eröffnung schließt, in geglätteter Form",
     "Das Verhältnis von heutigem zu gestrigem Volumen"
    ],
    "e": "Der RVI misst, wie kräftig der Kurs innerhalb der Tagesspanne gegenüber der Eröffnung schließt, in geglätteter Form."
   },
   {
    "q": "Worin ähnelt der RVI dem früher gelernten Stochastik?",
    "o": [
     "Keine nennenswerte Ähnlichkeit; beide beruhen auf völlig unabhängiger Logik",
     "Beide messen die Lage des Schlusskurses in einer Spanne, mit verschiedenen Bezugspunkten",
     "Der Stochastik betrachtet allein die Differenz Eröffnung–Schluss, wie der RVI",
     "Der RVI misst nie die Lage des Schlusskurses, anders als der Stochastik"
    ],
    "e": "Beide messen die Lage des Schlusskurses in einer Spanne; der RVI nutzt die Differenz Eröffnung–Schluss, der Stochastik die Hoch-Tief-Spanne."
   },
   {
    "q": "Was zeigt eine Kreuzung der RVI-Signallinie an?",
    "o": [
     "Die Spitze der Volatilität",
     "Die Spitze des Tagesvolumens",
     "Sie spielt eine Rolle wie die MACD-Signallinie und gibt Ein-/Ausstiegssignale",
     "Einen plötzlichen Volumensprung"
    ],
    "e": "Eine Kreuzung der RVI-Signallinie spielt eine Rolle wie die MACD-Signallinie und kann Ein-/Ausstiegssignale geben."
   },
   {
    "q": "Warum heißt der RVI „Vigor“?",
    "o": [
     "Weil der RVI nur für gesundheitsbezogene Märkte gilt",
     "Weil ein Broker das Wort „Vigor“ als Marke eintragen ließ",
     "Weil der Erfinder das Wort zufällig wählte, ohne Bedeutung",
     "Der Name versucht den Schwung, die Lebenskraft des Marktes einzufangen"
    ],
    "e": "Der Name versucht den Schwung, die Lebenskraft des Marktes einzufangen — wie entschieden er sich in eine Richtung bewegt."
   }
  ]
 },
 "374": {
  "t": "Das Kicking-Muster — die Marubozu-Lücken-Version",
  "s": "Zwei durch eine Lücke getrennte Marubozus — ein extrem starkes Signal",
  "cards": [
   {
    "t": "Was kennzeichnet das Kicking-Muster?",
    "b": "<p>Zwei <strong style=\"color:#CC66FF\">Marubozu-Kerzen</strong> (dochtlose Körper, die klare Dominanz zeigen), voneinander durch eine <strong style=\"color:#CC66FF\">Lücke</strong> getrennt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"73.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"27.5\" width=\"16\" height=\"38.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"66.1\" x2=\"166.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"120.3\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Kicking: zwei gegenfarbige Marubozus, durch eine Lücke getrennt</p>"
   },
   {
    "t": "Warum ist es ein extrem starkes Signal?",
    "b": "<p>Das Kicking-Muster ähnelt dem früher gelernten <strong style=\"color:#CC66FF\">Kicker-Muster</strong>, doch seine Marubozu-förmigen Kerzen zeigen eine noch <strong style=\"color:#CC66FF\">sauberere, klarere</strong> Dominanz.</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom einfachen Kicker?",
    "b": "<p>Die Kerzen eines einfachen Kickers können kleine Dochte haben — beim Kicking-Muster ist die <strong style=\"color:#CC66FF\">Marubozu-Form</strong> (null Dochte) eine strengere Bedingung.</p>"
   },
   {
    "t": "Warum ist es seltener als der einfache Kicker?",
    "b": "<p>Wegen der <strong style=\"color:#CC66FF\">strengeren Bedingungen</strong> (beide Kerzen Marubozu) erscheint das Kicking-Muster in echten Marktdaten seltener in perfekter Form.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Kicking-Muster?",
    "o": [
     "Zwei Doji-Kerzen mit gleichem Schluss",
     "Zwei Kerzen mit völlig unterschiedlicher Körpergröße und ganz ohne Dochte",
     "Zwei Kerzen mit kleinem Körper ohne Lücke",
     "Zwei durch eine Lücke getrennte Marubozu-Kerzen"
    ],
    "e": "Das Kicking-Muster sind zwei durch eine Lücke getrennte Marubozu-Kerzen (dochtlose, klar dominante Körper)."
   },
   {
    "q": "Warum ist das Kicking-Muster ein extrem starkes Signal?",
    "o": [
     "Weil es stets ein schwächeres Signal gibt als der einfache Kicker",
     "Weil das Muster selten erscheint, aber stets ein Fehlsignal gibt",
     "Seine Marubozu-Kerzen zeigen eine noch sauberere, klarere Dominanz als der Kicker",
     "Weil das Kicking-Muster aus Kerzen mit Dochten besteht"
    ],
    "e": "Das Kicking-Muster ähnelt dem früher gelernten Kicker, doch seine Marubozu-Kerzen zeigen eine noch sauberere, klarere Dominanz."
   },
   {
    "q": "Worin unterscheidet sich Kicking vom einfachen Kicker-Muster?",
    "o": [
     "Der einfache Kicker kommt in der echten Marktpraxis nie vor",
     "Das Kicking-Muster ist stets kleiner als jedes Kicker-Muster",
     "Die Kerzen eines Kickers können kleine Dochte haben; Kicking verlangt streng die Marubozu-Form",
     "Das Kicking-Muster verlangt Kerzen mit Dochten"
    ],
    "e": "Die Kerzen eines einfachen Kickers können kleine Dochte haben, während Kicking streng die Marubozu-Form (null Dochte) verlangt."
   },
   {
    "q": "Warum ist Kicking seltener als der einfache Kicker?",
    "o": [
     "Weil das Kicking-Muster nur theoretisch ist und praktisch nie vorkommt",
     "Seine strengeren Bedingungen (beide Kerzen Marubozu) lassen es seltener perfekt erscheinen",
     "Ist es nicht; es ist an echten Märkten so häufig wie der einfache Kicker",
     "Weil Kicking nur im Forex vorkommt, nie in anderen Anlageklassen"
    ],
    "e": "Wegen der strengeren Bedingungen (beide Kerzen Marubozu) erscheint das Kicking-Muster in echten Daten seltener in perfekter Form."
   }
  ]
 },
 "378": {
  "t": "Der Fisher-Transform-Indikator",
  "s": "Bringt den Kurs näher an eine Normalverteilung und gibt schärfere Signale",
  "cards": [
   {
    "t": "Was ist die Grundidee der Fisher Transform?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">Fisher Transform</strong> transformiert den Kurs mathematisch, um ihn näher an eine <strong style=\"color:#CC66FF\">Normalverteilung</strong> zu bringen, was schärfere, klarere Hochs und Tiefs ergibt.</p>"
   },
   {
    "t": "Warum sind schärfere Hochs/Tiefs nützlich?",
    "b": "<p>Schärfere Signale liefern <strong style=\"color:#CC66FF\">leichter erkennbare</strong> Wendepunkte als der rohe Kurs oder andere geglättete Indikatoren.</p>"
   },
   {
    "t": "Welches Signal gibt die Signallinie der Fisher Transform?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Signallinienkreuzung</strong> spielt eine ähnliche Rolle wie bei anderen Momentum-Oszillatoren — sie kann Ein-/Ausstiegssignale geben.</p>"
   },
   {
    "t": "Warum warnen viele vor den Extremsignalen der Fisher Transform?",
    "b": "<p>Wegen ihrer schärferen Signale <strong style=\"color:#CC66FF\">reagiert die Fisher Transform schnell</strong>, was in volatilen Märkten auch mehr Fehlsignale erzeugen kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee der Fisher Transform?",
    "o": [
     "Sie projiziert den Kurs auf eine logarithmische Skala, ohne seine Verteilung zu ändern",
     "Sie transformiert den Kurs mathematisch und bringt ihn näher an eine Normalverteilung",
     "Eine einfache, ungewichtete Glättung des Kurses",
     "Ein einfacher, gerundeter gleitender Durchschnitt des Kurses"
    ],
    "e": "Die Fisher Transform transformiert den Kurs mathematisch, um ihn näher an eine Normalverteilung zu bringen, was schärfere Hochs und Tiefs ergibt."
   },
   {
    "q": "Warum sind schärfere Hochs/Tiefs bei der Fisher Transform nützlich?",
    "o": [
     "Weil schärfere Signale nie mit dem Erkennen von Wendepunkten zusammenhängen",
     "Weil die Fisher Transform stets langsamer reagiert als jeder andere Indikator",
     "Sie liefern leichter erkennbare Wendepunkte als der rohe Kurs",
     "Weil Fehlsignale dann völlig verschwinden"
    ],
    "e": "Schärfere Signale liefern leichter erkennbare Wendepunkte als der rohe Kurs oder andere geglättete Indikatoren."
   },
   {
    "q": "Was zeigt eine Signallinienkreuzung der Fisher Transform an?",
    "o": [
     "Nur die Trendstärke, ohne Einstiegssignal",
     "Die Abweichung des Kurses von einer Normalverteilung, ohne Einstiegssignal",
     "Sie spielt eine Rolle wie bei anderen Momentum-Oszillatoren und gibt Ein-/Ausstiegssignale",
     "Das endgültige Ende des Trends"
    ],
    "e": "Eine Signallinienkreuzung spielt eine Rolle wie bei anderen Momentum-Oszillatoren und kann Ein-/Ausstiegssignale geben."
   },
   {
    "q": "Warum warnen viele vor den Extremsignalen der Fisher Transform?",
    "o": [
     "Weil Extremsignale ausnahmslos stets garantiert genau sind",
     "Weil Extremsignale ausnahmslos stets den besten Einstiegspunkt zeigen",
     "Weil die Fisher Transform unter keinen Bedingungen Extremsignale gibt",
     "Ihre schärferen Signale reagieren schnell, daher können in volatilen Märkten mehr Fehlsignale auftreten"
    ],
    "e": "Wegen ihrer schärferen Signale reagiert die Fisher Transform schnell, was in volatilen Märkten mehr Fehlsignale erzeugen kann."
   }
  ]
 }
});

// ---- Teil 10: Lektionen 382–446 ----
Object.assign(window.LESSONS_DE, {
 "382": {
  "t": "Das Deliberation-Muster",
  "s": "Eine Aufwärtsserie, bei der die dritte Kerze nachlassendes Momentum signalisiert",
  "cards": [
   {
    "t": "Was kennzeichnet das Deliberation-Muster?",
    "b": "<p>Zwei <strong style=\"color:#CC66FF\">kräftig steigende grüne Kerzen</strong>, dann eine dritte grüne Kerze mit deutlich <strong style=\"color:#CC66FF\">kleinerem Körper</strong>, die nachlassendes Momentum signalisiert.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"64.2\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"70.0\" width=\"16\" height=\"52.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"17.8\" x2=\"150.0\" y2=\"75.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"23.6\" width=\"16\" height=\"46.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"41.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.6\" width=\"16\" height=\"11.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Deliberation: zwei starke Kerzen, dann eine kleinere, schwächelnde dritte</p>"
   },
   {
    "t": "Warum heißt dieses Muster „Deliberation“?",
    "b": "<p>Die dritte, kleinere Kerze deutet an, dass der Markt <strong style=\"color:#CC66FF\">„überlegt“</strong> (deliberiert) und sich bei weiteren Anstiegen unsicher wird — noch bevor eine tatsächliche Umkehr eintritt.</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom Evening Star?",
    "b": "<p>Der Evening Star endet mit einer <strong style=\"color:#CC66FF\">klar bärischen Kerze</strong>; Deliberation signalisiert nur Schwäche, nicht zwingend eine Umkehr — eine subtilere, frühere Warnung.</p>"
   },
   {
    "t": "Was tun nach einem Deliberation-Muster?",
    "b": "<p>Da es nur ein <strong style=\"color:#CC66FF\">Warnzeichen</strong> ist, kein starkes Umkehrsignal, behandle es mit erhöhter Vorsicht, aber gehe nicht zwingend sofort short.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Deliberation-Muster?",
    "o": [
     "Ein Trio grüner Balken, die immer größer werden",
     "Drei rote Kerzen, jede mit größerem Körper",
     "Zwei kräftig steigende grüne Kerzen, dann eine dritte grüne mit deutlich kleinerem Körper",
     "Zwei kräftig fallende rote Kerzen, dann eine dritte mit deutlich größerem Körper"
    ],
    "e": "Deliberation sind zwei kräftig steigende grüne Kerzen, dann eine dritte grüne mit deutlich kleinerem Körper, die nachlassendes Momentum signalisiert."
   },
   {
    "q": "Warum heißt dieses Muster „Deliberation“?",
    "o": [
     "Weil eine solche Serie in echten Charts nie auftaucht",
     "Weil das Muster stets eine sofortige, gedankenlose Umkehr bedeutet",
     "Die dritte, kleinere Kerze deutet an, dass der Markt bei weiteren Anstiegen unsicher wird",
     "Weil der Broker den Namen zufällig wählte, ohne Bedeutung"
    ],
    "e": "Die dritte, kleinere Kerze deutet an, dass der Markt „überlegt“ und bei weiteren Anstiegen unsicher wird."
   },
   {
    "q": "Worin unterscheidet sich Deliberation vom Evening Star?",
    "o": [
     "Deliberation endet stets mit einer starken bärischen Kerze",
     "Deliberation ist stets ein stärkeres Signal als der Evening Star",
     "Der Evening Star signalisiert nie eine Umkehr, anders als Deliberation",
     "Der Evening Star endet mit einer klar bärischen Kerze; Deliberation signalisiert nur Schwäche"
    ],
    "e": "Der Evening Star endet mit einer klar bärischen Kerze, während Deliberation nur Schwäche signalisiert — eine subtilere, frühere Warnung."
   },
   {
    "q": "Was solltest du nach einem Deliberation-Muster tun?",
    "o": [
     "Sofort mit vollem Einsatz short gehen, weil eine Umkehr garantiert ist",
     "Es mit erhöhter Vorsicht behandeln, aber nicht zwingend sofort shorten",
     "Die Long-Position sofort verdoppeln, da das Muster bullische Fortsetzung signalisiert",
     "Es völlig ignorieren, weil das Muster nie echte Bedeutung hat"
    ],
    "e": "Da es nur ein Warnzeichen ist, kein starkes Umkehrsignal, mit erhöhter Vorsicht behandeln, aber nicht zwingend sofort shorten."
   }
  ]
 },
 "384": {
  "t": "Der Chandelier Exit",
  "s": "Ein ATR-basierter Trailing Stop, gemessen vom höchsten/tiefsten Punkt",
  "cards": [
   {
    "t": "Was ist die Grundidee des Chandelier Exit?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Chandelier Exit</strong> ist eine Trailing-Stop-Technik, die den ATR-basierten Stop-Abstand vom <strong style=\"color:#CC66FF\">höchsten (oder tiefsten) Punkt</strong> misst, der seit Eröffnung der Position erreicht wurde.</p>"
   },
   {
    "t": "Worin unterscheidet er sich von einem einfachen ATR-Trailing-Stop?",
    "b": "<p>Ein einfacher ATR-Trailing-Stop misst womöglich vom <strong style=\"color:#CC66FF\">aktuellen Kurs</strong>; der Chandelier Exit ausdrücklich vom <strong style=\"color:#CC66FF\">Höchststand</strong> — so schützt er den angesammelten Gewinn.</p>"
   },
   {
    "t": "Warum heißt er „Chandelier“?",
    "b": "<p>Das Konzept ähnelt einem <strong style=\"color:#CC66FF\">Kronleuchter</strong> (Chandelier), der von der Decke (dem höchsten Punkt) hängt — der Stop „hängt“ stets in festem Abstand unter dem Hoch.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Er wird oft in <strong style=\"color:#CC66FF\">Trendfolgestrategien</strong> eingesetzt, um Gewinne zu schützen und dem Trend dennoch Raum zum Weiterlaufen zu lassen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Chandelier Exit?",
    "o": [
     "Ein ATR-basierter Trailing Stop, gemessen vom seit Einstieg erreichten Hoch/Tief",
     "Ein Stop mit festem Abstand vom aktuellen Kurs, ohne anderen Bezug",
     "Ein fester Prozent-Stop, gemessen vom Einstiegskurs",
     "Ein fester, punktbasierter Stop, gemessen vom Einstiegskurs"
    ],
    "e": "Der Chandelier Exit ist ein Trailing Stop, der den ATR-basierten Abstand vom seit Einstieg erreichten höchsten (oder tiefsten) Punkt misst."
   },
   {
    "q": "Worin unterscheidet sich der Chandelier Exit von einem einfachen ATR-Trailing-Stop?",
    "o": [
     "Kein wesentlicher Unterschied; praktisch dieselbe Technik",
     "Ein einfacher ATR-Stop misst vom aktuellen Kurs, der Chandelier Exit vom Höchststand",
     "Der Chandelier Exit nutzt nie die ATR, anders als ein einfacher Trailing Stop",
     "Ein einfacher ATR-Trailing-Stop misst stets ausdrücklich vom Höchststand"
    ],
    "e": "Ein einfacher ATR-Trailing-Stop misst womöglich vom aktuellen Kurs, der Chandelier Exit ausdrücklich vom Höchststand und schützt so den Gewinn."
   },
   {
    "q": "Warum heißt diese Technik „Chandelier“?",
    "o": [
     "Weil eine Leuchtenfirma den Indikator sponserte",
     "Sie ähnelt einem von der Decke hängenden Kronleuchter; der Stop hängt vom Hoch herab",
     "Weil der Chandelier Exit nur für Einrichtungsmärkte gilt",
     "Weil sein Erfinder zufällig Chandelier hieß"
    ],
    "e": "Das Konzept ähnelt einem von der Decke (dem Hoch) hängenden Kronleuchter — der Stop hängt stets in festem Abstand unter dem Hoch."
   },
   {
    "q": "Wofür wird der Chandelier Exit praktisch genutzt?",
    "o": [
     "Allein zum Einstieg in Seitwärtsmärkten",
     "Zum punktgenauen Einstieg in Seitwärtsmärkten",
     "In Trendfolgestrategien, um Gewinn zu schützen und dem Trend Raum zu lassen",
     "Zur Berechnung der Positionsgröße"
    ],
    "e": "Er wird oft in Trendfolgestrategien eingesetzt, um Gewinne zu schützen und dem Trend Raum zum Weiterlaufen zu lassen."
   }
  ]
 },
 "388": {
  "t": "Der Balance-of-Power-Indikator (BOP)",
  "s": "Ein einfaches, direktes Maß der Stärke von Käufern und Verkäufern",
  "cards": [
   {
    "t": "Was ist die Grundidee von Balance of Power?",
    "b": "<p><strong style=\"color:#CC66FF\">BOP</strong> teilt die Differenz zwischen Schluss und Eröffnung durch die gesamte Tagesspanne — ein einfaches, direktes Maß der Stärke von Käufern/Verkäufern.</p>"
   },
   {
    "t": "In welchem Bereich bewegt sich BOP?",
    "b": "<p>Typischerweise <strong style=\"color:#CC66FF\">zwischen −1 und +1</strong> — ein positiver Wert signalisiert Käuferdominanz, ein negativer Verkäuferdominanz.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom früher gelernten CMF?",
    "b": "<p>BOP <strong style=\"color:#CC66FF\">nutzt kein Volumen</strong>, nur Kursniveaus — einfacher, liefert aber ein weniger vollständiges Bild als volumenbasierte Maße.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Viele nutzen ihn <strong style=\"color:#CC66FF\">in geglätteter Form</strong> (mit einem gleitenden Durchschnitt) und beobachten Nulllinienkreuzungen, wie bei anderen Momentum-Werkzeugen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee von Balance of Power?",
    "o": [
     "Er teilt die Differenz Schluss minus Eröffnung durch die gesamte Tagesspanne",
     "Die einfache Differenz zwischen Kauf- und Verkaufsvolumen",
     "Das Verhältnis der Zahl von Kauf- und Verkaufsorders",
     "Er teilt das Tagesvolumen durch die Zahl der Kerzen"
    ],
    "e": "BOP teilt die Differenz Schluss minus Eröffnung durch die gesamte Tagesspanne, ein einfaches, direktes Maß der Stärke von Käufern/Verkäufern."
   },
   {
    "q": "In welchem Bereich bewegt sich BOP typischerweise?",
    "o": [
     "Typischerweise zwischen −1 und +1",
     "Zwischen −100 und +100, wie der CMO",
     "Zwischen 0 und 10",
     "Zwischen 0 und 1, nur mit positiven Werten"
    ],
    "e": "BOP bewegt sich typischerweise zwischen −1 und +1; positiv bedeutet Käufer-, negativ Verkäuferdominanz."
   },
   {
    "q": "Worin unterscheidet sich BOP vom früher gelernten CMF?",
    "o": [
     "BOP nutzt kein Volumen, nur Kursniveaus — einfacher, aber weniger vollständig",
     "BOP nutzt Volumen; der CMF nicht",
     "Der CMF nutzt nie Volumen, entgegen seinem Namen",
     "BOP liefert in jedem Fall stets dasselbe Ergebnis wie der CMF"
    ],
    "e": "BOP nutzt kein Volumen, nur Kursniveaus, was ihn einfacher, aber weniger vollständig macht als den volumenbasierten CMF."
   },
   {
    "q": "Wofür wird BOP praktisch genutzt?",
    "o": [
     "Zur Messung von Kerzendochten",
     "In geglätteter Form, mit Beobachtung von Nulllinienkreuzungen",
     "Zur Prognose der täglichen Kursspanne",
     "Zur Optimierung des Hebels"
    ],
    "e": "Viele nutzen BOP in geglätteter Form (mit gleitendem Durchschnitt) und beobachten Nulllinienkreuzungen wie bei anderen Momentum-Werkzeugen."
   }
  ]
 },
 "391": {
  "t": "Der Ultimate Oscillator",
  "s": "Verbindet das Momentum dreier verschiedener Horizonte zu einem Maß",
  "cards": [
   {
    "t": "Was ist die Grundidee des Ultimate Oscillator?",
    "b": "<p>Larry Williams verbindet <strong style=\"color:#CC66FF\">drei Momentum-Maße verschiedener Perioden</strong> gewichtet und verringert so die Fehlsignale von Indikatoren, die auf einem einzigen Horizont beruhen.</p>"
   },
   {
    "t": "Warum senkt das die Wahrscheinlichkeit von Fehlsignalen?",
    "b": "<p>Stimmen alle drei Horizonte <strong style=\"color:#CC66FF\">überein</strong>, ist das Signal verlässlicher, als wenn man sich auf eine einzige, kurze Periode stützt.</p>"
   },
   {
    "t": "In welchem Bereich bewegt er sich?",
    "b": "<p>Zwischen 0 und 100, wie der <strong style=\"color:#CC66FF\">RSI</strong> — mit Überkauft-/Überverkauft-Zonen, wobei die Schwellen abweichen können.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Viele nutzen ihn zum <strong style=\"color:#CC66FF\">Erkennen von Divergenzen</strong>, da die Verbindung dreier Horizonte ein stabileres Signal geben kann als ein einfacher RSI.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Ultimate Oscillator?",
    "o": [
     "Er verbindet drei Momentum-Maße verschiedener Perioden, gewichtet",
     "Ein einzelnes Momentum-Maß mit kurzer Periode",
     "Ein einziger kurzperiodiger Momentumwert ohne anderen Horizont",
     "Er misst das Momentum einer einzelnen Periode, ohne Glättung"
    ],
    "e": "Der Ultimate Oscillator verbindet drei Momentum-Maße verschiedener Perioden gewichtet und verringert so Fehlsignale."
   },
   {
    "q": "Warum senkt die Verbindung mehrerer Horizonte die Wahrscheinlichkeit von Fehlsignalen?",
    "o": [
     "Stimmen alle drei Horizonte überein, ist das Signal verlässlicher als bei einer kurzen Periode",
     "Weil der Ultimate Oscillator in Wahrheit nie mehrere Horizonte nutzt",
     "Tut sie nicht; er bleibt so verrauscht wie ein einzelner Horizont",
     "Weil die Verbindung mehrerer Horizonte Fehlsignale stets verstärkt"
    ],
    "e": "Stimmen alle drei Horizonte überein, ist das Signal verlässlicher, als wenn man sich auf eine einzige, kurze Periode stützt."
   },
   {
    "q": "Auf welcher Skala bewegt sich der Ultimate Oscillator?",
    "o": [
     "Zwischen −1 und +1, wie der Balance-of-Power-Indikator",
     "Zwischen 0 und 100, wie der RSI",
     "Unbegrenzt in negative wie positive Richtung, ohne Obergrenze",
     "Stets genau 50, ein fester Wert, der sich nie ändert"
    ],
    "e": "Der Ultimate Oscillator bewegt sich auf einer Skala von 0–100, wie der RSI, mit Überkauft-/Überverkauft-Zonen."
   },
   {
    "q": "Wofür wird der Ultimate Oscillator oft genutzt?",
    "o": [
     "Zur langfristigen Prognose der Trendrichtung",
     "Zur Prognose täglicher Volatilitätsspitzen",
     "Zur Prognose des genauen Zeitpunkts eines Hochs",
     "Zum Erkennen von Divergenzen, da drei Horizonte ein ruhigeres Signal geben"
    ],
    "e": "Viele nutzen den Ultimate Oscillator zum Erkennen von Divergenzen, da die Verbindung dreier Horizonte ein stabileres Signal geben kann."
   }
  ]
 },
 "393": {
  "t": "Das Advance-Block-Muster",
  "s": "Eine Aufwärtsserie, in der jede Kerze schwächer ist als die vorige",
  "cards": [
   {
    "t": "Was kennzeichnet das Advance-Block-Muster?",
    "b": "<p>Drei <strong style=\"color:#CC66FF\">steigende grüne Kerzen</strong>, jeder Körper <strong style=\"color:#CC66FF\">zunehmend kleiner</strong> und/oder mit längerem oberem Docht als der vorige.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"84.0\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"88.0\" width=\"16\" height=\"36.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"44.0\" x2=\"150.0\" y2=\"96.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"48.0\" width=\"16\" height=\"44.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"56.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"16.0\" width=\"16\" height=\"36.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Advance Block: drei steigende Kerzen mit zunehmend schwächeren Körpern</p>"
   },
   {
    "t": "Worin unterscheidet es sich von Three White Soldiers?",
    "b": "<p>Three White Soldiers hat <strong style=\"color:#CC66FF\">starke, ähnlich große</strong> Körper — der Advance Block signalisiert mit schwächer werdenden, sich verschlechternden Kerzen ermüdendes Momentum.</p>"
   },
   {
    "t": "Was signalisiert der Advance Block?",
    "b": "<p>Obwohl alle drei Kerzen grün sind, kann die <strong style=\"color:#CC66FF\">zunehmende Schwächung</strong> eine erschöpfte Kaufkraft signalisieren, ganz ähnlich wie das früher gelernte Deliberation-Muster.</p>"
   },
   {
    "t": "Warum ist die Unterscheidung von Three White Soldiers wichtig?",
    "b": "<p>Hält jemand den Advance Block für <strong style=\"color:#CC66FF\">Three White Soldiers</strong>, liest er womöglich ein fälschlich starkes Fortsetzungssignal, obwohl die Wirklichkeit das Gegenteil ist.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Advance-Block-Muster?",
    "o": [
     "Drei fallende rote Kerzen, im Widerspruch zum bullischen Kontext",
     "Drei rote Kerzen mit immer stärkeren Körpern",
     "Drei fallende rote Kerzen mit immer schwächeren Körpern",
     "Drei steigende grüne Kerzen, jede mit zunehmend schwächerem Körper"
    ],
    "e": "Der Advance Block sind drei steigende grüne Kerzen, jeder Körper zunehmend kleiner und/oder mit längerem oberem Docht."
   },
   {
    "q": "Worin unterscheidet sich der Advance Block von Three White Soldiers?",
    "o": [
     "Der Advance Block ist stets ein stärkeres Signal als Three White Soldiers",
     "Three White Soldiers kommt in der echten Marktpraxis nie vor",
     "Three White Soldiers hat starke, ähnliche Körper; der Advance Block schwächer werdende Kerzen",
     "Der Advance Block hat sich verstärkende, immer größere Körper"
    ],
    "e": "Three White Soldiers hat starke, ähnlich große Körper, während der Advance Block mit schwächer werdenden Kerzen ermüdendes Momentum signalisiert."
   },
   {
    "q": "Was kann das Advance-Block-Muster signalisieren?",
    "o": [
     "Sich verstärkende Kaufkraft",
     "Wachsenden Kaufdruck und einen sich beschleunigenden Trend",
     "Erschöpfte Kaufkraft, wie beim früher gelernten Deliberation-Muster",
     "Immer stärkeres Kaufen bis zum Trendende"
    ],
    "e": "Obwohl alle drei Kerzen grün sind, kann die zunehmende Schwächung eine erschöpfte Kaufkraft signalisieren, wie bei Deliberation."
   },
   {
    "q": "Warum ist es wichtig, den Advance Block von Three White Soldiers zu unterscheiden?",
    "o": [
     "Eine Verwechslung mit Three White Soldiers kann ein fälschlich starkes Fortsetzungssignal ergeben",
     "Ist es nicht, was wir auch sehen, das Signal ist stets dasselbe",
     "Weil die beiden Muster nie im selben Chart erscheinen können und sich ausschließen",
     "Weil Three White Soldiers stets ein schwächeres Signal ist als der Advance Block"
    ],
    "e": "Wer den Advance Block für Three White Soldiers hält, liest womöglich ein fälschlich starkes Fortsetzungssignal, obwohl die Wirklichkeit das Gegenteil ist."
   }
  ]
 },
 "397": {
  "t": "Der Know-Sure-Thing-Indikator (KST)",
  "s": "Eine gewichtete Kombination von Momentum-Maßen über vier Horizonte",
  "cards": [
   {
    "t": "Was ist die Grundidee von Know Sure Thing?",
    "b": "<p>Martin Pring verbindet <strong style=\"color:#CC66FF\">vier Momentum-Maße über verschiedene Horizonte</strong> gewichtet und liefert so ein einziges, saubereres Trendsignal.</p>"
   },
   {
    "t": "Warum heißt er „Know Sure Thing“?",
    "b": "<p>Der Name ist etwas <strong style=\"color:#CC66FF\">ironisch/humorvoll</strong> — in Wirklichkeit ist kein Indikator eine „sichere Sache“; er verspottet eher optimistische Werbesprache.</p>"
   },
   {
    "t": "Worin ähnelt er dem früher gelernten Ultimate Oscillator?",
    "b": "<p>Beide <strong style=\"color:#CC66FF\">verbinden mehrere Horizonte</strong> und verringern so die Schwächen von Indikatoren, die auf einer einzigen Periode beruhen.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Trader beobachten <strong style=\"color:#CC66FF\">Kreuzungen</strong> der Signallinie und der Nulllinie, wie bei anderen momentumbasierten Werkzeugen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee von Know Sure Thing?",
    "o": [
     "Die Steigung eines einzelnen kurzfristigen gleitenden Durchschnitts",
     "Eine gewichtete Kombination von Momentum-Maßen über vier verschiedene Horizonte",
     "Nur ein einziger, kurzfristiger Momentumwert ohne Gewichtung",
     "Die Steigung eines einzelnen langfristigen gleitenden Durchschnitts"
    ],
    "e": "Know Sure Thing verbindet vier Momentum-Maße über verschiedene Horizonte gewichtet und liefert ein saubereres Trendsignal."
   },
   {
    "q": "Warum heißt dieser Indikator „Know Sure Thing“?",
    "o": [
     "Der Name ist etwas ironisch — kein Indikator ist wirklich eine „sichere Sache“",
     "Weil sein Erfinder ursprünglich Sure Thing hieß",
     "Weil der Indikator ausnahmslos stets 100 % genaue Signale gibt",
     "Weil der Broker jedem Kunden die Genauigkeit des Signals garantiert"
    ],
    "e": "Der Name ist etwas ironisch — kein Indikator ist eine „sichere Sache“; er verspottet optimistische Werbesprache."
   },
   {
    "q": "Worin ähnelt der KST dem früher gelernten Ultimate Oscillator?",
    "o": [
     "Der KST verbindet nie mehrere Horizonte, anders als der Ultimate Oscillator",
     "Beide verbinden mehrere Horizonte und verringern so die Schwächen einperiodiger Indikatoren",
     "Der Ultimate Oscillator stützt sich allein auf einen Horizont, wie der KST",
     "Beide nutzen einen einzigen Horizont"
    ],
    "e": "Beide verbinden mehrere Horizonte und verringern so die Schwächen von Indikatoren, die auf einer einzigen Periode beruhen."
   },
   {
    "q": "Wofür wird der KST praktisch genutzt?",
    "o": [
     "Zur Messung des Tagesvolumens",
     "Zur Volatilitätsmessung statt Trendanalyse",
     "Zur Prognose von Kurslücken",
     "Zum Beobachten von Signallinien- und Nulllinienkreuzungen"
    ],
    "e": "Trader beobachten Signallinien- und Nulllinienkreuzungen, wie bei anderen momentumbasierten Werkzeugen."
   }
  ]
 },
 "402": {
  "t": "Das Unique-Three-River-Bottom-Muster",
  "s": "Ein seltenes bullisches Drei-Kerzen-Muster, eine Mischung aus Hammer und Harami",
  "cards": [
   {
    "t": "Was kennzeichnet das Unique Three River Bottom?",
    "b": "<p>Eine lange <strong style=\"color:#CC66FF\">rote Kerze</strong>, dann eine <strong style=\"color:#CC66FF\">Hammer-ähnliche</strong> Kerze, dann eine kleine grüne Kerze, die das vorige Hoch nicht erreicht.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"72.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"22.1\" width=\"16\" height=\"40.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"62.4\" x2=\"150.0\" y2=\"123.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"72.5\" width=\"16\" height=\"40.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"67.5\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"77.6\" width=\"16\" height=\"40.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Unique Three River: ein langer Fall, dann Hammer-artige Stabilisierung, dann ein kleiner Anstieg</p>"
   },
   {
    "t": "Warum heißt es „unique“?",
    "b": "<p>Das Muster <strong style=\"color:#CC66FF\">kommt in perfekter Form relativ selten vor</strong>, weshalb es in der klassischen japanischen Kerzenterminologie diesen Namen erhielt.</p>"
   },
   {
    "t": "Was signalisiert dieses Muster?",
    "b": "<p>Die zweite, langdochtige Kerze zeigt <strong style=\"color:#CC66FF\">Stabilisierung</strong> an einem Tief, und die dritte Kerze kann den Beginn bullischer Stimmung signalisieren.</p>"
   },
   {
    "t": "Warum ist es ein schwächeres Signal als ein sauberer Hammer?",
    "b": "<p>Das Muster ist <strong style=\"color:#CC66FF\">komplexer</strong>; seine Drei-Kerzen-Bedingungen machen es weniger eindeutig und schwerer zu erkennen als einen alleinstehenden Hammer.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Unique-Three-River-Bottom-Muster?",
    "o": [
     "Drei identische grüne Kerzen im Aufwärtstrend",
     "Eine lange rote Kerze, dann eine Hammer-ähnliche, dann eine kleine grüne Kerze",
     "Eine lange grüne Kerze, dann zwei rote, im Widerspruch zum bullischen Namen",
     "Drei grüne Kerzen, jede tiefer schließend"
    ],
    "e": "Das Unique Three River Bottom ist eine lange rote Kerze, eine Hammer-ähnliche Kerze, dann eine kleine grüne Kerze."
   },
   {
    "q": "Warum heißt dieses Muster „unique“?",
    "o": [
     "Weil es das einzige Muster der gesamten Kerzenterminologie ist",
     "Es kommt in perfekter Form in echten Marktdaten relativ selten vor",
     "Weil es jeden Tag vorkommt, das häufigste aller Muster",
     "Weil es an jedem Handelstag vorkommt"
    ],
    "e": "Das Muster kommt in perfekter Form relativ selten vor, daher sein Name in der klassischen japanischen Kerzenterminologie."
   },
   {
    "q": "Was signalisiert das Unique-Three-River-Bottom-Muster?",
    "o": [
     "Die Fortsetzung des Falls mit neuen Tiefs",
     "Einen sich beschleunigenden Abwärtstrend",
     "Ein Beschleunigen des Rückgangs mit der dritten Kerze",
     "Stabilisierung an einem Tief; die dritte Kerze kann den Beginn bullischer Stimmung markieren"
    ],
    "e": "Die zweite, langdochtige Kerze zeigt Stabilisierung an einem Tief, und die dritte kann den Beginn bullischer Stimmung signalisieren."
   },
   {
    "q": "Warum ist das Unique Three River Bottom ein schwächeres Signal als ein sauberer Hammer?",
    "o": [
     "Ist es nicht; es ist stets ein stärkeres Signal als jeder alleinstehende Hammer",
     "Weil das Muster in keiner Weise mit dem Hammer zusammenhängt",
     "Seine komplexeren Drei-Kerzen-Bedingungen machen es weniger eindeutig und schwerer zu erkennen",
     "Weil der Hammer allein nie ein echtes, praktisches Signal gibt"
    ],
    "e": "Die komplexeren Drei-Kerzen-Bedingungen machen das Muster weniger eindeutig und schwerer zu erkennen als einen alleinstehenden Hammer."
   }
  ]
 },
 "406": {
  "t": "Der Aroon-Oszillator",
  "s": "Aroon Up und Down in einer einzigen Linie zusammengefasst",
  "cards": [
   {
    "t": "Wie hängt der Aroon-Oszillator mit dem früher gelernten Aroon-Indikator zusammen?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Aroon-Oszillator</strong> fasst die Differenz zwischen Aroon Up und Aroon Down in einer einzigen Linie zusammen, was ihn leichter lesbar macht.</p>"
   },
   {
    "t": "In welchem Bereich bewegt sich der Aroon-Oszillator?",
    "b": "<p>Auf einer Skala von −100 bis +100 — ein <strong style=\"color:#CC66FF\">positiver Wert</strong> signalisiert eine Aufwärtstendenz, ein <strong style=\"color:#CC66FF\">negativer Wert</strong> eine Abwärtstendenz.</p>"
   },
   {
    "t": "Warum ist er manchmal einfacher als die zwei getrennten Linien?",
    "b": "<p>Eine einzige Linie ist <strong style=\"color:#CC66FF\">schneller zu überblicken</strong>, als zwei sich kreuzende Linien zu beobachten — kann aber auch einen gewissen Informationsverlust bedeuten.</p>"
   },
   {
    "t": "Was signalisiert eine Nulllinienkreuzung?",
    "b": "<p>Wie eine <strong style=\"color:#CC66FF\">Kreuzung</strong> der ursprünglichen Aroon-Linien kann das Überqueren der Nulllinie als Zeichen eines möglichen Trendwechsels gelten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Wie hängt der Aroon-Oszillator mit dem früher gelernten Aroon-Indikator zusammen?",
    "o": [
     "Der Aroon-Oszillator nutzt nie die Werte von Aroon Up und Down",
     "Er fasst die Differenz zwischen Aroon Up und Aroon Down in einer Linie zusammen",
     "Der Aroon-Indikator besteht stets aus zwei völlig unabhängigen, unverbundenen Linien",
     "Kein Zusammenhang; sie bleiben völlig unabhängige Indikatoren"
    ],
    "e": "Der Aroon-Oszillator fasst die Differenz zwischen Aroon Up und Aroon Down in einer Linie zusammen, was ihn leichter lesbar macht."
   },
   {
    "q": "Auf welcher Skala bewegt sich der Aroon-Oszillator?",
    "o": [
     "Von −100 bis +100, wobei positive Werte einen Aufwärtstrend bedeuten",
     "Von 0 bis 1",
     "Von −1 bis +1, wie ein Korrelationskoeffizient",
     "Von 0 bis 50"
    ],
    "e": "Der Aroon-Oszillator bewegt sich von −100 bis +100; positive Werte signalisieren eine Aufwärts-, negative eine Abwärtstendenz."
   },
   {
    "q": "Warum ist der Aroon-Oszillator manchmal einfacher als die zwei getrennten Aroon-Linien?",
    "o": [
     "Ist er nicht, er ist stets schwerer zu überblicken als die zwei getrennten Linien",
     "Weil der Aroon-Oszillator nie ein nützliches Signal gibt, anders als der ursprüngliche Aroon",
     "Eine einzige Linie ist schneller zu überblicken als zwei sich kreuzende",
     "Weil der Aroon-Oszillator stets langsamer reagiert als der ursprüngliche Aroon"
    ],
    "e": "Eine einzige Linie ist schneller zu überblicken als zwei sich kreuzende Linien, kann aber etwas Informationsverlust bedeuten."
   },
   {
    "q": "Was signalisiert eine Nulllinienkreuzung des Aroon-Oszillators?",
    "o": [
     "Einen Volumensprung",
     "Nur steigende Volatilität, ohne Trendwechsel",
     "Dass der Trend sicher weiterläuft",
     "Einen möglichen Trendwechsel, wie eine Kreuzung der ursprünglichen Aroon-Linien"
    ],
    "e": "Das Überqueren der Nulllinie kann einen möglichen Trendwechsel signalisieren, wie eine Kreuzung der ursprünglichen Aroon-Linien."
   }
  ]
 },
 "411": {
  "t": "Das Meeting-Lines-Muster",
  "s": "Zwei Kerzen mit gleichem Schluss, aus entgegengesetzten Richtungen kommend",
  "cards": [
   {
    "t": "Was kennzeichnet das Meeting-Lines-Muster?",
    "b": "<p>Zwei <strong style=\"color:#CC66FF\">gegenfarbige</strong> Kerzen, die sich beim <strong style=\"color:#CC66FF\">selben Schlusskurs</strong> „treffen“ — die eine kommt von oben, die andere von unten.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"31.3\" width=\"16\" height=\"77.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"108.7\" x2=\"166.0\" y2=\"12.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"31.3\" width=\"16\" height=\"96.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Meeting Lines: zwei gegenläufige Kerzen mit gleichem Schluss</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom früher gelernten Matching Low/High?",
    "b": "<p>Das Matching Low/High besteht aus <strong style=\"color:#CC66FF\">gleichgerichteten</strong> Kerzen — Meeting Lines verbindet gegenfarbige Kerzen mit gleichem Schluss.</p>"
   },
   {
    "t": "Was signalisieren bullische Meeting Lines?",
    "b": "<p>Im Abwärtstrend eine grüne Kerze nach einer roten, die <strong style=\"color:#CC66FF\">auf demselben Niveau schließt</strong> — das Momentum des Falls ist ins Stocken geraten, was eine mögliche Umkehr signalisiert.</p>"
   },
   {
    "t": "Warum auf Bestätigung warten?",
    "b": "<p>Wie bei vielen anderen <strong style=\"color:#CC66FF\">schwächeren Signalen</strong> ist es nützlich, vor der Entscheidung auf die Bestätigung durch die nächste Kerze zu achten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Meeting-Lines-Muster?",
    "o": [
     "Zwei gegenfarbige Kerzen, die sich beim selben Schluss treffen",
     "Zwei gleichfarbige Kerzen mit entgegengesetzten Schlusskursen, unabhängig voneinander",
     "Zwei Kerzen ab derselben Eröffnung",
     "Zwei gleichfarbige Kerzen mit verschiedenen Schlusskursen"
    ],
    "e": "Meeting Lines sind zwei gegenfarbige Kerzen, die sich beim selben Schluss „treffen“, aus entgegengesetzten Richtungen kommend."
   },
   {
    "q": "Worin unterscheidet sich Meeting Lines vom Matching Low/High?",
    "o": [
     "Meeting Lines ist stets größer als jedes Matching-Muster",
     "Meeting Lines besteht aus gleichfarbigen Kerzen mit verschiedenen Schlusskursen",
     "Das Matching Low/High kommt in der echten Marktpraxis nie vor",
     "Matching nutzt gleichgerichtete Kerzen; Meeting Lines gegenfarbige mit gleichem Schluss"
    ],
    "e": "Das Matching Low/High nutzt gleichgerichtete Kerzen, während Meeting Lines gegenfarbige Kerzen mit gleichem Schluss verbindet."
   },
   {
    "q": "Was signalisieren bullische Meeting Lines?",
    "o": [
     "Bärische Fortsetzung",
     "Das Momentum des Falls stockt, was eine mögliche Umkehr signalisiert",
     "Vollständige Verkäuferdominanz",
     "Eine Beschleunigung des Rückgangs"
    ],
    "e": "Im Abwärtstrend zeigt eine grüne Kerze nach einer roten mit gleichem Schluss, dass das Momentum des Falls stockt — eine mögliche Umkehr."
   },
   {
    "q": "Warum lohnt es sich, nach Meeting Lines auf Bestätigung zu warten?",
    "o": [
     "Lohnt sich nicht, für sich ist es stets ein ausreichendes Signal",
     "Wie bei vielen schwächeren Signalen hilft es, die Bestätigung der nächsten Kerze abzuwarten",
     "Weil Meeting Lines stets ein Fehlsignal gibt und zu ignorieren ist",
     "Weil Meeting Lines stets ein starkes, eigenständiges Signal ist"
    ],
    "e": "Wie bei vielen schwächeren Signalen hilft es, vor der Entscheidung auf die Bestätigung der nächsten Kerze zu achten."
   }
  ]
 },
 "414": {
  "t": "Der Ichimoku-Kumo-Twist (Wolkendrehung)",
  "s": "Wenn sich die beiden Randlinien der Wolke kreuzen und einen Trendwechsel ankündigen",
  "cards": [
   {
    "t": "Was ist ein Kumo Twist?",
    "b": "<p>Die beiden Randlinien (Senkou Span A und B) der früher gelernten <strong style=\"color:#CC66FF\">Ichimoku-Wolke</strong> kreuzen einander — dieses Phänomen heißt Kumo Twist.</p>"
   },
   {
    "t": "Warum ist es interessant, dass man ihn vorab sehen kann?",
    "b": "<p>Die Wolke wird <strong style=\"color:#CC66FF\">26 Perioden nach vorn projiziert</strong>, daher ist ein bevorstehender Kumo Twist schon heute sichtbar, bevor er tatsächlich eintritt.</p>"
   },
   {
    "t": "Was signalisiert ein Kumo Twist von bärisch zu bullisch?",
    "b": "<p>Wechselt die <strong style=\"color:#CC66FF\">Farbe der Wolke von Rot zu Grün</strong> (oder umgekehrt), kann das einen möglichen Trendwechsel anzeigen, den man vorwegnehmen kann.</p>"
   },
   {
    "t": "Warum ist diese Vorausschau unter Indikatoren einzigartig?",
    "b": "<p>Die meisten Indikatoren zeigen <strong style=\"color:#CC66FF\">nur gegenwärtige oder vergangene</strong> Daten — die Ichimoku-Wolke hat ausdrücklich eine in die Zukunft projizierte Komponente.</p>"
   }
  ],
  "qs": [
   {
    "q": "Welche zwei Linien erzeugen durch ihre Kreuzung einen Ichimoku-Kumo-Twist?",
    "o": [
     "Die Chikou Span, die den Kurs kreuzt",
     "Die beiden Randlinien der Ichimoku-Wolke (Senkou Span A und B)",
     "Die Tenkan-sen, die die Kijun-sen kreuzt",
     "Ein eigenständiger, völlig neuer Indikator ohne Bezug zum Ichimoku-System"
    ],
    "e": "Ein Kumo Twist ist die Kreuzung der beiden Randlinien der Ichimoku-Wolke, Senkou Span A und B."
   },
   {
    "q": "Warum ist es interessant, dass ein Kumo Twist vorab sichtbar ist?",
    "o": [
     "Die Wolke wird 26 Perioden nach vorn projiziert, daher ist eine künftige Drehung heute sichtbar",
     "Ist er nicht; ein Kumo Twist lässt sich stets nur nachträglich erkennen",
     "Weil sich ein Kumo Twist nur aus vergangenen Daten im Nachhinein berechnen lässt",
     "Weil sich die Wolke keines Indikators je nach vorn projizieren lässt, anders als bei Ichimoku"
    ],
    "e": "Die Wolke wird 26 Perioden nach vorn projiziert, daher ist ein bevorstehender Kumo Twist schon heute sichtbar, bevor er eintritt."
   },
   {
    "q": "Was signalisiert es, wenn die Farbe der Wolke von Rot zu Grün wechselt (oder umgekehrt)?",
    "o": [
     "Stets eine sofortige, garantierte Trendfortsetzung in der nächsten Minute",
     "Nichts, die Farbe der Wolke hat in der Analyse nie echte Bedeutung",
     "Nur sinkende Volatilität",
     "Einen möglichen Trendwechsel, den man vorab vorwegnehmen kann"
    ],
    "e": "Ein Farbwechsel der Wolke von Rot zu Grün (oder umgekehrt) kann einen möglichen, vorwegnehmbaren Trendwechsel anzeigen."
   },
   {
    "q": "Warum ist die Vorausschau der Ichimoku-Wolke unter Indikatoren einzigartig?",
    "o": [
     "Weil die Ichimoku-Wolke nie ein nach vorn projiziertes Element hat",
     "Weil jeder andere Indikator ebenfalls genau 26 Perioden nach vorn projiziert wird",
     "Ist sie nicht; jeder Indikator hat eine nach vorn projizierte Komponente",
     "Die meisten Indikatoren zeigen nur Gegenwart oder Vergangenheit; Ichimoku projiziert auch nach vorn"
    ],
    "e": "Die meisten Indikatoren zeigen nur gegenwärtige oder vergangene Daten, während die Ichimoku-Wolke ausdrücklich eine nach vorn projizierte Komponente hat."
   }
  ]
 },
 "419": {
  "t": "Relative Strength Comparative",
  "s": "Misst die Wertentwicklung eines Werts gegenüber einer Benchmark",
  "cards": [
   {
    "t": "Was ist die Grundidee von Relative Strength Comparative?",
    "b": "<p>Dieses Werkzeug ist <strong style=\"color:#CC66FF\">nicht dasselbe wie der RSI</strong> — es zeichnet den Kurs eines Werts als Verhältnis zu einem anderen Wert (z. B. einem Index).</p>"
   },
   {
    "t": "Was bedeutet es, wenn die Relative-Stärke-Linie steigt?",
    "b": "<p><strong style=\"color:#CC66FF\">Steigt</strong> die Linie, entwickelt sich der Wert besser als die Benchmark, unabhängig von der rohen Kursänderung.</p>"
   },
   {
    "t": "Warum ist sie beim Screening nützlich?",
    "b": "<p>Sie hilft zu erkennen, welche Werte den Markt <strong style=\"color:#CC66FF\">übertreffen</strong>, selbst wenn sich der Markt selbst seitwärts bewegt oder fällt.</p>"
   },
   {
    "t": "Warum ist die Unterscheidung vom früher gelernten RSI wichtig?",
    "b": "<p>Trotz des ähnlichen Namens ist es ein <strong style=\"color:#CC66FF\">völlig anderes</strong> Konzept — der RSI misst Momentum, Relative Strength Comparative die relative Wertentwicklung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee von Relative Strength Comparative?",
    "o": [
     "Dasselbe wie der RSI, nur unter anderem Namen, mit identischer Berechnung",
     "Ein 7-Tage-Durchschnitt des RSI-Werts des Werts",
     "Der eigene RSI-Wert des Werts, ohne Vergleich",
     "Sie zeichnet den Kurs eines Werts als Verhältnis zu einem anderen Wert (einer Benchmark)"
    ],
    "e": "Relative Strength Comparative zeichnet den Kurs eines Werts als Verhältnis zu einem anderen Wert (z. B. einem Index); es ist nicht der RSI."
   },
   {
    "q": "Was bedeutet es, wenn die Relative-Stärke-Linie steigt?",
    "o": [
     "Der Wert entwickelt sich besser als die Benchmark, unabhängig von der rohen Kursänderung",
     "Dass der Kurs des Werts absolut stets fällt",
     "Nichts, eine steigende Linie hat in der Marktanalyse nie echte Bedeutung",
     "Dass der Kurs des Werts absolut steigt"
    ],
    "e": "Eine steigende Linie bedeutet, dass sich der Wert besser entwickelt als die Benchmark, unabhängig von der rohen Kursänderung."
   },
   {
    "q": "Warum ist Relative Strength Comparative beim Screening nützlich?",
    "o": [
     "Ist sie nicht; Screening nutzt nie relative Leistungsmaße",
     "Sie zeigt das Tagesvolumen des Werts",
     "Sie hilft, marktschlagende Werte zu erkennen, selbst in Seitwärts- oder fallenden Märkten",
     "Sie zeigt die tägliche Änderung des absoluten Kurses des Werts"
    ],
    "e": "Sie hilft zu erkennen, welche Werte den Markt übertreffen, selbst wenn der Markt selbst seitwärts läuft oder fällt."
   },
   {
    "q": "Warum Relative Strength Comparative vom früher gelernten RSI unterscheiden?",
    "o": [
     "Unnötig, beide messen unter verschiedenen Namen genau dasselbe",
     "Trotz ähnlichem Namen anders: Der RSI misst Momentum, dieses Werkzeug relative Wertentwicklung",
     "Weil sich der RSI nie gegen eine Benchmark messen lässt",
     "Weil Relative Strength Comparative stets denselben Wert liefert wie der RSI"
    ],
    "e": "Trotz ähnlichem Namen ein völlig anderes Konzept: Der RSI misst Momentum, dieses die Entwicklung gegenüber einer Benchmark."
   }
  ]
 },
 "420": {
  "t": "Envelope-Kanäle",
  "s": "Bänder mit festem Prozentabstand um einen gleitenden Durchschnitt — ein einfaches Volatilitätswerkzeug",
  "cards": [
   {
    "t": "Was ist ein Envelope-Kanal?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Envelope</strong> (Hüllkurve) ist ein festes <strong style=\"color:#CC66FF\">Prozentband</strong> (z. B. ±2 %) um einen gleitenden Durchschnitt, anders als das dynamische, abweichungsbasierte Band der Bollinger-Bänder.</p>"
   },
   {
    "t": "Worin unterscheidet er sich von Bollinger-Bändern?",
    "b": "<p>Die Breite der Bollinger-Bänder <strong style=\"color:#CC66FF\">passt sich der Volatilität</strong> dynamisch an, während der Envelope stets einen festen Prozentabstand hält, unabhängig von den Marktbedingungen.</p>"
   },
   {
    "t": "Warum ist der Envelope einfacher, aber weniger flexibel?",
    "b": "<p>Seine Einfachheit macht ihn <strong style=\"color:#CC66FF\">leicht verständlich</strong>, der Nachteil ist aber, dass er sich nicht automatisch an wechselnde Volatilität anpasst.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Viele nutzen ihn, um <strong style=\"color:#CC66FF\">überkaufte/überverkaufte</strong> Zonen zu erkennen, ganz ähnlich wie Bollinger-Bänder, aber mit einfacherer Logik.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist ein Envelope-Kanal?",
    "o": [
     "Zwei abweichungsbasierte, sich dynamisch weitende Bänder",
     "Ein dynamisches, abweichungsbasiertes Band um den Durchschnitt, genau wie Bollinger",
     "Ein Band mit festem Prozentabstand um einen gleitenden Durchschnitt, anders als Bollingers dynamisches Band",
     "Ein Band, das sich mit der Standardabweichung dynamisch weitet und verengt"
    ],
    "e": "Ein Envelope ist ein Band mit festem Prozentabstand (z. B. ±2 %) um einen gleitenden Durchschnitt, anders als das dynamische Bollinger-Band."
   },
   {
    "q": "Worin unterscheidet sich der Envelope von Bollinger-Bändern?",
    "o": [
     "Kein wesentlicher Unterschied; praktisch dasselbe Werkzeug",
     "Bollinger passt sich der Volatilität dynamisch an; der Envelope hält einen festen Abstand",
     "Bollinger-Bänder passen sich nie der Volatilität an, entgegen ihrem Zweck",
     "Der Envelope passt sich stets dynamisch der Volatilität an, wie Bollinger"
    ],
    "e": "Die Bollinger-Bandbreite passt sich dynamisch der Volatilität an, während der Envelope stets einen festen Prozentabstand hält."
   },
   {
    "q": "Warum ist der Envelope einfacher, aber weniger flexibel?",
    "o": [
     "Weil sich der Envelope praktisch auf keinen Wert anwenden lässt",
     "Weil der Envelope stets genauer ist als Bollinger-Bänder",
     "Er ist leicht verständlich, passt sich aber nicht automatisch an wechselnde Volatilität an",
     "Ist er nicht einfacher; er ist stets komplizierter als Bollinger-Bänder"
    ],
    "e": "Seine Einfachheit macht ihn leicht verständlich, er passt sich aber nicht automatisch an wechselnde Volatilität an."
   },
   {
    "q": "Wofür wird der Envelope-Kanal praktisch genutzt?",
    "o": [
     "Zur Volumenmessung",
     "Zum Erkennen überkaufter/überverkaufter Zonen, wie Bollinger, aber mit einfacherer Logik",
     "Zur punktgenauen Bestimmung, wann ein Trend endet",
     "Zur Berechnung eines genauen Zielkurses"
    ],
    "e": "Viele nutzen ihn zum Erkennen überkaufter/überverkaufter Zonen, wie Bollinger-Bänder, aber mit einfacherer Logik."
   }
  ]
 },
 "422": {
  "t": "Three Black Crows: Zeichen der Erschöpfung",
  "s": "Wenn die Größe der dritten roten Kerze die Fortsetzungschance verrät",
  "cards": [
   {
    "t": "Erinnerung an das Three-Black-Crows-Muster",
    "b": "<p>Drei aufeinanderfolgende <strong style=\"color:#CC66FF\">rote Kerzen, jede tiefer schließend</strong> — das klassische, früher gelernte bärische Fortsetzungsmuster.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"52.3\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"22.1\" width=\"16\" height=\"25.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"47.3\" x2=\"150.0\" y2=\"87.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"82.6\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"82.6\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"87.7\" width=\"16\" height=\"35.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three Black Crows: drei absteigende rote Kerzen</p>"
   },
   {
    "t": "Worauf bei der Größe der dritten Kerze achten?",
    "b": "<p>Hat die <strong style=\"color:#CC66FF\">dritte Kerze einen größeren Körper</strong> als die vorigen zwei, kann das einen starken, weiterlaufenden Fall signalisieren — ist sie kleiner, könnte das Momentum nachlassen.</p>"
   },
   {
    "t": "Warum zählt diese Verfeinerung des früheren Musters?",
    "b": "<p>Das bloße Erkennen des Musters <strong style=\"color:#CC66FF\">reicht nicht</strong> — die relative Größe der Kerzen gibt zusätzliche Information über den Zustand des Momentums.</p>"
   },
   {
    "t": "Welchem früheren Muster ähnelt diese Logik?",
    "b": "<p>Sie ähnelt dem früher gelernten <strong style=\"color:#CC66FF\">Advance-Block</strong>-Muster, nur umgekehrt — die Analyse der Größe der fallenden Kerzen hilft, Erschöpfung zu erkennen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Three-Black-Crows-Muster?",
    "o": [
     "Drei aufeinanderfolgende grüne Kerzen, jede höher schließend, im Widerspruch zum Namen",
     "Drei grüne Kerzen mit immer höheren Schlusskursen",
     "Drei aufeinanderfolgende grüne Balken, jeder über dem vorigen schließend",
     "Eine Folge dreier roter Balken, jeder Schluss unter dem vorigen"
    ],
    "e": "Three Black Crows sind drei aufeinanderfolgende rote Kerzen, jede tiefer schließend — ein klassisches bärisches Fortsetzungsmuster."
   },
   {
    "q": "Worauf ist bei Three Black Crows bei der Größe der dritten Kerze zu achten?",
    "o": [
     "Sie muss stets gleich groß sein, sonst ist es kein echtes Three Black Crows",
     "Ist sie größer als die vorigen, kann das starke Fortsetzung signalisieren; ist sie kleiner, nachlassendes Momentum",
     "Die Größe der dritten Kerze beeinflusst die Bedeutung des Musters nie",
     "Die Größe der dritten Kerze ist egal; sie bedeutet stets dasselbe"
    ],
    "e": "Ist der Körper der dritten Kerze größer als die vorigen zwei, kann das einen starken weiterlaufenden Fall signalisieren; ist er kleiner, nachlassendes Momentum."
   },
   {
    "q": "Warum zählt die Verfeinerung des früheren Musters über die relative Kerzengröße?",
    "o": [
     "Die relative Kerzengröße gibt zusätzliche Information über den Zustand des Momentums",
     "Weil das Three-Black-Crows-Muster nie eine Verfeinerung braucht",
     "Tut sie nicht; das bloße Erkennen des Musters reicht stets",
     "Weil die Kerzengröße nie zusätzliche Information trägt"
    ],
    "e": "Das bloße Erkennen des Musters reicht nicht; die relative Kerzengröße gibt zusätzliche Information über das Momentum."
   },
   {
    "q": "Welchem früheren Muster ähnelt diese größenbasierte Logik?",
    "o": [
     "Dem Advance-Block-Muster, umgekehrt",
     "Der Hammer-Kerze",
     "Dem bullischen Engulfing-Muster",
     "Dem Morning-Star-Muster"
    ],
    "e": "Sie ähnelt dem früher gelernten Advance-Block-Muster, umgekehrt — die Analyse der Größe fallender Kerzen hilft, Erschöpfung zu erkennen."
   }
  ]
 },
 "425": {
  "t": "Der Rainbow Moving Average",
  "s": "Viele gleitende Durchschnitte verschiedener Perioden zusammen dargestellt",
  "cards": [
   {
    "t": "Was ist das Konzept des Rainbow Moving Average?",
    "b": "<p>Viele gleitende Durchschnitte mit <strong style=\"color:#CC66FF\">eng beieinanderliegenden Perioden</strong> werden gleichzeitig im Chart gezeichnet, was ein regenbogenartiges, gebändertes Erscheinungsbild ergibt.</p>"
   },
   {
    "t": "Was signalisiert es, wenn die Bänder eng beieinander bleiben?",
    "b": "<p>Eng gebündelte Bänder können <strong style=\"color:#CC66FF\">Konsolidierung oder Seitwärtsbewegung</strong> signalisieren, ganz ähnlich wie die früher gelernte Konvergenz gleitender Durchschnitte.</p>"
   },
   {
    "t": "Was signalisiert es, wenn sich die Bänder auffächern?",
    "b": "<p>Sich auffächernde Bänder können einen <strong style=\"color:#CC66FF\">stärker werdenden Trend</strong> signalisieren — je breiter der „Regenbogen“, desto stärker das Momentum.</p>"
   },
   {
    "t": "Warum ist dieser Ansatz optisch nützlich?",
    "b": "<p>Trendstärke und -richtung sind <strong style=\"color:#CC66FF\">auf einen Blick klar</strong>, ohne jeden gleitenden Durchschnitt einzeln analysieren zu müssen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Konzept des Rainbow Moving Average?",
    "o": [
     "Viele gleitende Durchschnitte mit eng beieinanderliegenden Perioden gleichzeitig gezeichnet, wie ein Regenbogen",
     "Ein einzelner, farbcodierter gleitender Durchschnitt, der die Trendrichtung zeigt",
     "Ein gleitender Durchschnitt, nach Trend eingefärbt",
     "Ein einzelner, alleinstehender gleitender Durchschnitt ohne weitere Komponente"
    ],
    "e": "Der Rainbow Moving Average zeichnet viele gleitende Durchschnitte mit eng beieinanderliegenden Perioden gleichzeitig, mit regenbogenartigem Aussehen."
   },
   {
    "q": "Was signalisiert es, wenn die Rainbow-Bänder eng beieinander bleiben?",
    "o": [
     "Konsolidierung oder Seitwärtsbewegung, wie die Konvergenz gleitender Durchschnitte",
     "Einen starken, sich beschleunigenden Trend",
     "Einen sich verstärkenden, extremen Trend laut den früher gelernten Formationen",
     "Nichts, der Abstand der Bänder hat nie echte Bedeutung"
    ],
    "e": "Eng gebündelte Bänder können Konsolidierung oder Seitwärtsbewegung signalisieren, wie die früher gelernte Konvergenz gleitender Durchschnitte."
   },
   {
    "q": "Was signalisiert es, wenn sich die Rainbow-Bänder auffächern?",
    "o": [
     "Konsolidierung oder Seitwärtsbewegung, im Widerspruch zur Bedeutung des Auffächerns",
     "Einen stärker werdenden Trend — je breiter der „Regenbogen“, desto stärker das Momentum",
     "Nichts, sich auffächernde Bänder haben am Markt nie echte Bedeutung",
     "Eine nahende Umkehr und nachlassendes Momentum"
    ],
    "e": "Sich auffächernde Bänder können einen stärker werdenden Trend signalisieren; je breiter der „Regenbogen“, desto stärker das Momentum."
   },
   {
    "q": "Warum ist der Rainbow-Moving-Average-Ansatz optisch nützlich?",
    "o": [
     "Weil der Rainbow Moving Average nie nützliche optische Information gibt",
     "Ist er nicht; er ist stets schwerer zu lesen als ein einzelner gleitender Durchschnitt",
     "Trendstärke und -richtung sind auf einen Blick klar, ohne jeden Durchschnitt einzeln zu analysieren",
     "Weil viele gleitende Durchschnitte zugleich stets verwirrender sind als eine Linie"
    ],
    "e": "Trendstärke und -richtung sind auf einen Blick klar, ohne jeden gleitenden Durchschnitt einzeln analysieren zu müssen."
   }
  ]
 },
 "429": {
  "t": "Das Rickshaw-Man-Muster",
  "s": "Ein Doji mit extrem langen Dochten und einem ausgewogenen, mittigen Körper",
  "cards": [
   {
    "t": "Was kennzeichnet das Rickshaw-Man-Muster?",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Doji</strong>-Variante mit extrem langen, <strong style=\"color:#CC66FF\">ungefähr gleich langen</strong> oberen und unteren Dochten, deren Körper genau in der Mitte der Spanne liegt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"70.0\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rickshaw Man: extrem lange, symmetrische Dochte mit winzigem mittigem Körper</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom Long-Legged Doji?",
    "b": "<p>Der Rickshaw Man ist <strong style=\"color:#CC66FF\">spezifischer</strong> — er verlangt nicht nur lange Dochte, sondern dass der Körper genau in der Mitte liegt.</p>"
   },
   {
    "t": "Was signalisiert der Rickshaw Man?",
    "b": "<p>Extreme <strong style=\"color:#CC66FF\">Unentschlossenheit</strong> und Gleichgewicht zwischen Käufern und Verkäufern — der Markt kann sich in keine Richtung dauerhaft bewegen.</p>"
   },
   {
    "t": "Warum zählt auch bei diesem Muster der Kontext?",
    "b": "<p>Ein Rickshaw Man an einem wichtigen Niveau (Unterstützung/Widerstand) ist <strong style=\"color:#CC66FF\">bedeutsamer</strong> als an einer zufälligen Stelle, wie bei anderen Doji-Varianten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Rickshaw-Man-Muster?",
    "o": [
     "Nur ein oberer Docht ohne unteren, was dem Muster eine asymmetrische Form gibt",
     "Eine Doji-Variante mit extrem langen, ungefähr gleich langen oberen und unteren Dochten",
     "Eine großkörperige Kerze mit kurzen Dochten",
     "Eine langkörperige Kerze ohne Dochte"
    ],
    "e": "Der Rickshaw Man ist eine Doji-Variante mit extrem langen, ungefähr gleich langen Dochten und dem Körper genau in der Mitte."
   },
   {
    "q": "Worin unterscheidet sich der Rickshaw Man vom Long-Legged Doji?",
    "o": [
     "Der Rickshaw Man ist stets kleiner als jeder Long-Legged Doji",
     "Er ist spezifischer und verlangt neben langen Dochten einen genau mittigen Körper",
     "Der Rickshaw Man verlangt kurze Dochte",
     "Der Long-Legged Doji kommt in der echten Marktpraxis nie vor"
    ],
    "e": "Der Rickshaw Man ist spezifischer: Er verlangt nicht nur lange Dochte, sondern einen genau in der Mitte liegenden Körper."
   },
   {
    "q": "Was signalisiert das Rickshaw-Man-Muster?",
    "o": [
     "Starken, einseitigen Kaufdruck",
     "Extreme Unentschlossenheit und Gleichgewicht zwischen Käufern und Verkäufern",
     "Einseitige, entschiedene Verkäuferdominanz",
     "Einen in der nächsten Periode garantiert weiterlaufenden starken Trend"
    ],
    "e": "Der Rickshaw Man signalisiert extreme Unentschlossenheit und Gleichgewicht zwischen Käufern und Verkäufern, der Markt kann sich in keine Richtung dauerhaft bewegen."
   },
   {
    "q": "Warum zählt auch beim Rickshaw Man der Kontext?",
    "o": [
     "Ein Rickshaw Man an einem wichtigen Niveau ist bedeutsamer als an einer zufälligen Stelle",
     "Weil der Kontext die Bedeutung von Doji-Varianten nie beeinflusst",
     "Weil der Rickshaw Man nie mit einem technischen Niveau zusammenhängt",
     "Tut er nicht; jeder Rickshaw Man ist stets ein gleich starkes Signal"
    ],
    "e": "Ein Rickshaw Man an einem wichtigen Niveau (Unterstützung/Widerstand) ist bedeutsamer als an einer zufälligen Stelle, wie andere Doji-Varianten."
   }
  ]
 },
 "432": {
  "t": "Der Zig-Zag-Indikator",
  "s": "Filtert kleine Schwankungen heraus und zeigt nur bedeutende Bewegungen",
  "cards": [
   {
    "t": "Was ist die Grundidee des Zig-Zag-Indikators?",
    "b": "<p><strong style=\"color:#CC66FF\">Zig Zag</strong> zeichnet nur jene Kursänderungen, die eine <strong style=\"color:#CC66FF\">festgelegte Schwelle</strong> überschreiten, und filtert kleinere, rauschartige Schwankungen heraus.</p>"
   },
   {
    "t": "Warum ist er zum Erkennen von Chartmustern nützlich?",
    "b": "<p>Die vereinfachte „Zickzack“-Linie <strong style=\"color:#CC66FF\">zeigt die bedeutenden Hochs und Tiefs klarer</strong>, was die Mustererkennung erleichtert.</p>"
   },
   {
    "t": "Warum ist er im Grunde ein „nachlaufender“ Indikator?",
    "b": "<p>Zig Zag zeichnet Wendepunkte erst <strong style=\"color:#CC66FF\">im Nachhinein</strong>, sobald bestätigt ist, dass die Bewegung wirklich bedeutend war.</p>"
   },
   {
    "t": "Warum eignet er sich nicht allein als Handelssignal?",
    "b": "<p>Weil er <strong style=\"color:#CC66FF\">rückwirkend</strong> gezeichnet wird, liefert Zig Zag keine Echtzeit-Einstiegssignale — er ist eher ein optisches, analytisches Hilfsmittel.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Zig-Zag-Indikators?",
    "o": [
     "Er verbindet jede winzige Kursänderung mit einer Linie",
     "Er zeichnet jede winzige Kursänderung und filtert nichts aus der Bewegung heraus",
     "Er zeichnet nur Kursänderungen über einer festgelegten Schwelle und filtert Rauschen heraus",
     "Er verbindet jede kleine Bewegung ganz ohne Filterung"
    ],
    "e": "Zig Zag zeichnet nur Kursänderungen, die eine festgelegte Schwelle überschreiten, und filtert kleinere, rauschartige Schwankungen heraus."
   },
   {
    "q": "Warum ist Zig Zag zum Erkennen von Chartmustern nützlich?",
    "o": [
     "Weil Zig Zag nie mit dem Erkennen eines Chartmusters zusammenhängt",
     "Die vereinfachte Linie zeigt die bedeutenden Hochs und Tiefs klarer",
     "Ist er nicht; er macht Muster stets schwerer erkennbar",
     "Weil Zig Zag die bedeutenden Hochs und Tiefs stets verbirgt"
    ],
    "e": "Die vereinfachte Zickzacklinie zeigt bedeutende Hochs und Tiefs klarer, was die Mustererkennung erleichtert."
   },
   {
    "q": "Warum ist Zig Zag ein „nachlaufender“ Indikator?",
    "o": [
     "Er zeichnet Wendepunkte erst nachträglich, sobald eine bedeutende Bewegung bestätigt ist",
     "Weil Zig Zag nie einen Wendepunkt im Chart zeichnet",
     "Ist er nicht; er zeichnet Wendepunkte stets sofort, in Echtzeit",
     "Weil Zig Zag künftige Wendepunkte stets vorhersagt, statt sie nachträglich zu zeichnen"
    ],
    "e": "Zig Zag zeichnet Wendepunkte erst nachträglich, sobald bestätigt ist, dass die Bewegung wirklich bedeutend war."
   },
   {
    "q": "Warum eignet sich Zig Zag nicht allein als Handelssignal?",
    "o": [
     "Er wird rückwirkend gezeichnet und liefert daher keine Echtzeit-Einstiegssignale",
     "Weil Zig Zag stets falsche, unverlässliche Signale gibt",
     "Tut er; er gibt stets genaue Echtzeit-Einstiegssignale",
     "Weil Zig Zag nie mit einer Handelsentscheidung zusammenhängt"
    ],
    "e": "Weil er rückwirkend gezeichnet wird, liefert Zig Zag keine Echtzeit-Einstiegssignale; er ist eher ein optisches, analytisches Hilfsmittel."
   }
  ]
 },
 "435": {
  "t": "Das Elder Impulse System",
  "s": "Farbcodierte Kerzen, die zwei Indikatoren optisch verbinden",
  "cards": [
   {
    "t": "Was ist die Grundidee des Elder Impulse System?",
    "b": "<p>Alexander Elders System färbt Kerzen <strong style=\"color:#CC66FF\">grün, rot oder blau</strong>, je nach gemeinsamem Zustand des früher gelernten EMA-Trends und MACD-Histogramms.</p>"
   },
   {
    "t": "Was bedeutet eine grüne Kerze in diesem System?",
    "b": "<p>Eine grüne Kerze zeigt, dass <strong style=\"color:#CC66FF\">Trend und Momentum beide</strong> bullisch zeigen — starke Kauf-Konfluenz.</p>"
   },
   {
    "t": "Was bedeutet eine rote Kerze?",
    "b": "<p>Eine rote Kerze zeigt, dass Trend und Momentum beide <strong style=\"color:#CC66FF\">bärisch</strong> zeigen — starke Verkaufs-Konfluenz.</p>"
   },
   {
    "t": "Was bedeutet eine blaue Kerze?",
    "b": "<p>Bei einer blauen Kerze <strong style=\"color:#CC66FF\">widersprechen sich Trend und Momentum</strong> — viele Trader verzichten dann auf einen Einstieg in diese Richtung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Elder Impulse System?",
    "o": [
     "Es färbt Kerzen allein nach dem Volumen",
     "Es färbt Kerzen nur nach Eröffnung und Schluss",
     "Es färbt Kerzen ausschließlich nach dem Volumen",
     "Es färbt Kerzen nach dem gemeinsamen Zustand von EMA-Trend und MACD-Histogramm"
    ],
    "e": "Das Elder Impulse System färbt Kerzen grün, rot oder blau nach dem gemeinsamen Zustand von EMA-Trend und MACD-Histogramm."
   },
   {
    "q": "Was signalisiert eine grüne Kerze im Elder Impulse System?",
    "o": [
     "Bärische Konfluenz, im Widerspruch zur üblichen Bedeutung von Grün",
     "Ein gemischtes Signal: Trend und Momentum sind uneins",
     "Trend und Momentum zeigen beide bullisch — starke Kauf-Konfluenz",
     "Nichts, die Kerzenfarbe hat in diesem System nie echte Bedeutung"
    ],
    "e": "Eine grüne Kerze zeigt, dass Trend und Momentum beide bullisch zeigen, was starke Kauf-Konfluenz signalisiert."
   },
   {
    "q": "Was signalisiert eine rote Kerze im Elder Impulse System?",
    "o": [
     "Einen neutralen Zustand, in dem Trend und Momentum uneins sind",
     "Ein gemischtes Signal: Trend bullisch, Momentum bärisch",
     "Bullische Konfluenz, im Widerspruch zur üblichen Bedeutung von Rot",
     "Trend und Momentum zeigen beide bärisch — starke Verkaufs-Konfluenz"
    ],
    "e": "Eine rote Kerze zeigt, dass Trend und Momentum beide bärisch zeigen, was starke Verkaufs-Konfluenz signalisiert."
   },
   {
    "q": "Was signalisiert eine blaue Kerze im Elder Impulse System?",
    "o": [
     "Dass Trend und Momentum stets völlig übereinstimmen und ein klares Signal geben",
     "Stets sofortige, extreme Volatilität in der nächsten Minute",
     "Nichts, eine blaue Kerze kommt in diesem System nie vor",
     "Trend und Momentum widersprechen sich, daher verzichten viele auf einen Einstieg in diese Richtung"
    ],
    "e": "Bei einer blauen Kerze widersprechen sich Trend und Momentum, daher verzichten viele Trader auf einen Einstieg in diese Richtung."
   }
  ]
 },
 "437": {
  "t": "Das Three-Outside-Up-Muster",
  "s": "Die bestätigte Drei-Kerzen-Version des bullischen Engulfing",
  "cards": [
   {
    "t": "Was ist das Three-Outside-Up-Muster?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">bullisches Engulfing</strong>, gefolgt von einer dritten, <strong style=\"color:#CC66FF\">weiter steigenden</strong> grünen Kerze, die die Umkehr bestätigt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"56.2\" x2=\"118.0\" y2=\"122.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"67.2\" width=\"16\" height=\"44.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"39.6\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"50.7\" width=\"16\" height=\"71.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"56.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.0\" width=\"16\" height=\"27.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three Outside Up: eine rote Kerze, eine umschließende grüne, dann ein bestätigender Anstieg</p>"
   },
   {
    "t": "Warum ist es stärker als das Engulfing allein?",
    "b": "<p>Wie beim früher gelernten <strong style=\"color:#CC66FF\">Three-Inside-Up</strong>-Muster liefert die dritte Kerze dem Signal konkrete Bestätigung.</p>"
   },
   {
    "t": "Worin unterscheidet es sich von Three Inside Up?",
    "b": "<p>Three Inside Up beruht auf dem <strong style=\"color:#CC66FF\">Harami</strong> (kleinere zweite Kerze), Three Outside Up auf dem <strong style=\"color:#CC66FF\">Engulfing</strong> (größere, umschließende zweite Kerze).</p>"
   },
   {
    "t": "Was ist Three Outside Down?",
    "b": "<p>Das <strong style=\"color:#CC66FF\">Spiegelbild</strong> von Three Outside Up: ein bärisches Engulfing, gefolgt von einer dritten, weiter fallenden roten Kerze, die die bärische Umkehr bestätigt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Three-Outside-Up-Muster?",
    "o": [
     "Ein bärisches Harami, auf das nie eine bestätigende Kerze folgt",
     "Ein bullisches Engulfing, gefolgt von einer dritten, weiter steigenden grünen Kerze",
     "Ein bullisches Harami, gefolgt von einer roten Kerze",
     "Ein bärisches Engulfing, gefolgt von einer dritten roten Kerze"
    ],
    "e": "Three Outside Up ist ein bullisches Engulfing, gefolgt von einer dritten, weiter steigenden grünen Kerze, die die Umkehr bestätigt."
   },
   {
    "q": "Warum ist Three Outside Up ein stärkeres Signal als das Engulfing allein?",
    "o": [
     "Weil die dritte Kerze stets rot ist",
     "Wie bei Three Inside Up liefert die dritte Kerze konkrete Bestätigung",
     "Weil das Engulfing stets Fehlsignale gibt, Three Outside Up nie",
     "Weil die dritte Kerze kleiner ist als die ersten beiden"
    ],
    "e": "Wie beim früher gelernten Three Inside Up liefert die dritte Kerze dem Signal konkrete Bestätigung."
   },
   {
    "q": "Worin unterscheidet sich Three Outside Up von Three Inside Up?",
    "o": [
     "Three Inside Up beruht auf dem Harami, Three Outside Up auf dem Engulfing",
     "Three Outside Up ist stets kleiner als jedes Three Inside Up",
     "Three Inside Up kommt in der echten Marktpraxis nie vor",
     "Beide beruhen auf dem Engulfing-Muster"
    ],
    "e": "Three Inside Up beruht auf dem Harami (kleinere zweite Kerze), Three Outside Up auf dem Engulfing (größere, umschließende zweite Kerze)."
   },
   {
    "q": "Was ist Three Outside Down?",
    "o": [
     "Ein bullisches Harami mit einer dritten grünen Kerze",
     "Ein bullisches Engulfing mit einer dritten grünen Kerze",
     "In jeder Hinsicht genau dasselbe wie Three Outside Up",
     "Das Spiegelbild von Three Outside Up: ein bärisches Engulfing mit bestätigender fallender Kerze"
    ],
    "e": "Three Outside Down spiegelt Three Outside Up: ein bärisches Engulfing, gefolgt von einer dritten, weiter fallenden roten Kerze."
   }
  ]
 },
 "440": {
  "t": "Twiggs Money Flow",
  "s": "Eine Mischung aus OBV und CMF mit exponentieller Glättung",
  "cards": [
   {
    "t": "Was ist die Grundidee von Twiggs Money Flow?",
    "b": "<p>Colin Twiggs’ Indikator verbindet die früher gelernte <strong style=\"color:#CC66FF\">CMF-Logik</strong> mit exponentieller Glättung und liefert so ein glatteres, weniger verrauschtes Signal.</p>"
   },
   {
    "t": "Warum ist er glatter als der klassische CMF?",
    "b": "<p>Die Anwendung eines <strong style=\"color:#CC66FF\">exponentiellen gleitenden Durchschnitts</strong> verringert das Rauschen täglicher Schwankungen und zeigt den Trend klarer.</p>"
   },
   {
    "t": "In welchem Bereich bewegt er sich?",
    "b": "<p>Wie der CMF auf einer Skala <strong style=\"color:#CC66FF\">von −1 bis +1</strong> — ein positiver Wert signalisiert Kaufdruck, ein negativer Verkaufsdruck.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Viele nutzen ihn zum <strong style=\"color:#CC66FF\">Erkennen von Divergenzen</strong> und Beobachten von Nulllinienkreuzungen, mit weniger Fehlsignalen dank seiner glatteren Ausgabe.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee von Twiggs Money Flow?",
    "o": [
     "Er verbindet CMF-Logik mit exponentieller Glättung für ein glatteres Signal",
     "Eine einfache, ungeglättete Version des CMF",
     "Der CMF, berechnet mit einem einfachen, ungewichteten Durchschnitt",
     "Er misst nur den Tagesdurchschnittskurs und ignoriert alle anderen Faktoren"
    ],
    "e": "Twiggs Money Flow verbindet die früher gelernte CMF-Logik mit exponentieller Glättung und liefert ein glatteres, weniger verrauschtes Signal."
   },
   {
    "q": "Warum ist Twiggs Money Flow glatter als der klassische CMF?",
    "o": [
     "Weil der CMF nie verrauscht sein kann, anders als Twiggs Money Flow",
     "Ist er nicht; er bleibt so verrauscht wie der klassische CMF",
     "Der exponentielle gleitende Durchschnitt verringert das Rauschen täglicher Schwankungen",
     "Weil Twiggs Money Flow nie eine Glättungstechnik anwendet"
    ],
    "e": "Die Anwendung eines exponentiellen gleitenden Durchschnitts verringert das Rauschen täglicher Schwankungen und zeigt den Trend klarer."
   },
   {
    "q": "Auf welcher Skala bewegt sich Twiggs Money Flow?",
    "o": [
     "0 bis 100, wie der Stochastik",
     "−100 bis +100, wie der Aroon",
     "−1 bis +1, wie der CMF",
     "0 bis 1, nur mit positiven Werten"
    ],
    "e": "Wie der CMF bewegt er sich von −1 bis +1; positiv bedeutet Kaufdruck, negativ Verkaufsdruck."
   },
   {
    "q": "Wofür wird Twiggs Money Flow praktisch genutzt?",
    "o": [
     "Allein zum Erkennen von Volumenspitzen",
     "Zur Prognose von Kerzenfarben",
     "Zur genauen Prognose des Endes eines Trends",
     "Zum Erkennen von Divergenzen und Beobachten von Nulllinienkreuzungen, mit weniger Fehlsignalen"
    ],
    "e": "Viele nutzen ihn zum Erkennen von Divergenzen und Beobachten von Nulllinienkreuzungen, mit weniger Fehlsignalen dank glatterer Ausgabe."
   }
  ]
 },
 "443": {
  "t": "Divergenz beim Elder Force Index",
  "s": "Wenn der Force Index das neue Hoch/Tief des Kurses nicht bestätigt",
  "cards": [
   {
    "t": "Was ist Force-Index-Divergenz?",
    "b": "<p>Wie andere Momentum-Oszillatoren kann auch der früher gelernte <strong style=\"color:#CC66FF\">Force Index</strong> eine Divergenz zum Kurs zeigen.</p>"
   },
   {
    "t": "Was bedeutet bärische Divergenz beim Force Index?",
    "b": "<p>Macht der Kurs ein <strong style=\"color:#CC66FF\">neues Hoch</strong>, der Force Index aber ein tieferes Hoch, kann das nachlassende Kaufkraft signalisieren.</p>"
   },
   {
    "t": "Warum ist sie beim Force Index ein besonders starkes Signal?",
    "b": "<p>Weil der Force Index <strong style=\"color:#CC66FF\">auch das Volumen einbezieht</strong>, signalisiert seine Divergenz eine Schwächung nicht nur der Kursänderung, sondern der zugrunde liegenden Marktkraft.</p>"
   },
   {
    "t": "Wie sollte man sie mit anderen Signalen kombinieren?",
    "b": "<p>Nach dem Konfluenzprinzip wird das Signal verlässlicher, wenn Force-Index-Divergenz <strong style=\"color:#CC66FF\">mit anderen Signalen zusammenfällt</strong> (z. B. RSI-Divergenz).</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kann Force-Index-Divergenz zum Kurs bedeuten?",
    "o": [
     "Steigende Hochs bei Kurs und Force Index signalisieren starkes Kaufen",
     "Sie kann nie vorkommen; der Force Index folgt dem Kurs stets perfekt",
     "Ein neues Kurshoch bei tieferem Force-Index-Hoch kann nachlassende Kaufkraft signalisieren",
     "Sich mit dem Kurs verstärkenden Kaufdruck"
    ],
    "e": "Macht der Kurs ein neues Hoch, der Force Index aber ein tieferes Hoch, kann das nachlassende Kaufkraft signalisieren."
   },
   {
    "q": "Warum ist Force-Index-Divergenz ein besonders starkes Signal?",
    "o": [
     "Weil Force-Index-Divergenz ausnahmslos stets Fehlsignale gibt",
     "Da sie das Volumen einbezieht, signalisiert sie schwächere Marktkraft, nicht nur Kursänderung",
     "Weil der Force Index entgegen seinem Namen nie Volumen enthält",
     "Ist sie nicht; sie ist stets schwächer als jede andere Momentum-Divergenz"
    ],
    "e": "Weil sie das Volumen einbezieht, signalisiert Force-Index-Divergenz eine Schwächung der zugrunde liegenden Marktkraft, nicht nur der Kursänderung."
   },
   {
    "q": "Wie sollte Force-Index-Divergenz mit anderen Signalen kombiniert werden?",
    "o": [
     "Nach Konfluenz: Fällt sie mit anderen Signalen zusammen, wird sie verlässlicher",
     "Weil Force-Index-Divergenz stets jedes andere Signal übersteuert",
     "Gar nicht kombinieren; sie reicht stets für sich",
     "Weil Kombinieren die Verlässlichkeit eines Signals nie verbessert"
    ],
    "e": "Nach Konfluenz wird Force-Index-Divergenz verlässlicher, wenn sie mit anderen Signalen (z. B. RSI-Divergenz) zusammenfällt."
   },
   {
    "q": "Mit welchen früheren Indikatoren hängt Force-Index-Divergenz zusammen?",
    "o": [
     "Nur mit dem Force Index; mit keinem anderen Momentum-Oszillator",
     "Wie bei anderen Momentum-Oszillatoren, etwa RSI oder MACD",
     "Nur mit Durchschnittskurs-Indikatoren, nicht mit Momentum-Werkzeugen",
     "Allein mit der Brokerprovision, mit keinem anderen Indikator"
    ],
    "e": "Wie andere Momentum-Oszillatoren (RSI, MACD) kann auch der Force Index eine Divergenz zum Kurs zeigen."
   }
  ]
 },
 "446": {
  "t": "Wilder-Glättung",
  "s": "Die klassische Glättungstechnik hinter vielen anderen Indikatoren",
  "cards": [
   {
    "t": "Was ist Wilder-Glättung?",
    "b": "<p>J. Welles Wilder entwickelte eine besondere, <strong style=\"color:#CC66FF\">exponentialähnliche Glättungstechnik</strong>, die er in mehreren seiner eigenen Indikatoren (RSI, ATR) nutzte.</p>"
   },
   {
    "t": "Worin unterscheidet sie sich vom klassischen EMA?",
    "b": "<p>Die Wilder-Glättung nutzt eine leicht <strong style=\"color:#CC66FF\">andere Gewichtungsformel</strong> und reagiert langsamer als ein Standard-EMA derselben Periode.</p>"
   },
   {
    "t": "Warum ist es wichtig, diese Technik zu kennen?",
    "b": "<p>Weil <strong style=\"color:#CC66FF\">mehrere früher gelernte Indikatoren</strong> (RSI, ATR) sie nutzen, hilft das Verständnis der Wilder-Glättung, diese Werkzeuge tiefer zu verstehen.</p>"
   },
   {
    "t": "Warum heißt sie manchmal „Wilder’s Moving Average“?",
    "b": "<p>Obwohl sie sich <strong style=\"color:#CC66FF\">technisch</strong> von einem klassischen gleitenden Durchschnitt unterscheidet, ist ihre Funktion ähnlich — sie liefert einen geglätteten, nachlaufenden Durchschnittswert.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Wilder-Glättung?",
    "o": [
     "Das einfachste, ungewichtete arithmetische Mittel",
     "Eine besondere, exponentialähnliche Glättungstechnik, die Wilder in mehreren Indikatoren nutzte",
     "Ein einfacher, ungewichteter gleitender Durchschnitt",
     "Der Name eines bestimmten Indikators, ein Werkzeug ohne andere Funktion"
    ],
    "e": "J. Welles Wilder entwickelte eine besondere, exponentialähnliche Glättungstechnik, die in mehreren seiner Indikatoren (RSI, ATR) steckt."
   },
   {
    "q": "Worin unterscheidet sich die Wilder-Glättung vom klassischen EMA?",
    "o": [
     "Sie nutzt eine andere Gewichtungsformel und reagiert langsamer als ein Standard-EMA",
     "Die Wilder-Glättung reagiert in jedem Fall stets schneller als jeder EMA",
     "Sie reagiert schneller als ein Standard-EMA",
     "Der EMA nutzt nie eine Gewichtungstechnik, anders als die Wilder-Glättung"
    ],
    "e": "Die Wilder-Glättung nutzt eine leicht andere Gewichtungsformel und reagiert langsamer als ein Standard-EMA derselben Periode."
   },
   {
    "q": "Warum ist es wichtig, die Technik der Wilder-Glättung zu kennen?",
    "o": [
     "Weil die Wilder-Glättung die einzig wirklich verlässliche Glättungsmethode ist",
     "Weil jeder Trader verpflichtet ist, diese Technik aktiv anzuwenden",
     "Mehrere früher gelernte Indikatoren (RSI, ATR) nutzen sie, ihr Verständnis vertieft also das Verständnis",
     "Es ist egal; für jeden Trader gleichermaßen überflüssiges Wissen"
    ],
    "e": "Weil mehrere früher gelernte Indikatoren (RSI, ATR) sie nutzen, vertieft das Verständnis der Wilder-Glättung das Verständnis dieser Werkzeuge."
   },
   {
    "q": "Warum heißt die Technik manchmal „Wilder’s Moving Average“?",
    "o": [
     "Weil der Begriff des gleitenden Durchschnitts nie mit einer Glättungstechnik zusammenhängt",
     "Obwohl technisch anders als ein klassischer gleitender Durchschnitt, ist ihre Funktion ähnlich",
     "Weil die Wilder-Glättung nie einen geglätteten, nachlaufenden Durchschnittswert liefert",
     "Weil sie genau dasselbe ist wie ein klassischer gleitender Durchschnitt, ohne Unterschied"
    ],
    "e": "Obwohl technisch anders als ein klassischer gleitender Durchschnitt, ist ihre Funktion ähnlich: ein geglätteter, nachlaufender Durchschnittswert."
   }
  ]
 }
});

// ---- Teil 11: Lektionen 448–517 ----
Object.assign(window.LESSONS_DE, {
 "448": {
  "t": "Guppy Multiple Moving Average (GMMA)",
  "s": "Zwei Gruppen gleitender Durchschnitte zeigen das Verhalten kurz- und langfristiger Trader zugleich",
  "cards": [
   {
    "t": "Was ist die Grundidee des GMMA?",
    "b": "<p>Daryl Guppy zeichnet <strong style=\"color:#CC66FF\">zwei Gruppen</strong> gleitender Durchschnitte gleichzeitig: eine kurzfristige Gruppe (aktive Trader) und eine langfristige Gruppe (Investoren).</p>"
   },
   {
    "t": "Was signalisiert es, wenn sich die beiden Gruppen trennen?",
    "b": "<p>Trennen sich <strong style=\"color:#CC66FF\">die beiden Gruppen deutlich</strong> und laufen in dieselbe Richtung, kann das starke, breite Einigkeit über den Trend signalisieren.</p>"
   },
   {
    "t": "Was signalisiert es, wenn sich die Gruppen verflechten?",
    "b": "<p><strong style=\"color:#CC66FF\">Verflechtung</strong> (kurz- und langfristige Gruppe vermischen sich) kann Unsicherheit oder einen Trendwechsel signalisieren.</p>"
   },
   {
    "t": "Warum ist er zur Analyse der Marktteilnehmertypen nützlich?",
    "b": "<p>Der GMMA zeigt optisch, ob sich die Gemeinschaften kurz- und langfristiger Trader über die Richtung <strong style=\"color:#CC66FF\">einig</strong> sind, was stärkere Bestätigung geben kann.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des GMMA?",
    "o": [
     "Ein einzelner, alleinstehender gleitender Durchschnitt ohne weitere Gruppe im System",
     "Zwei Gruppen gleitender Durchschnitte zugleich: kurz- und langfristige Trader",
     "Ein schneller und ein langsamer EMA",
     "Ein einzelner schneller und ein einzelner langsamer gleitender Durchschnitt"
    ],
    "e": "Der GMMA zeichnet zwei Gruppen gleitender Durchschnitte zugleich: eine kurzfristige (aktive Trader) und eine langfristige (Investoren)."
   },
   {
    "q": "Was signalisiert es, wenn sich die beiden GMMA-Gruppen deutlich trennen?",
    "o": [
     "Unsicherheit oder einen Trendwechsel, im Widerspruch zur Bedeutung der Trennung",
     "Völlige Unsicherheit unter den Tradern",
     "Starke, breite Einigkeit über den Trend, wenn sie in dieselbe Richtung laufen",
     "Nichts, das Trennen der Gruppen hat am Markt nie echte Bedeutung"
    ],
    "e": "Trennen sich die beiden Gruppen deutlich und laufen in dieselbe Richtung, kann das starke, breite Trendeinigkeit signalisieren."
   },
   {
    "q": "Was signalisiert es, wenn sich die GMMA-Gruppen verflechten?",
    "o": [
     "Unsicherheit oder einen Trendwechsel",
     "Nichts, Verflechtung hat am Markt nie echte Bedeutung",
     "Starke, klare Trendeinigkeit, im Widerspruch zur Bedeutung der Verflechtung",
     "Einen starken, weiterlaufenden Trend"
    ],
    "e": "Verflechtung (kurz- und langfristige Gruppe vermischen sich) kann Unsicherheit oder einen Trendwechsel signalisieren."
   },
   {
    "q": "Warum ist der GMMA zur Analyse der Marktteilnehmertypen nützlich?",
    "o": [
     "Weil der GMMA nie kurz- von langfristigen Tradern unterscheidet",
     "Er zeigt optisch, ob kurz- und langfristige Trader über die Richtung einig sind",
     "Weil der GMMA allein zur Berechnung der Brokerprovision taugt",
     "Ist er nicht; der GMMA hängt nie mit dem Verhalten der Marktteilnehmer zusammen"
    ],
    "e": "Der GMMA zeigt optisch, ob kurz- und langfristige Trader über die Richtung einig sind, was stärkere Bestätigung geben kann."
   }
  ]
 },
 "449": {
  "t": "Das Three-Outside-Down-Muster",
  "s": "Die bestätigte Drei-Kerzen-Version des bärischen Engulfing",
  "cards": [
   {
    "t": "Was ist das Three-Outside-Down-Muster?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">bärisches Engulfing</strong>, gefolgt von einer dritten, <strong style=\"color:#CC66FF\">weiter fallenden</strong> roten Kerze, die die Umkehr bestätigt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"80.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"22.5\" width=\"16\" height=\"52.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"17.3\" x2=\"150.0\" y2=\"101.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"22.5\" width=\"16\" height=\"68.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"85.8\" x2=\"182.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"91.1\" width=\"16\" height=\"26.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three Outside Down: eine grüne Kerze, eine umschließende rote, dann ein bestätigender Fall</p>"
   },
   {
    "t": "Warum ist es stärker als das bärische Engulfing allein?",
    "b": "<p>Wie beim früher gelernten <strong style=\"color:#CC66FF\">Three-Outside-Up</strong>-Muster liefert die dritte Kerze konkrete Bestätigung.</p>"
   },
   {
    "t": "Worin unterscheidet es sich von Three Inside Down?",
    "b": "<p>Three Inside Down beruht auf dem <strong style=\"color:#CC66FF\">Harami</strong>, Three Outside Down auf dem <strong style=\"color:#CC66FF\">Engulfing</strong> — ein anderes Ausgangsmuster.</p>"
   },
   {
    "t": "Warum zählt auch bei diesem Muster das Volumen?",
    "b": "<p>Wie bei jedem Kerzenmuster erhöht <strong style=\"color:#CC66FF\">hohes Volumen</strong> bei jeder Kerze die Verlässlichkeit des Signals.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Three-Outside-Down-Muster?",
    "o": [
     "Ein bullisches Engulfing, gefolgt von einer grünen Kerze",
     "Ein bullisches Harami, auf das nie eine bestätigende Kerze folgt",
     "Ein bullisches Harami, gefolgt von einer grünen Kerze",
     "Ein bärisches Engulfing, gefolgt von einer dritten, weiter fallenden roten Kerze"
    ],
    "e": "Three Outside Down ist ein bärisches Engulfing, gefolgt von einer dritten, weiter fallenden roten Kerze, die die Umkehr bestätigt."
   },
   {
    "q": "Warum ist Three Outside Down ein stärkeres Signal als das bärische Engulfing allein?",
    "o": [
     "Weil das Engulfing stets Fehlsignale gibt, Three Outside Down nie",
     "Wie bei Three Outside Up liefert die dritte Kerze konkrete Bestätigung",
     "Weil die dritte Kerze stets grün ist",
     "Weil die dritte Kerze stets ein Doji ist"
    ],
    "e": "Wie beim früher gelernten Three Outside Up liefert die dritte Kerze dem Signal konkrete Bestätigung."
   },
   {
    "q": "Worin unterscheidet sich Three Outside Down von Three Inside Down?",
    "o": [
     "Beide beruhen auf dem Harami-Muster",
     "Three Outside Down ist stets kleiner als jedes Three Inside Down",
     "Three Inside Down beruht auf dem Harami, Three Outside Down auf dem Engulfing",
     "Three Inside Down kommt in der echten Marktpraxis nie vor"
    ],
    "e": "Three Inside Down beruht auf dem Harami (kleinere zweite Kerze), Three Outside Down auf dem Engulfing (größere, umschließende zweite Kerze)."
   },
   {
    "q": "Warum zählt auch bei Three Outside Down das Volumen?",
    "o": [
     "Weil stets nur das Volumen der umschließenden Kerze geprüft wird",
     "Tut es nicht; Volumen hat mit diesem Muster nie zu tun",
     "Weil hohes Volumen die Gültigkeit des Signals stets schwächt",
     "Hohes Volumen bei jeder Kerze erhöht die Verlässlichkeit des Signals"
    ],
    "e": "Wie bei jedem Kerzenmuster erhöht hohes Volumen bei jeder Kerze die Verlässlichkeit von Three Outside Down."
   }
  ]
 },
 "453": {
  "t": "Der McClellan-Oszillator",
  "s": "Ein Maß der Marktbreite, berechnet aus Advance-Decline-Daten",
  "cards": [
   {
    "t": "Worauf beruht der McClellan-Oszillator?",
    "b": "<p>Er wird aus <strong style=\"color:#CC66FF\">Advance-Decline</strong>-Daten berechnet (wie viele Aktien stiegen bzw. fielen) und misst die Marktbreite statt des Kurses eines einzelnen Werts.</p>"
   },
   {
    "t": "Was ist das Konzept der Marktbreite?",
    "b": "<p>Die Marktbreite misst, <strong style=\"color:#CC66FF\">wie viele Werte</strong> an einem Trend teilnehmen, nicht nur die bloße Kursänderung des Index.</p>"
   },
   {
    "t": "Warum zählt es, wenn ein Index nur wegen weniger großer Aktien steigt?",
    "b": "<p>Wird der Anstieg eines Index <strong style=\"color:#CC66FF\">nur von wenigen Schwergewichten</strong> getragen, während die meisten anderen fallen, kann das einen schwachen, riskanten Trend signalisieren.</p>"
   },
   {
    "t": "Warum ist das auch für Daytrader relevant?",
    "b": "<p>Die Marktbreite hilft zu verstehen, wie <strong style=\"color:#CC66FF\">breit abgestützt</strong> eine Marktbewegung ist, was auch beeinflussen kann, wie verlässlich sich einzelne Werte verhalten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf beruht der McClellan-Oszillator?",
    "o": [
     "Auf der täglichen Kursänderung einer einzelnen Aktie",
     "Auf Advance-Decline-Daten: wie viele Aktien stiegen bzw. fielen",
     "Allein auf der Kursänderung eines einzelnen Werts, ohne andere Daten",
     "Auf der täglichen Kursänderung eines einzelnen Index"
    ],
    "e": "Der McClellan-Oszillator wird aus Advance-Decline-Daten berechnet (wie viele Aktien stiegen bzw. fielen) und misst die Breite."
   },
   {
    "q": "Was ist das Konzept der Marktbreite?",
    "o": [
     "Wie viele Werte an einem Trend teilnehmen, nicht nur die bloße Kursänderung des Index",
     "Wie stark der Kurs eines einzelnen Index tagsüber schwankt, sonst nichts",
     "Die tägliche prozentuale Änderung des Index",
     "Die prozentuale Änderung des täglichen Indexschlusses"
    ],
    "e": "Die Marktbreite misst, wie viele Werte an einem Trend teilnehmen, nicht nur die bloße Kursänderung des Index."
   },
   {
    "q": "Warum zählt es, wenn der Anstieg eines Index nur von wenigen großen Aktien getragen wird?",
    "o": [
     "Es kann einen schwachen, riskanten Trend signalisieren, wenn wenige Schwergewichte steigen und die meisten fallen",
     "Weil es dann stets ausnahmslos einen starken, breiten Trend signalisiert",
     "Weil die Marktbreite die echte Stärke eines Trends nie beeinflusst",
     "Tut es nicht; jeder Indexanstieg ist unabhängig von der Breite gleich stark"
    ],
    "e": "Tragen wenige Schwergewichte den Anstieg, während die meisten anderen fallen, kann das einen schwachen, riskanten Trend signalisieren."
   },
   {
    "q": "Warum ist die Marktbreite auch für Daytrader relevant?",
    "o": [
     "Ist sie nicht; dieses Maß zählt nur für langfristige Investoren",
     "Sie zeigt, wie breit abgestützt eine Bewegung ist, was das Verhalten einzelner Werte beeinflussen kann",
     "Weil die Marktbreite allein zur Berechnung der Brokerprovision dient",
     "Weil Daytrader von keinem Maß der Marktbreite je betroffen sind"
    ],
    "e": "Die Marktbreite zeigt, wie breit abgestützt eine Bewegung ist, was auch die Verlässlichkeit einzelner Werte beeinflussen kann."
   }
  ]
 },
 "456": {
  "t": "Das Two-Crows-Muster",
  "s": "Zwei rote Kerzen am Hoch eines Aufwärtstrends, die in die erste hineinreichen",
  "cards": [
   {
    "t": "Was kennzeichnet das Two-Crows-Muster?",
    "b": "<p>Auf eine starke grüne Kerze folgen <strong style=\"color:#CC66FF\">zwei rote Kerzen</strong>, wobei die zweite nach einer Lücke <strong style=\"color:#CC66FF\">in den Körper der ersten hineinreicht</strong>.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"29.8\" width=\"16\" height=\"89.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"119.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"29.8\" width=\"16\" height=\"80.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Vereinfachte Darstellung: zwei rote Kerzen auf fast gleichem Niveau</p>"
   },
   {
    "t": "Worin unterscheidet es sich vom früher gelernten Upside Gap Two Crows?",
    "b": "<p>Upside Gap Two Crows beginnt auch mit einer <strong style=\"color:#CC66FF\">Lücke</strong> zwischen den beiden roten Kerzen — das einfache Two Crows ist eine einfachere Variante ohne diese Lücke.</p>"
   },
   {
    "t": "Was signalisiert das Two-Crows-Muster?",
    "b": "<p><strong style=\"color:#CC66FF\">Zwei rote Kerzen</strong> am Ende eines Aufwärtstrends können nachlassendes Kaufmomentum und eine mögliche Umkehr signalisieren.</p>"
   },
   {
    "t": "Warum zählt auch hier der Kontext (Trendende)?",
    "b": "<p>Dieselben zwei Kerzen <strong style=\"color:#CC66FF\">in einem Seitwärtsmarkt</strong> sind weniger bedeutsam — erst am Ende eines Trends werden sie zu einem wirklich relevanten Signal.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Two-Crows-Muster?",
    "o": [
     "Drei grüne Kerzen nach einer starken roten Kerze",
     "Zwei grüne Kerzen nach einer starken roten Kerze",
     "Eine starke rote Kerze, gefolgt von zwei grünen, im Widerspruch zum Namen",
     "Eine starke grüne Kerze, gefolgt von zwei roten, wobei die zweite in die erste hineinreicht"
    ],
    "e": "Bei Two Crows folgen auf eine starke grüne Kerze zwei rote, wobei die zweite nach einer Lücke in den Körper der ersten hineinreicht."
   },
   {
    "q": "Worin unterscheidet sich Two Crows vom früher gelernten Upside Gap Two Crows?",
    "o": [
     "Upside Gap Two Crows kommt in der echten Marktpraxis nie vor",
     "Upside Gap Two Crows hat zusätzlich eine Lücke zwischen den roten Kerzen; das einfache Two Crows ist einfacher",
     "Two Crows beginnt stets mit einer Lücke zwischen den beiden roten Kerzen",
     "Two Crows ist stets größer als jedes Upside Gap Two Crows"
    ],
    "e": "Upside Gap Two Crows hat auch eine Lücke zwischen den beiden roten Kerzen, während das einfache Two Crows eine einfachere Variante ohne sie ist."
   },
   {
    "q": "Was signalisiert das Two-Crows-Muster?",
    "o": [
     "Eine Beschleunigung des Anstiegs mit neuen Hochs",
     "Nachlassendes Kaufmomentum und eine mögliche Umkehr am Ende eines Aufwärtstrends",
     "Sich verstärkendes Kaufmomentum am Ende eines Abwärtstrends",
     "Eine Beschleunigung des Anstiegs mit wachsendem Kaufdruck"
    ],
    "e": "Zwei rote Kerzen am Ende eines Aufwärtstrends können nachlassendes Kaufmomentum und eine mögliche Umkehr signalisieren."
   },
   {
    "q": "Warum zählt auch bei Two Crows der Kontext (Trendende)?",
    "o": [
     "Weil der Kontext die Bedeutung dieses Musters nie beeinflusst",
     "Tut er nicht; jedes Two Crows ist stets ein gleich starkes Signal",
     "Weil Two Crows nie mit einem Trendkontext zusammenhängt",
     "Dieselben zwei Kerzen zählen im Seitwärtsmarkt weniger; am Trendende werden sie relevant"
    ],
    "e": "Dieselben zwei Kerzen sind im Seitwärtsmarkt weniger bedeutsam; am Ende eines Trends werden sie wirklich relevant."
   }
  ]
 },
 "458": {
  "t": "Volumengewichteter MACD",
  "s": "Der klassische MACD, aber unter Berücksichtigung des Volumens",
  "cards": [
   {
    "t": "Was ist die Grundidee des volumengewichteten MACD?",
    "b": "<p>Der klassische MACD wird statt mit einfachen mit <strong style=\"color:#CC66FF\">volumengewichteten</strong> gleitenden Durchschnitten berechnet, was Tagen mit hohem Volumen zusätzliches Gewicht gibt.</p>"
   },
   {
    "t": "Warum kann er genauer sein als der klassische MACD?",
    "b": "<p>Ein Tag mit hohem Volumen spiegelt <strong style=\"color:#CC66FF\">größeren echten Marktkonsens</strong> als eine ähnliche Kursänderung an einem Tag mit niedrigem Volumen.</p>"
   },
   {
    "t": "Wie hängt er mit dem früher gelernten VWMA-Konzept zusammen?",
    "b": "<p>Er funktioniert nach einem ähnlichen Prinzip wie der früher gelernte <strong style=\"color:#CC66FF\">VWMA</strong> — die Idee der Volumengewichtung, angewandt auf den MACD statt auf einen einfachen gleitenden Durchschnitt.</p>"
   },
   {
    "t": "Warum ist er weniger verbreitet als der klassische MACD?",
    "b": "<p>Er erfordert eine komplexere <strong style=\"color:#CC66FF\">Berechnung</strong>, und nicht jede Plattform bietet ihn als Standardfunktion an, was seine Verbreitung begrenzt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des volumengewichteten MACD?",
    "o": [
     "Der klassische MACD, mit volumengewichteten Durchschnitten berechnet, die Tagen mit hohem Volumen mehr Gewicht geben",
     "Ein MACD, bei dem das Volumen die Signallinie ersetzt",
     "Genau dasselbe wie der klassische MACD, ohne Unterschied in der Berechnung",
     "Ein MACD, der statt der Signallinie das Volumen abbildet"
    ],
    "e": "Der volumengewichtete MACD berechnet den klassischen MACD mit volumengewichteten Durchschnitten und gibt Tagen mit hohem Volumen mehr Gewicht."
   },
   {
    "q": "Warum kann der volumengewichtete MACD genauer sein als der klassische MACD?",
    "o": [
     "Weil der volumengewichtete MACD entgegen seinem Namen nie das Volumen berücksichtigt",
     "Weil der klassische MACD stets genauer ist als die volumengewichtete Version",
     "Ist er nicht; er liefert stets genau so verlässliche Ergebnisse wie die klassische Version",
     "Ein Tag mit hohem Volumen spiegelt größeren echten Marktkonsens als ein Tag mit niedrigem Volumen"
    ],
    "e": "Ein Tag mit hohem Volumen spiegelt größeren echten Marktkonsens als eine ähnliche Änderung an einem Tag mit niedrigem Volumen."
   },
   {
    "q": "Wie hängt der volumengewichtete MACD mit dem früher gelernten VWMA-Konzept zusammen?",
    "o": [
     "Der volumengewichtete MACD widerspricht stets dem VWMA-Konzept",
     "Er funktioniert wie der VWMA und wendet Volumengewichtung auf den MACD an",
     "Der VWMA hängt nie mit einem MACD-basierten Indikator zusammen",
     "VWMA und volumengewichteter MACD nutzen entgegengesetzte Gewichtung"
    ],
    "e": "Er funktioniert nach ähnlichem Prinzip wie der VWMA und wendet Volumengewichtung auf den MACD statt auf einen einfachen Durchschnitt an."
   },
   {
    "q": "Warum ist der volumengewichtete MACD weniger verbreitet als der klassische MACD?",
    "o": [
     "Weil er sich nur im Wochenchart berechnen lässt",
     "Weil sich der volumengewichtete MACD praktisch auf keinen Wert anwenden lässt",
     "Weil der klassische MACD stets einfacher und genauer ist, was Volumengewichtung sinnlos macht",
     "Er erfordert eine komplexere Berechnung, und nicht jede Plattform bietet ihn standardmäßig an"
    ],
    "e": "Der volumengewichtete MACD erfordert eine komplexere Berechnung und ist nicht auf jeder Plattform Standard, was die Verbreitung begrenzt."
   }
  ]
 },
 "462": {
  "t": "Donchian Width",
  "s": "Die Breite des Donchian-Kanals als eigenständiges Volatilitätsmaß",
  "cards": [
   {
    "t": "Was ist die Grundidee von Donchian Width?",
    "b": "<p>Der Abstand zwischen oberem und unterem Band des früher gelernten <strong style=\"color:#CC66FF\">Donchian-Kanals</strong> wird als eigenständiger Indikator gemessen und signalisiert Volatilität.</p>"
   },
   {
    "t": "Warum ist sie zum Erkennen eines Squeeze nützlich?",
    "b": "<p>Wie beim früher gelernten Konzept der <strong style=\"color:#CC66FF\">Bollinger Band Width</strong> kann eine sich verengende Donchian Width niedrige Volatilität signalisieren, womöglich einen bevorstehenden Ausbruch.</p>"
   },
   {
    "t": "Worin unterscheidet sie sich von Bollinger Band Width?",
    "b": "<p>Donchian beruht auf der <strong style=\"color:#CC66FF\">rohen, extremen</strong> Kursspanne, Bollinger auf der Standardabweichung — ein ähnliches Konzept auf anderer mathematischer Grundlage.</p>"
   },
   {
    "t": "Wofür nutzt man sie praktisch?",
    "b": "<p>Wie bei anderen breitenbasierten Maßen macht der <strong style=\"color:#CC66FF\">objektive, numerische</strong> Wert es leichter, einen sich verengenden, komprimierten Marktzustand zu erkennen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee von Donchian Width?",
    "o": [
     "Die Steigung der Kanalmittellinie",
     "Die Steigung der Mittellinie des Donchian-Kanals",
     "Die tägliche Änderung der Kanalmittellinie",
     "Sie misst den Abstand zwischen den Bändern des Donchian-Kanals und signalisiert Volatilität"
    ],
    "e": "Donchian Width misst den Abstand zwischen oberem und unterem Band des Donchian-Kanals als eigenständigen Volatilitätsindikator."
   },
   {
    "q": "Warum ist Donchian Width zum Erkennen eines Squeeze nützlich?",
    "o": [
     "Weil Donchian Width stets das entgegengesetzte Ergebnis liefert wie Bollinger Band Width",
     "Weil Donchian Width nie eine Verengung zeigen kann, nur eine Ausweitung",
     "Wie bei Bollinger Band Width kann ein sich verengender Wert niedrige Volatilität signalisieren",
     "Ist sie nicht; das Erkennen eines Squeeze hängt nie mit einem Breitenmaß zusammen"
    ],
    "e": "Wie die früher gelernte Bollinger Band Width kann eine sich verengende Donchian Width niedrige Volatilität signalisieren, womöglich einen bevorstehenden Ausbruch."
   },
   {
    "q": "Worin unterscheidet sich Donchian Width von Bollinger Band Width?",
    "o": [
     "Donchian Width liefert stets denselben Wert wie Bollinger Band Width",
     "Donchian beruht auf der Standardabweichung, Bollinger auf der rohen Kursspanne",
     "Bollinger Band Width hängt nie mit einer Volatilitätsmessung zusammen",
     "Donchian beruht auf der rohen, extremen Spanne; Bollinger auf der Standardabweichung"
    ],
    "e": "Donchian beruht auf der rohen, extremen Kursspanne, Bollinger auf der Standardabweichung — ein ähnliches Konzept auf anderer Grundlage."
   },
   {
    "q": "Wofür wird Donchian Width praktisch genutzt?",
    "o": [
     "Zur genauen Prognose der Trendrichtung",
     "Zur Bestimmung der Trendrichtung",
     "Zur genauen Prognose der Ausbruchsrichtung",
     "Sie erleichtert das Erkennen eines sich verengenden, komprimierten Marktzustands"
    ],
    "e": "Wie bei anderen Breitenmaßen erleichtert der objektive Zahlenwert das Erkennen eines sich verengenden, komprimierten Marktzustands."
   }
  ]
 },
 "464": {
  "t": "Das Ladder-Top-Muster",
  "s": "Das bärische Spiegelbild des Ladder Bottom, das einen schrittweisen Anstieg beendet",
  "cards": [
   {
    "t": "Was ist das Ladder-Top-Muster?",
    "b": "<p>Vier aufeinanderfolgende <strong style=\"color:#CC66FF\">grüne Kerzen</strong>, jede mit höherem Schluss (wie eine „Leiter“), gefolgt von einer <strong style=\"color:#CC66FF\">kräftig nach unten drehenden</strong> roten Kerze.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"89.3\" x2=\"102.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"94.9\" width=\"16\" height=\"5.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"50.7\" x2=\"134.0\" y2=\"100.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"56.2\" width=\"16\" height=\"38.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"61.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"17.5\" width=\"16\" height=\"38.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"12.0\" x2=\"198.0\" y2=\"72.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"17.5\" width=\"16\" height=\"44.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Ladder Top: ein schrittweise steigender Anstieg, dann eine kräftige Umkehr</p>"
   },
   {
    "t": "Wie hängt es mit dem früher gelernten Ladder Bottom zusammen?",
    "b": "<p>Das Ladder Top ist das Spiegelbild des früher gelernten <strong style=\"color:#CC66FF\">Ladder Bottom</strong> — dieselbe Logik, nur am Ende eines Aufwärtstrends, mit bärischem Signal.</p>"
   },
   {
    "t": "Was signalisiert das Ladder Top?",
    "b": "<p>Eine kräftige Umkehr nach dem schrittweisen, stufigen Anstieg kann eine <strong style=\"color:#CC66FF\">bärische Umkehr</strong> signalisieren und zeigt, dass die Kaufkraft erschöpft ist.</p>"
   },
   {
    "t": "Warum zählt auch hier die Größe der vierten Kerze?",
    "b": "<p>Je <strong style=\"color:#CC66FF\">größer und kräftiger</strong> die abschließende, nach unten drehende Kerze, desto überzeugender das Umkehrsignal.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Ladder-Top-Muster?",
    "o": [
     "Vier gleich große Kerzen derselben Richtung in Folge, ohne Änderung",
     "Vier aufeinanderfolgende rote Kerzen, dann eine grüne",
     "Vier aufeinanderfolgende grüne Kerzen, dann eine kräftig nach unten drehende rote",
     "Vier rote Kerzen, dann eine kräftige grüne Kerze"
    ],
    "e": "Das Ladder Top sind vier aufeinanderfolgende grüne Kerzen mit immer höherem Schluss, gefolgt von einer kräftig nach unten drehenden roten Kerze."
   },
   {
    "q": "Wie hängt das Ladder Top mit dem früher gelernten Ladder Bottom zusammen?",
    "o": [
     "Kein Zusammenhang; sie bleiben völlig unabhängige Muster",
     "Das Ladder Top ist stets viel stärker als das Ladder Bottom",
     "Das Ladder Top spiegelt das Ladder Bottom: dieselbe Logik, am Ende eines Aufwärtstrends",
     "Das Ladder Bottom kommt in der echten Marktpraxis nie vor"
    ],
    "e": "Das Ladder Top spiegelt das früher gelernte Ladder Bottom: dieselbe Logik, am Ende eines Aufwärtstrends, mit bärischem Signal."
   },
   {
    "q": "Was signalisiert das Ladder-Top-Muster?",
    "o": [
     "Eine bärische Umkehr, die erschöpfte Kaufkraft zeigt",
     "Bullische Fortsetzung bei wachsender Kaufkraft",
     "Bullische Fortsetzung",
     "Bullische Fortsetzung nach der vierten Kerze"
    ],
    "e": "Die kräftige Umkehr nach dem schrittweisen, stufigen Anstieg kann eine bärische Umkehr signalisieren, da die Kaufkraft erschöpft ist."
   },
   {
    "q": "Warum zählt auch beim Ladder Top die Größe der vierten Kerze?",
    "o": [
     "Weil nur die Größe der ersten drei Kerzen zählt",
     "Weil eine kleinere vierte Kerze ein stärkeres Signal ist",
     "Weil der letzte Balken stets der kleinste der fünf sein muss",
     "Je größer die nach unten drehende vierte Kerze, desto überzeugender das Signal"
    ],
    "e": "Je größer und kräftiger die abschließende, nach unten drehende vierte Kerze, desto überzeugender das Umkehrsignal."
   }
  ]
 },
 "467": {
  "t": "Der Chop-Zone-Indikator",
  "s": "Ein einfaches, farbcodiertes Maß, das hilft, Seitwärtsmärkte zu meiden",
  "cards": [
   {
    "t": "Was ist die Grundidee des Chop-Zone-Indikators?",
    "b": "<p>Er verbindet <strong style=\"color:#CC66FF\">ADX-ähnliche</strong> Trendstärkemessung mit einer einfachen, farbcodierten Darstellung, sodass ein Seitwärtsmarkt leicht zu erkennen ist.</p>"
   },
   {
    "t": "Warum ist er gerade zum Meiden von „Chop“ nützlich?",
    "b": "<p>Der früher gelernte <strong style=\"color:#CC66FF\">unruhige Seitwärtsmarkt</strong> (Chop) ist für die meisten Trendfolgestrategien eine Herausforderung — dieser Indikator warnt gezielt davor.</p>"
   },
   {
    "t": "Welche Farbcodierung nutzt er typischerweise?",
    "b": "<p>Typischerweise <strong style=\"color:#CC66FF\">Rot/Orange</strong> für einen Seitwärtsmarkt und Grün/Blau für einen starken Trend, was den Zustand optisch klar macht.</p>"
   },
   {
    "t": "Wofür nutzt man ihn praktisch?",
    "b": "<p>Er hilft zu entscheiden, <strong style=\"color:#CC66FF\">wann sich eine Trendfolge</strong>-Strategie lohnt und wann ein Mean-Reversion- oder Abwarte-Ansatz besser ist.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Grundidee des Chop-Zone-Indikators?",
    "o": [
     "Er verbindet Trendstärkemessung mit Farbcodierung, sodass Seitwärtsmärkte erkennbar werden",
     "Er markiert Volumenspitzen mit Farben",
     "Er hebt Volumensprünge im Chart farbig hervor",
     "Er färbt das Tagesvolumen ein, unabhängig vom Trend"
    ],
    "e": "Chop Zone verbindet ADX-ähnliche Trendstärkemessung mit einfacher Farbcodierung, sodass ein Seitwärtsmarkt leicht zu erkennen ist."
   },
   {
    "q": "Warum ist Chop Zone zum Meiden von „Chop“ nützlich?",
    "o": [
     "Weil sich der ADX nie zum Erkennen eines Seitwärtsmarkts anwenden lässt",
     "Weil Chop Zone stets dem echten Marktzustand widerspricht",
     "Ein unruhiger Seitwärtsmarkt fordert die meisten Trendfolgestrategien heraus, und er warnt davor",
     "Ist er nicht; ein Seitwärtsmarkt fordert keine Strategie je heraus"
    ],
    "e": "Der früher gelernte unruhige Seitwärtsmarkt fordert die meisten Trendfolgestrategien heraus, und dieser Indikator warnt gezielt davor."
   },
   {
    "q": "Welche Farbcodierung nutzt Chop Zone typischerweise?",
    "o": [
     "Nur eine Schwarz-Weiß-Skala, nie eine andere Farbe",
     "Stets Grautöne, alle anderen Farben ignorierend",
     "Nur Gold, nie einen anderen Farbton",
     "Rot/Orange für einen Seitwärtsmarkt, Grün/Blau für einen starken Trend"
    ],
    "e": "Typischerweise Rot/Orange für einen Seitwärtsmarkt und Grün/Blau für einen starken Trend, was den Zustand optisch klar macht."
   },
   {
    "q": "Wofür lässt sich Chop Zone praktisch nutzen?",
    "o": [
     "Zur Prognose, wann das Tagesvolumen seinen Höhepunkt erreicht",
     "Als Entscheidungshilfe, wann Trendfolge- und wann Mean-Reversion-Strategie",
     "Zur Ermittlung des genauen Ausführungskurses eines Einstiegs",
     "Zum Setzen des genauen Stop-Loss-Niveaus"
    ],
    "e": "Er hilft zu entscheiden, wann sich eine Trendfolgestrategie lohnt und wann ein Mean-Reversion- oder Abwarte-Ansatz besser ist."
   }
  ]
 },
 "470": {
  "t": "Das Breakaway-Muster",
  "s": "Ein Fünf-Kerzen-Fortsetzungsmuster, das mit einer Lücke beginnt",
  "cards": [
   {
    "t": "Was kennzeichnet das Breakaway-Muster?",
    "b": "<p>Eine lange <strong style=\"color:#CC66FF\">Kerze</strong>, dann eine <strong style=\"color:#CC66FF\">Lücke</strong> mit folgenden kleineren Kerzen und schließlich eine kräftige Kerze, die die Lücke „füllt“ und dabei die ursprüngliche Richtung fortsetzt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"41.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"19.2\" width=\"16\" height=\"18.1\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"41.0\" x2=\"134.0\" y2=\"70.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"44.6\" width=\"16\" height=\"21.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"48.2\" x2=\"166.0\" y2=\"80.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"55.5\" width=\"16\" height=\"21.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"84.5\" x2=\"198.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"99.0\" width=\"16\" height=\"21.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Vereinfachte Darstellung: Start mit Lücke, dann fortgesetzter Rückgang</p>"
   },
   {
    "t": "Warum ist es ein Fünf-Kerzen-Muster?",
    "b": "<p>Das klassische Breakaway verlangt <strong style=\"color:#CC66FF\">fünf Kerzen</strong> — eines der längeren, komplexeren klassischen Muster.</p>"
   },
   {
    "t": "Was signalisiert das Breakaway-Muster?",
    "b": "<p>Trotz seines Namens (der ein „Ausbrechen“ nahelegt) ist es eigentlich ein <strong style=\"color:#CC66FF\">Fortsetzungsmuster</strong> — es bestätigt, dass der ursprüngliche Trend weiterläuft.</p>"
   },
   {
    "t": "Warum ist es in der echten Marktpraxis selten?",
    "b": "<p>Die genaue Fünf-Kerzen-<strong style=\"color:#CC66FF\">Bedingungskette</strong> ist selten perfekt erfüllt — wie bei anderen komplexen, mehrkerzigen klassischen Mustern.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Breakaway-Muster?",
    "o": [
     "Eine lange Kerze, eine Lücke, kleinere Kerzen, dann eine fortsetzende Kerze, die die Lücke füllt",
     "Eine einsame Kerze für sich",
     "Eine einzelne lange Kerze ohne Lücke",
     "Zwei identische Kerzen ohne Lücke"
    ],
    "e": "Das Breakaway ist eine lange Kerze, eine Lücke, kleinere Kerzen, dann eine kräftige Kerze, die die Lücke füllt und die Richtung fortsetzt."
   },
   {
    "q": "Aus wie vielen Kerzen besteht das klassische Breakaway-Muster?",
    "o": [
     "Aus acht Kerzen, weit mehr als das tatsächliche Muster",
     "Nur aus drei, weniger als die echte, klassische Definition",
     "Nur aus zwei, im Widerspruch zur Beschreibung eines komplexen Musters",
     "Aus fünf Kerzen"
    ],
    "e": "Das klassische Breakaway verlangt fünf Kerzen — eines der längeren, komplexeren klassischen Muster."
   },
   {
    "q": "Was signalisiert das Breakaway-Muster eigentlich?",
    "o": [
     "Eine Trendumkehr, wie die wörtliche Bedeutung von „Ausbrechen“ nahelegt",
     "Eine sofortige Trendumkehr",
     "Eine sofortige, scharfe Wende",
     "Ein Fortsetzungsmuster, das bestätigt, dass der ursprüngliche Trend weiterläuft"
    ],
    "e": "Trotz seines Namens, der ein „Ausbrechen“ nahelegt, ist es eigentlich ein Fortsetzungsmuster, das den ursprünglichen Trend bestätigt."
   },
   {
    "q": "Warum ist das Breakaway-Muster in der echten Marktpraxis selten?",
    "o": [
     "Weil das Breakaway nur theoretisch ist und praktisch nie genutzt wird",
     "Weil es sich nur im Wochenchart zeichnen lässt",
     "Seine genaue Fünf-Kerzen-Bedingungskette ist selten perfekt erfüllt",
     "Weil es nur bei Kryptowährungen vorkommt"
    ],
    "e": "Die genaue Fünf-Kerzen-Bedingungskette ist selten perfekt erfüllt, wie bei anderen komplexen, mehrkerzigen klassischen Mustern."
   }
  ]
 },
 "473": {
  "t": "Historische Volatilität vs. ATR",
  "s": "Zwei ähnliche Begriffe mit unterschiedlicher Berechnungsmethode",
  "cards": [
   {
    "t": "Was ist historische Volatilität?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">historische Volatilität</strong> misst die Standardabweichung der Renditen über einen bestimmten Zeitraum, statistisch berechnet.</p>"
   },
   {
    "t": "Worin unterscheidet sie sich von der früher gelernten ATR?",
    "b": "<p>Die ATR misst die <strong style=\"color:#CC66FF\">Tagesspanne</strong> (Hoch–Tief), die historische Volatilität die <strong style=\"color:#CC66FF\">Standardabweichung schlusskursbasierter Renditen</strong> — ein anderer mathematischer Ansatz.</p>"
   },
   {
    "t": "Was eignet sich besser zur Optionsbewertung?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">historische Volatilität</strong> (und die implizite Volatilität) ist das Standardwerkzeug der Optionsbewertung, nicht die ATR.</p>"
   },
   {
    "t": "Was eignet sich besser zur Bemessung täglicher Stop-Losses?",
    "b": "<p>Die <strong style=\"color:#CC66FF\">ATR</strong> ist für Daytrading-Stop-Losses und Positionsgrößen praktischer und verbreiteter, dank ihrer einfacheren Deutung.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist historische Volatilität?",
    "o": [
     "Die Standardabweichung der Renditen über einen Zeitraum, statistisch berechnet",
     "Ein Maß der täglichen Kursspanne, des Abstands zwischen Hoch und Tief",
     "Aus Optionspreisen abgeleitete, vorausschauende Schwankung",
     "Aus Optionsprämien abgeleitete erwartete künftige Ausschläge"
    ],
    "e": "Die historische Volatilität misst die Standardabweichung der Renditen über einen bestimmten Zeitraum, statistisch berechnet."
   },
   {
    "q": "Worin unterscheidet sich die historische Volatilität von der früher gelernten ATR?",
    "o": [
     "Die ATR misst die Tagesspanne; die historische Volatilität die Abweichung schlusskursbasierter Renditen",
     "Die historische Volatilität liefert stets dasselbe Ergebnis wie die ATR",
     "Die ATR misst entgegen ihrem Namen nie ein Volatilitätsmerkmal",
     "Beide messen die tägliche Kursspanne auf dieselbe Weise"
    ],
    "e": "Die ATR misst die Tagesspanne (Hoch–Tief), die historische Volatilität die Standardabweichung schlusskursbasierter Renditen — ein anderer Ansatz."
   },
   {
    "q": "Was eignet sich besser zur Optionsbewertung?",
    "o": [
     "Beide sind in jedem Fall gleich ungeeignet zur Optionsbewertung",
     "Nur die ATR; kein anderes Maß wird je zur Optionsbewertung genutzt",
     "Die historische Volatilität (und die implizite) ist das Standardwerkzeug der Optionsbewertung",
     "Keines; die Optionsbewertung nutzt andere, völlig fremde Maße"
    ],
    "e": "Die historische Volatilität (und die implizite Volatilität) ist das Standardwerkzeug der Optionsbewertung, nicht die ATR."
   },
   {
    "q": "Was eignet sich besser zur Bemessung täglicher Stop-Losses?",
    "o": [
     "Die historische Volatilität, die im Daytrading weit verbreiteter ist als die ATR",
     "Die ATR, die für Daytrading-Stop-Losses praktischer und verbreiteter ist",
     "Beide sind in jedem Fall gleich ungeeignet zur Bemessung von Stop-Losses",
     "Keines; Volatilitätsmaße werden nie zur Bemessung von Stop-Losses genutzt"
    ],
    "e": "Die ATR ist für Daytrading-Stop-Losses und Positionsgrößen praktischer und verbreiteter, dank ihrer einfacheren Deutung."
   }
  ]
 },
 "477": {
  "t": "Elders Autoenvelope",
  "s": "Sich selbst skalierende Hüllkurvenbänder, die sich der Volatilität anpassen",
  "cards": [
   {
    "t": "Was ist die Kernidee des Autoenvelope?",
    "b": "<p>Eine weiterentwickelte Version des früher gelernten <strong style=\"color:#CC66FF\">Envelope-Kanals</strong> — die Bandbreite passt sich automatisch der historischen Schwankung des Kurses an.</p>"
   },
   {
    "t": "Worin unterscheidet er sich vom einfachen Envelope-Kanal?",
    "b": "<p>Der einfache Envelope nutzt einen <strong style=\"color:#CC66FF\">festen Prozentsatz</strong>, während der Autoenvelope das Band algorithmisch so skaliert, dass der Kurs es nur in einem kleinen Teil der Zeit überschreitet.</p>"
   },
   {
    "t": "Warum ist er bei volatilen Marktbedingungen besser?",
    "b": "<p>Weil er sich der Marktvolatilität <strong style=\"color:#CC66FF\">anpasst</strong>, veraltet der Autoenvelope nach einem plötzlichen Volatilitätswechsel weniger schnell als ein fester Envelope.</p>"
   },
   {
    "t": "Warum ist auch er keine perfekte Lösung?",
    "b": "<p>Auch <strong style=\"color:#CC66FF\">Anpassung</strong> braucht Zeit — nach einer plötzlichen, extremen Volatilitätsänderung reagiert selbst er nur allmählich, nicht sofort.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Kernidee des Autoenvelope?",
    "o": [
     "Genau dasselbe wie der einfache Envelope-Kanal, ganz ohne Unterschied",
     "Die Bandbreite passt sich automatisch der historischen Schwankung des Kurses an",
     "Die Bandbreite ist ein fester, voreingestellter Prozentsatz",
     "Eine feste, voreingestellte prozentuale Bandbreite"
    ],
    "e": "Der Autoenvelope ist eine weiterentwickelte Version des Envelope-Kanals, bei der sich die Bandbreite automatisch der historischen Kursschwankung anpasst."
   },
   {
    "q": "Worin unterscheidet sich der Autoenvelope vom einfachen Envelope-Kanal?",
    "o": [
     "Der einfache Envelope passt sich überhaupt keiner Marktbedingung an",
     "Der Autoenvelope nutzt einen festen Prozentsatz, der einfache Envelope ein dynamisches Band",
     "Der Autoenvelope nutzt stets ein festes, unveränderliches Band wie der einfache Envelope",
     "Der einfache Envelope nutzt einen festen Prozentsatz, der Autoenvelope skaliert das Band algorithmisch"
    ],
    "e": "Der einfache Envelope nutzt einen festen Prozentsatz, während der Autoenvelope das Band algorithmisch skaliert, sodass der Kurs es nur selten überschreitet."
   },
   {
    "q": "Warum ist der Autoenvelope bei volatilen Marktbedingungen besser?",
    "o": [
     "Er passt sich der Volatilität an und veraltet daher nach einem plötzlichen Volatilitätswechsel weniger schnell",
     "Weil sich der Autoenvelope entgegen seinem Namen nie der Volatilität anpasst",
     "Weil sich der feste Envelope stets schneller anpasst als der Autoenvelope",
     "Ist er nicht; er ist in jedem Fall stets genau so wirksam wie der einfache Envelope"
    ],
    "e": "Weil er sich der Marktvolatilität anpasst, veraltet der Autoenvelope nach einem plötzlichen Volatilitätswechsel weniger schnell als ein fester Envelope."
   },
   {
    "q": "Warum ist auch der Autoenvelope keine perfekte Lösung?",
    "o": [
     "Er ist perfekt; er passt sich dem Markt stets sofort und fehlerlos an",
     "Weil sich der Autoenvelope in keiner Weise der Marktvolatilität anpasst",
     "Auch Anpassung braucht Zeit; nach plötzlichem, extremem Volatilitätswechsel reagiert er nicht sofort",
     "Weil der Autoenvelope stets schlechtere Ergebnisse liefert als der einfache Envelope"
    ],
    "e": "Auch Anpassung braucht Zeit; nach einem plötzlichen, extremen Volatilitätswechsel reagiert selbst er nur allmählich."
   }
  ]
 },
 "478": {
  "t": "Das Upside-Tasuki-Gap-Muster",
  "s": "Eine dritte Kerze, die in der Lücke schließt, ohne sie zu füllen",
  "cards": [
   {
    "t": "Was kennzeichnet das Upside-Tasuki-Gap-Muster?",
    "b": "<p>Nach einer steigenden <strong style=\"color:#CC66FF\">Lücke</strong> zwei grüne Kerzen, dann eine rote Kerze, die <strong style=\"color:#CC66FF\">innerhalb der Lücke</strong> schließt, sie aber nicht vollständig füllt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"60.8\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"66.9\" width=\"16\" height=\"54.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"79.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"18.1\" width=\"16\" height=\"54.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"24.2\" x2=\"182.0\" y2=\"60.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"30.3\" width=\"16\" height=\"24.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Upside Tasuki Gap: Lücke, dann grüne Kerzen, dann ein teilweiser Rücksetzer</p>"
   },
   {
    "t": "Warum zählt, dass die Lücke nicht vollständig gefüllt wird?",
    "b": "<p>Erreicht die rote Kerze den unteren Rand der Lücke <strong style=\"color:#CC66FF\">nicht</strong>, zeigt das, dass die zugrunde liegende bullische Stärke noch vorhanden ist.</p>"
   },
   {
    "t": "Was signalisiert das Tasuki Gap?",
    "b": "<p>Es ist ein Lücken-Fortsetzungs<strong style=\"color:#CC66FF\">muster</strong> — es bestätigt, dass der ursprüngliche Trend weiterläuft; die dritte Kerze ist nur ein vorübergehender Rücksetzer.</p>"
   },
   {
    "t": "Warum ist der Unterschied zu einer vollständig gefüllten Lücke wichtig?",
    "b": "<p>Würde die Lücke <strong style=\"color:#CC66FF\">vollständig gefüllt</strong>, stellte das die Gültigkeit des Trends infrage — ein teilweiser Rücksetzer hält das bullische Signal intakt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Upside-Tasuki-Gap-Muster?",
    "o": [
     "Drei rote Kerzen nach einer fallenden Lücke, im Widerspruch zum bullischen Namen",
     "Eine rote Kerze nach einer steigenden Lücke, die die Lücke füllt",
     "Nach einer steigenden Lücke zwei grüne Kerzen, dann eine rote, die in der Lücke schließt, ohne sie zu füllen",
     "Drei rote Kerzen nach einer fallenden Lücke"
    ],
    "e": "Das Upside Tasuki Gap besteht aus zwei grünen Kerzen nach einer steigenden Lücke, gefolgt von einer roten, die in der Lücke schließt, sie aber nicht ganz füllt."
   },
   {
    "q": "Warum zählt beim Tasuki-Gap-Muster, dass die Lücke nicht vollständig gefüllt wird?",
    "o": [
     "Es ist egal; das Füllen der Lücke beeinflusst die Bedeutung des Musters nie",
     "Erreicht die rote Kerze den unteren Lückenrand nicht, zeigt das, dass bullische Stärke noch da ist",
     "Weil das Tasuki-Gap-Muster nichts mit dem Begriff der Lücke zu tun hat",
     "Weil vollständiges Füllen der Lücke stets ein stärkeres bullisches Signal gäbe"
    ],
    "e": "Erreicht die rote Kerze den unteren Lückenrand nicht, zeigt das, dass die zugrunde liegende bullische Stärke noch vorhanden ist."
   },
   {
    "q": "Was signalisiert das Tasuki-Gap-Muster?",
    "o": [
     "Das Füllen der Lücke und eine Trendumkehr",
     "Eine Trendumkehr, die den sofortigen Beginn einer bärischen Bewegung signalisiert",
     "Ein Lücken-Fortsetzungsmuster, das bestätigt, dass der ursprüngliche Trend weiterläuft",
     "Das Ende des Aufwärtstrends und eine Umkehr"
    ],
    "e": "Das Tasuki Gap ist ein Fortsetzungsmuster, das den ursprünglichen Trend bestätigt; die dritte Kerze ist nur ein vorübergehender Rücksetzer."
   },
   {
    "q": "Warum ist der Unterschied zu einer vollständig gefüllten Lücke wichtig?",
    "o": [
     "Weil vollständiges Füllen stets ein stärkeres, klareres bullisches Signal gibt",
     "Weil das Tasuki-Gap-Muster nichts damit zu tun hat, wie viel der Lücke gefüllt wird",
     "Ist er nicht; es ist egal, ob die Lücke ganz gefüllt wird oder nicht",
     "Eine vollständig gefüllte Lücke stellte die Gültigkeit des Trends infrage; der teilweise Rücksetzer hält das bullische Signal"
    ],
    "e": "Würde die Lücke vollständig gefüllt, stellte das die Gültigkeit des Trends infrage; der teilweise Rücksetzer hält das bullische Signal intakt."
   }
  ]
 },
 "481": {
  "t": "Center of Gravity Oscillator",
  "s": "John Ehlers’ verzögerungsarmer Oszillator",
  "cards": [
   {
    "t": "Was ist die Idee hinter dem Center of Gravity Oscillator?",
    "b": "<p>John Ehlers entwarf einen <strong style=\"color:#CC66FF\">verzögerungsarmen</strong> Oszillator, der den „Schwerpunkt“ (gewichteten Mittelpunkt) der Kurse über einen bestimmten Zeitraum berechnet.</p>"
   },
   {
    "t": "Warum zählt geringe Verzögerung?",
    "b": "<p>Die meisten traditionellen Indikatoren reagieren mit <strong style=\"color:#CC66FF\">deutlicher Verzögerung</strong> — geringe Verzögerung kann schnellere, zeitnähere Signale liefern.</p>"
   },
   {
    "t": "Wie erreicht er geringe Verzögerung?",
    "b": "<p>Die Art, wie der <strong style=\"color:#CC66FF\">gewichtete Mittelpunkt</strong> mathematisch berechnet wird, erzeugt weniger Verzögerung als traditionelle gleitende Durchschnitte.</p>"
   },
   {
    "t": "Warum lohnt es sich, Ehlers’ Arbeit in der technischen Analyse zu kennen?",
    "b": "<p>John Ehlers brachte viele <strong style=\"color:#CC66FF\">Signalverarbeitungstechniken</strong> aus dem Ingenieurwesen in die Analyse der Finanzmärkte.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Idee hinter dem Center of Gravity Oscillator?",
    "o": [
     "Ein einfacher Durchschnitt der Kurse mit hoher Verzögerung",
     "Ein einfacher, langsamer gleitender Durchschnitt der Kurse",
     "Er berechnet den „Schwerpunkt“ (gewichteten Mittelpunkt) der Kurse eines Zeitraums, mit geringer Verzögerung",
     "Ein einfaches arithmetisches Mittel der Kurse mit starker Verzögerung"
    ],
    "e": "John Ehlers entwarf einen verzögerungsarmen Oszillator, der den „Schwerpunkt“ (gewichteten Mittelpunkt) der Kurse eines Zeitraums berechnet."
   },
   {
    "q": "Warum zählt bei einem Indikator geringe Verzögerung?",
    "o": [
     "Weil hohe Verzögerung stets genauer ist als geringe",
     "Weil Verzögerung die praktische Nützlichkeit eines Indikators nie beeinflusst",
     "Die meisten traditionellen Indikatoren reagieren deutlich verzögert; geringe Verzögerung kann schnellere Signale liefern",
     "Es ist egal; jeder Indikator ist unabhängig von der Verzögerung gleich nützlich"
    ],
    "e": "Die meisten traditionellen Indikatoren reagieren mit deutlicher Verzögerung; geringe Verzögerung kann schnellere, zeitnähere Signale liefern."
   },
   {
    "q": "Wie erreicht der Center of Gravity Oscillator geringe Verzögerung?",
    "o": [
     "Seine Berechnung des gewichteten Mittelpunkts erzeugt mathematisch weniger Verzögerung als traditionelle Durchschnitte",
     "Weil traditionelle gleitende Durchschnitte stets schneller sind als jede gewichtete Berechnung",
     "Weil der Indikator nie eine mathematische Berechnung nutzt",
     "Gar nicht; er reagiert stets so langsam wie jeder andere Indikator"
    ],
    "e": "Die Berechnung des gewichteten Mittelpunkts erzeugt mathematisch weniger Verzögerung als traditionelle gleitende Durchschnitte."
   },
   {
    "q": "Warum lohnt es sich, John Ehlers’ Arbeit in der technischen Analyse zu kennen?",
    "o": [
     "Lohnt sich nicht; Ehlers schuf nie einen für die Finanzanalyse relevanten Indikator",
     "Weil sich Ehlers nur mit der Berechnung von Brokerprovisionen befasste",
     "Weil Ehlers’ Arbeit rein theoretisch blieb, ohne praktische Anwendung",
     "Er brachte viele Signalverarbeitungstechniken aus dem Ingenieurwesen in die Finanzmarktanalyse"
    ],
    "e": "John Ehlers brachte viele Signalverarbeitungstechniken aus dem Ingenieurwesen in die Analyse der Finanzmärkte."
   }
  ]
 },
 "484": {
  "t": "Das Downside-Tasuki-Gap-Muster",
  "s": "Das bärische Spiegelbild des Upside Tasuki Gap",
  "cards": [
   {
    "t": "Was ist das Downside-Tasuki-Gap-Muster?",
    "b": "<p>Das Spiegelbild des früher gelernten <strong style=\"color:#CC66FF\">Upside Tasuki Gap</strong>: nach einer fallenden Lücke zwei rote Kerzen, dann eine grüne Kerze, die innerhalb der Lücke schließt.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"70.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"26.5\" width=\"16\" height=\"36.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"70.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"77.2\" width=\"16\" height=\"43.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"91.8\" x2=\"182.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"99.0\" width=\"16\" height=\"21.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Downside Tasuki Gap: fallende Lücke, dann ein teilweiser Rücksetzer</p>"
   },
   {
    "t": "Was signalisiert das Downside Tasuki Gap?",
    "b": "<p>Wie die Aufwärtsversion ist es ein <strong style=\"color:#CC66FF\">Fortsetzungsmuster</strong> — es bestätigt, dass der ursprüngliche Abwärtstrend weiterläuft.</p>"
   },
   {
    "t": "Warum zählt auch hier, dass die Lücke nicht vollständig gefüllt wird?",
    "b": "<p>Erreicht die grüne Kerze den oberen Rand der Lücke <strong style=\"color:#CC66FF\">nicht</strong>, zeigt das, dass die zugrunde liegende bärische Stärke noch vorhanden ist.</p>"
   },
   {
    "t": "Warum diese Musterpaare symmetrisch lernen?",
    "b": "<p>Wer die <strong style=\"color:#CC66FF\">bullische und bärische Version</strong> als Spiegelbilder versteht, erkennt Muster in beiden Trendrichtungen schneller.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist das Downside-Tasuki-Gap-Muster?",
    "o": [
     "Nach einer fallenden Lücke zwei rote Kerzen, dann eine grüne, die in der Lücke schließt",
     "Nach einer fallenden Lücke eine grüne Kerze, die die Lücke vollständig füllt",
     "Zwei grüne Kerzen nach einer steigenden Lücke, im Widerspruch zum bärischen Namen",
     "Zwei grüne Kerzen nach einer steigenden Lücke"
    ],
    "e": "Das Downside Tasuki Gap spiegelt das Upside Tasuki Gap: nach einer fallenden Lücke zwei rote Kerzen, dann eine grüne, die in der Lücke schließt."
   },
   {
    "q": "Was signalisiert das Downside-Tasuki-Gap-Muster?",
    "o": [
     "Das Ende des Rückgangs und eine sofortige bullische Wende",
     "Eine Trendumkehr, die den sofortigen Beginn einer bullischen Bewegung signalisiert",
     "Das Ende des Abwärtstrends und eine bullische Umkehr",
     "Ein Fortsetzungsmuster, das bestätigt, dass der ursprüngliche Abwärtstrend weiterläuft"
    ],
    "e": "Wie die Aufwärtsversion ist es ein Fortsetzungsmuster, das den ursprünglichen Abwärtstrend bestätigt."
   },
   {
    "q": "Warum zählt beim Downside Tasuki Gap, dass die Lücke nicht vollständig gefüllt wird?",
    "o": [
     "Erreicht die grüne Kerze den oberen Lückenrand nicht, zeigt das, dass bärische Stärke noch da ist",
     "Weil das Downside Tasuki Gap nichts mit dem Begriff der Lücke zu tun hat",
     "Weil vollständiges Füllen die Trendfortsetzung verstärkt",
     "Weil vollständiges Füllen der Lücke stets ein stärkeres bärisches Signal gäbe"
    ],
    "e": "Erreicht die grüne Kerze den oberen Lückenrand nicht, zeigt das, dass die zugrunde liegende bärische Stärke noch vorhanden ist."
   },
   {
    "q": "Warum bullische und bärische Musterpaare symmetrisch lernen?",
    "o": [
     "Wer sie als Spiegelbilder versteht, erkennt Muster in beiden Trendrichtungen schneller",
     "Ist nicht wichtig; eine Version zu kennen reicht, die andere ist unnötig",
     "Weil bullische und bärische Muster nie in irgendeiner Weise zusammenhängen",
     "Weil symmetrisches Lernen die Mustererkennung stets verlangsamt"
    ],
    "e": "Wer bullische und bärische Versionen als Spiegelbilder versteht, erkennt Muster in beiden Trendrichtungen schneller."
   }
  ]
 },
 "486": {
  "t": "Verkürzte Daytrading-Variante der Coppock-Kurve",
  "s": "Wie sich ein langfristiger Indikator auf kürzeren Zeitrahmen anwenden lässt",
  "cards": [
   {
    "t": "Was war die ursprüngliche Einschränkung der früher gelernten Coppock-Kurve?",
    "b": "<p>Die ursprüngliche Coppock-Kurve wurde für den <strong style=\"color:#CC66FF\">Monatszeitrahmen</strong> entworfen, was für den Intraday-Handel zu langsam ist.</p>"
   },
   {
    "t": "Wie wenden manche Trader sie auf kürzere Zeitrahmen an?",
    "b": "<p>Manche Trader <strong style=\"color:#CC66FF\">verkürzen die Perioden</strong> und wenden sie auf Stunden- oder Intraday-Charts an, in der Hoffnung auf schnellere Signale.</p>"
   },
   {
    "t": "Warum ist dieser Ansatz riskant?",
    "b": "<p>Die ursprüngliche Coppock wurde <strong style=\"color:#CC66FF\">gezielt</strong> auf langfristige Parameter kalibriert — sie einfach zu verkürzen garantiert nicht, dass sie ebenso gut funktioniert.</p>"
   },
   {
    "t": "Was ist die praktische Lehre?",
    "b": "<p>Bevor du einen <strong style=\"color:#CC66FF\">für die lange Frist entworfenen</strong> Indikator auf einen kürzeren Zeitrahmen anwendest, teste ihn stets an eigenen Daten; geh nicht davon aus, dass er sich automatisch überträgt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was war die ursprüngliche Einschränkung der früher gelernten Coppock-Kurve?",
    "o": [
     "Sie wurde für den Monatszeitrahmen entworfen, was für den Intraday-Handel zu langsam ist",
     "Sie hatte nie eine Einschränkung und funktionierte auf jedem Zeitrahmen gleich gut",
     "Sie ließ sich nur für Aktienindizes berechnen",
     "Sie war zu schnell und funktionierte daher nur auf Minutencharts"
    ],
    "e": "Die ursprüngliche Coppock-Kurve wurde für den Monatszeitrahmen entworfen, was für den Intraday-Handel zu langsam ist."
   },
   {
    "q": "Wie wenden manche Trader die Coppock-Kurve auf kürzere Zeitrahmen an?",
    "o": [
     "Stets mit denselben Monatsparametern, ganz ohne Änderung",
     "Durch Verkürzen der Perioden für Stunden- oder Intraday-Charts, in der Hoffnung auf schnellere Signale",
     "Sie nutzen sie nur zur Berechnung von Brokerprovisionen, für nichts anderes",
     "Sie wenden sie nie auf andere Zeitrahmen an; sie wird nur im Monatschart genutzt"
    ],
    "e": "Manche Trader verkürzen die Perioden und wenden sie auf Stunden- oder Intraday-Charts an, in der Hoffnung auf schnellere Signale."
   },
   {
    "q": "Warum ist das Übertragen der Coppock-Kurve auf einen kürzeren Zeitrahmen riskant?",
    "o": [
     "Weil sich die Coppock-Kurve nie auf einen anderen Zeitrahmen als den Monat anwenden lässt",
     "Weil ein kürzerer Zeitrahmen die Genauigkeit des Indikators stets automatisch verbessert",
     "Ist es nicht; sie funktioniert auf jedem Zeitrahmen ausnahmslos gleich gut",
     "Das Original wurde auf langfristige Parameter kalibriert; Verkürzen garantiert keine ähnliche Wirksamkeit"
    ],
    "e": "Die ursprüngliche Coppock wurde gezielt auf langfristige Parameter kalibriert; einfaches Verkürzen garantiert nicht, dass sie ebenso gut funktioniert."
   },
   {
    "q": "Was ist die praktische Lehre aus dem Übertragen der Coppock-Kurve auf einen anderen Zeitrahmen?",
    "o": [
     "Nie mit anderen Zeitrahmen experimentieren; nur die Originalparameter sind erlaubt",
     "Man kann stets annehmen, dass ein langfristiger Indikator automatisch auch kurzfristig gut funktioniert",
     "Testen ist nie nötig; Faustregeln reichen",
     "Stets an eigenen Daten testen; nicht annehmen, dass er sich automatisch überträgt"
    ],
    "e": "Bevor man einen langfristigen Indikator auf einen kürzeren Zeitrahmen anwendet, stets an eigenen Daten testen und nicht annehmen, dass er sich automatisch überträgt."
   }
  ]
 },
 "490": {
  "t": "Schaff Trend Cycle",
  "s": "Eine Mischung aus MACD und Stochastik für schnellere Signale",
  "cards": [
   {
    "t": "Was ist die Idee hinter dem Schaff Trend Cycle?",
    "b": "<p>Doug Schaff entwickelte eine <strong style=\"color:#CC66FF\">Stochastik-artige Berechnung, angewandt auf den früher gelernten MACD</strong>, die schnellere, weniger nachlaufende Signale verspricht.</p>"
   },
   {
    "t": "Warum verspricht er schnellere Signale als ein einfacher MACD?",
    "b": "<p>Die Stochastik-artige <strong style=\"color:#CC66FF\">Neuskalierung</strong> macht den Indikator empfindlicher für kurzfristige Momentumänderungen.</p>"
   },
   {
    "t": "In welchem Bereich bewegt sich der Schaff Trend Cycle?",
    "b": "<p>Wie der <strong style=\"color:#CC66FF\">Stochastik</strong> bewegt er sich auf einer Skala von 0–100 mit Überkauft-/Überverkauft-Zonen.</p>"
   },
   {
    "t": "Warum zählt auch hier das Risiko von Fehlsignalen?",
    "b": "<p>Der <strong style=\"color:#CC66FF\">Preis</strong> schnellerer Reaktion sind oft mehr Fehlsignale, besonders in volatilen oder seitwärts laufenden Märkten — das früher gelernte Abwägungsprinzip gilt auch hier.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Idee hinter dem Schaff Trend Cycle?",
    "o": [
     "Eine Stochastik-artige Berechnung, angewandt auf den MACD, für schnellere Signale",
     "Das Produkt aus RSI und Volumen",
     "Eine einfache, geglättete Version des RSI",
     "Das einfache Produkt aus RSI und Volumen"
    ],
    "e": "Doug Schaff entwickelte eine Stochastik-artige Berechnung, angewandt auf den MACD, die schnellere, weniger nachlaufende Signale verspricht."
   },
   {
    "q": "Warum verspricht der Schaff Trend Cycle schnellere Signale als ein einfacher MACD?",
    "o": [
     "Weil der MACD stets schneller ist als jeder Stochastik-basierte Indikator",
     "Er ist nicht schneller; er reagiert stets langsamer als der traditionelle MACD",
     "Die Stochastik-artige Neuskalierung macht ihn empfindlicher für kurzfristige Momentumänderungen",
     "Weil der Schaff Trend Cycle nichts mit dem MACD zu tun hat; er ist völlig unabhängig"
    ],
    "e": "Die Stochastik-artige Neuskalierung macht den Indikator empfindlicher für kurzfristige Momentumänderungen."
   },
   {
    "q": "Auf welcher Skala bewegt sich der Schaff Trend Cycle?",
    "o": [
     "Zwischen −1 und +1, wie eine Korrelation",
     "Zwischen −1 und 0, nur negative Werte",
     "Zwischen 0 und 100, wie der Stochastik",
     "Zwischen −1 und +1, wie der BOP"
    ],
    "e": "Wie der Stochastik bewegt er sich auf einer Skala von 0–100 mit Überkauft-/Überverkauft-Zonen."
   },
   {
    "q": "Warum zählt auch beim Schaff Trend Cycle das Risiko von Fehlsignalen?",
    "o": [
     "Tut es nicht; dieser Indikator gibt unter keinen Marktbedingungen ein Fehlsignal",
     "Weil schnellere Indikatoren stets genauer sind als langsamere",
     "Weil das Fehlsignalrisiko nie mit der Signalgeschwindigkeit zusammenhängt",
     "Der Preis schnellerer Reaktion sind oft mehr Fehlsignale, besonders in volatilen oder Seitwärtsmärkten"
    ],
    "e": "Der Preis schnellerer Reaktion sind oft mehr Fehlsignale, besonders in volatilen oder Seitwärtsmärkten; das Abwägungsprinzip gilt auch hier."
   }
  ]
 },
 "492": {
  "t": "Upside Side-by-Side White Lines",
  "s": "Zwei ähnlich große, parallele grüne Kerzen nach einer Lücke",
  "cards": [
   {
    "t": "Was kennzeichnet das Upside-Side-by-Side-White-Lines-Muster?",
    "b": "<p>Nach einer steigenden <strong style=\"color:#CC66FF\">Lücke</strong> zwei ähnlich große, ungefähr <strong style=\"color:#CC66FF\">parallele grüne Kerzen</strong> — beide bestätigen die bullische Richtung.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"96.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"33.1\" width=\"16\" height=\"52.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"117.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"33.1\" width=\"16\" height=\"73.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"22.5\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"43.6\" width=\"16\" height=\"73.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Side-by-Side: zwei ähnlich große grüne Kerzen nebeneinander nach einer Lücke</p>"
   },
   {
    "t": "Warum zählt, dass die beiden Kerzen ähnlich groß sind?",
    "b": "<p>Ähnliche Größe und ähnlicher <strong style=\"color:#CC66FF\">Eröffnungskurs</strong> zeigen, dass der Kaufdruck nach der Lücke stabil und gleichbleibend blieb, statt nachzulassen.</p>"
   },
   {
    "t": "Was signalisiert dieses Muster?",
    "b": "<p>Es ist ein <strong style=\"color:#CC66FF\">Fortsetzungsmuster</strong> — es bestätigt, dass die Lücke echt ist und der bullische Trend weiterlaufen kann.</p>"
   },
   {
    "t": "Warum ist es an echten Märkten selten?",
    "b": "<p>Die Bedingung eines genauen, ähnlich großen <strong style=\"color:#CC66FF\">Kerzenpaars</strong> ist seltener perfekt erfüllt als bei einfacheren Mustern mit weniger Bedingungen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet das Upside-Side-by-Side-White-Lines-Muster?",
    "o": [
     "Zwei verschiedenfarbige Kerzen nach einer steigenden Lücke",
     "Zwei rote Kerzen nach einer fallenden Lücke, im Widerspruch zum bullischen Namen",
     "Zwei ähnlich große, parallele grüne Kerzen nach einer steigenden Lücke",
     "Zwei verschieden große rote Kerzen nach einer fallenden Lücke"
    ],
    "e": "Upside Side-by-Side White Lines besteht aus zwei ähnlich großen, ungefähr parallelen grünen Kerzen nach einer steigenden Lücke."
   },
   {
    "q": "Warum zählt bei diesem Muster, dass die beiden Kerzen ähnlich groß sind?",
    "o": [
     "Weil ähnliche Größe stets nachlassenden, nicht stabilen Kaufdruck signalisiert",
     "Es ist egal; die Kerzengröße beeinflusst die Bedeutung des Musters nie",
     "Weil nur die Größe einer Kerze relevant ist; die andere ist irrelevant",
     "Ähnliche Größe zeigt, dass der Kaufdruck nach der Lücke stabil und gleichbleibend blieb"
    ],
    "e": "Ähnliche Größe und ähnlicher Eröffnungskurs zeigen, dass der Kaufdruck nach der Lücke stabil und gleichbleibend blieb, statt nachzulassen."
   },
   {
    "q": "Was signalisiert das Upside-Side-by-Side-White-Lines-Muster?",
    "o": [
     "Ein Fortsetzungsmuster, das bestätigt, dass die Lücke echt ist und der Trend weiterlaufen kann",
     "Eine bevorstehende Umkehr nach unten",
     "Eine Umkehr in einen fallenden Trend, die sofort eine bärische Phase einleitet",
     "Dass die Lücke falsch ist und der Trend umkehrt"
    ],
    "e": "Es ist ein Fortsetzungsmuster, das bestätigt, dass die Lücke echt ist und der bullische Trend weiterlaufen kann."
   },
   {
    "q": "Warum ist dieses Muster an echten Märkten selten?",
    "o": [
     "Weil Kerzengrößen nie ähnlich sind",
     "Weil sich das Muster nur am Wochenende bilden kann",
     "Weil Lücken nie vorkommen",
     "Die Bedingung eines genauen, ähnlich großen Kerzenpaars ist seltener perfekt erfüllt"
    ],
    "e": "Die Bedingung eines genauen, ähnlich großen Kerzenpaars ist seltener perfekt erfüllt als bei einfacheren Mustern mit weniger Bedingungen."
   }
  ]
 },
 "495": {
  "t": "Der Volatility-Ratio-Indikator",
  "s": "Ein einfaches Verhältnis der aktuellen Spanne zu einer Referenzspanne",
  "cards": [
   {
    "t": "Was ist die Idee hinter der Volatility Ratio?",
    "b": "<p>Ein einfaches Maß, das die <strong style=\"color:#CC66FF\">Spanne der aktuellen Periode</strong> mit einer früheren Referenzspanne als Verhältnis vergleicht.</p>"
   },
   {
    "t": "Was bedeutet eine Volatility Ratio über 1?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">Wert über 1</strong> bedeutet, dass die aktuelle Volatilität höher ist als in der Referenzperiode.</p>"
   },
   {
    "t": "Inwiefern ist sie einfacher als die ATR?",
    "b": "<p>Die Volatility Ratio liefert ein <strong style=\"color:#CC66FF\">rohes, leicht lesbares</strong> Verhältnis, während die ATR ein geglätteter, absoluter Wert ist, der für Vergleiche weniger intuitiv ist.</p>"
   },
   {
    "t": "Wofür ist sie praktisch nützlich?",
    "b": "<p>Sie eignet sich für eine schnelle, <strong style=\"color:#CC66FF\">optische Prüfung</strong>, wie stark die aktuelle Marktbewegung vom „Normalen“ abweicht.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Idee hinter der Volatility Ratio?",
    "o": [
     "Die Änderung des täglichen Handelsvolumens",
     "Sie vergleicht die Spanne der aktuellen Periode mit einer früheren Referenzspanne, als Verhältnis",
     "Die einfache Differenz zwischen heutigem und gestrigem Schluss",
     "Die einfache Differenz zwischen dem heutigen und dem gestrigen Schlusskurs"
    ],
    "e": "Die Volatility Ratio ist ein einfaches Maß, das die Spanne der aktuellen Periode als Verhältnis mit einer früheren Referenzspanne vergleicht."
   },
   {
    "q": "Was bedeutet eine Volatility Ratio über 1?",
    "o": [
     "Dass die aktuelle Volatilität höher ist als in der Referenzperiode",
     "Dass die aktuelle Volatilität niedriger ist als die Referenz",
     "Nichts; ein Wert über 1 hat bei diesem Maß nie echte Bedeutung",
     "Dass die aktuelle Volatilität niedriger ist als in der Referenzperiode"
    ],
    "e": "Ein Wert über 1 bedeutet, dass die aktuelle Volatilität höher ist als in der Referenzperiode."
   },
   {
    "q": "Inwiefern ist die Volatility Ratio einfacher als die ATR?",
    "o": [
     "Sie liefert ein rohes, leicht lesbares Verhältnis, während die ATR ein geglätteter, absoluter Wert ist",
     "Die Volatility Ratio ist stets komplizierter als die ATR",
     "Sie ist glatter als die ATR und läuft daher stärker nach",
     "Die ATR ist einfacher, weil sie ein rohes Verhältnis liefert"
    ],
    "e": "Die Volatility Ratio liefert ein rohes, leicht lesbares Verhältnis, während die ATR ein geglätteter, absoluter Wert ist, der für Vergleiche weniger intuitiv ist."
   },
   {
    "q": "Wofür ist die Volatility Ratio praktisch nützlich?",
    "o": [
     "Um vorherzusagen, wohin der Trend in Monaten läuft",
     "Zur Berechnung des Kursziels",
     "Zur Vorhersage des Endes eines langfristigen Trends",
     "Für eine schnelle, optische Prüfung, wie stark die aktuelle Bewegung vom „Normalen“ abweicht"
    ],
    "e": "Sie eignet sich für eine schnelle, optische Prüfung, wie stark die aktuelle Marktbewegung vom „Normalen“ abweicht."
   }
  ]
 },
 "498": {
  "t": "Trend Exhaustion Index",
  "s": "Ein einfaches Maß, das Trendlänge und -tempo verbindet",
  "cards": [
   {
    "t": "Was ist die Idee hinter dem Trend Exhaustion Index?",
    "b": "<p>Ein einfaches Konzept, das <strong style=\"color:#CC66FF\">Dauer und Tempo eines Trends</strong> verbindet und signalisiert, wann einer Bewegung statistisch „die Puste ausgehen“ könnte.</p>"
   },
   {
    "t": "Warum die Länge eines Trends berücksichtigen?",
    "b": "<p>Ein <strong style=\"color:#CC66FF\">ungewöhnlich langer</strong> Trend nähert sich statistisch eher seinem Ende als eine frische, gerade erst begonnene Bewegung.</p>"
   },
   {
    "t": "Wie hängt das mit den früher gelernten Mustern Advance Block und Deliberation zusammen?",
    "b": "<p>Dasselbe Prinzip, nur <strong style=\"color:#CC66FF\">quantifiziert</strong> — die Kerzenmuster erfassen Erschöpfungszeichen optisch, dieser Index versucht sie zahlenmäßig zu erfassen.</p>"
   },
   {
    "t": "Warum ist er nur ein Hilfswerkzeug, kein eigenständiges Signal?",
    "b": "<p>Die Trendlänge allein <strong style=\"color:#CC66FF\">garantiert keine</strong> Umkehr — ein starker Trend kann lange weiterlaufen, daher nutzt man ihn am besten zusammen mit anderen Signalen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die Idee hinter dem Trend Exhaustion Index?",
    "o": [
     "Er zeigt die Trendrichtung und ignoriert die Dauer",
     "Er verbindet Dauer und Tempo eines Trends und signalisiert, wann einer Bewegung statistisch die Puste ausgehen könnte",
     "Er zeigt nur die Richtung des Trends, nicht seine Dauer",
     "Er markiert tägliche Volumenspitzen, unabhängig vom Trend"
    ],
    "e": "Der Trend Exhaustion Index verbindet Dauer und Tempo eines Trends und signalisiert, wann einer Bewegung statistisch „die Puste ausgehen“ könnte."
   },
   {
    "q": "Warum ist es wichtig, die Länge eines Trends zu berücksichtigen?",
    "o": [
     "Ist es nicht; die Länge eines Trends beeinflusst die Umkehrwahrscheinlichkeit nie",
     "Weil lange Trends stets schwächer sind als kurze, frische Bewegungen",
     "Ein ungewöhnlich langer Trend nähert sich statistisch eher seinem Ende",
     "Weil die Trendlänge nur für die Berechnung von Brokerprovisionen relevant ist"
    ],
    "e": "Ein ungewöhnlich langer Trend nähert sich statistisch eher seinem Ende als eine frische, gerade begonnene Bewegung."
   },
   {
    "q": "Wie hängt der Trend Exhaustion Index mit den früher gelernten Mustern Advance Block und Deliberation zusammen?",
    "o": [
     "Der Index misst das Gegenteil dieser Muster: Trendbeschleunigung",
     "Dasselbe Prinzip, quantifiziert: Die Kerzenmuster zeigen Erschöpfung optisch, dieser Index zahlenmäßig",
     "Der Trend Exhaustion Index widerspricht stets der Logik dieser Muster",
     "Advance Block und Deliberation hängen nie mit Trenderschöpfung zusammen"
    ],
    "e": "Dasselbe Prinzip, nur quantifiziert — die Kerzenmuster erfassen Erschöpfung optisch, dieser Index versucht sie zahlenmäßig zu erfassen."
   },
   {
    "q": "Warum ist der Trend Exhaustion Index nur ein Hilfswerkzeug, kein eigenständiges Signal?",
    "o": [
     "Weil er nur ein theoretisches Konzept ist, praktisch nie anwendbar",
     "Die Trendlänge allein garantiert keine Umkehr; ein starker Trend kann lange weiterlaufen",
     "Weil er für sich stets ein ausreichendes, perfektes Signal gibt und nichts sonst nötig ist",
     "Weil der Trend Exhaustion Index nie nützliche, praktische Information liefert"
    ],
    "e": "Die Trendlänge allein garantiert keine Umkehr; ein starker Trend kann lange weiterlaufen, daher zusammen mit anderen Signalen nutzen."
   }
  ]
 },
 "517": {
  "t": "Trendfolge- vs. Mean-Reversion-Strategien",
  "s": "Zwei gegensätzliche Philosophien — welche funktioniert wann?",
  "cards": [
   {
    "t": "Zwei grundlegend gegensätzliche Philosophien",
    "b": "<p>Eine <strong style=\"color:#CC66FF\">Trendfolge</strong>-Strategie geht davon aus, dass „ein Kurs in Bewegung sich weiter in diese Richtung bewegt“ — sie wählt die Richtung und geht mit (z. B. eine EMA-Kreuzung). Eine <strong style=\"color:#CC66FF\">Mean-Reversion</strong>-Strategie geht vom Gegenteil aus: Nach einer extremen Bewegung kehrt der Kurs zu seinem Durchschnitt zurück (z. B. RSI-Überverkauft-/Überkauft-Niveaus).</p>"
   },
   {
    "t": "Wann funktioniert Trendfolge gut?",
    "b": "<p>In stark trendenden Märkten (z. B. einer sauberen Bullenmarktphase) schneiden Trendfolgestrategien gut ab, weil sie lange, gerichtete Bewegungen mitnehmen. In seitwärts laufenden (Range-)Märkten ohne Richtung geraten sie dagegen oft in „Whipsaw“: eine Serie von Fehlsignalen und kleinen Verlusten.</p>"
   },
   {
    "t": "Wann funktioniert Mean Reversion gut?",
    "b": "<p>In einem Seitwärtsmarkt, der sich in einer Spanne bewegt, schneidet Mean Reversion gut ab: Sie prallt an den Extremen ab. In einem starken, anhaltenden Trend ist sie jedoch gefährlich — sie „greift ins fallende Messer“ (kauft den Rücksetzer kurz vor einer echten Trendumkehr), weil sie eine Rückkehr erwartet, während der Markt weiter in eine Richtung läuft.</p>"
   },
   {
    "t": "Die praktische Lehre",
    "b": "<p>Es gibt keine Strategie, die „immer besser“ ist — der ZUSTAND des Marktes (trendend oder seitwärts) entscheidet, welche Philosophie besser passt. Deshalb lohnt es sich, beide Strategien im Backtester am selben Wert und Zeitraum auszuprobieren und zu beobachten: Welche schnitt besser ab, und trendete der Markt damals oder lief er seitwärts?</p>"
   }
  ],
  "qs": [
   {
    "q": "Wovon geht eine Trendfolgestrategie aus?",
    "o": [
     "Der Kurs bewegt sich nie in Trends",
     "Der Kurs kehrt stets zu seinem Durchschnitt zurück",
     "Ein Kurs in Bewegung bewegt sich wahrscheinlich weiter in dieselbe Richtung",
     "Volumen zählt stets mehr als die Richtung"
    ],
    "e": "Eine Trendfolgestrategie setzt auf die Fortsetzung der Richtung — deshalb geht sie mit dem Markt in eine Richtung."
   },
   {
    "q": "Wovon geht eine Mean-Reversion-Strategie aus?",
    "o": [
     "Nach einer extremen Bewegung kehrt der Kurs zu seinem Durchschnitt zurück",
     "Volumen ist irrelevant",
     "Ein Trend hält stets ewig an",
     "Der Kurs hört nie auf zu trenden"
    ],
    "e": "Mean Reversion setzt auf einen Rückprall: Nach einer übertriebenen Bewegung erwartet sie eine Korrektur zum Durchschnitt."
   },
   {
    "q": "In welchem Marktumfeld leidet eine Trendfolgestrategie typischerweise?",
    "o": [
     "Sie leidet nur bei Kryptowährungen",
     "Sie leidet in keinem Umfeld je",
     "In seitwärts laufenden, richtungslosen (Range-)Märkten — wegen Fehlsignalen (Whipsaw)",
     "In stark, anhaltend trendenden Märkten"
    ],
    "e": "In Seitwärtsmärkten sind Trendfolgesignale oft falsch (Whipsaw), weil es keine dauerhafte Richtung gibt, der man folgen könnte."
   },
   {
    "q": "Was ist die Gefahr einer Mean-Reversion-Strategie VOR einer echten, dauerhaften Trendumkehr?",
    "o": [
     "Sie ist nur bei einem Hebel von 1× gefährlich",
     "Sie ist nur bei Aktien gefährlich, nicht bei Krypto",
     "Sie kann „ins fallende Messer greifen“ — sie erwartet einen Rückprall, während der Markt tatsächlich weiter in eine Richtung läuft",
     "Sie hat überhaupt keine Gefahr; sie ist stets sicher"
    ],
    "e": "Befindet sich der Markt tatsächlich in einer dauerhaften Trendumkehr, kann eine auf den „Rückprall“ wartende Mean-Reversion-Strategie in eine Verlustserie laufen, weil der Kurs weiter in diese Richtung geht."
   }
  ]
 }
});
