# Entwicklungs-Tickets für zukünftige Erweiterungen

Hier sind strukturierte Tickets, die von anderen KI-Codern oder Entwicklern direkt umgesetzt werden können, um die **Birdwatch**-App zu erweitern.

---

## Ticket #1: Integration von Vogelstimmen (Audio-Player)

### Beschreibung
Nutzer sollen im Lexikon ([BirdCatalog.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/BirdCatalog.jsx)) echten Vogelgesang abspielen können. Dies hilft dabei, die Vögel im eigenen Garten auch akustisch zu identifizieren.

### Technische Umsetzung
1. Nutze die öffentliche, kostenlose [xeno-canto API](https://xeno-canto.org/explore/api), um Audio-Dateien (MP3s) für die jeweiligen wissenschaftlichen Namen der Vögel (z. B. *Turdus merula*) abzurufen, oder hinterlege kurze, lizenzfreie MP3-Dateien lokal im Ordner `public/audio/`.
2. Erweitere [presetBirds.js](file:///Users/sebastianknecht/Downloads/birdwatch/src/data/presetBirds.js) um ein optionales Feld `audioUrl` oder einen lokalen Pfad.
3. Erstelle eine neue React-Komponente `src/components/AudioPlayer.jsx` mit Play/Pause-Buttons, einer Ladeanzeige und Lautstärkeregelung unter Verwendung des HTML5 `<audio>`-Elements.
4. Finde ein schönes, naturnahes Icon für den Play-Button (z. B. `Volume2` oder `Play` aus `lucide-react`).
5. Binde den Player in die Lexikon-Karten in [BirdCatalog.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/BirdCatalog.jsx) ein.

### Akzeptanzkriterien
- [ ] Jede Vogelkarte im Lexikon verfügt über einen Audio-Button.
- [ ] Beim Klicken wird der typische Gesang abgespielt; ein erneuter Klick pausiert das Audio.
- [ ] Wenn ein anderes Audio gestartet wird, stoppt das vorherige automatisch.
- [ ] Das Interface blockiert nicht während des Ladevorgangs der MP3.

---

## Ticket #2: Wetter-Tracking für Sichtungen

### Beschreibung
Das Wetter hat großen Einfluss auf die Aktivität von Vögeln. Dieses Ticket soll beim Eintragen einer Sichtung automatisch die aktuellen Wetterbedingungen (Temperatur, Bewölkung, Niederschlag) erfassen, um Korrelationen im Dashboard aufzuzeigen.

### Technische Umsetzung
1. Registriere einen kostenlosen API-Key bei einem Wetterdienst (z. B. [OpenWeatherMap](https://openweathermap.org/api) oder nutze eine freie API wie [open-meteo.com](https://open-meteo.com/)).
2. Erweitere [SightingForm.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/SightingForm.jsx):
   - Nutze die Browser-Geolokalisation (`navigator.geolocation`), um den Standort des Nutzers abzufragen (nur mit Erlaubnis).
   - Rufe beim Laden des Formulars das aktuelle Wetter für diese Koordinaten ab.
   - Füge unsichtbare oder editierbare Felder für `temperatur` (in °C) und `wetterZustand` (z. B. "Sonnig", "Regen") hinzu.
3. Erweitere das Datenmodell in `App.jsx` und `storage.js`, sodass Wetterdaten in der Sichtung gespeichert werden.
4. Zeige das Wettersymbol (z. B. Sonne, Wolke, Regen) in den Tagebucheinträgen in [SightingHistory.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/SightingHistory.jsx) an.
5. **Bonus**: Zeige im Dashboard ein kleines Diagramm, das anzeigt, bei welchem Wetter die meisten Vögel gesichtet wurden.

### Akzeptanzkriterien
- [ ] Die App fragt nach Erlaubnis für den Standort und ruft Wetterdaten ab.
- [ ] Neue Sichtungen speichern Temperatur und Wetterschlüssel.
- [ ] Wetterdaten werden im Tagebuch visuell ansprechend mit Icons dargestellt.
- [ ] Das Speichern funktioniert auch ohne Internetverbindung oder bei abgelehnter Standortfreigabe (Fallbacks).

---

## Ticket #3: Futterstellen & Gartenbereiche erfassen (COMPLETED - Antigravity)

### Beschreibung
Nutzer haben oft mehrere Stationen im Garten (z. B. ein Futterhaus auf der Terrasse, eine Vogeltränke auf dem Rasen, Nistkästen am Baum). Sichtungen sollen einer Futterstelle oder einem Gartenbereich zugeordnet werden können.

### Technische Umsetzung
1. Erstelle eine neue Datenstruktur für Gartenbereiche (Settings-basiert, standardmäßig: "Futterhaus", "Vogeltränke", "Boden/Rasen", "Hecke/Baum").
2. Erweitere [SightingForm.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/SightingForm.jsx) um ein Dropdown-Auswahlfeld (`location`), in dem der Nutzer den Sichtungsort auswählen kann.
3. Speichere das Feld `location` im Sichtungs-Objekt.
4. Erweitere [SightingHistory.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/SightingHistory.jsx) um einen Filter nach Sichtungsort.
5. Erstelle ein Kreisdiagramm (Donut Chart) im [Dashboard.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/Dashboard.jsx), das die Verteilung der Sichtungen nach Gartenbereich aufzeigt (z. B. "60% am Futterhaus").

### Akzeptanzkriterien
- [x] Beim Eintragen kann ein Sichtungsort gewählt werden.
- [x] Einträge im Tagebuch zeigen den Ort als dezentes Badge an.
- [x] Das Dashboard zeigt grafisch an, welcher Bereich im Garten am beliebtesten ist.
- [x] Der Filter im Tagebuch aktualisiert die Liste sofort bei Änderung der Ortsauswahl.

---

## Ticket #4: CSV- & PDF-Statistik-Export

### Beschreibung
Nutzer möchten ihre Beobachtungen ausdrucken oder in Excel analysieren. Es soll die Möglichkeit geben, das Tagebuch als CSV-Tabelle oder als formatierten PDF-Bericht herunterzuladen.

### Technische Umsetzung
1. **CSV-Export**:
   - Erstelle in [SightingHistory.jsx](file:///Users/sebastianknecht/Downloads/birdwatch/src/components/SightingHistory.jsx) eine Funktion, die das `sightings`-Array in ein kommagetrenntes Textformat (CSV) umwandelt.
   - Füge Header hinzu: `ID, Datum, Vogelart, Anzahl, Notizen`.
   - Erstelle einen Download-Link mit MIME-Type `text/csv`.
2. **PDF-Export (Druckoptimierung)**:
   - Nutze CSS-Page-Breaks und ein spezielles Print-Stylesheet (`@media print`) in [index.css](file:///Users/sebastianknecht/Downloads/birdwatch/src/index.css), damit das Tagebuch beim Drücken von `Strg+P` / `Cmd+P` als sauberes, formatiertes Dokument ausgedruckt wird.
   - Entferne Navigationsleisten, Theme-Toggle und Formulare aus der Druckansicht (`display: none`).
   - Füge einen Button "PDF-Bericht drucken" hinzu, der einfach `window.print()` aufruft.

### Akzeptanzkriterien
- [ ] Der CSV-Export generiert eine valide Datei, die sich in MS Excel / Google Sheets öffnen lässt (Umlaute und Datumsformate prüfen).
- [ ] Die Druckansicht blendet das Hauptmenü aus und formatiert das Tagebuch lesefreundlich als einspaltiges Dokument für A4-Papier.
