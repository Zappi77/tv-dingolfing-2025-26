# TV Dingolfing - Saison 2025/26

Statische Webseite mit Spielkarten zur Saison 2025/26 von TV Dingolfing in der Sparda 2. Liga Pro.

Die Seite enthält:

- alle 28 Saisonspiele
- Ergebnisse, Satzstände und Ballpunkte
- Tabellenplatz nach dem jeweiligen Spiel
- Spielnummern und matchIds
- Spieldauer, Zuschauer und Spielhalle
- planmäßige Uhrzeit je Spiel
- Teamlogos und Links zu Teamseiten
- MVPs mit Spielerinnenlinks
- Kurzberichte aus VBL-Spielartikeln bzw. neutralen Spieldaten
- getrennte Links zu Spieldetails, offiziellem SAMS-Spielbericht, VBL-Spielstatistik, Spielartikeln und YouTube-Video
- Punkteverlauf als Kreis-Kette
- Tabellenverlauf und Abschlusstabellen
- Kreuztabelle
- Saisonbilanz
- Dingolfinger MVP-Auswertung
- YouTube-Direktlinks für alle 28 Spiele

## Dateien

Die Seite besteht nur aus statischen Dateien:

- `index.html` - HTML-Struktur
- `styles.css` - Layout und Responsive Design
- `app.js` - Rendering, Filter, Sortierung und Berechnungen
- `games.js` - Spieldaten, Links, Logos, MVPs und YouTube-Aufrufe
- `cross-table.js` - Kreuztabelle der Liga

Es gibt keinen Build-Schritt und keine Server-Abhängigkeit.

## Lokal anschauen

Im Projektordner:

```bash
python3 -m http.server 8000
```

Danach im Browser öffnen:

```text
http://localhost:8000/
```

## Veröffentlichung auf knud-zabrocki.de

Empfohlen ist eine statische Unterseite auf dem Webspace.

1. Per FTP/SFTP oder Webhosting-Dateimanager einen Ordner anlegen, zum Beispiel:

```text
/tv-dingolfing-2025-26/
```

2. Diese fünf Dateien in den Ordner hochladen:

```text
index.html
styles.css
app.js
games.js
cross-table.js
```

3. Danach sollte die Seite erreichbar sein unter:

```text
https://knud-zabrocki.de/tv-dingolfing-2025-26/
```

## In WordPress einbinden

Wenn die Seite als eigene statische Unterseite auf dem Webspace liegt, kann sie in WordPress per Custom-HTML-Block eingebettet werden:

```html
<iframe
  src="https://knud-zabrocki.de/tv-dingolfing-2025-26/"
  style="width:100%; height:900px; border:0;"
  loading="lazy">
</iframe>
```

Bei sehr langer Seite kann die Hoehe erhoeht werden. Alternativ ist ein normaler Link auf die Unterseite oft sauberer.

## GitHub Pages

Falls ein Repository angelegt wird, kann es auch direkt mit GitHub Pages veroeffentlicht werden:

Repository:

```text
https://github.com/Zappi77/tv-dingolfing-2025-26
```

1. GitHub-Repository oeffnen.
2. `Settings` -> `Pages`.
3. `Deploy from a branch` auswaehlen.
4. Branch `main`, Ordner `/root` waehlen.
5. Speichern.

Danach stellt GitHub eine Pages-URL bereit, typischerweise:

```text
https://zappi77.github.io/tv-dingolfing-2025-26/
```

Diese URL kann ebenfalls in WordPress verlinkt oder per iframe eingebettet werden.

## Daten aktualisieren

Die meisten Inhalte stehen in `games.js`.

Typische Anpassungen:

- YouTube-Aufrufe: `youtubeViews`
- Stichtag der YouTube-Aufrufe: `youtubeViewsDate`
- neue/andere Links: `videoUrl`, `videoUnavailable`, `articleUrl`
- Spieltexte: `gameSummaries`
- MVPs: `mvps`
- Logos: `teamLogoUrls`

Nach Aenderungen:

```bash
git add .
git commit -m "Update season data"
git push
```

## Hinweise

Die Teamlogos, Spieldetails, Statistik-PDFs, Spielartikel und YouTube-Videos werden extern verlinkt. Bildergalerien sind derzeit nicht hinterlegt. Im Footer verweisen Impressum und Datenschutz auf die entsprechenden Seiten von knud-zabrocki.de.

## Änderungshistorie

### 29.06.2026

- Projekt aus der Straubing-Vorlage für TV Dingolfing angelegt
- 28 Dingolfinger Ligaspiele aus der offiziellen VBL-Teamseite übernommen
- Einzelsatzergebnisse, Ballpunkte, Spielnummern und matchIds ergänzt
- planmäßige Uhrzeiten, Spielhallen, Zuschauer und Spieldauer aus VBL-Daten ergänzt
- Tabellenplatz nach jedem Dingolfinger Spiel aus allen 210 Ligaergebnissen berechnet
- MVPs mit Spielerinnenprofilen aus den VBL-Spieldetails ergänzt
- Artikel-Links und Kurzberichte aus den VBL-Spieldetailseiten ergänzt
- bekannte YouTube-Direktlinks aus bereits bearbeiteten Teamseiten übernommen
- die letzten vier Suchlinks für die Spiele gegen Hörde und Berlin durch verifizierte Direktlinks ersetzt; damit sind alle 28 Spiele direkt verlinkt
- YouTube-Aufrufzahlen aller 28 Videos mit Stichtag 29.06.2026 erfasst
- Bildergalerie-Links vorerst nicht hinterlegt
- Punkteverlauf, Tabellenverlauf, Abschlusstabellen, Kreuztabelle und Saisonbilanz angepasst
- externen Linkcheck fuer 114 eindeutige VBL-/SAMS-/Logo-/Teamlinks durchgeführt

### 05.07.2026

- offiziellen SAMS-Spielbericht und VBL-Spielstatistik je Spiel getrennt verlinkt
- VBL-Spielstatistiken nach dem Schema `https://live.volleyball-bundesliga.de/2025-26/Women/[SPIELNUMMER].pdf` ergänzt; 24 PDFs sind erreichbar, vier werden als nicht verfügbar gekennzeichnet
- VBL-Spielartikel aus den Spieldetails mit aussagekräftigen Titeln verlinkt
- Kurzberichte für alle 28 Partien auf jeweils drei Sätze geprüft
- Footer mit Copyright, Impressum und Datenschutz ergänzt
- Datei- und Teambenennungen geprüft
