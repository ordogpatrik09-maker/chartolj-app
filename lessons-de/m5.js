// Chartolj! — deutsche Lektionsübersetzungen, Modul 5.
// Teilweise ergänzt; Schlüssel = LESSONS_DATA-Index. Optionen in derselben Reihenfolge wie im Original.
window.LESSONS_DE = window.LESSONS_DE || {};

// ---- Teil 1: Lektionen 504–544 ----
Object.assign(window.LESSONS_DE, {
 "504": {
  "t": "Grundlagen des Kryptomarkts",
  "s": "Was eine Blockchain ist und warum dieser Markt anders ist",
  "cards": [
   {
    "t": "Was ist eine Blockchain?",
    "b": "<p>Eine Blockchain ist ein öffentliches, verteiltes, fälschungssicheres Kontobuch — Transaktionen liegen nicht auf dem Server einer einzigen Bank, sondern gleichzeitig auf Tausenden von Computern. Dadurch kann man Kryptowährung ohne zentralen Mittler (z. B. eine Bank) versenden.</p>"
   },
   {
    "t": "Krypto ist nicht dasselbe wie die Börse",
    "b": "<p>Der Kryptomarkt ist <strong style=\"color:#A855F7\">rund um die Uhr geöffnet, auch am Wochenende</strong> — es gibt keinen „Börsenschluss“, Nachrichten und Bewegungen können also auch nachts kommen. Die Volatilität ist zudem meist deutlich höher als am Aktienmarkt: Eine Tagesbewegung von 10–20 % ist bei Krypto nicht selten, bei einer großen Aktie wäre sie eine extreme Ausnahme.</p>"
   },
   {
    "t": "Marktkapitalisierung und Dominanz",
    "b": "<p>Die Marktdominanz von Bitcoin (BTC) ist ein guter Indikator für die „Stimmung“ des Marktes: Steigt die BTC-Dominanz, flieht Kapital typischerweise aus kleineren, riskanteren „Altcoins“ in den relativ sichereren Bitcoin. Das ist ein nützliches, frei verfolgbares Makrosignal für Krypto-Trader.</p>"
   },
   {
    "t": "Selbstverwahrung und Sicherheitsgrundlagen",
    "b": "<p>Bei Krypto ist Sicherheit die EIGENE VERANTWORTUNG des Nutzers: Wird ein Börsenkonto gehackt oder geht das Passwort („Seed Phrase“) verloren, gibt es keine Bank, die den Zugang wiederherstellt. Das ist ein grundlegend anderes Risikoprofil als bei einem klassischen Depot und erfordert besondere Vorsicht.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist die wichtigste Eigenschaft einer Blockchain?",
    "o": [
     "Eine bestimmte Art von Kryptomünze",
     "Eine klassische Börsenhandelssoftware",
     "Eine Datenbank auf dem zentralen Server einer einzigen Bank",
     "Ein verteiltes, fälschungssicheres Kontobuch, gespeichert auf Tausenden von Computern gleichzeitig"
    ],
    "e": "Die Blockchain ist ein verteiltes Kontobuch, das auf vielen Computern zugleich liegt und nachträglich nicht verändert werden kann — das ermöglicht Transaktionen ohne zentralen Mittler."
   },
   {
    "q": "Worin unterscheidet sich der Kryptomarkt typischerweise vom klassischen Aktienmarkt?",
    "o": [
     "Er ist rund um die Uhr, auch am Wochenende, handelbar und meist volatiler",
     "Nur institutionelle Trader haben Zugang",
     "Er ist nur an Werktagen zu offiziellen Handelszeiten geöffnet",
     "Er hat keine Volatilität, der Preis ist immer stabil"
    ],
    "e": "Der Kryptomarkt ist durchgehend geöffnet (24/7, auch am Wochenende), und seine Volatilität ist meist viel höher als am klassischen Aktienmarkt."
   },
   {
    "q": "Was signalisiert eine steigende Marktdominanz von Bitcoin?",
    "o": [
     "Dass Kapital typischerweise aus riskanteren Altcoins in Bitcoin flieht",
     "Dass der Kurs jedes Altcoins garantiert steigt",
     "Dass der Bitcoin-Kurs nie wieder fallen kann",
     "Dass der Handel mit allen Altcoins eingestellt wurde"
    ],
    "e": "Eine steigende BTC-Dominanz zeigt typischerweise, dass Kapital von riskanteren Altcoins in den relativ sichereren Bitcoin wandert."
   },
   {
    "q": "Warum ist das Sicherheitsrisiko bei Krypto anders als bei einem klassischen Depot?",
    "o": [
     "Kryptobörsen erstatten gestohlene Werte garantiert",
     "Es gibt gar keinen Unterschied, das Risiko ist völlig gleich",
     "Bei Krypto kann der Zugang nie verloren gehen",
     "Der Nutzer selbst ist für die Sicherung des Zugangs (Passwort/Seed Phrase) verantwortlich — keine Bank stellt ihn wieder her"
    ],
    "e": "Bei Krypto ist der Schutz des Zugangs Sache des Nutzers — geht ein Passwort verloren oder wird ein Konto gehackt, stellt ihn keine zentrale Stelle automatisch wieder her."
   }
  ]
 },
 "505": {
  "t": "Kryptobörsen und Verwahrung",
  "s": "CEX, DEX, Hot Wallet, Cold Wallet — was was bedeutet",
  "cards": [
   {
    "t": "CEX vs. DEX",
    "b": "<p>Eine <strong style=\"color:#A855F7\">CEX (Centralized Exchange)</strong> ist eine zentrale Börse (z. B. die größten internationalen Plattformen) — sie hält die Schlüssel, dafür ist die Nutzung einfacher. Eine <strong style=\"color:#A855F7\">DEX (Decentralized Exchange)</strong> verbindet die Parteien über einen Smart Contract ohne Mittler — der Nutzer behält seine eigenen Schlüssel, die Bedienung ist aber technisch anspruchsvoller.</p>"
   },
   {
    "t": "Hot Wallet vs. Cold Wallet",
    "b": "<p>Eine „Hot Wallet“ ist mit dem Internet verbunden (z. B. Börsenkonto oder Handy-App) — bequem, aber aus Sicht der IT-Sicherheit angreifbarer. Eine „Cold Wallet“ (z. B. ein Hardware-Speichergerät) hält die Schlüssel offline — für den täglichen Handel unbequemer, für die langfristige Aufbewahrung größerer Beträge aber deutlich sicherer.</p>"
   },
   {
    "t": "Die „Seed Phrase“ — die wichtigsten 12–24 Wörter",
    "b": "<p>Mit der Seed Phrase (Wiederherstellungsphrase) lässt sich eine Krypto-Wallet auf jedem Gerät vollständig wiederherstellen. Gelangt jemand anderes an sie, erhält er ZUGRIFF auf alle Werte — deshalb darf sie nie digital (Screenshot, E-Mail, Cloud) gespeichert werden, sondern nur offline, auf Papier, an einem sicheren Ort.</p>"
   },
   {
    "t": "Häufige Betrugsmethoden, die du kennen musst",
    "b": "<p>Die häufigsten Fallen: gefälschte Börsen-Webseiten („Phishing“), Investmentgruppen mit „garantierter Rendite“ und „Support“-Nachrichten, die nach deiner Seed Phrase fragen — EIN ECHTER Dienst fragt NIE danach. Wer danach fragt, ist zu 100 % ein Betrüger.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptunterschied zwischen einer CEX- und einer DEX-Kryptobörse?",
    "o": [
     "Zwischen beiden gibt es überhaupt keinen Unterschied",
     "Eine CEX handelt nur mit Bitcoin",
     "Eine DEX ist ausnahmslos immer günstiger als eine CEX",
     "Bei einer CEX hält die Börse die Schlüssel, bei einer DEX hält sie der Nutzer direkt, über einen Smart Contract"
    ],
    "e": "Bei einer CEX verwaltet die zentrale Börse Schlüssel und Werte; bei einer DEX handelt der Nutzer über einen Smart Contract ohne Mittler mit seinen eigenen Schlüsseln."
   },
   {
    "q": "Wann ist eine Cold Wallet (Hardware-Speichergerät) die bessere Wahl?",
    "o": [
     "Für den täglichen, häufigen Handel, weil sie am schnellsten ist",
     "Nur wenn keine Internetverbindung verfügbar ist",
     "Für die langfristige, sicherere Aufbewahrung größerer Beträge, weil sie die Schlüssel offline hält",
     "Nie, stattdessen wird immer eine Hot Wallet empfohlen"
    ],
    "e": "Eine Cold Wallet speichert die Schlüssel offline — für den täglichen Handel unbequemer, für die langfristige Sicherung größerer Beträge aber deutlich sicherer."
   },
   {
    "q": "Was ist eine Seed Phrase (Wiederherstellungsphrase)?",
    "o": [
     "Ein Werbeslogan von Kryptobörsen",
     "Die 12–24 Wörter, mit denen sich die Wallet vollständig wiederherstellen lässt — wer sie hat, hat Zugriff auf alle Werte",
     "Eine Art Steuer auf Krypto-Gewinne",
     "Die öffentliche Adresse der Wallet, die man mit jedem teilen kann"
    ],
    "e": "Die Seed Phrase ermöglicht die vollständige Wiederherstellung der Wallet — gerät sie in falsche Hände, hat diese Person Zugriff auf den gesamten Bestand; deshalb darf sie nie digital gespeichert werden."
   },
   {
    "q": "Welche Aussage über das „Support“-Team eines echten Kryptodienstes stimmt?",
    "o": [
     "Es kommuniziert nur per E-Mail, nie über die Oberfläche der Börse",
     "Es fragt nie nach deiner Seed Phrase oder deinem Passwort — wenn doch, ist es Betrug",
     "Es fragt regelmäßig nach der Seed Phrase, um das Konto zu „verifizieren“",
     "Es verlangt immer vorab eine kleine „Bearbeitungsgebühr“ in Krypto"
    ],
    "e": "Ein echter Dienst fragt nie nach Seed Phrase oder Passwort — das ist eines der verlässlichsten Zeichen für Phishing oder Betrug."
   }
  ]
 },
 "506": {
  "t": "Volatilität und Risikomanagement bei Krypto",
  "s": "Warum die Positionsgröße hier noch ernster zu nehmen ist",
  "cards": [
   {
    "t": "Die extreme Volatilität von Krypto",
    "b": "<p>Eine kleinere Kryptowährung kann sich wegen einer Nachricht oder eines Gerüchts an einem einzigen Tag um 30–50 % bewegen. Die vom Aktienmarkt bekannten Regeln zur Positionsgröße (z. B. 1–2 % Risiko pro Trade) sind hier also noch berechtigter — oder müssen sogar strenger sein.</p>"
   },
   {
    "t": "Hebel ist hier besonders gefährlich",
    "b": "<p>Viele Krypto-Plattformen bieten 10-, 50- oder sogar 100-fachen Hebel an. Bei einer 100x-Position kann schon eine Gegenbewegung von 1 % das gesamte Kapital vernichten („Liquidation“). Je höher der Hebel, desto kleiner die Bewegung, die eine Position komplett auslöscht.</p>"
   },
   {
    "t": "„Altcoin-Saison“ und die FOMO-Falle",
    "b": "<p>Startet eine kleinere Kryptowährung plötzlich eine schnelle Rallye, kaufen viele aus „Angst, etwas zu verpassen“ (FOMO) nahe dem Hoch — genau dann, wenn das Risiko am größten ist. Ein disziplinierter Trader steigt nach einem vorher festgelegten Plan ein, nicht aus spontaner Aufregung.</p>"
   },
   {
    "t": "Korrelation: Krypto ist kein „diversifizierter“ Korb",
    "b": "<p>Die Kurse der meisten Altcoins bewegen sich stark gemeinsam mit Bitcoin — fällt BTC, fallen kleinere Kryptowährungen meist noch stärker. Zehn verschiedene Kryptowährungen zu halten, bedeutet daher NICHT automatisch echte Diversifikation, wenn sie alle stark miteinander korrelieren.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum ist bei Krypto eine mindestens so strenge oder strengere Positionsgröße gerechtfertigt wie bei Aktien?",
    "o": [
     "Weil Kryptobörsen Verluste garantiert erstatten",
     "Weil man bei Krypto keine Stop-Loss-Orders braucht",
     "Weil sich Kryptokurse nie schnell bewegen",
     "Weil sich eine kleinere Kryptowährung an einem Tag um 30–50 % bewegen kann, was ein viel größeres Risiko ist"
    ],
    "e": "Wegen der extremen Volatilität ist die klassische Regel von 1–2 % Risiko pro Trade bei Krypto noch berechtigter, da riesige Bewegungen innerhalb eines Tages möglich sind."
   },
   {
    "q": "Was kann bei einer 100-fach gehebelten Position schon bei 1 % Gegenbewegung passieren?",
    "o": [
     "Nichts, Hebel erhöht nur den Gewinn, nicht das Risiko",
     "Das gesamte eingesetzte Kapital kann verloren gehen („Liquidation“)",
     "Der Broker gleicht den Verlust automatisch aus",
     "Die Positionsgröße verdoppelt sich automatisch"
    ],
    "e": "Je höher der Hebel, desto kleiner die Gegenbewegung, die das gesamte Kapital vernichtet (Zwangsschließung/Liquidation) — bei 100x sind das nur etwa 1 %."
   },
   {
    "q": "Was ist ein typisches Zeichen der FOMO-Falle bei Krypto?",
    "o": [
     "Nur zu handeln, wenn der Markt ruhig und stabil ist",
     "Aus Angst, etwas zu verpassen, nahe dem HOCH einer plötzlichen, schnellen Rallye zu kaufen",
     "Nie Altcoins zu handeln",
     "Diszipliniert nach einem vorher festgelegten Plan einzusteigen"
    ],
    "e": "FOMO treibt Trader typischerweise dazu, genau nahe dem Gipfel der spektakulärsten, schnellsten Rallye zu kaufen — dort, wo das Risiko am größten ist."
   },
   {
    "q": "Warum bedeutet das Halten von 10 verschiedenen Altcoins allein noch keine echte Diversifikation?",
    "o": [
     "Weil sich Altcoin-Kurse nie ändern",
     "Weil Kryptobörsen das nicht erlauben",
     "Weil man gesetzlich nur eine Kryptowährung halten darf",
     "Weil die meisten Altcoins stark mit Bitcoin korrelieren und sich nach oben wie nach unten gemeinsam bewegen"
    ],
    "e": "Die meisten Altcoins korrelieren stark mit Bitcoin — fällt BTC, fallen kleinere Kryptowährungen meist noch stärker; ein Korb aus vielen Altcoins ist daher keine echte Diversifikation."
   }
  ]
 },
 "507": {
  "t": "Grundlagen zu Krypto-Besteuerung und Regulierung in Ungarn",
  "s": "Was du wissen musst, bevor du Gewinne realisierst",
  "cards": [
   {
    "t": "Dies ist KEINE Rechts- oder Steuerberatung",
    "b": "<p>Diese Lektion ist nur ein ALLGEMEINER, informativer Überblick — für die genauen, aktuellen ungarischen Regeln solltest du vor dem Realisieren von Krypto-Gewinnen immer einen Buchhalter oder Steuerberater fragen. Die Regeln ändern sich von Zeit zu Zeit.</p>"
   },
   {
    "t": "Warum sollte man sich VORHER damit befassen, nicht hinterher?",
    "b": "<p>Viele Einsteiger denken erst an die Steuer, wenn sie schon einen nennenswerten Gewinn realisiert haben — dabei lohnt es sich, ab dem ALLERERSTEN Trade Aufzeichnungen zu führen (wann, zu welchem Preis gekauft/verkauft), denn das nach Hunderten von Transaktionen nachträglich zu rekonstruieren, ist äußerst schwierig.</p>"
   },
   {
    "t": "Als Minderjähriger: Warum noch länger warten?",
    "b": "<p>Unter 18 ist die Geschäftsfähigkeit und das Abschließen von Verträgen im eigenen Namen (z. B. Börsenregistrierung, Steuererklärung) meist eingeschränkt oder erfordert die Mitwirkung der Eltern — genau wie bei der Registrierung als Google-Play-Entwickler, die du schon kennengelernt hast. Deshalb ist es sinnvoll, auch dieses Thema nach Erreichen der Volljährigkeit oder gemeinsam mit einem Elternteil/Vormund anzugehen.</p>"
   },
   {
    "t": "Papierkram ist dein bester Freund",
    "b": "<p>Eine einfache Tabelle (Datum, Menge, Preis, Transaktionsart) vom ersten Moment an macht vieles leichter, als alles nachträglich zu rekonstruieren — das ist dieselbe Disziplin, die du schon beim Trading-Journal gelernt hast.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was solltest du bei dieser Lektion beachten?",
    "o": [
     "Diese Lektion garantiert, dass auf Krypto-Gewinne keine Steuer anfällt",
     "Es ist nur ein allgemeiner, informativer Überblick — für die genauen Regeln muss man einen Steuerexperten fragen",
     "Es handelt sich um eine vollständige, rechtsverbindliche Steuerberatung",
     "Diese Lektion gilt nur für über 18-Jährige, für niemanden sonst"
    ],
    "e": "Die Lektion ist ausdrücklich allgemein und informativ — die genauen, aktuellen Regeln sollte man immer bei einem Experten (Buchhalter/Steuerberater) erfragen."
   },
   {
    "q": "Warum lohnt es sich, Transaktionen ab dem ALLERERSTEN Trade zu dokumentieren?",
    "o": [
     "Weil Dokumentation bei Krypto völlig sinnlos ist",
     "Weil Börsen den Transaktionsverlauf nie speichern",
     "Weil nur die erste Transaktion dokumentiert werden muss, nicht die übrigen",
     "Weil eine nachträgliche Rekonstruktion nach vielen Transaktionen äußerst schwierig ist"
    ],
    "e": "Gibt es die Dokumentation (Datum, Menge, Preis) vom ersten Moment an, ist alles viel einfacher, als es nach vielen Transaktionen nachträglich zu rekonstruieren."
   },
   {
    "q": "Warum ist es sinnvoll, dass ein Minderjähriger die rechtliche/steuerliche Seite des Krypto-Handels erst nach der Volljährigkeit oder gemeinsam mit einem Elternteil angeht?",
    "o": [
     "Weil es gar nicht nötig ist, Steuern gelten für niemanden",
     "Weil Minderjährige sich rechtlich überhaupt nie mit Krypto befassen dürfen",
     "Weil Kryptobörsen nur Personen über 25 zulassen",
     "Weil die Geschäftsfähigkeit und Verträge im eigenen Namen unter 18 meist eingeschränkt sind oder die Mitwirkung der Eltern erfordern"
    ],
    "e": "Unter 18 ist die Geschäftsfähigkeit eingeschränkt, daher können viele offizielle Schritte (Verträge, Steuererklärung) die Mitwirkung von Eltern/Vormund erfordern."
   },
   {
    "q": "Was ist der praktische Nutzen einer einfachen Transaktionstabelle?",
    "o": [
     "Sie erleichtert die spätere Steuer-/Dokumentationslage erheblich, weil alle Daten chronologisch an einem Ort sind",
     "Sie garantiert, dass kein Trade ein Verlust wird",
     "Sie kann nur im Trading-Journal geführt werden",
     "Gar kein Nutzen, sie kostet nur Zeit"
    ],
    "e": "Eine einfache, laufend gepflegte Tabelle (Datum, Menge, Preis, Art) macht die spätere Steuer-/Dokumentationslage viel leichter als eine nachträgliche Rekonstruktion."
   }
  ]
 },
 "512": {
  "t": "Stablecoins und das De-Peg-Risiko",
  "s": "Was die 1-Dollar-Bindung hält — und wann sie bricht",
  "cards": [
   {
    "t": "Was ist ein Stablecoin?",
    "b": "<p>Ein <strong style=\"color:#A855F7\">Stablecoin</strong> ist eine Kryptowährung, deren Ziel ein stabiler Wert ist (meist 1 USD), damit Trader innerhalb des Krypto-Ökosystems ohne Volatilität und ohne Bankensystem Werte aufbewahren/bewegen können.</p>"
   },
   {
    "t": "Besicherter vs. algorithmischer Stablecoin",
    "b": "<p>Ein <strong style=\"color:#A855F7\">besicherter</strong> Stablecoin ist 1:1 durch reale Werte (Bargeld, Staatsanleihen) gedeckt. Ein <strong style=\"color:#A855F7\">algorithmischer</strong> Stablecoin versucht dagegen, seinen Kurs über Marktmechanismen (z. B. Ausgabe/Vernichtung anderer Token) zu halten — Letzterer hat sich HISTORISCH als weit riskanter erwiesen.</p>"
   },
   {
    "t": "Was ist ein De-Peg?",
    "b": "<p>Ein <strong style=\"color:#A855F7\">De-Peg</strong> liegt vor, wenn sich der Kurs des Stablecoins von seinem Ziel von 1 Dollar LÖST — durch eine Vertrauenskrise (massenhafte Abhebungen wie bei einem Bank Run), unzureichende Deckung oder den Zusammenbruch des algorithmischen Mechanismus. Ein bekannter Fall: der Zusammenbruch von TerraUSD (UST) 2022, der Milliarden vernichtete.</p>"
   },
   {
    "t": "Was sollte der Nutzer tun?",
    "b": "<p>Man sollte nie annehmen, dass JEDER als „stabil“ bezeichnete Wert tatsächlich risikofrei ist — es lohnt sich zu prüfen, WOMIT ein Stablecoin gedeckt ist und ob diese Deckung transparent geprüft wird, bevor man längere Zeit einen nennenswerten Betrag darin hält.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptzweck eines Stablecoins?",
    "o": [
     "Die Geschwindigkeit von Krypto-Transaktionen zu maximieren",
     "Steuerzahlungen zu vermeiden",
     "Einen stabilen Wert (meist an 1 USD gebunden) zu halten, um Volatilität zu vermeiden",
     "Die höchstmögliche Rendite zu erzielen"
    ],
    "e": "Ein Stablecoin soll einen stabilen Wert (meist 1 USD) halten, damit man Werte ohne Volatilität aufbewahren/bewegen kann."
   },
   {
    "q": "Welcher der beiden Stablecoin-Typen ist typischerweise riskanter?",
    "o": [
     "Der algorithmische (über Marktmechanismen gehaltene) Stablecoin",
     "Der besicherte (durch Vermögenswerte gedeckte) Stablecoin",
     "Beide sind gleichermaßen risikofrei",
     "Die Frage ist irrelevant, alle Stablecoins sind gleich"
    ],
    "e": "Algorithmische Stablecoins haben sich historisch als weit riskanter erwiesen als durch reale Werte gedeckte — siehe den Zusammenbruch von TerraUSD."
   },
   {
    "q": "Was bedeutet das Phänomen „De-Peg“?",
    "o": [
     "Wenn die Transaktionsgebühr eines Stablecoins steigt",
     "Wenn ein Stablecoin an einer neuen Börse gelistet wird",
     "Wenn ein Stablecoin seinen Namen ändert",
     "Wenn sich der Kurs eines Stablecoins von seinem Zielwert (z. B. 1 Dollar) löst"
    ],
    "e": "Ein De-Peg liegt vor, wenn sich der Kurs des Stablecoins von seinem Zielwert löst, meist wegen einer Vertrauenskrise oder eines Deckungsproblems."
   },
   {
    "q": "Was rät die Lektion zur Beurteilung der Verlässlichkeit eines Stablecoins?",
    "o": [
     "Glauben, dass jeder als „stabil“ bezeichnete Wert risikofrei ist",
     "Nur der Name des Stablecoins muss geprüft werden",
     "Prüfen, womit er gedeckt ist und ob diese Deckung transparent geprüft wird",
     "Ungeprüft nur den Stablecoin mit der größten Marktkapitalisierung nutzen"
    ],
    "e": "Wichtig ist zu prüfen, was einen Stablecoin genau deckt und ob sich das transparent durch eine Prüfung (Audit) belegen lässt."
   }
  ]
 },
 "513": {
  "t": "Grundlagen der On-Chain-Analyse",
  "s": "Was öffentliche Blockchain-Daten verraten, das der Chart nicht zeigt",
  "cards": [
   {
    "t": "Was ist On-Chain-Analyse?",
    "b": "<p>Die <strong style=\"color:#A855F7\">On-Chain-Analyse</strong> untersucht die öffentlich in der Blockchain gespeicherten Transaktionsdaten — da jede Transaktion für immer und für alle sichtbar ist, bietet sie einen einzigartigen Einblick, WAS Marktteilnehmer tatsächlich tun, nicht nur was der Kurschart sagt.</p>"
   },
   {
    "t": "Zu- und Abflüsse an Börsen",
    "b": "<p>Fließt eine große Menge Krypto AUF eine Börse, kann das oft auf Verkaufsabsicht hindeuten (man schickt sie dorthin, um sie zu verkaufen). Fließt viel VON Börsen ab (z. B. in private Wallets), signalisiert das oft die Absicht, langfristig zu halten.</p>"
   },
   {
    "t": "Wal-Wallets beobachten",
    "b": "<p>Die Bewegungen von Wallets mit großem Guthaben („Wale“) lassen sich verfolgen — beginnen viele Wale gleichzeitig zu bewegen/verkaufen, kann das ein Frühwarnzeichen sein; WICHTIG: Allein ist das NIE eine garantierte Vorhersage, nur ein weiterer Datenpunkt.</p>"
   },
   {
    "t": "Vorsicht bei der Deutung von On-Chain-Daten",
    "b": "<p>On-Chain-Daten werden leicht überinterpretiert — eine große Transaktion kann einfach eine interne Umschichtung sein (z. B. eine Börse verschiebt Mittel zwischen eigenen Wallets) und nicht unbedingt eine Marktabsicht. Man sollte Daten immer aus mehreren Quellen im Zusammenhang betrachten, statt zu viel in eine einzelne Transaktion hineinzulesen.</p>"
   }
  ],
  "qs": [
   {
    "q": "Worauf basiert die On-Chain-Analyse?",
    "o": [
     "Auf der Untersuchung öffentlich in der Blockchain gespeicherter Transaktionsdaten",
     "Auf dem Vergleich von Börsenhandelsgebühren",
     "Ausschließlich auf der Messung der Stimmung in sozialen Medien",
     "Auf den Quartalsberichten von Unternehmen"
    ],
    "e": "Die On-Chain-Analyse untersucht die öffentlich und dauerhaft gespeicherten Blockchain-Transaktionen, um Einblick in das Verhalten der Marktteilnehmer zu gewinnen."
   },
   {
    "q": "Was kann es bedeuten, wenn eine große Menge Krypto VON Börsen abfließt?",
    "o": [
     "Dass die Börse pleitegeht",
     "Oft eine langfristige Halteabsicht (Verschiebung in private Wallets)",
     "Eine automatische Steuerpflicht",
     "Einen garantierten, sofortigen Kursrückgang"
    ],
    "e": "Von Börsen abfließende Kryptowerte deuten oft darauf hin, dass die Eigentümer sie langfristig in einer privaten Wallet halten und nicht verkaufen wollen."
   },
   {
    "q": "Was ist die wichtigste Vorsicht bei der Deutung von On-Chain-Daten?",
    "o": [
     "Nur die kleinsten Transaktionen sind beobachtenswert",
     "Eine große Transaktion kann eine einfache interne Umschichtung sein, nicht unbedingt eine Marktabsicht",
     "Jede große Transaktion sollte sofort als Marktabsicht gedeutet werden",
     "On-Chain-Daten sind für den Handel nie relevant"
    ],
    "e": "Eine große Transaktion ist oft nur eine interne (z. B. börseninterne) Umschichtung und nicht unbedingt ein Signal für eine Marktabsicht — der Kontext ist entscheidend."
   },
   {
    "q": "Was bedeutet die Beobachtung von Wal-Bewegungen für sich allein?",
    "o": [
     "Einen weiteren Datenpunkt, der allein keine garantierte Vorhersage ist",
     "Eine garantierte, zu 100 % genaue Kursprognose",
     "Einen gesetzlich vorgeschriebenen öffentlichen Bericht",
     "Offizielle Insiderinformationen der Börse"
    ],
    "e": "Die Beobachtung von Walen ist ein nützlicher Zusatzdatenpunkt, allein aber nie eine garantierte, sichere Vorhersage."
   }
  ]
 },
 "514": {
  "t": "Die Risiken von Staking und Yield Farming",
  "s": "Die oft unterschätzten Risiken hinter dem „passiven Einkommen“",
  "cards": [
   {
    "t": "Was ist Staking?",
    "b": "<p><strong style=\"color:#A855F7\">Staking</strong> bedeutet, dass der Nutzer für die Unterstützung des Betriebs einer Proof-of-Stake-Blockchain (als Validator oder durch Delegation an einen) eine Rendite erhält — im Kern eine Vergütung für den BEITRAG zur Sicherheit der Blockchain, kein „geschenktes Geld“.</p>"
   },
   {
    "t": "Was ist Yield Farming?",
    "b": "<p>Beim <strong style=\"color:#A855F7\">Yield Farming</strong> stellt der Nutzer einem dezentralen Protokoll Liquidität bereit (z. B. für ein Handelspaar) und erhält dafür Gebühren/Token-Belohnungen. Die angegebene, oft SEHR hohe Rendite (APY) berücksichtigt die tatsächlichen Risiken häufig nicht.</p>"
   },
   {
    "t": "Impermanent Loss",
    "b": "<p>Bei der Liquiditätsbereitstellung kann der Nutzer, wenn sich die beiden Werte des Paares stark gegeneinander bewegen, durch den Preisunterschied MEHR verlieren, als er an Gebühren/Belohnungen verdient — das ist der <strong style=\"color:#A855F7\">Impermanent Loss</strong> (vorübergehender Verlust), den viele Einsteiger unterschätzen.</p>"
   },
   {
    "t": "Smart-Contract- und Plattformrisiko",
    "b": "<p>Jedes Staking-/Yield-Farming-Protokoll ist Software (ein Smart Contract), die Fehler haben oder gezielt gehackt werden kann — in der Vergangenheit wurden genau aus solchen Protokollen Hunderte Millionen Dollar gestohlen. Ein „hoher APY“ ist nie „risikofrei“, so sehr es auch so wirken mag.</p>"
   }
  ],
  "qs": [
   {
    "q": "Warum erhält jemand durch Staking eine Rendite?",
    "o": [
     "Weil die Börse sie einfach verschenkt",
     "Weil es eine bald endende Werbeaktion ist",
     "Weil jede Kryptowährung mit der Zeit automatisch Rendite abwirft",
     "Weil er zur Sicherheit/zum Betrieb einer Proof-of-Stake-Blockchain beiträgt"
    ],
    "e": "Die Staking-Rendite ist eine Vergütung für den Beitrag zur Sicherheit und zum Betrieb der Blockchain, kein geschenktes Geld."
   },
   {
    "q": "Was ist „Impermanent Loss“ beim Yield Farming?",
    "o": [
     "Ein Verlust, der entsteht, wenn sich die Werte des Liquiditätspaares stark gegeneinander bewegen",
     "Eine feste Gebühr der Plattform",
     "Die Summe aller Transaktionsgebühren",
     "Eine Art Steuer auf Krypto-Renditen"
    ],
    "e": "Impermanent Loss entsteht, wenn die Kurse der Werte im Paar stark auseinanderlaufen — er kann die verdienten Gebühren übersteigen."
   },
   {
    "q": "Was bedeutet Smart-Contract-Risiko?",
    "o": [
     "Dass die Software des Protokolls Fehler oder Sicherheitslücken haben kann, die ausgenutzt werden",
     "Dass Staking immer gesetzlich verboten ist",
     "Dass Krypto-Trades immer von einem Anwalt genehmigt werden müssen",
     "Dass der Smart Contract nur am Wochenende funktioniert"
    ],
    "e": "Ein Smart Contract ist Software mit möglichen Fehlern oder Sicherheitslücken — diese wurden in der Vergangenheit bereits für Hacks in Höhe von Hunderten Millionen Dollar ausgenutzt."
   },
   {
    "q": "Was ist die richtige Haltung gegenüber einer Yield-Farming-Gelegenheit mit „sehr hohem APY“?",
    "o": [
     "Ihr automatisch vertrauen, weil die hohe Zahl ihre Verlässlichkeit beweist",
     "Ein hoher APY ist immer illegaler Betrug",
     "Sofort alle Ersparnisse investieren",
     "Gesunde Skepsis und Verständnis der tatsächlichen Risiken dahinter (Impermanent Loss, Smart-Contract-Risiko)"
    ],
    "e": "Eine hohe angegebene Rendite bedeutet nie automatisch geringes Risiko — man muss Impermanent Loss und Smart-Contract-Risiken verstehen."
   }
  ]
 },
 "515": {
  "t": "Krypto-Marktzyklen und Halving",
  "s": "Wiederkehrende Marktzyklen bei Krypto — und warum die Vergangenheit keine Garantie ist",
  "cards": [
   {
    "t": "Was ist das Bitcoin-Halving?",
    "b": "<p>Das <strong style=\"color:#A855F7\">Halving</strong> ist ein vorprogrammiertes Ereignis (etwa alle 4 Jahre), bei dem die Mining-Belohnung für Bitcoin HALBIERT wird — das verlangsamt das Tempo des neuen Angebots, was historisch (aber nicht garantiert) mit deutlichen Kurszyklen zusammenfiel.</p>"
   },
   {
    "t": "Die Theorie des typischen 4-Jahres-Zyklus",
    "b": "<p>Viele beschreiben den Kryptomarkt als etwa vierjährigen, wiederkehrenden Zyklus: Halving → allmähliche Rallye → euphorischer Gipfel („Bullenmarkt-Top“) → langer, schmerzhafter Rückgang („Bärenmarkt“) → Erholung → nächstes Halving. WICHTIG: Das ist ein BEOBACHTETES MUSTER der Vergangenheit, keine garantierte, mechanische Regel.</p>"
   },
   {
    "t": "Warum ist der vergangene Zyklus keine Garantie?",
    "b": "<p>Jeder Zyklus hatte eine andere Marktgröße, ein anderes regulatorisches Umfeld, einen anderen Grad institutioneller Beteiligung und einen anderen makroökonomischen Hintergrund — mit der Reifung des Marktes können frühere Muster verzerrt werden oder ganz verschwinden. Das Denken „das war schon immer so“ ist eine gefährliche Verallgemeinerung.</p>"
   },
   {
    "t": "Wie geht man verantwortungsvoll damit um?",
    "b": "<p>Die Zyklustheorie kann ein interessanter HINTERGRUND sein, sollte aber NIE die Grundlage für das Timing eines konkreten Trades oder dafür sein, das gesamte Kapital auf eine Richtung zu setzen — dieselben Regeln des Risikomanagements (Positionsgröße, Stop-Loss, Diversifikation) müssen immer gelten.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was passiert beim Bitcoin-Halving?",
    "o": [
     "Die Mining-Belohnung wird halbiert, was das Tempo des neuen Angebots verlangsamt",
     "Jeder Bitcoin-Besitzer erhält eine Belohnung",
     "Die Gesamtmenge an Bitcoin verdoppelt sich",
     "Transaktionsgebühren verschwinden"
    ],
    "e": "Das Halving halbiert die Mining-Belohnung und verlangsamt so das Tempo des neuen Bitcoin-Angebots."
   },
   {
    "q": "Was ist die wichtigste Warnung zur 4-Jahres-Zyklustheorie?",
    "o": [
     "Dass es ein beobachtetes Muster der Vergangenheit ist, keine garantierte Regel für die Zukunft",
     "Dass es eine garantierte, mechanische Regel ohne Ausnahme ist",
     "Dass die Zyklustheorie immer nur für Bitcoin gilt, nie für andere Kryptowährungen",
     "Dass sich der Zyklus auf den Tag genau berechnen lässt"
    ],
    "e": "Die Zyklustheorie ist ein in der Vergangenheit beobachtetes Muster; bei sich ändernden Marktbedingungen gibt es keine Garantie, dass es sich künftig genauso wiederholt."
   },
   {
    "q": "Warum können sich die Muster früherer Marktzyklen mit der Zeit verzerren?",
    "o": [
     "Weil sich der Bitcoin-Code wöchentlich ändert",
     "Weil Zyklen immer exakt gleich lang dauern",
     "Weil es das Halving nicht mehr gibt",
     "Weil sich Marktgröße, Regulierung und Teilnehmerkreis ständig verändern"
    ],
    "e": "Veränderungen bei Marktgröße, institutioneller Beteiligung, Regulierung und makroökonomischem Hintergrund können frühere Muster verzerren."
   },
   {
    "q": "Wie geht man verantwortungsvoll mit der Zyklustheorie um?",
    "o": [
     "Nur am Tag des Halvings handeln",
     "Jede Zyklizität des Marktes völlig ignorieren",
     "Das gesamte Kapital aufgrund des Zyklus auf eine Richtung setzen",
     "Sie als Hintergrund betrachten und die üblichen Risikoregeln beibehalten"
    ],
    "e": "Die Zyklustheorie kann höchstens Hintergrund sein — Positionsgröße, Stop-Loss und Diversifikation müssen immer gelten."
   }
  ]
 },
 "528": {
  "t": "Krypto-Wallets und die Seed Phrase: Grundlagen der Selbstverwahrung",
  "s": "„Not your keys, not your coins“ — warum die Seed Phrase die wichtigsten 12–24 Wörter sind, die du je sehen wirst",
  "cards": [
   {
    "t": "Verwahrte vs. selbstverwahrte Wallet",
    "b": "<p>Bei einer <strong style=\"color:#00D1FF\">verwahrten (Custodial)</strong> Wallet (z. B. einer Börse) hält die PLATTFORM deine privaten Schlüssel — du brauchst nur ein Passwort für den Zugang. Bei einer <strong style=\"color:#00D1FF\">selbstverwahrten (Non-Custodial)</strong> Wallet (z. B. einer Hardware-Wallet) bist DU allein für die privaten Schlüssel verantwortlich.</p>"
   },
   {
    "t": "Was ist eine Seed Phrase?",
    "b": "<p>Die <strong style=\"color:#00D1FF\">Seed Phrase (Wiederherstellungsphrase)</strong> ist eine Liste von 12 oder 24 Wörtern, aus der sich ALLE deine privaten Schlüssel wiederherstellen lassen. Wer deine Seed Phrase kennt, hat denselben Zugriff auf deine Werte, als kenne er dein Passwort — unbegrenzt und unumkehrbar.</p>"
   },
   {
    "t": "„Not your keys, not your coins“",
    "b": "<p>Das ist einer der meistzitierten Grundsätze der Krypto-Community: Liegen deine Werte auf einer Börse, besitzt du TECHNISCH nicht die privaten Schlüssel — die Börse führt einen Buchungseintrag auf deinen Namen. Geht die Börse pleite, wird gehackt oder sperrt Auszahlungen, hängt dein Zugang von ihren Entscheidungen und ihrer Verlässlichkeit ab.</p>"
   },
   {
    "t": "Die häufigsten, fatalen Fehler",
    "b": "<p>Gib deine Seed Phrase NIE auf einer Webseite ein, fotografiere sie nicht mit einem cloud-synchronisierten Handy und schicke sie niemandem — kein legitimer Support, keine Börse und kein „Verifizierungsprozess“ fragt JE nach deiner Seed Phrase. Wer danach fragt, ist ein Betrüger. Die Seed Phrase gehört auf Papier, offline, an einen sicheren Ort (z. B. einen Tresor), nicht digital.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was ist der Hauptunterschied zwischen einer verwahrten und einer selbstverwahrten Wallet?",
    "o": [
     "Es gibt keinen Unterschied, beide Begriffe bedeuten dasselbe",
     "Bei der verwahrten hält die Plattform die privaten Schlüssel, bei der selbstverwahrten der Nutzer",
     "Eine selbstverwahrte Wallet gibt es nur auf Papier, digital ist sie nicht nutzbar",
     "Eine verwahrte Wallet ist immer sicherer als eine selbstverwahrte"
    ],
    "e": "Bei einer verwahrten Wallet (z. B. Börse) hält die Plattform die privaten Schlüssel für den Nutzer; bei einer selbstverwahrten ist der Nutzer für die sichere Aufbewahrung verantwortlich."
   },
   {
    "q": "Was bedeutet der Grundsatz „Not your keys, not your coins“?",
    "o": [
     "Dass man private Schlüssel nie aufschreiben sollte",
     "Dass dein Zugang von Verlässlichkeit und Entscheidungen der Plattform abhängt, wenn du die privaten Schlüssel nicht selbst hältst (z. B. Werte auf einer Börse)",
     "Dass jede Krypto-Wallet gleich sicher ist",
     "Dass Kryptowährungen ohne eigene Wallet immer null wert sind"
    ],
    "e": "Liegen deine Werte auf einer Börse, besitzt technisch die Börse die privaten Schlüssel — dein Zugang hängt von ihrer Stabilität und ihrem guten Willen ab, nicht allein von dir."
   },
   {
    "q": "Welche der genannten Möglichkeiten ist der richtige Umgang mit einer Seed Phrase?",
    "o": [
     "Sie im Support-Chat senden, wenn der Kundendienst der Börse danach fragt",
     "Sie mit einem cloud-synchronisierten Handy fotografieren, um eine Sicherung zu haben",
     "Sie auf einer Webseite eingeben, wenn diese zur „Verifizierung“ oder für den „Support“ danach fragt",
     "Sie offline auf Papier an einem sicheren Ort (z. B. Tresor) aufbewahren und niemandem verraten"
    ],
    "e": "Die Seed Phrase darf nur offline, physisch, an einem sicheren Ort aufbewahrt werden — kein legitimer Dienst fragt digital danach, und man darf sie mit niemandem teilen."
   }
  ]
 },
 "529": {
  "t": "Häufige Krypto-Betrügereien erkennen: Phishing, Rug Pull, Pump-and-Dump",
  "s": "Die eigenen Betrugsarten des Kryptomarkts, die es an einer klassischen Börse so nicht unbedingt gibt",
  "cards": [
   {
    "t": "Phishing",
    "b": "<p><strong style=\"color:#FF3B5C\">Phishing</strong> ist, wenn ein Betrüger eine ECHT WIRKENDE Webseite, E-Mail oder Nachricht schickt, um dich zur Herausgabe deiner Seed Phrase, deines Passworts oder privaten Schlüssels zu verleiten. Typischer Trick: eine dringende gefälschte „Sicherheitswarnung“ oder „Kontoverifizierung“, die auf eine gefälschte, der echten ähnliche Domain führt.</p>"
   },
   {
    "t": "Rug Pull",
    "b": "<p>Bei einem <strong style=\"color:#FF3B5C\">Rug Pull</strong> pushen die Entwickler eines neuen Tokens/Projekts den Hype, sammeln Liquidität von Anlegern ein und ziehen dann PLÖTZLICH die gesamte Liquidität ab und verschwinden — der Wert des Tokens fällt binnen Minuten auf null, das Geld der Anleger ist unwiederbringlich verloren.</p>"
   },
   {
    "t": "Pump-and-Dump",
    "b": "<p>Beim <strong style=\"color:#FF3B5C\">Pump-and-Dump</strong> treibt eine Gruppe koordiniert einen Token mit kleiner Marktkapitalisierung in die Höhe, oft mit Falschmeldungen oder Social-Media-Hype, und verkauft dann am Gipfel die eigenen Bestände — die später per „FOMO“ eingestiegenen Trader bleiben auf dem Verlust sitzen.</p>"
   },
   {
    "t": "Wie schützt man sich davor?",
    "b": "<p>Sei immer misstrauisch, wenn dich jemand DRÄNGT, wenn die versprochene Rendite ZU GUT ist, um wahr zu sein, wenn die Liquidität eines Projekts NICHT GESPERRT ist oder wenn sich die Domain durch kleine Buchstaben von der offiziellen unterscheidet (z. B. „binance-support.com“). Der beste Schutz: Gib deine Seed Phrase NIE und nirgends heraus, und investiere größere Beträge nur in bekannte, geprüfte Projekte.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was kennzeichnet typischerweise einen Phishing-Angriff?",
    "o": [
     "Eine transparente, vorher angekündigte Wartung eines Brokers",
     "Eine reguläre, dokumentierte Gebührenerhöhung einer Börse",
     "Eine echt wirkende, aber gefälschte Webseite/Nachricht, die dich zur Herausgabe von Seed Phrase oder Passwort verleiten will",
     "Der natürliche, langsame Rückgang des Marktes"
    ],
    "e": "Kern des Phishings ist, dass der Betrüger über einen scheinbar legitimen Kanal (gefälschte Webseite, E-Mail) sensible Daten erschleichen will, meist mit Zeitdruck oder einer falschen Warnung."
   },
   {
    "q": "Was passiert bei einem „Rug Pull“?",
    "o": [
     "Die Entwickler bauen das Projekt schrittweise und transparent zurück",
     "Das Projekt lässt ein Audit durchführen und verbessert seine Sicherheit",
     "Die Entwickler ziehen plötzlich die gesamte Liquidität ab und verschwinden, der Token fällt auf null",
     "Die Börse erstattet den Anlegern ihr gesamtes Kapital"
    ],
    "e": "Bei einem Rug Pull ziehen die Entwickler plötzlich die Liquidität aus dem gehypten Projekt ab, der Token bricht ein, und das Geld der Anleger ist unwiederbringlich verloren."
   },
   {
    "q": "Welche dieser Maßnahmen ist KEIN empfohlener Schutz vor Krypto-Betrug?",
    "o": [
     "Die Seed Phrase herausgeben, wenn ein „Support“-Team sie zur Verifizierung verlangt",
     "Größere Beträge nur in bekannte, geprüfte Projekte investieren",
     "Die Domain sorgfältig prüfen, bevor man sensible Daten angibt",
     "Misstrauisch sein, wenn jemand drängt oder zu gute Renditen verspricht"
    ],
    "e": "Die Seed Phrase herauszugeben ist NIE gerechtfertigt — kein legitimer Support fragt danach, und schon die Anfrage ist ein Zeichen für Betrug."
   }
  ]
 },
 "533": {
  "t": "Grundlagen von DeFi (dezentrale Finanzen)",
  "s": "Leihen, verleihen und handeln ohne Bank — was es ist und warum es riskanter ist, als es aussieht",
  "cards": [
   {
    "t": "Was ist DeFi?",
    "b": "<p><strong style=\"color:#00D1FF\">DeFi (Decentralized Finance)</strong> bezeichnet Finanzdienstleistungen (Verleihen, Leihen, Handeln, Versicherung), die STATT einer klassischen Bank oder eines Mittlers mit blockchainbasierter, selbstlaufender Software (Smart Contracts) umgesetzt werden.</p>"
   },
   {
    "t": "Was ist ein Liquiditätspool?",
    "b": "<p>Ein <strong style=\"color:#00D1FF\">Liquiditätspool</strong> ist ein von Nutzern eingezahltes und in einem Smart Contract gesperrtes Paar von Werten (z. B. ETH und ein Stablecoin), das anderen den Handel ohne klassische, zentrale Gegenpartei ermöglicht — die Einzahler (Liquiditätsanbieter) erhalten dafür einen Anteil an den Handelsgebühren.</p>"
   },
   {
    "t": "Was ist Impermanent Loss?",
    "b": "<p><strong style=\"color:#00D1FF\">Impermanent Loss</strong> entsteht in einem Liquiditätspool, wenn die Kurse der beiden eingezahlten Werte stark auseinanderlaufen — der Einzahler hat dann trotz Gebühreneinnahmen WENIGER Wert, als wenn er die beiden Werte einfach getrennt gehalten hätte.</p>"
   },
   {
    "t": "Warum ist es riskanter als eine klassische Bank?",
    "b": "<p>DeFi-Protokolle haben KEINE Einlagensicherung, KEINEN Kundendienst im Fehlerfall, und ein Fehler im CODE des Smart Contracts oder ein Hackerangriff kann zum unwiederbringlichen Verlust des gesamten eingezahlten Betrags führen. Die hohen beworbenen Renditen („APY“) gleichen oft genau dieses Zusatzrisiko aus.</p>"
   }
  ],
  "qs": [
   {
    "q": "Was bedeutet DeFi (Decentralized Finance)?",
    "o": [
     "Eine Entwicklung, die nur die Transaktionsgebühren von Bitcoin senken soll",
     "Digitale Banking-Apps klassischer Banken",
     "Finanzdienstleistungen, umgesetzt mit blockchainbasierten Smart Contracts ohne zentralen Mittler",
     "Ein staatlicher Regulierungsrahmen für Kryptowährungen"
    ],
    "e": "DeFi bezeichnet Finanzdienstleistungen (Verleihen, Handeln usw.), die über blockchainbasierte Smart Contracts ohne klassische Bank oder Mittler umgesetzt werden."
   },
   {
    "q": "Was ist Impermanent Loss in einem Liquiditätspool?",
    "o": [
     "Der vollständige Verlust der Handelsgebühren in jedem Fall",
     "Ein garantierter, fester Jahresverlust von 10 % bei jedem Liquiditätspool",
     "Die vollständige Abschaltung von Liquiditätspools nach einem Hackerangriff",
     "Der Verlust, der entsteht, wenn die beiden im Pool gesperrten Werte kursmäßig stark auseinanderlaufen, sodass der Einzahler weniger Wert hat als beim getrennten Halten"
    ],
    "e": "Impermanent Loss entsteht, wenn sich das Kursverhältnis der beiden Werte im Pool verschiebt — der abgezogene Wert kann dann kleiner sein, als wenn man die Werte getrennt gehalten hätte."
   },
   {
    "q": "Warum ist ein DeFi-Protokoll riskanter als eine klassische Bank?",
    "o": [
     "Weil DeFi-Protokolle immer höhere Gebühren verlangen als Banken",
     "Es ist nicht riskanter, sondern genauso sicher wie eine Bank",
     "Weil DeFi-Protokolle immer Betrug sind",
     "Weil es keine Einlagensicherung gibt und ein Smart-Contract-Fehler oder Hackerangriff zum unwiederbringlichen Verlust der gesamten Einlage führen kann"
    ],
    "e": "DeFi-Protokolle haben weder Einlagensicherung noch Kundendienstschutz — ein Codefehler oder Hackerangriff kann die gesamte Einlage unwiederbringlich vernichten."
   }
  ]
 },
 "541": {
  "t": "Layer-2-Lösungen: Wie skalieren sie die Blockchain?",
  "s": "Warum auf bestehenden Blockchains wie Ethereum „zweite Schichten“ aufgebaut werden",
  "cards": [
   {
    "t": "Das Skalierungsproblem (Grenzen von Layer 1)",
    "b": "Basis-Blockchains (Layer 1) wie Ethereum sind sicher und dezentral, können aber nur begrenzt viele Transaktionen pro Sekunde verarbeiten. Bei hoher Last führt das zu hohen Gas-Gebühren und langsamen Transaktionen — eine Folge des bekannten „Blockchain-Trilemmas“ (Zielkonflikt zwischen Sicherheit, Dezentralisierung und Skalierbarkeit)."
   },
   {
    "t": "Was ist Layer 2?",
    "b": "Layer-2-Lösungen (L2) sind eigenständige Protokolle auf der Basisschicht (Layer 1): Die meisten Transaktionen werden auf L2 verarbeitet (schneller, günstiger), anschließend wird das Endergebnis gebündelt mit kryptografischem Nachweis auf L1 festgehalten. So erben sie die Sicherheit der Basisschicht und erhöhen die Kapazität deutlich."
   },
   {
    "t": "Haupttypen: Rollups",
    "b": "Die heute verbreitetsten L2-Lösungen sind sogenannte „Rollups“: Optimistic Rollups (gehen von korrekten Transaktionen aus und prüfen nur im Streitfall — z. B. Arbitrum, Optimism) und ZK-Rollups (beweisen die Korrektheit sofort mit einem kryptografischen „Zero-Knowledge“-Beweis — z. B. zkSync, Starknet). Beide senken die Gebühren gegenüber L1 drastisch."
   },
   {
    "t": "Was bedeutet das für einen Trader?",
    "b": "Handeln/Überweisen auf L2 kostet typischerweise nur einen Bruchteil der L1-Gas-Gebühren, und die Bestätigung ist schneller. Wichtig: Werte müssen zwischen L1 und L2 „gebridgt“ werden, was eigene Risiken birgt (Bridge-Protokolle waren in der Vergangenheit Ziel von Hackerangriffen) — man sollte also verlässliche, geprüfte Bridges nutzen."
   }
  ],
  "qs": [
   {
    "q": "Warum wurden Layer-2-Lösungen entwickelt?",
    "o": [
     "Um den Kurs von Kryptowährungen künstlich zu erhöhen",
     "Um die begrenzte Transaktionskapazität und hohen Gebühren der Basisschicht (Layer 1) unter Wahrung ihrer Sicherheit zu lösen",
     "Um Basis-Blockchains vollständig zu ersetzen",
     "Weil Basis-Blockchains nicht sicher sind"
    ],
    "e": "Layer-2-Lösungen sollen die meisten Transaktionen schneller und günstiger verarbeiten, während das Endergebnis durch die Sicherheit der Basisschicht geschützt ist."
   },
   {
    "q": "Was ist rollup-basierten Layer-2-Lösungen (Optimistic und ZK-Rollup) gemeinsam?",
    "o": [
     "Beide sind völlig unabhängig von der Basisschicht",
     "Keine von beiden nutzt Kryptografie",
     "Beide arbeiten gleich schnell, es gibt keinen Unterschied",
     "Beide verarbeiten Transaktionen außerhalb der Basisschicht und halten dann das gebündelte Ergebnis auf L1 fest"
    ],
    "e": "Beide Rollup-Typen stützen sich auf die Sicherheit der Basisschicht, verarbeiten aber die meisten Transaktionen außerhalb und halten dann das gebündelte Ergebnis fest — der Unterschied liegt im Korrektheitsnachweis (Annahme vs. kryptografischer Beweis)."
   },
   {
    "q": "Welches Risiko besteht typischerweise beim „Bridging“ von Werten zwischen L1 und L2?",
    "o": [
     "Gar keines, es ist in jedem Fall völlig sicher",
     "Eine Bridge verdoppelt immer den Wert",
     "Die Nutzung einer Bridge ist gesetzlich verboten",
     "Bridge-Protokolle waren bereits Ziel von Hackerangriffen, daher sollte man eine verlässliche, geprüfte Lösung wählen"
    ],
    "e": "Bridge-Protokolle laufen mit komplexem, oft weniger geprüftem Code und waren historisch Ziel mehrerer großer Hacks — die Wahl der Bridge ist daher eine eigene Risikomanagement-Entscheidung."
   }
  ]
 },
 "544": {
  "t": "Krypto-Besteuerung in Ungarn: Grundregeln",
  "s": "Krypto-Gewinne sind eine eigene Steuerkategorie — was ist anders als bei Börsengewinnen?",
  "cards": [
   {
    "t": "Eine eigene Kategorie: „Einkünfte aus Transaktionen mit Krypto-Werten“",
    "b": "In Ungarn fällt der Gewinn aus dem Kryptohandel (z. B. Kauf/Verkauf von BTC, ETH oder Krypto-zu-Krypto-Tausch) in eine eigene, separate Steuerkategorie, getrennt von den Regeln für klassische Kapitalerträge an der Börse (Aktien, ETFs) — wichtig zu wissen: Das ist NICHT derselbe rechtliche Rahmen wie ein langfristiges Investmentkonto (TBSZ) oder ein normales Wertpapierdepot."
   },
   {
    "t": "Grundsteuersatz und Verrechnung",
    "b": "Gewinne aus Krypto-Transaktionen unterliegen 15 % Einkommensteuer, und ähnlich wie bei Börsenregeln können Gewinne und Verluste innerhalb eines Steuerjahres verrechnet werden — versteuert wird nur das Nettoergebnis. Wichtig sind genaue Aufzeichnungen (Datum, Menge, Preis) zu jedem Tausch."
   },
   {
    "t": "Wann entsteht ein steuerpflichtiger Vorgang?",
    "b": "Ein steuerpflichtiger Vorgang entsteht typischerweise, wenn du Krypto in Fiatgeld (z. B. Forint, Euro) umtauschst ODER einen Krypto-Wert in einen anderen (z. B. BTC in ETH) — Letzteres überrascht viele, weil es wirkt, als habe man „kein Geld abgehoben“, rechtlich kann aber auch das als Realisierung (Transaktion) gelten."
   },
   {
    "t": "Keine Steuerberatung — prüfe immer die aktuellen Regeln",
    "b": "Steuerregeln (besonders zur Krypto-Regulierung) sind relativ jung und können sich ändern. Diese Lektion ist eine allgemeine Information und ersetzt NICHT die Beratung durch einen Buchhalter oder Steuerberater — besonders wenn du auch ausländische Börsen/Broker, Staking, DeFi oder NFTs nutzt, wo die Regeln abweichen und komplexer sein können."
   }
  ],
  "qs": [
   {
    "q": "Fällt der Gewinn aus Krypto-Transaktionen in Ungarn in dieselbe rechtliche Kategorie wie Börsen-Kapitalerträge?",
    "o": [
     "Ja, für beide gilt genau dieselbe Regelung",
     "Nein, Krypto ist in Ungarn völlig steuerfrei",
     "Nein, Einkünfte aus Krypto-Transaktionen sind eine eigene, separate Steuerkategorie",
     "Ja, aber nur beim Handel über ein TBSZ-Konto"
    ],
    "e": "Einkünfte aus Krypto-Transaktionen bilden in Ungarn eine eigene Steuerkategorie, getrennt von den Regeln für klassische Wertpapier-Kapitalerträge."
   },
   {
    "q": "Was kann für viele Einsteiger ein überraschender steuerpflichtiger Vorgang bei Krypto sein?",
    "o": [
     "Der Kauf von Krypto mit Forint",
     "Nur der Umtausch in Forint zählt als Vorgang",
     "Die Aufbewahrung von Krypto in einer Hardware-Wallet",
     "Auch der Tausch eines Krypto-Werts in einen anderen (z. B. BTC in ETH) kann als Realisierung gelten, nicht nur der Umtausch in Fiat"
    ],
    "e": "Viele Einsteiger denken nicht daran, dass auch ein Krypto-zu-Krypto-Tausch (z. B. BTC → ETH) als steuerpflichtiger Vorgang gelten kann, nicht nur der tatsächliche Umtausch in Fiatgeld."
   },
   {
    "q": "Warum ist es wichtig zu betonen, dass diese Lektion keine Steuerberatung ist?",
    "o": [
     "Weil die Steuerbehörde Lerninhalte verbietet",
     "Weil Krypto in Ungarn völlig unreguliert ist",
     "Weil die Lektion absichtlich falsche Informationen enthält",
     "Weil sich Steuerregeln ändern können und individuelle Umstände (ausländische Börse, Staking, DeFi, NFTs) anders beurteilt werden können"
    ],
    "e": "Steuerregeln, besonders die relativ junge Krypto-Regulierung, können sich ändern, und individuelle Umstände (ausländische Plattform, Staking, DeFi) beeinflussen die Beurteilung stark — deshalb braucht es für den konkreten Fall eine Fachberatung."
   }
  ]
 }
});
