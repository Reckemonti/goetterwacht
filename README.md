# Götterwacht

Nordisches Wellen-Überlebensspiel im Browser. Eine einzige HTML-Datei, keine Installation, kein Server.

**Spielen:** https://reckemonti.github.io/goetterwacht/  (aufs Handy: «Zum Home-Bildschirm»)

## Spielprinzip
- 4 Götter mit eigenem Fokus: **Donar** (Donnerschlag, Donnerhämmer mit Kettenblitz, Blitze), **Ulfr** (Axtschwung, kreisende Äxte, Wurfäxte, Blutrausch, Kriegsschrei), **Skadi** (Speerstoss, Eisspeere, Wurfspeere, Frostbiss), **Hel** (Totenbeschwörerin: Seelenernte mit der Sense, gefallene Gegner stehen als Skelette auf, Totenheer, Seelenfeuer, Ulti «Helheim öffnet sich»)
- Gemeinsam: Walküren-Schar, Walküren-Zirkel, Rollende Fässer, Runenkreis, Göttlicher Einschlag (Ulti je nach Gott)
- Verschmelzungen, Kombos, Stufe-5-Erwachen, Schicksalswurf alle 9 Stufen (Segen und Flüche)
- Wellen mit Fäulnis-Stufen, Elite-Gegnern, Wolfshorden, Bogenschützen, bis zu 5 Bossen gleichzeitig
- 6 grosse Bosse (Hrungnir, Hrimfang, Surtrs Glut, Nidhögg, Modgud, Fafnir) und 9 Wächter-Typen
- Ereignisse: Blutmond, Nebel; Schreine mit kurzen Segen
- **Welten:** Start im Menü mit «Kämpfen» oder «Gemeinsam», dann Welt und Gott wählen, «Kampf starten». Sechs Welten: Midgard, Niflheim, Jötunheim, Muspelheim, Helheim und Ragnarök. Sie öffnen sich mit der **Macht** (Schmiede, Heldengrad, Pfade): 0, 15, 35, 55, 80, 110; Niflheim auch mit Welle 20 in Midgard. Jede Welt hat eigene Karten mit Mauern, Engstellen und Abgründen, eigene Gegner, Fallen und Gefahren. Wer stehen bleibt, wird getroffen. Nach dem Spiel geht es direkt zur Weltenwahl oder ins Hauptmenü.
- Götterschmiede: 15 Upgrades (jede neue Welt bringt mehr Ränge), 15 freischaltbare Fähigkeiten, Vidar als Verbündeter, Heldengrad bis 10, ab Jötunheim bis 20. Dazu ein **Pfad je Welt**: Niflheim mit 10, die vier höheren Welten mit je 7 Fähigkeiten, dauerhaft mit Runen gekauft. Ein Pfad wirkt in seiner Welt und in allen höheren.
- Gaben beim Stufenaufstieg: dazu Frostnova, Eiszapfenregen, Zähigkeit, Runenwissen, Scharfblick
- **Götterschmiede** in der Ruhmeshalle: jeden Gott einzeln mit Seelen bis Stufe 10 leveln (mehr Leben, Schaden, Tempo und eine eigene Stärke); sichtbar mächtiger bei Stufe 1, 4, 7 und 10 (Goldbeschläge, Schulterpanzer und grössere Waffe, leuchtende Rune und Aura, göttliche Krone mit Funken)
- **Runde fortsetzen:** Eine Solo-Runde wird laufend gespeichert. Nach der Heldenwahl fragt das Spiel «Fortfahren» oder «Neues Spiel».
- **Götterschmiede pro Held:** Jeder Gott hat seine eigene Schmiede. Nach der Heldenwahl «Götterschmiede <Held>» oder gleich starten, im Koop für beide Spieler.
- **Spielstände:** Unter «Spielstand» gibt es drei Plätze (zum Beispiel für verschiedene Spieler), jeder lässt sich löschen (zweimal tippen).
- **Gaben wählen:** Schalter im Spiel unten rechts über der Karte («Gaben: Kampf / Pause / Auto») mit drei Stellungen: «im Kampf wählen» (das Spiel läuft weiter, Knopf «✦ Gabe wählen», auch solo), «Spiel hält an» oder «automatisch» für alle, die nur kämpfen wollen. Ab Stufe 15 gibt es seltener neue Gaben, dafür je +3 % Schaden
- **Online-Koop für 2 bis 3 Spieler:** «Koop» → «Online mit Link», Welt wählen, dann öffnet sich die **Lobby** mit dem Link. Dort sieht jeder alle Spieler, gibt seinen Namen ein, wählt einen freien Gott und tippt auf «Bereit»; der Gastgeber startet. Jeder kann frei laufen und wählt seine Gaben selbst. Schicksalswürfe, Pausen und Meldungen sehen alle, über die Todesmünze wird abgestimmt (Mehrheit, 15 Sekunden). Zahl und Stärke der Gegner richten sich nach der Spielerzahl. Wer die Verbindung verliert, kommt mit dem gleichen Link zurück.
- **Koop zu zweit an einem Gerät:** gemeinsame Wellen, jeder mit eigenem Gott, eigener Lebensleiste und eigenen Waffen; abwechselnd Karten wählen; wer fällt, wird vom anderen wiederbelebt (3 Sekunden danebenstehen); vorbei erst, wenn beide liegen. Gegner sind zu zweit zahlreicher und zäher
- 22 Erfolge, Schadens-Statistik, eigene Musik (Menü, Kampf in Midgard, Kampf in Niflheim, Boss; wächst mit der Gefahr), 40 eigene Töne mit Richtung und Entfernung, Vibration auf dem Handy

## Steuerung
PC: `W` `A` `S` `D` oder Pfeiltasten, `Esc` Pause. Handy: Daumen aufs Feld und ziehen.
Online-Koop: jeder steuert normal auf seinem Gerät. Koop am gleichen Gerät: Spieler 1 `W` `A` `S` `D`, Spieler 2 Pfeiltasten. Auf Handy oder Tablet steuert die linke Bildhälfte Spieler 1, die rechte Spieler 2.

## Spielstand
Automatisch im Browser. **Mitnehmen** (in der Pause oder unter «Spielstand») bringt alles samt laufender Runde auf ein anderes Gerät: QR-Code scannen, Link öffnen oder Datei laden.

## Dateien
| Datei | Zweck |
| --- | --- |
| `index.html` | Spielbare Version |
| `quelle-claude-artifact.html` | Gleicher Code für die claude.ai-Version |
| `manifest.webmanifest`, `icon-*.png` | App-Symbol für den Home-Bildschirm |
| `werkzeuge/build.sh` | Baut `index.html` aus `quelle-claude-artifact.html` |
| `werkzeuge/sim.js` | Autopilot-Simulation fürs Balancing (`node sim.js <html-datei\|-> <runden> <maxWelle> [schmiede-json\|-] [h\|-] [eis: all\|json\|-]`, mit `PW_CHANNEL=msedge` für das installierte Edge, `WORLD=eis` für Niflheim, `HERO=0..10` für die Heldenstufe, `COOP=1` für zwei Bots zusammen, `SEED=<zahl>` für wiederholbare Läufe) |
| `werkzeuge/qa.js` | Klick-Test aller Menüs auf Handygrösse, inklusive Koop |
| `werkzeuge/online-wieder.js` | Online-Koop: Spieler 1 kurz offline, Gast kommt trotzdem rein (braucht Internet) |
| `werkzeuge/online-qa.js` | Online-Koop-Test mit zwei Fenstern (ohne Internet; `NETZ=echt` über PeerJS) |
| `werkzeuge/online-zurueck.js` | Online-Test: der Gast verliert mitten in der Runde die Verbindung und steigt mit dem gleichen Link wieder ein (`NETZ=echt` für echtes Netz) |
| `werkzeuge/ton-test.js` | Ton-Test: alle Klänge vorhanden, hörbar, nicht übersteuert; Musikwechsel im echten Spiel |
| `werkzeuge/online-3spieler.js` | Online-Test mit drei Spielern: Lobby, Schicksal, Todesmünze, Pause, Abbruch, Ende (`PEERJS=ordner` prüft echtes WebRTC mit eigenem Vermittler) |
| `werkzeuge/online-ruckeln.js` | Misst über eine absichtlich schlechte Leitung, wie flüssig das Bild beim Mitspieler ist (auch für alte Versionen zum Vergleich) |
| `STATUS.md` | Stand und Änderungen |
| `PLAN.md` | Offene Aufgaben (GW-1 bis GW-8) und Routine-Entscheide |
| `werkzeuge/gw34-headless.test.cjs` | Test Münzwurf und Credit (`node werkzeuge/gw34-headless.test.cjs`) |
| `werkzeuge/gw37-headless.test.cjs` | Test Götterschmiede (`node werkzeuge/gw37-headless.test.cjs`) |
| `werkzeuge/mitnehmen.js` | Test Spielstand mitnehmen: Link, QR-Code, Datei, Platzwahl, fremde und kaputte Links (`node werkzeuge/mitnehmen.js index.html`) |
| `werkzeuge/gw38-headless.test.cjs` | Test Koop: Spielertausch, Kartenreihenfolge, Wiederbeleben, Leine, Gegner zu zweit, Solo unverändert, Spielstand (`node werkzeuge/gw38-headless.test.cjs`) |
| `werkzeuge/gw36-headless.test.cjs` | Test Welten, Menü, Schmiede-Stufen, Pfad nach Niflheim, neue Gaben, Spielstand v34 (`node werkzeuge/gw36-headless.test.cjs`) |
