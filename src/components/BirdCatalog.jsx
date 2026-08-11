import React from "react";
import { presetBirds } from "../data/presetBirds";
import { Award, Compass } from "lucide-react";

export default function BirdCatalog({ sightings }) {
  // Compute sightings stats for each preset bird species
  const getBirdStats = (birdId) => {
    const birdSightings = sightings.filter(s => s.birdId === birdId);
    const totalCount = birdSightings.reduce((sum, s) => sum + (Number(s.count) || 1), 0);
    
    let firstSeen = "Noch nie";
    if (birdSightings.length > 0) {
      const sortedDates = birdSightings
        .map(s => new Date(s.timestamp))
        .sort((a, b) => a - b);
      firstSeen = sortedDates[0].toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
    }

    return { totalCount, firstSeen };
  };

  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "800", marginBottom: "0.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Compass size={24} style={{ color: "var(--primary)" }} />
          Gartenvögel-Lexikon
        </h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Erfahre mehr über die häufigsten Gäste in deinem Garten und deine Beobachtungen.
        </p>
      </div>

      <div className="catalog-grid">
        {presetBirds.map((bird) => {
          const stats = getBirdStats(bird.id);
          
          return (
            <div key={bird.id} className="catalog-card">
              {/* Header with gradient background and scientific name */}
              <div className="catalog-header-art" style={{ background: bird.color }}>
                <span className="catalog-emoji">{bird.emoji}</span>
                <span className="catalog-sciname-badge">{bird.scientificName}</span>
                <div className="catalog-overlay"></div>
              </div>
              
              <div className="catalog-content">
                <div className="catalog-title-row">
                  <h3 className="catalog-name">{bird.name}</h3>
                  <span className="catalog-engname">{bird.englishName}</span>
                </div>
                
                <p className="catalog-desc">{bird.description}</p>
                
                {/* Meta details (Diet, Size, Sighting Stats) */}
                <div className="catalog-meta-grid">
                  <div className="catalog-meta-item">
                    <span className="catalog-meta-label">Nahrung</span>
                    <span className="catalog-meta-value">{bird.diet}</span>
                  </div>
                  <div className="catalog-meta-item">
                    <span className="catalog-meta-label">Größe</span>
                    <span className="catalog-meta-value">{bird.size}</span>
                  </div>
                  <div className="catalog-meta-item">
                    <span className="catalog-meta-label">Gesehen</span>
                    <span className="catalog-meta-value" style={{ color: stats.totalCount > 0 ? "var(--primary)" : "var(--text-muted)" }}>
                      {stats.totalCount > 0 ? `${stats.totalCount} Mal` : "Nie"}
                    </span>
                  </div>
                  <div className="catalog-meta-item">
                    <span className="catalog-meta-label">Zuerst am</span>
                    <span className="catalog-meta-value">{stats.firstSeen}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
