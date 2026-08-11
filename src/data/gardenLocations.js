export const presetLocations = [
  { id: "feeder", name: "Futterhaus", emoji: "🏠", color: "linear-gradient(135deg, #d35400 0%, #e67e22 100%)" },
  { id: "bath", name: "Vogeltränke", emoji: "⛲", color: "linear-gradient(135deg, #2980b9 0%, #3498db 100%)" },
  { id: "ground", name: "Boden/Rasen", emoji: "🌱", color: "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)" },
  { id: "tree", name: "Hecke/Baum", emoji: "🌳", color: "linear-gradient(135deg, #16a085 0%, #1abc9c 100%)" }
];

export const getLocationDetails = (locationId) => {
  const preset = presetLocations.find(l => l.id === locationId);
  return preset || {
    id: "unknown",
    name: "Nicht angegeben",
    emoji: "❓",
    color: "linear-gradient(135deg, #7f8c8d 0%, #95a5a6 100%)"
  };
};
