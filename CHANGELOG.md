# Changelog

## v3.0.4 - 2026-12-01

- Anmeldung und Abruf an die aktuelle Schulmanager-Webseite angepasst.
- Tests für den direkten Login und die Versionskennung der Webseite ergänzt.
- Updated sign-in and data retrieval for the current Schulmanager website.

## v3.0.3 - 2026-12-01

- Zeitplanung, Container-Healthcheck und Schutz vor überschneidenden Abrufen verbessert.
- Playwright 1.65.1, Nodemailer 10.6.1 und dotenv 18.0.10.
- Improved scheduler, container health check and protection against overlapping runs.

## v3.0.1 - 2026-10-22

### Funktionen

- Die lokal erprobte modulare Erweiterung wird zur Funktionsbasis: Hausaufgaben, Fehlzeiten, Einträge, stundengenaue Historie, Klassenarbeiten und Stundenplan.
- Getrennte Erfassung und Änderungsmails pro Bereich, gemeinsamer Login, stille Ausgangsstände, persistente Zustände, Snapshots, Berichte, Mailvorschauen und Postausgang.
- Nachweise für neu, geändert, entfernt und wieder vorhanden mit `firstSeenAt` und Änderungszeit. Leere Antworten benötigen drei erfolgreiche Bestätigungen; Fehlerantworten überschreiben gültige Daten nicht.
- Der Stundenplan-Fix verhindert Kollisionen bei mehreren Vertretungen derselben ursprünglichen Stunde und erhält bisherige Erstbeobachtungen. Widersprüchliche Quellkennungen werden als Abruffehler behandelt.
- Run-once, Scheduler, Browser-Login-Helfer und Testmail bleiben erhalten. Mail- und Fehler-Cooldown sowie Modul-Isolation bleiben aktiv.

### Sicherheit und Veröffentlichung

- Node.js 24.22.1 oder neuer innerhalb der Node-24-Reihe wird beim Image-Test erzwungen.
- Die nicht benötigten Pakete `gstreamer1.0-plugins-bad` und `libgstreamer-plugins-bad1.0-0` werden wegen CVE-2025-3887 entfernt; ihre Abwesenheit wird geprüft.
- `dotenv` 18.0.7 und `nodemailer` 10.1.1 übernommen; Playwright 1.62.1, Luxon 3.7.2 und node-cron 4.6.0 bleiben festgesetzt. Ein Lockfile ermöglicht `npm ci`.
- Sicherheitsgehärtetes Image und Compose: UID 1001/GID 10, schreibgeschütztes Root-Dateisystem, `cap_drop: ALL`, `no-new-privileges`, beschränkte Schreibpfade.
- Prüfabläufe aus 2.0.6: ein gemeinsames AMD64-/ARM64-OCI-Archiv, native Laufzeit- und Chromium-Prüfungen, Trivy-Gate, CodeQL, verifizierte Veröffentlichung und Dependabot. Zusätzlich laufen die Watcher-Regressionstests vor einem Build.
- README in Deutsch und Englisch, bereinigte `.env.example`, Release-Notes in beiden Sprachen.

Die Erweiterung basiert auf der lokal getesteten Version. Der Release-Workflow veröffentlicht nur nach erfolgreichen Prüfungen für beide Architekturen.

## v2.0.6 - 2026-10-22

### Sicherheit und Wartung

- Docker-Image mit aktualisierter Node.js-24-Laufzeit neu gebaut; die Veröffentlichung verlangt mindestens `24.22.1` für die Sicherheitskorrekturen vom Oktober 2026.
- Die ungenutzten WebKit-Pakete `gstreamer1.0-plugins-bad` und `libgstreamer-plugins-bad1.0-0` wegen `CVE-2025-3887` entfernt. Chromium bleibt erhalten.
- Die Laufzeitprüfung kontrolliert die Node-Mindestversion und die entfernten Pakete auf AMD64 und ARM64 unabhängig von der Trivy-Datenbank.
- Chromium wird mit einem temporären Profil und einer lokalen Testseite auf Start, Formulareingabe und Darstellung geprüft. Die Prüfungen laufen auf nativen AMD64- und ARM64-Runnern; erst beide zum unveränderten Image-Archiv passenden Prüfnachweise erlauben die Veröffentlichung.
- Regressionstests für die Node-Versionsgrenze und beide betroffenen GStreamer-Pakete ergänzt.

### Funktion

- Keine Änderungen an Hausaufgabenabruf, Zeitplan, Mailversand oder gespeicherten Daten.

## v2.0.5 - 2026-09-27

### Sicherheit und Wartung

- Nodemailer auf `10.0.11` aktualisiert.
- dotenv auf `18.0.4` aktualisiert.
- Luxon `3.7.2`, node-cron `4.6.0` und Playwright `1.62.1` auf die getesteten Versionen festgesetzt.
- Der Security-Workflow enthält jetzt einen zusätzlichen Kompatibilitäts-Smoke-Test für JavaScript-Syntax, dotenv und Nodemailer.
- Das frisch gebaute Testimage hatte keine behebbaren HIGH- oder CRITICAL-Funde in Trivy.
- Ein realer Testmail-Versand mit Nodemailer 10 und dotenv 18 war erfolgreich.

### Funktion

- Keine funktionalen Änderungen am Schulmanager Homework Watcher.

## v2.0.4 - 2026-09-27

### Sicherheit und Wartung

- Nodemailer von `^9.0.1` auf `^9.1.0` angehoben.
- Das Image wird weiterhin frisch auf Basis von Playwright 1.62.1 / Ubuntu Noble gebaut.
- Verfügbare Ubuntu-Sicherheitsupdates werden beim Docker-Build automatisch eingespielt.
- Trivy blockiert weiterhin eine Veröffentlichung bei behebbaren HIGH- oder CRITICAL-Funden.
- Der bewegliche Docker-Tag `latest` wird künftig einmal pro Woche frisch gebaut und geprüft; feste Versions-Tags bleiben unverändert.

### Funktion

- Keine funktionalen Änderungen am Schulmanager Homework Watcher.

## v2.0.3 - 2026-08-30

### Sicherheit

- Playwright von `1.58.2` auf `1.62.1` aktualisiert.
- Docker-Basis auf `mcr.microsoft.com/playwright:v1.62.1-noble` aktualisiert.
- Beim Image-Build werden alle verfügbaren Ubuntu-Sicherheitsupdates per `dist-upgrade` eingespielt.
- Der wöchentliche Trivy-Scan schlägt jetzt bei behebbaren HIGH- oder CRITICAL-Funden mit Fehlerstatus fehl.
- Trivy prüft explizit OS- und Library-Pakete.

### Build und Veröffentlichung

- `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` verhindert unnötige Browser-Downloads während `npm install`, da die Browser bereits im Playwright-Basisimage enthalten sind.
- Docker-Releases werden mit `pull: true` und `no-cache: true` vollständig frisch gebaut.
- Docker-Releases enthalten jetzt SBOM und Build-Provenance.
- `npm` und `npx` werden nach der Installation weiterhin aus dem Runtime-Image entfernt.
- Versionsnummer auf `2.0.3` erhöht.

### Funktion

- Die eigentliche Funktion des Schulmanager Homework Watchers wurde durch dieses Wartungs- und Sicherheitsupdate nicht verändert.

## v2.0.2 - 2026-06-26

### Geändert

- Repository-Struktur bereinigt.
- Versehentlich doppelt eingecheckte Projektkopie entfernt.
- Doppelte Handbuch-PDF im Repository-Stamm entfernt.
- Dokumentation für AMD64 und ARM64 aktualisiert.
- Versionsnummer auf 2.0.2 erhöht.

## v2.0.1 - 2026-06-23

### Geändert

- Veröffentlichung über Docker Hub vorbereitet.
- Automatischen Docker-Build über GitHub Actions ergänzt.
- Versions- und Datumstags für Docker-Images ergänzt.

## v2.0.0 - 2026-04-24

### Neu

- Container-Logs enthalten jetzt automatisch Datum und Uhrzeit im deutschen Format.
- Neue zentrale Logging-Funktion `src/lib/logging.js` eingeführt.
- Automatische Zeitstempel für `console.log`, `console.info`, `console.warn`, `console.error` und `console.debug`.

### Geändert

- `package.json` auf Version `2.0.0` angehoben.
- `src/scheduler.js` bindet die zentrale Logging-Funktion beim Containerstart ein.
- `src/run-once.js` bindet die zentrale Logging-Funktion für manuelle Abrufe und Watcher-Läufe ein.
- `src/test-mail.js` bindet die zentrale Logging-Funktion für Testmail-Ausgaben ein.
- `src/login.js` bindet die zentrale Logging-Funktion für Login-Ausgaben ein.

### Vorteil

- Die Container-Logs sind nun wesentlich besser nachvollziehbar, da jeder Eintrag einen Zeitstempel wie `[24.04.2026 09:27:01]` enthält.
- Besonders bei regelmäßig geplanten Abrufen ist sofort ersichtlich, wann ein Lauf gestartet wurde, wann er beendet wurde und wann eine Mail versendet oder übersprungen wurde.

### Beispiel

```text
[24.04.2026 09:27:00] [scheduler] Starte mit Zeitplan: 0,30 6-21 * * *
[24.04.2026 09:27:00] [scheduler] Zeitzone: Europe/Berlin
[24.04.2026 09:27:00] [watcher] Abruf startet...
[24.04.2026 09:27:01] [watcher] Fertig. Änderungen: neu 0, entfernt 0
[24.04.2026 09:27:01] [watcher] Nachweis: reports/latest-evidence.md
[24.04.2026 09:27:01] [watcher] CSV: reports/watch-window-first-seen.csv
[24.04.2026 09:27:01] [watcher] Keine Mail versendet. Vorschau: mail/latest-mail.txt
```

## v1.0.0 - 2026-03-04

### Erste öffentliche Version

- Regelmäßiger Abruf sichtbarer Hausaufgaben im Schulmanager.
- Erkennung neuer und entfernter Einträge.
- Dokumentation des Zeitpunkts „erstmals erkannt“.
- Versand von HTML- und Text-E-Mails.
- Testmail-Funktion.
- Manuell auslösbarer Sofort-Abruf.
- Rotation von Laufzeitdaten.
- Dokumentation für die Einrichtung auf einem UGREEN NAS mit UGOS Pro.
