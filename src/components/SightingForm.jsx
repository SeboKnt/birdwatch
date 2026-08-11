import React, { useState } from "react";
import { presetBirds } from "../data/presetBirds";
import { presetLocations } from "../data/gardenLocations";
import { Plus, Check, Save } from "lucide-react";

export default function SightingForm({ onAddSighting }) {
  const [selectedBirdId, setSelectedBirdId] = useState("");
  const [customBirdName, setCustomBirdName] = useState("");
  const [count, setCount] = useState(1);
  const [timestamp, setTimestamp] = useState(
    // Local ISO string helper (correctly formatted for datetime-local input)
    new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16)
  );
  const [notes, setNotes] = useState("");
  const [location, setLocation] = useState("feeder");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedBirdId) return;
    if (selectedBirdId === "custom" && !customBirdName.trim()) return;
    if (count < 1) return;

    const newSighting = {
      id: "sight-" + Date.now() + Math.random().toString(36).substr(2, 4),
      birdId: selectedBirdId,
      customName: selectedBirdId === "custom" ? customBirdName.trim() : "",
      count: Number(count),
      timestamp: new Date(timestamp).toISOString(),
      notes: notes.trim(),
      location: location
    };

    onAddSighting(newSighting);
    
    // Reset Form (except date, keep it current)
    setSelectedBirdId("");
    setCustomBirdName("");
    setCount(1);
    setNotes("");
    setLocation("feeder");
    setTimestamp(
      new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16)
    );

    // Show temporary success feedback
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2500);
  };

  return (
    <div className="card">
      <h2 className="card-title">
        <Plus size={20} style={{ color: "var(--primary)" }} />
        Vogelbeobachtung eintragen
      </h2>
      
      <form onSubmit={handleSubmit}>
        {/* Bird Visual Selector */}
        <div className="form-group">
          <label className="form-label">Welchen Vogel hast du gesehen?</label>
          <div className="bird-selector-grid">
            {presetBirds.map((bird) => (
              <div
                key={bird.id}
                type="button"
                className={`bird-select-card ${selectedBirdId === bird.id ? "selected" : ""}`}
                onClick={() => {
                  setSelectedBirdId(bird.id);
                  if (bird.id !== "custom") setCustomBirdName("");
                }}
              >
                <span className="bird-select-emoji">{bird.emoji}</span>
                <span className="bird-select-name">{bird.name}</span>
              </div>
            ))}
            
            {/* Custom Bird Selector Card */}
            <div
              type="button"
              className={`bird-select-card ${selectedBirdId === "custom" ? "selected" : ""}`}
              onClick={() => setSelectedBirdId("custom")}
            >
              <span className="bird-select-emoji">❓</span>
              <span className="bird-select-name">Andere...</span>
            </div>
          </div>
        </div>

        {/* Custom Bird Name Input (only if custom is selected) */}
        {selectedBirdId === "custom" && (
          <div className="form-group" style={{ animation: "fadeIn 0.2s ease" }}>
            <label className="form-label" htmlFor="custom-bird-input">Name der Vogelart</label>
            <input
              id="custom-bird-input"
              type="text"
              className="form-input"
              placeholder="z.B. Blaumeise, Gartenrotschwanz..."
              value={customBirdName}
              onChange={(e) => setCustomBirdName(e.target.value)}
              required
            />
          </div>
        )}

        {/* Count and Time Row */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="bird-count-input">Anzahl</label>
            <input
              id="bird-count-input"
              type="number"
              min="1"
              max="100"
              className="form-input"
              value={count}
              onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="bird-time-input">Datum & Uhrzeit</label>
            <input
              id="bird-time-input"
              type="datetime-local"
              className="form-input"
              value={timestamp}
              onChange={(e) => setTimestamp(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Location Dropdown */}
        <div className="form-group">
          <label className="form-label" htmlFor="bird-location-input">Ort der Sichtung</label>
          <select
            id="bird-location-input"
            className="form-select"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            {presetLocations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.emoji} {loc.name}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div className="form-group">
          <label className="form-label" htmlFor="bird-notes-input">Notizen / Verhalten</label>
          <textarea
            id="bird-notes-input"
            className="form-textarea"
            placeholder="z.B. Flog zum Futterhaus, badete in der Vogeltränke..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className={`btn ${isSuccess ? "btn-secondary" : "btn-primary"}`}
          disabled={!selectedBirdId || (selectedBirdId === "custom" && !customBirdName.trim())}
          style={isSuccess ? { backgroundColor: "var(--primary-light)", color: "var(--primary-hover)", borderColor: "var(--primary)" } : {}}
        >
          {isSuccess ? (
            <>
              <Check size={18} />
              Erfolgreich hinzugefügt!
            </>
          ) : (
            <>
              <Save size={18} />
              Sichtung speichern
            </>
          )}
        </button>
      </form>
    </div>
  );
}
