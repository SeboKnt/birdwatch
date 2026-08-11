import React, { useState } from "react";
import { presetBirds } from "../data/presetBirds";
import { presetLocations, getLocationDetails } from "../data/gardenLocations";
import { Trash2, Search, ArrowUpDown, Download, Upload } from "lucide-react";

export default function SightingHistory({ sightings, onDeleteSighting, onImportSightings }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBirdId, setFilterBirdId] = useState("all");
  const [filterLocationId, setFilterLocationId] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc"); // date-desc, date-asc, count-desc

  // Format date helper
  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      const compareDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      
      const timeStr = date.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
      
      if (compareDate.getTime() === today.getTime()) {
        return `Heute um ${timeStr}`;
      } else if (compareDate.getTime() === yesterday.getTime()) {
        return `Gestern um ${timeStr}`;
      } else {
        return `${date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" })} um ${timeStr}`;
      }
    } catch (e) {
      return isoString;
    }
  };

  const getBirdDetails = (birdId, customName) => {
    if (birdId === "custom") {
      return {
        name: customName || "Andere Vogelart",
        emoji: "❓",
        color: "linear-gradient(135deg, #7f8c8d 0%, #95a5a6 100%)"
      };
    }
    const preset = presetBirds.find(b => b.id === birdId);
    return preset || {
      name: birdId,
      emoji: "🐦",
      color: "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)"
    };
  };

  // Filter and Search logic
  const filteredSightings = sightings.filter((s) => {
    const details = getBirdDetails(s.birdId, s.customName);
    const matchesSearch = 
      details.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.notes && s.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterBirdId === "all" || s.birdId === filterBirdId;
    const matchesLocation = 
      filterLocationId === "all" || 
      (filterLocationId === "unknown" && (!s.location || s.location === "unknown" || s.location === "")) ||
      s.location === filterLocationId;
    
    return matchesSearch && matchesFilter && matchesLocation;
  });

  // Sort logic
  const sortedSightings = [...filteredSightings].sort((a, b) => {
    if (sortBy === "date-desc") {
      return new Date(b.timestamp) - new Date(a.timestamp);
    }
    if (sortBy === "date-asc") {
      return new Date(a.timestamp) - new Date(b.timestamp);
    }
    if (sortBy === "count-desc") {
      return b.count - a.count;
    }
    return 0;
  });

  // Export Data helper
  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sightings, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `birdwatch_export_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import Data helper
  const handleImportData = (e) => {
    const fileReader = new FileReader();
    if (!e.target.files || e.target.files.length === 0) return;
    
    fileReader.readAsText(e.target.files[0], "UTF-8");
    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed)) {
          // Basic validation to check keys
          const isValid = parsed.every(item => item.id && item.birdId && item.count !== undefined && item.timestamp);
          if (isValid) {
            onImportSightings(parsed);
            alert("Daten erfolgreich importiert!");
          } else {
            alert("Ungültiges Dateiformat. Bitte exportierte JSON-Dateien von Birdwatch verwenden.");
          }
        } else {
          alert("Import fehlgeschlagen. Die Datei muss eine Liste von Sichtungen enthalten.");
        }
      } catch (err) {
        alert("Fehler beim Lesen der Datei. Ist es ein gültiges JSON?");
      }
    };
  };

  return (
    <div className="card">
      <h2 className="card-title">
        <ArrowUpDown size={20} />
        Beobachtungstagebuch
      </h2>

      {/* Controls: Search, Filter, Sort */}
      <div className="history-controls">
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Nach Vogel oder Notiz suchen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <select
            className="form-select"
            value={filterBirdId}
            onChange={(e) => setFilterBirdId(e.target.value)}
            style={{ width: "auto", minWidth: "140px" }}
            aria-label="Vogelart filtern"
          >
            <option value="all">Alle Vögel</option>
            {presetBirds.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
            <option value="custom">Andere Vogelart</option>
          </select>

          <select
            className="form-select"
            value={filterLocationId}
            onChange={(e) => setFilterLocationId(e.target.value)}
            style={{ width: "auto", minWidth: "140px" }}
            aria-label="Ort filtern"
          >
            <option value="all">Alle Orte</option>
            {presetLocations.map(loc => (
              <option key={loc.id} value={loc.id}>{loc.emoji} {loc.name}</option>
            ))}
            <option value="unknown">❓ Nicht angegeben</option>
          </select>

          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ width: "auto", minWidth: "140px" }}
            aria-label="Sortierreihenfolge"
          >
            <option value="date-desc">Neueste zuerst</option>
            <option value="date-asc">Älteste zuerst</option>
            <option value="count-desc">Meiste Vögel</option>
          </select>
        </div>
      </div>

      {/* Sightings List */}
      <div className="history-list">
        {sortedSightings.length > 0 ? (
          sortedSightings.map((sighting) => {
            const bird = getBirdDetails(sighting.birdId, sighting.customName);
            const locationDetails = getLocationDetails(sighting.location);
            return (
              <div key={sighting.id} className="history-item">
                <div className="history-left">
                  <div className="history-avatar" style={{ background: bird.color }}>
                    {bird.emoji}
                  </div>
                  <div className="history-details">
                    <div className="history-header">
                      <span className="history-bird-name">{bird.name}</span>
                      <span className="history-count-badge">{sighting.count}x</span>
                      <span className="history-location-badge" title="Sichtungsort">
                        {locationDetails.emoji} {locationDetails.name}
                      </span>
                      <span className="history-time">{formatDate(sighting.timestamp)}</span>
                    </div>
                    {sighting.notes && <p className="history-notes">{sighting.notes}</p>}
                  </div>
                </div>
                <div className="history-actions">
                  <button
                    onClick={() => {
                      if (confirm(`Möchtest du diese Sichtung (${bird.name}) wirklich löschen?`)) {
                        onDeleteSighting(sighting.id);
                      }
                    }}
                    className="btn-icon"
                    title="Sichtung löschen"
                    aria-label={`${bird.name} Sichtung löschen`}
                  >
                    <Trash2 size={16} style={{ color: "var(--danger)" }} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="empty-state">
            <span className="empty-state-icon">🔭</span>
            <p>Keine Einträge gefunden.</p>
            <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>
              Verändere deine Suche oder füge im Formular eine neue Beobachtung hinzu!
            </p>
          </div>
        )}
      </div>

      {/* Backup Settings Area */}
      <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--border-color)" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "0.5rem" }}>Daten sichern & wiederherstellen</h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
          Exportiere deine Einträge als lokale JSON-Datei oder lade eine zuvor gesicherte Datei hoch, um deine Sichtungen wiederherzustellen.
        </p>
        <div className="backup-section">
          <button onClick={handleExportData} className="btn-secondary" style={{ width: "auto", display: "inline-flex", gap: "0.5rem", padding: "0.6rem 1.2rem" }}>
            <Download size={16} />
            Daten exportieren
          </button>
          
          <label className="file-input-label" style={{ padding: "0.6rem 1.2rem" }}>
            <Upload size={16} />
            Daten importieren
            <input
              type="file"
              accept=".json"
              className="hidden-file-input"
              onChange={handleImportData}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
