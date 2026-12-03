// Chartolj! — deutsche Lektionsübersetzungen, Modul 6.
// Teilweise ergänzt; Schlüssel = LESSONS_DATA-Index. Optionen in derselben Reihenfolge wie im Original.
window.LESSONS_DE = window.LESSONS_DE || {};

// ---- Teil 1: Lektionen 522–527 ----
Object.assign(window.LESSONS_DE, {
 "522": {
  "t": "Was ist eine Option? Grundlagen zu Call und Put",
  "s": "Das Recht, nicht die Pflicht, einen Basiswert zu kaufen oder zu verkaufen",
  "cards": [
   {
    "t": "Was ist eine Option?",
    "b": "<p>Eine <strong style=\"color:#00D1FF\">Option</strong> ist ein Vertrag, der ihrem Käufer das RECHT (aber nicht die Pflicht) gibt, einen bestimmten Basiswert zu einem vorher festgelegten Preis (dem <strong style=\"color:#00D1FF\">Ausübungspreis</strong> oder Strike) bis zu einem bestimmten Datum (Verfall) zu kaufen oder zu verkaufen.</p>"
   },
   {
    "t": "Call-Option",
    "b": "<p>Der Käufer einer <strong style=\"color:#00D1FF\">Call-Option</strong> erwirbt das Recht, den Basiswert zum Ausübungspreis zu KAUFEN. Einen Call kauft man, wenn man STEIGENDE Kurse erwartet — steigt der Kurs über den Ausübungspreis, gewinnt der Call an Wert.</p>"
   },
   {
    "t": "Put-Option",
    "b": "<p>Der Käufer einer <strong style=\"color:#00D1FF\">Put-Option</strong> erwirbt das Recht, den Basiswert zum Ausübungspreis zu VERKAUFEN. Einen Put kauft man, wenn man FALLENDE Kurse erwartet — fällt der Kurs unter den Ausübungspreis, gewinnt der Put an Wert.</p>"
   },
   {
    "t": "Die Prämie",
    "b": "<p>Für dieses Recht zahlt der Optionskäufer im Voraus eine Gebühr, die <strong style=\"color:#00D1FF\">Prämie</strong>, an den Verkäufer (Stillhalter). Die Prämie ist das MAXIMALE Risiko des Käufers — im schlimmsten Fall verfällt das Recht ungenutzt, und der Käufer verliert nur die Prämie, nicht mehr.</p>"
   }
  ],
  "qs": [
   {
    "q": "Welches Recht hat der Käufer einer Call-Option?",
    "o": [
     "Den Basiswert zum Ausübungspreis zu verkaufen",
     "Den Basiswert zum Ausübungspreis zu kaufen",
     "Gar kein Recht, nur eine Pflicht",
     "Die Pflicht, den Basiswert zu jedem Preis zu kaufen"
    ],
    "e": "Der Käufer einer Call-Option erwirbt das Recht, den Basiswert zum Ausübungspreis zu kaufen — es ist ein Recht, keine Pflicht."
   },
   {
    "q": "Wann ist eine Put-Option bei Verfall wertvoll?",
    "o": [
     "Wenn der Kurs ÜBER den Ausübungspreis steigt",
     "Nur wenn der Kurs genau auf dem Ausübungspreis schließt",
     "Wenn der Kurs UNTER den Ausübungspreis fällt",
     "Eine Put-Option kann nie wertvoll sein"
    ],
    "e": "Der Put-Käufer hat das Recht, zum Ausübungspreis zu verkaufen — das ist wertvoll, wenn der Marktpreis unter den Strike fällt, weil er dann über dem Marktpreis verkaufen kann."
   },
   {
    "q": "Wie hoch ist das maximale Risiko für den Käufer einer Option?",
    "o": [
     "Unbegrenzt, der Verlust kann theoretisch beliebig groß sein",
     "Der volle Betrag des Ausübungspreises",
     "Es gibt kein Risiko, eine Option ist immer profitabel",
     "Die gezahlte Prämie — mehr kann er nicht verlieren"
    ],
    "e": "Ein Optionskäufer kann höchstens die gezahlte Prämie verlieren — wird das Recht nicht wertvoll, verfällt es einfach ungenutzt, ein größerer Verlust entsteht auf Käuferseite nicht."
   }
  ]
 },
 "523": {
  "t": "Ein Options-Auszahlungsdiagramm lesen",
  "s": "Wie sieht man grafisch, wann eine Option profitabel ist?",
  "cards": [
   {
    "t": "Was ist ein Auszahlungsdiagramm?",
    "b": "<p>Ein <strong style=\"color:#00D1FF\">Auszahlungsdiagramm</strong> (Payoff-Diagramm) zeigt das Ergebnis der Option (Gewinn/Verlust) in Abhängigkeit vom Kurs bei Verfall. Die waagerechte Achse ist der Kurs des Basiswerts, die senkrechte Achse der Gewinn/Verlust.</p>"
   },
   {
    "t": "Die Form der Call-Auszahlung",
    "b": "<p>Die Auszahlung eines gekauften (Long-)Calls ist eine Linie in „Hockeyschläger“-Form: UNTER dem Ausübungspreis ist der Verlust auf die gezahlte Prämie fixiert (flache Linie); ÜBER dem Ausübungspreis wächst der Gewinn mit steigendem Kurs unbegrenzt.</p>"
   },
   {
    "t": "Der Break-even-Punkt",
    "b": "<p>Der <strong style=\"color:#00D1FF\">Break-even-Punkt</strong> eines Calls ist der Ausübungspreis PLUS die gezahlte Prämie — so weit muss der Kurs mindestens steigen, damit die Position überhaupt Gewinn macht. Bei einem Put liegt der Break-even beim Ausübungspreis MINUS Prämie.</p>"
   },
   {
    "t": "Warum ist das wichtig?",
    "b": "<p>Viele unterschätzen, dass es nicht reicht, wenn sich eine Option „in die richtige Richtung“ bewegt — die Bewegung muss auch GROSS genug sein, um die Kosten der Prämie zu decken. Eine Option kann selbst bei einer Bewegung in die „richtige“ Richtung Geld verlieren, wenn diese zu klein ist.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was zeigt ein Options-Auszahlungsdiagramm?",
    "o": [
     "Wie der Ausübungspreis festgelegt wird",
     "Gewinn/Verlust in Abhängigkeit vom Kurs bei Verfall",
     "Nur den historischen Preis der Optionsprämie",
     "Die Handelszeiten der Optionsbörse"
    ],
    "e": "Ein Auszahlungsdiagramm zeigt, wie hoch Gewinn oder Verlust bei verschiedenen Kursen am Verfallstag sein werden."
   },
   {
    "q": "Wo liegt der Break-even-Punkt einer Call-Option?",
    "o": [
     "Beim Ausübungspreis",
     "Beim Ausübungspreis PLUS gezahlter Prämie",
     "Beim Ausübungspreis MINUS Prämie",
     "Immer bei null, unabhängig von der Prämie"
    ],
    "e": "Bei einem gekauften Call muss der Kurs mindestens auf Ausübungspreis + gezahlte Prämie steigen, damit die Position ausgeglichen ist."
   },
   {
    "q": "Warum reicht es bei einer Option nicht, dass sich der Kurs „in die richtige Richtung“ bewegt?",
    "o": [
     "Weil die Bewegung auch groß genug sein muss, um die Kosten der Prämie zu decken",
     "Weil der Preis einer Option immer fest bleibt",
     "Weil Optionen nie profitabel sein können",
     "Das stimmt nicht, jede kleine Bewegung reicht"
    ],
    "e": "Die gezahlte Prämie ist ein Kostenfaktor, den eine günstige Bewegung erst decken muss, bevor die Position profitabel wird — deshalb liegt der Break-even immer weiter weg als der reine Ausübungspreis."
   }
  ]
 },
 "524": {
  "t": "Optionsrisiko: Warum ist die Verkäufer-(Stillhalter-)Seite gefährlicher?",
  "s": "Das Risiko des Käufers ist begrenzt, das des Verkäufers nicht unbedingt",
  "cards": [
   {
    "t": "Asymmetrisches Risiko",
    "b": "<p>Am Optionsmarkt ist das Risiko zwischen den beiden Parteien NICHT symmetrisch. Das Risiko des KÄUFERS ist auf die gezahlte Prämie begrenzt. Der VERKÄUFER (Stillhalter) übernimmt im Gegenzug für die Prämie ein deutlich größeres — in manchen Fällen unbegrenztes — Risiko.</p>"
   },
   {
    "t": "Ungedecktes (nacktes) Schreiben von Calls",
    "b": "<p>Schreibt jemand eine Call-Option, ohne den Basiswert zu besitzen („ungedeckt“/„nackt“), und der Kurs steigt unerwartet und drastisch, ist der Verlust THEORETISCH UNBEGRENZT — der Kurs des Basiswerts kann im Prinzip unbegrenzt steigen.</p>"
   },
   {
    "t": "Warum schreibt man trotzdem Optionen?",
    "b": "<p>Verkäufer nehmen dieses Risiko für die Prämie in Kauf, und statistisch verfallen die meisten Optionen wertlos — die Strategie des Verkäufers beruht typischerweise auf „vielen kleinen Gewinnen aus Prämien“, bis eine große, unerwartete Bewegung kommt.</p>"
   },
   {
    "t": "Die Lehre für Einsteiger",
    "b": "<p>Deshalb empfehlen die meisten Lernquellen und Broker Einsteigern, KEINE ungedeckten Optionen zu schreiben — die risikobegrenzte KÄUFER-Seite (oder gedeckte Strategien) ist ein deutlich sichererer Einstieg in den Optionsmarkt.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptunterschied zwischen dem Risiko eines Optionskäufers und eines Verkäufers (Stillhalters)?",
    "o": [
     "Es gibt keinen Unterschied, beide Seiten tragen dasselbe Risiko",
     "Das Risiko des Verkäufers ist immer kleiner als das des Käufers",
     "Das Risiko des Käufers ist auf die Prämie begrenzt, das des Verkäufers kann sogar unbegrenzt sein",
     "Am Optionsmarkt trägt niemand ein Risiko"
    ],
    "e": "Der Käufer kann höchstens die gezahlte Prämie verlieren, während ein Verkäufer, der ungedeckt schreibt — besonders einen Call —, einem theoretisch unbegrenzten Risiko ausgesetzt sein kann."
   },
   {
    "q": "Warum kann der Verlust beim ungedeckten („nackten“) Schreiben eines Calls theoretisch unbegrenzt sein?",
    "o": [
     "Weil Call-Optionen immer Geld verlieren",
     "Weil der Kurs des Basiswerts im Prinzip unbegrenzt steigen kann und der Stillhalter zum Marktpreis liefern muss",
     "Weil der Broker den Verlust garantiert",
     "Er kann nicht unbegrenzt sein, das ist ein verbreiteter Irrtum"
    ],
    "e": "Hat der Stillhalter keine Deckung (besitzt den Basiswert nicht) und der Kurs steigt drastisch, muss die Verpflichtung zum Marktpreis erfüllt werden, so extrem er auch ist — es gibt keine theoretische Obergrenze."
   },
   {
    "q": "Was empfehlen die meisten Lernquellen Einsteigern zum Schreiben von Optionen?",
    "o": [
     "Der Optionsmarkt eignet sich überhaupt nicht zum Lernen",
     "Ungedecktes Schreiben meiden und stattdessen mit risikobegrenzten Käufer- oder gedeckten Strategien beginnen",
     "Möglichst schnell ungedeckte Optionen schreiben, um schnelle Gewinne zu erzielen",
     "Schreiben ist immer sicherer als Kaufen"
    ],
    "e": "Käuferpositionen (oder gedecktes Schreiben) mit begrenztem, gut verstandenem Risiko sind ein sichererer Einstieg als ungedecktes Schreiben mit potenziell unbegrenztem Risiko."
   }
  ]
 },
 "526": {
  "t": "Die Covered-Call-Strategie",
  "s": "Wie man aus bereits gehaltenen Aktien Zusatzeinkommen erzielt",
  "cards": [
   {
    "t": "Was ist ein Covered Call?",
    "b": "<p>Bei einer <strong style=\"color:#00D1FF\">Covered-Call</strong>-Strategie (gedeckter Call) BESITZT der Trader den Basiswert BEREITS (z. B. 100 Aktien) und VERKAUFT (schreibt) darauf eine Call-Option — er kassiert die Prämie und verzichtet dafür auf den Zusatzgewinn bei einer sehr starken Aufwärtsbewegung.</p>"
   },
   {
    "t": "Warum „gedeckt“?",
    "b": "<p>Weil der Stillhalter den Basiswert bereits besitzt: Steigt der Kurs über den Ausübungspreis und wird die Option ausgeübt, LIEFERT er einfach die Aktien, die er schon hält — er muss nicht wie ein UNGEDECKTER Stillhalter teuer zum Marktpreis kaufen. Deshalb hat diese Strategie ein begrenztes, gut verstandenes Risiko.</p>"
   },
   {
    "t": "Was ist der „Preis“ dieses Einkommens?",
    "b": "<p>SPRINGT der Aktienkurs über den Ausübungspreis, verzichtet der Covered-Call-Stillhalter auf den Mehrgewinn oberhalb des Strikes — im Gegenzug für die Prämie ist der Gewinn der Position gedeckelt. Stagniert der Kurs oder fällt er leicht, bringt die Prämie eine positive Zusatzrendite.</p>"
   },
   {
    "t": "Wann passt diese Strategie?",
    "b": "<p>Sie wird typischerweise eingesetzt, wenn der Trader den Basiswert langfristig halten will, aber KEINEN dramatischen kurzfristigen Ausbruch nach oben erwartet — die Prämie wirkt dann als zusätzliche „Einkommensschicht“ auf eine bestehende Position.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist Voraussetzung dafür, dass eine geschriebene Call-Position „gedeckt“ ist?",
    "o": [
     "Der Stillhalter muss den Basiswert (z. B. die Aktien) bereits besitzen",
     "Es gibt keine solche Voraussetzung, jede geschriebene Option ist automatisch gedeckt",
     "Der Stillhalter muss 10 % des Ausübungspreises in bar halten",
     "Der Stillhalter darf den Basiswert nie besitzen"
    ],
    "e": "„Gedeckt“ bedeutet, dass der Stillhalter den Basiswert bereits besitzt und ihn bei Ausübung einfach liefern kann, ohne teuer zum Marktpreis kaufen zu müssen."
   },
   {
    "q": "Was ist der wichtigste „Preis“ (Zielkonflikt) der Covered-Call-Strategie?",
    "o": [
     "Unbegrenztes Verlustrisiko",
     "Verzicht auf den Kursgewinn oberhalb des Ausübungspreises im Tausch gegen die Prämie",
     "Ein sofortiger, verpflichtender Verkauf der Aktien",
     "Es gibt keinen Zielkonflikt, diese Strategie ist immer besser als das bloße Halten der Aktien"
    ],
    "e": "Für die Prämie verzichtet der Covered-Call-Stillhalter darauf, voll von einer Kursexplosion über den Strike zu profitieren — sein Gewinn ist gedeckelt."
   },
   {
    "q": "Bei welcher Markterwartung wird ein Covered Call typischerweise eingesetzt?",
    "o": [
     "Wenn wir eine dramatische, sofortige Kursexplosion erwarten",
     "Wenn wir den Basiswert langfristig halten würden, aber keinen großen kurzfristigen Ausbruch erwarten",
     "Nur wenn wir den Basiswert gar nicht besitzen",
     "Wenn wir sicher wissen, dass der Kurs sofort auf null fällt"
    ],
    "e": "Ein Covered Call passt zu einer seitwärts oder leicht steigend erwarteten Entwicklung, bei der die Prämie Zusatzrendite bringt, ohne dass der Trader den Basiswert aufgeben muss."
   }
  ]
 },
 "527": {
  "t": "Grundlagen der impliziten Volatilität (IV) bei Optionen",
  "s": "Warum ist eine Option teurer, wenn der Markt „nervös“ ist?",
  "cards": [
   {
    "t": "Was ist implizite Volatilität?",
    "b": "<p>Die <strong style=\"color:#00D1FF\">implizite Volatilität (IV)</strong> ist die eigene Schätzung des Marktes, wie stark der Kurs des Basiswerts künftig schwanken könnte — NICHT die vergangene, tatsächliche Volatilität, sondern eine aus den Options-PREISEN abgeleitete, vorausschauende Erwartung.</p>"
   },
   {
    "t": "Wie beeinflusst die IV den Optionspreis?",
    "b": "<p>Je HÖHER die implizite Volatilität, desto TEURER (höhere Prämie) ist die Option — denn in einem volatileren Markt ist eine große günstige Bewegung vor dem Verfall wahrscheinlicher, das Recht ist also mehr wert.</p>"
   },
   {
    "t": "Wann steigt die IV typischerweise?",
    "b": "<p>Die IV springt typischerweise VOR wichtigen Ereignissen (z. B. Zentralbankentscheidung, Quartalszahlen), wenn der Markt über den Ausgang unsicher ist — nach dem Ereignis verschwindet die Unsicherheit, und die IV (und damit der Optionspreis) bricht plötzlich ein; das nennt man „IV Crush“.</p>"
   },
   {
    "t": "Warum ist das für Einsteiger wichtig?",
    "b": "<p>Einsteiger tappen leicht in die Falle, eine Option nur am Dollarbetrag der Prämie als „teuer“ oder „billig“ zu beurteilen — tatsächlich kann eine durch hohe IV verteuerte Option NACH dem Ereignis Geld verlieren, wenn die IV einbricht, SELBST WENN sich der Kurs in die „richtige“ Richtung bewegt hat.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was misst die implizite Volatilität (IV)?",
    "o": [
     "Die aus Optionspreisen abgeleitete, vorausschauende Markterwartung der Kursschwankung",
     "Die vergangene, tatsächliche Kursschwankung des Basiswerts",
     "Die Anzahl der Tage bis zum Verfall der Option",
     "Die Höhe der vom Broker berechneten Gebühren"
    ],
    "e": "Die IV ist die vorausschauende Markterwartung der Kursschwankung, abgeleitet aus aktuellen Optionspreisen — nicht die vergangene Volatilität."
   },
   {
    "q": "Wie wirkt sich eine höhere implizite Volatilität auf die Optionsprämie aus?",
    "o": [
     "Sie senkt die Prämie",
     "Sie hat keinen Einfluss auf die Prämie",
     "Sie betrifft nur Puts, keine Calls",
     "Sie erhöht die Prämie, weil eine große günstige Bewegung wahrscheinlicher ist"
    ],
    "e": "Je höher die implizite Volatilität, desto teurer die Option, weil sich der Kurs vor dem Verfall eher deutlich zugunsten des Käufers bewegt."
   },
   {
    "q": "Was ist ein „IV Crush“?",
    "o": [
     "Wenn die implizite Volatilität NACH einem unsicheren Ereignis (z. B. Quartalszahlen) plötzlich einbricht und der Optionspreis mitfällt",
     "Ein Phänomen, das nur am Aktienmarkt auftreten kann",
     "Wenn ein Trader sein gesamtes Kapital mit einer einzigen Option verliert",
     "Wenn nur der Ausübungspreis den Optionspreis begrenzt"
    ],
    "e": "Ein IV Crush tritt ein, wenn der Ausgang eines unsicheren Ereignisses bekannt wird, die Unsicherheit (und damit die IV) plötzlich einbricht — das kann den Optionspreis senken, selbst wenn sich der Basiswert in die „richtige“ Richtung bewegt hat."
   }
  ]
 }
});
