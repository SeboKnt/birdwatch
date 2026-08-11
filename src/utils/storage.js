const SIGHTINGS_KEY = "birdwatch_sightings";
const THEME_KEY = "birdwatch_theme";

// Helper for initial dummy data to make the app look alive immediately
const initialMockSightings = [
  {
    id: "mock-1",
    birdId: "amsel",
    count: 2,
    timestamp: new Date(Date.now() - 3 * 3600000).toISOString(), // 3 hours ago
    notes: "Suchten Würmer auf dem frisch gemähten Rasen.",
    location: "ground"
  },
  {
    id: "mock-2",
    birdId: "rotkehlchen",
    count: 1,
    timestamp: new Date(Date.now() - 24 * 3600000).toISOString(), // 1 day ago
    notes: "Saß neugierig auf dem Gartenzaun und sang.",
    location: "tree"
  },
  {
    id: "mock-3",
    birdId: "blaumeise",
    count: 4,
    timestamp: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
    notes: "Am Meisenknödel im Apfelbaum. Sehr aktiv!",
    location: "feeder"
  },
  {
    id: "mock-4",
    birdId: "kohlmeise",
    count: 3,
    timestamp: new Date(Date.now() - 3 * 86400000).toISOString(), // 3 days ago
    notes: "Stritten sich kurz um Futterstellen.",
    location: "feeder"
  },
  {
    id: "mock-5",
    birdId: "elster",
    count: 2,
    timestamp: new Date(Date.now() - 5 * 86400000).toISOString(), // 5 days ago
    notes: "Spähten vom Dachgiebel in den Garten.",
    location: "tree"
  }
];

export const getSightings = () => {
  try {
    const raw = localStorage.getItem(SIGHTINGS_KEY);
    if (!raw) {
      // First load: store mock data to show dashboard working
      localStorage.setItem(SIGHTINGS_KEY, JSON.stringify(initialMockSightings));
      return initialMockSightings;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error loading sightings:", error);
    return [];
  }
};

export const saveSightings = (sightings) => {
  try {
    localStorage.setItem(SIGHTINGS_KEY, JSON.stringify(sightings));
  } catch (error) {
    console.error("Error saving sightings:", error);
  }
};

export const getTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) || "dark";
  } catch (e) {
    return "dark";
  }
};

export const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    console.error("Error saving theme:", e);
  }
};
