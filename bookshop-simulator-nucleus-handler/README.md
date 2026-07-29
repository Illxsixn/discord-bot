# Bookshop Simulator – Nucleus-Co-op-Handler

Experimenteller Handler für **Bookshop Simulator** von Blep Games:

- Steam-App-ID: `3467040`
- Ziel: zwei Spieler an einem Monitor
- Eingabe: zwei XInput-kompatible Controller
- Spielversion: Steam 1.0 oder neuer

Das Spiel besitzt seit Version 1.0 einen offiziellen Koop-Modus für bis zu vier
Spieler. Der Handler startet pro Spieler eine eigene Instanz, teilt den
Bildschirm auf, isoliert die Controller und stellt für jede Instanz eine eigene
Steamworks-Identität bereit.

## Status

Der Handler ist ein **unverifizierter Prototyp**. Seine Struktur und Optionen
entsprechen der aktuellen Nucleus-Co-op-Handler-API, aber ein vollständiger
Funktionstest benötigt Windows, das installierte Steam-Spiel und zwei
Controller. Besonders die Steam-Lobby-Verbindung der neuen Spielversion muss
noch praktisch bestätigt werden.

## Voraussetzungen

1. Eine aktuelle Version von
   [Nucleus Co-op](https://github.com/SplitScreen-Me/splitscreenme-nucleus).
2. Eine unveränderte Steam-Installation von Bookshop Simulator.
3. Zwei Controller, die Windows als XInput-Geräte erkennt.
4. Genügend Leistung für zwei gleichzeitig laufende Spielinstanzen.

Vor dem ersten Test:

1. Das Spiel einmal normal über Steam starten.
2. Prüfen, ob beide Controller einzeln im Spiel funktionieren.
3. Das Spiel vollständig schließen.
4. Die Spielstände sichern.

## Installation

### Fertiges Paket

In Nucleus Co-op das Symbol **Extract a handler** auswählen und anschließend
`dist/bookshop-simulator-handler-v0.1.0.nc` öffnen.

Nucleus fragt danach nach der ausführbaren Datei. Auswählen:

```text
...\SteamLibrary\steamapps\common\Bookshop Simulator\Bookshop Simulator.exe
```

### Paket selbst erzeugen

Python 3 aus dem Projektordner ausführen:

```bash
python scripts/build.py
```

Das Skript validiert zuerst den Handler und erzeugt danach das `.nc`-Paket im
Ordner `dist`.

## Einrichtung für zwei Spieler

1. Beide Controller anschließen.
2. Den Handler in Nucleus auswählen.
3. Zwei Spieler auf denselben Monitor ziehen.
4. Für einen 16:9-Monitor zuerst die vertikale Aufteilung ausprobieren.
5. **Play** auswählen.
6. In der ersten Instanz ein Koop-Spiel erstellen und in der Lobby warten.
7. Erst danach den Nucleus-Dialog bestätigen, der die zweite Instanz startet.
8. Die zweite Instanz sollte über Goldberg Lobby Connect beitreten.

Wenn beide Fenster auf denselben Controller reagieren, in Steam unter
**Eigenschaften → Controller** Steam Input für das Spiel deaktivieren und
erneut testen.

## Was der Handler macht

- erzwingt Unity-Fenstermodus und die von Nucleus vorgegebene Auflösung;
- positioniert jede Instanz in ihrem Bildschirmbereich;
- trennt die XInput-Controller über Proto Input;
- hält beide Fenster für Controller-Eingaben aktiv;
- isoliert Daten unter `AppData\LocalLow`;
- nutzt Nucleus' integrierte Goldberg-Unterstützung für getrennte lokale
  Steam-Identitäten und Lobby-Verbindung.

Das Paket enthält keine ausführbaren Fremddateien und verändert nicht die
ursprüngliche Spielinstallation.

## Bekannte Unsicherheiten

- Der öffentlich ermittelte Dateiname lautet `Bookshop Simulator.exe`. Falls
  die installierte Version anders heißt, muss `Game.ExecutableName` angepasst
  werden.
- Als Unity-Datenpfad wird
  `AppData\LocalLow\Blep Games\Bookshop Simulator` angenommen. Der tatsächliche
  `CompanyName`-Ordner muss beim ersten Windows-Test kontrolliert werden.
- Das Spiel bietet Steam-Einladungen, aber offenbar keinen dokumentierten
  nativen LAN-Modus. Daher hängt der lokale Beitritt von der Kompatibilität
  zwischen der aktuellen Steamworks-Implementierung und Goldberg ab.
- Der genaue Fenstertitel und die verwendete Controller-API können erst am
  laufenden Spiel endgültig bestätigt werden.

## Testinformationen

Bei einem Fehler werden folgende Angaben benötigt:

- Nucleus-Co-op-Version;
- Bookshop-Simulator-Buildnummer;
- Controller-Modelle;
- ob beide Fenster starten und korrekt angeordnet werden;
- ob jeder Controller nur sein eigenes Fenster steuert;
- ob die zweite Instanz die Lobby findet;
- Nucleus-Debugprotokoll und genaue Fehlermeldung;
- tatsächlicher Ordnername unter `%USERPROFILE%\AppData\LocalLow`.

Die Prüfschritte stehen ausführlich in [TESTING.md](TESTING.md).

## Quellen

- [Steam-Seite des Spiels](https://store.steampowered.com/app/3467040/Bookshop_Simulator/)
- [Offizielle Anleitung zum Erstellen von Handlern](https://www.splitscreen.me/docs/create-handlers/)
- [Nucleus Handler API](https://www.splitscreen.me/docs/handler-api/)
- [Proto Input-Dokumentation](https://www.splitscreen.me/docs/protoinput/)
