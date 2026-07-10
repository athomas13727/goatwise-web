/** Colors from GoatWise/Utilities/AppTheme.swift */
export const theme = {
  background: "#f5fafa",
  primaryGreen: "#147d40",
  leafGreen: "#85c229",
  softGreen: "#d6f0d1",
  gold: "#f0a829",
  softGold: "#ffedc7",
  sky: "#21a3de",
  softSky: "#d6f0ff",
  coral: "#cc4738",
  cream: "#fffae8",
  card: "#ffffff",
  text: "#12201a",
  muted: "#5b6b63",
} as const;

export const topicEmoji: Record<string, string> = {
  Health: "🩺",
  Nutrition: "🌿",
  Showmanship: "🏅",
  Care: "💧",
  Anatomy: "🧠",
  "Goat Parts": "🐐",
  Equipment: "🧰",
  Breeds: "🏷️",
};

export const difficultyEmoji: Record<string, string> = {
  easy: "🍃",
  medium: "🎯",
  hard: "⚡",
};

export const imageKindEmoji: Record<string, string> = {
  anatomy: "🦴",
  goatParts: "🐐",
  feed: "🌾",
  health: "💊",
  showmanship: "🏆",
  equipment: "🔧",
  water: "💦",
  breeds: "📚",
};
