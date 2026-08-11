import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  PlusCircle, 
  BookOpen, 
  Compass, 
  Bird
} from "lucide-react";
import { getSightings, saveSightings } from "./utils/storage";
import ThemeToggle from "./components/ThemeToggle";
import Dashboard from "./components/Dashboard";
import SightingForm from "./components/SightingForm";
import SightingHistory from "./components/SightingHistory";
import BirdCatalog from "./components/BirdCatalog";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sightings, setSightings] = useState([]);

  // Load sightings on mount
  useEffect(() => {
    setSightings(getSightings());
  }, []);

  const handleAddSighting = (newSighting) => {
    const updated = [newSighting, ...sightings];
    setSightings(updated);
    saveSightings(updated);
    // Switch to journal to let the user see their logged entry
    setActiveTab("journal");
  };

  const handleDeleteSighting = (id) => {
    const updated = sightings.filter(s => s.id !== id);
    setSightings(updated);
    saveSightings(updated);
  };

  const handleImportSightings = (importedList) => {
    setSightings(importedList);
    saveSightings(importedList);
  };

  return (
    <div className="app-container">
      {/* Premium Header */}
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">
            <Bird size={24} />
          </div>
          <h1>Birdwatch</h1>
        </div>

        {/* Action controls (Theme and Nav) */}
        <div className="header-actions">
          <nav className="nav-tabs">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`nav-tab ${activeTab === "dashboard" ? "active" : ""}`}
              title="Dashboard anzeigen"
            >
              <LayoutDashboard size={18} />
              <span className="tab-label">Dashboard</span>
            </button>
            
            <button
              onClick={() => setActiveTab("log")}
              className={`nav-tab ${activeTab === "log" ? "active" : ""}`}
              title="Neue Sichtung eintragen"
            >
              <PlusCircle size={18} />
              <span className="tab-label">Eintragen</span>
            </button>

            <button
              onClick={() => setActiveTab("journal")}
              className={`nav-tab ${activeTab === "journal" ? "active" : ""}`}
              title="Beobachtungstagebuch"
            >
              <BookOpen size={18} />
              <span className="tab-label">Tagebuch</span>
            </button>

            <button
              onClick={() => setActiveTab("catalog")}
              className={`nav-tab ${activeTab === "catalog" ? "active" : ""}`}
              title="Vogel-Lexikon"
            >
              <Compass size={18} />
              <span className="tab-label">Lexikon</span>
            </button>
          </nav>
          
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, paddingBottom: "3rem" }}>
        {activeTab === "dashboard" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <Dashboard sightings={sightings} />
          </div>
        )}
        
        {activeTab === "log" && (
          <div style={{ maxWidth: "600px", margin: "0 auto", animation: "fadeIn 0.4s ease" }}>
            <SightingForm onAddSighting={handleAddSighting} />
          </div>
        )}

        {activeTab === "journal" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <SightingHistory 
              sightings={sightings} 
              onDeleteSighting={handleDeleteSighting} 
              onImportSightings={handleImportSightings}
            />
          </div>
        )}

        {activeTab === "catalog" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <BirdCatalog sightings={sightings} />
          </div>
        )}
      </main>

      {/* Simple Nature Footer */}
      <footer style={{
        textAlign: "center",
        padding: "2rem 0",
        color: "var(--text-muted)",
        fontSize: "0.85rem",
        borderTop: "1px solid var(--border-color)",
        marginTop: "auto"
      }}>
        <p>© {new Date().getFullYear()} Birdwatch Garden Tracker. Gemacht mit Liebe zur Natur. 🌳💚</p>
      </footer>
    </div>
  );
}
