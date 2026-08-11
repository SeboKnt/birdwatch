import React from "react";
import { presetBirds } from "../data/presetBirds";
import { presetLocations } from "../data/gardenLocations";
import { BarChart2, Eye, Sparkles, TrendingUp, MapPin } from "lucide-react";

export default function Dashboard({ sightings }) {
  // 1. Basic Stats Calculations
  const totalSightingsCount = sightings.reduce((sum, s) => sum + (Number(s.count) || 1), 0);
  
  const uniqueSpecies = new Set(sightings.map(s => s.birdId));
  const uniqueSpeciesCount = uniqueSpecies.size;

  // Find the bird species with most sightings
  const speciesCounts = {};
  sightings.forEach(s => {
    speciesCounts[s.birdId] = (speciesCounts[s.birdId] || 0) + (Number(s.count) || 1);
  });

  let topBirdId = null;
  let topBirdCount = 0;
  Object.entries(speciesCounts).forEach(([birdId, count]) => {
    if (count > topBirdCount) {
      topBirdCount = count;
      topBirdId = birdId;
    }
  });

  const getBirdName = (birdId) => {
    if (birdId === "custom") return "Andere Vogelart";
    const preset = presetBirds.find(b => b.id === birdId);
    return preset ? preset.name : birdId;
  };

  const getBirdEmoji = (birdId) => {
    if (birdId === "custom") return "❓";
    const preset = presetBirds.find(b => b.id === birdId);
    return preset ? preset.emoji : "🐦";
  };

  const getBirdColor = (birdId) => {
    if (birdId === "custom") return "linear-gradient(135deg, #7f8c8d 0%, #95a5a6 100%)";
    const preset = presetBirds.find(b => b.id === birdId);
    return preset ? preset.color : "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)";
  };

  const topBirdName = topBirdId ? getBirdName(topBirdId) : "Keine";
  const topBirdEmoji = topBirdId ? getBirdEmoji(topBirdId) : "🐦";

  // Last 7 days activity
  const getLast7DaysData = () => {
    const days = [];
    const weekdayNames = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateString = d.toDateString();
      const label = weekdayNames[d.getDay()];
      
      // Filter sightings on this date
      const daySightings = sightings.filter(s => {
        const sightingDate = new Date(s.timestamp);
        return sightingDate.toDateString() === dateString;
      });
      
      const count = daySightings.reduce((sum, s) => sum + (Number(s.count) || 1), 0);
      days.push({ label, count, rawDate: d });
    }
    
    return days;
  };

  const last7Days = getLast7DaysData();
  const maxDayCount = Math.max(...last7Days.map(d => d.count), 1); // Avoid division by zero

  // Species distribution (top 5 birds for horizontal bar chart)
  const sortedSpeciesCounts = Object.entries(speciesCounts)
    .map(([birdId, count]) => ({
      birdId,
      name: getBirdName(birdId),
      emoji: getBirdEmoji(birdId),
      count
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const maxSpeciesCount = Math.max(...sortedSpeciesCounts.map(s => s.count), 1);

  // 3. Garden Areas distribution calculation using structured locations
  const locationCounts = {};
  let totalLocationSightings = 0;

  sightings.forEach(s => {
    const locId = s.location || "unknown";
    const count = Number(s.count) || 1;
    locationCounts[locId] = (locationCounts[locId] || 0) + count;
    totalLocationSightings += count;
  });

  const locationData = presetLocations.map(loc => {
    const count = locationCounts[loc.id] || 0;
    const percentage = totalLocationSightings > 0 ? (count / totalLocationSightings) * 100 : 0;
    return {
      id: loc.id,
      name: loc.name,
      emoji: loc.emoji,
      color: loc.color,
      count,
      percentage: Math.round(percentage)
    };
  });

  const unknownCount = locationCounts["unknown"] || 0;
  if (unknownCount > 0) {
    const percentage = totalLocationSightings > 0 ? (unknownCount / totalLocationSightings) * 100 : 0;
    locationData.push({
      id: "unknown",
      name: "Nicht angegeben",
      emoji: "❓",
      color: "linear-gradient(135deg, #7f8c8d 0%, #95a5a6 100%)",
      count: unknownCount,
      percentage: Math.round(percentage)
    });
  }

  // Sort locationData for the legend
  const sortedLocationDataForLegend = [...locationData].sort((a, b) => b.count - a.count);

  // SVG Donut Math (standardized to radius 38, strokeWidth 10, circumference 238.76)
  const radius = 38;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  let accumulatedCount = 0;

  const donutSegments = locationData
    .filter(segment => segment.count > 0)
    .map((segment) => {
      const segmentLength = (segment.count / totalLocationSightings) * circumference;
      const offset = - (accumulatedCount / totalLocationSightings) * circumference;
      accumulatedCount += segment.count;
      return {
        ...segment,
        dashArray: `${segmentLength} ${circumference}`,
        dashOffset: offset
      };
    });

  return (
    <div>
      {/* 3 Stats Widgets */}
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: "var(--primary-light)", color: "var(--primary)" }}>
            <Eye size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{totalSightingsCount}</span>
            <span className="stat-label">Gesamte Vögel</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>
            <Sparkles size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{uniqueSpeciesCount}</span>
            <span className="stat-label">Vogelarten</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: "linear-gradient(135deg, rgba(243,156,18,0.1) 0%, rgba(211,84,0,0.1) 100%)", color: "#d35400" }}>
            <span style={{ fontSize: "1.5rem" }}>{topBirdEmoji}</span>
          </div>
          <div className="stat-info">
            <span className="stat-value" style={{ fontSize: topBirdName.length > 12 ? "1.4rem" : "1.75rem" }}>
              {topBirdName}
            </span>
            <span className="stat-label">Häufigster Gast ({topBirdCount}x)</span>
          </div>
        </div>
      </div>

      <div className="dashboard-layout">
        {/* Left Column: Activity Chart */}
        <div className="card">
          <h2 className="card-title">
            <TrendingUp size={20} />
            Aktivität der letzten 7 Tage
          </h2>
          
          <div className="timeline-chart">
            {last7Days.map((day, idx) => {
              const heightPercent = (day.count / maxDayCount) * 100;
              return (
                <div key={idx} className="timeline-column">
                  <div 
                    className="timeline-bar" 
                    style={{ height: `${Math.max(heightPercent, 4)}%` }}
                    data-count={`${day.count} Vögel`}
                  ></div>
                  <span className="timeline-label">{day.label}</span>
                </div>
              );
            })}
          </div>
          
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "1rem", textAlign: "center" }}>
            Bewege den Mauszeiger über die Balken, um die genaue Anzahl anzuzeigen.
          </p>
        </div>

        {/* Right Column: Species Distribution */}
        <div className="card">
          <h2 className="card-title">
            <BarChart2 size={20} />
            Häufigste Arten
          </h2>
          
          <div className="custom-chart-container">
            {sortedSpeciesCounts.length > 0 ? (
              sortedSpeciesCounts.map((species, idx) => {
                const widthPercent = (species.count / maxSpeciesCount) * 100;
                return (
                  <div key={species.birdId} className="chart-bar-row">
                    <div className="chart-bar-labels">
                      <span>{species.emoji} {species.name}</span>
                      <span>{species.count}x</span>
                    </div>
                    <div className="chart-bar-track">
                      <div 
                        className="chart-bar-fill" 
                        style={{ 
                          width: `${widthPercent}%`,
                          background: getBirdColor(species.birdId)
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-state" style={{ padding: "1.5rem" }}>
                <span>Es wurden noch keine Vögel eingetragen.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Beliebteste Gartenbereiche Card */}
      <div className="card donut-chart-card" style={{ animation: "fadeIn 0.5s ease 0.1s" }}>
        <h2 className="card-title">
          <MapPin size={20} style={{ color: "var(--primary)" }} />
          Beliebteste Gartenbereiche
        </h2>

        {totalLocationSightings > 0 ? (
          <div className="donut-chart-container">
            <div className="donut-svg-wrapper">
              <svg width="100%" height="100%" viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)" }}>
                <defs>
                  <linearGradient id="grad-feeder" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d35400" stopOpacity="1" />
                    <stop offset="100%" stopColor="#e67e22" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="grad-bath" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2980b9" stopOpacity="1" />
                    <stop offset="100%" stopColor="#3498db" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="grad-ground" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#27ae60" stopOpacity="1" />
                    <stop offset="100%" stopColor="#2ecc71" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="grad-tree" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#16a085" stopOpacity="1" />
                    <stop offset="100%" stopColor="#1abc9c" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="grad-unknown" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7f8c8d" stopOpacity="1" />
                    <stop offset="100%" stopColor="#95a5a6" stopOpacity="1" />
                  </linearGradient>
                </defs>
                {donutSegments.map((segment, index) => (
                  <circle
                    key={index}
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="transparent"
                    stroke={`url(#grad-${segment.id})`}
                    strokeWidth={strokeWidth}
                    strokeDasharray={segment.dashArray}
                    strokeDashoffset={segment.dashOffset}
                    style={{ transition: "stroke-dashoffset 0.8s ease" }}
                    strokeLinecap="round"
                    className="donut-segment"
                  />
                ))}
              </svg>
              {/* Inner Hole Text overlay */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none"
              }}>
                <span style={{ fontSize: "1.6rem", fontWeight: "800", color: "var(--text-primary)", lineHeight: 1 }}>
                  {totalLocationSightings}
                </span>
                <span style={{ fontSize: "0.7rem", fontWeight: "600", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "2px" }}>
                  Vögel
                </span>
              </div>
            </div>

            <div className="donut-legend">
              {sortedLocationDataForLegend.map((item, idx) => (
                <div key={idx} className="donut-legend-item" style={item.count === 0 ? { opacity: 0.5 } : {}}>
                  <div className="donut-legend-left">
                    <div className="donut-legend-color" style={{ background: item.color }}>
                      {item.emoji}
                    </div>
                    <span className="donut-legend-name">{item.name}</span>
                  </div>
                  <div className="donut-legend-stats">
                    <span className="donut-legend-count">{item.count} {item.count === 1 ? "Vogel" : "Vögel"}</span>
                    <span className="donut-legend-percent">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state" style={{ padding: "2rem" }}>
            <span>Noch keine Sichtungsorte erfasst. Trage eine Sichtung mit Ort ein, um das Diagramm zu aktivieren!</span>
          </div>
        )}
      </div>
    </div>
  );
}
