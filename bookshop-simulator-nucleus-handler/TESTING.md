# Windows-Testplan

Der Test sollte mit einer sauberen Steam-Installation und der aktuellen
stabilen Nucleus-Co-op-Version durchgeführt werden.

## 1. Originaldaten sichern

1. Steam Cloud vor dem Test synchronisieren lassen.
2. Bookshop Simulator und Steam vollständig schließen.
3. Den tatsächlich vorhandenen Spielordner unter
   `%USERPROFILE%\AppData\LocalLow` sichern.
4. Zusätzlich den Steam-Cloud-Ordner unter
   `Steam\userdata\<Steam-ID>\3467040` sichern, falls er existiert.

Nur Testspielstände verwenden. Ein Handler-Prototyp sollte nicht zuerst mit
einem wichtigen Spielstand getestet werden.

## 2. Annahmen kontrollieren

Im Steam-Installationsordner müssen folgende Einträge vorhanden sein:

```text
Bookshop Simulator.exe
Bookshop Simulator_Data\
```

Nach einem normalen Spielstart kontrollieren:

- Prozessname: `Bookshop Simulator.exe`
- Fenstertitel enthält: `Bookshop Simulator`
- genauer Datenordner unter `AppData\LocalLow`
- beide Controller funktionieren einzeln

Abweichungen notieren, weil diese Werte im Handler angepasst werden müssen.

## 3. Paket prüfen und installieren

Im Projektordner:

```bash
python scripts/validate.py
python scripts/build.py
```

Danach `dist/bookshop-simulator-handler-v0.1.0.nc` über **Extract a handler**
in Nucleus importieren und `Bookshop Simulator.exe` auswählen.

## 4. Fensterstart testen

Zunächst nur zwei Spieler und einen Monitor konfigurieren.

Erwartetes Ergebnis:

- beide Instanzen starten;
- keine Instanz beendet die andere;
- beide Fenster besitzen keinen störenden Rahmen;
- jedes Fenster belegt genau eine Bildschirmhälfte;
- beide Instanzen laufen auch ohne Vordergrundfokus flüssig weiter.

Falls die zweite Instanz nicht startet, das Nucleus-Debugprotokoll sichern.
Dann muss wahrscheinlich ein Mutex bestimmt oder die Steamworks-Konfiguration
angepasst werden.

## 5. Controllertrennung testen

In beiden Instanzen bis zu einem steuerbaren Menü oder Spielstand gehen.

| Aktion | Erwartetes Ergebnis |
| --- | --- |
| Controller 1 bedienen | Nur Instanz 1 reagiert |
| Controller 2 bedienen | Nur Instanz 2 reagiert |
| Beide gleichzeitig bedienen | Beide Instanzen reagieren unabhängig |
| Controller 1 trennen | Nur Spieler 1 verliert die Eingabe |
| Controller 1 wieder verbinden | Zuordnung bleibt erhalten |

Bei Doppeleingaben zuerst Steam Input für Bookshop Simulator deaktivieren. Wenn
eine Instanz nur bei aktivem Fenster reagiert, ist eine Anpassung der
Proto-Input-Fokus-Hooks erforderlich.

## 6. Koop-Verbindung testen

1. Nur die erste Instanz starten lassen.
2. Dort ein neues Testspiel als Koop-Host öffnen.
3. In der Lobby warten.
4. Den Nucleus-Dialog zum Start der zweiten Instanz bestätigen.
5. Prüfen, ob Goldberg Lobby Connect die zweite Instanz automatisch verbindet.
6. Falls nicht, in der zweiten Instanz das Mehrspieler-Menü öffnen und nach
   einer sichtbaren Lobby oder einem Beitrittscode suchen.

Erwartetes Ergebnis:

- beide Instanzen haben unterschiedliche Spielernamen;
- beide Spieler befinden sich im selben Laden;
- Aktionen eines Spielers werden beim anderen synchronisiert;
- Speichern, Tageswechsel und erneutes Laden funktionieren.

Wenn keine Lobby gefunden wird, im Protokoll insbesondere nach
`steam_api64`, `Goldberg`, `lobby`, `SteamID` und `Steamworks` suchen.

## 7. Profile und Speichern prüfen

Nach einer kurzen Testsitzung Nucleus ordnungsgemäß schließen und kontrollieren:

- jede Instanz besitzt einen eigenen Nucleus-Benutzerordner;
- die ursprünglichen Spielstände wurden nicht überschrieben;
- der Host-Spielstand lässt sich erneut öffnen;
- die zweite Spieleridentität wird beim erneuten Start wiedererkannt.

## 8. Ergebnis dokumentieren

Für eine gezielte Korrektur werden benötigt:

```text
Nucleus-Version:
Steam-Build-ID:
Windows-Version:
Controller 1:
Controller 2:
EXE-/Prozessname:
Fenstertitel:
LocalLow-Pfad:
Beide Instanzen starten: ja/nein
Fenster korrekt: ja/nein
Controller getrennt: ja/nein
Lobby-Verbindung: ja/nein
Speichern funktioniert: ja/nein
Fehlermeldung:
```
