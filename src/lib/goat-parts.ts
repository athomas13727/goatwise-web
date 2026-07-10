import type { GoatPartId } from "./types";

export interface GoatPartInfo {
  id: GoatPartId;
  displayName: string;
  memoryClue: string;
  /** Normalized diagram coordinates (0–1), matching iOS GoatPart.diagramPoint */
  diagramPoint: { x: number; y: number };
}

export const GOAT_PARTS: Record<GoatPartId, GoatPartInfo> = {
  poll: {
    id: "poll",
    displayName: "Poll",
    memoryClue: "Poll is the top of the head between the ears.",
    diagramPoint: { x: 0.82, y: 0.07 },
  },
  withers: {
    id: "withers",
    displayName: "Withers",
    memoryClue: "Withers are where the neck meets the top of the shoulders.",
    diagramPoint: { x: 0.68, y: 0.26 },
  },
  chine: {
    id: "chine",
    displayName: "Chine",
    memoryClue: "Chine runs along the front section of the topline.",
    diagramPoint: { x: 0.52, y: 0.29 },
  },
  loin: {
    id: "loin",
    displayName: "Loin",
    memoryClue: "Loin sits between chine and rump on the topline.",
    diagramPoint: { x: 0.37, y: 0.29 },
  },
  rump: {
    id: "rump",
    displayName: "Rump",
    memoryClue: "Rump is the rear topline area before the tail head.",
    diagramPoint: { x: 0.2, y: 0.31 },
  },
  heartGirth: {
    id: "heartGirth",
    displayName: "Heart girth",
    memoryClue: "Heart girth wraps just behind the front legs.",
    diagramPoint: { x: 0.67, y: 0.47 },
  },
  barrel: {
    id: "barrel",
    displayName: "Barrel",
    memoryClue: "Barrel is the main body area over the ribs.",
    diagramPoint: { x: 0.45, y: 0.49 },
  },
  flank: {
    id: "flank",
    displayName: "Flank",
    memoryClue: "Flank is the tucked area ahead of the rear leg.",
    diagramPoint: { x: 0.28, y: 0.59 },
  },
  foreUdderAttachment: {
    id: "foreUdderAttachment",
    displayName: "Fore udder attachment",
    memoryClue: "Fore udder attachment blends the udder into the belly.",
    diagramPoint: { x: 0.36, y: 0.63 },
  },
  rearUdderAttachment: {
    id: "rearUdderAttachment",
    displayName: "Rear udder attachment",
    memoryClue: "Rear udder attachment is high at the back of the udder.",
    diagramPoint: { x: 0.27, y: 0.66 },
  },
  medialSuspensoryLigament: {
    id: "medialSuspensoryLigament",
    displayName: "Medial suspensory ligament",
    memoryClue: "The medial ligament divides and supports the udder halves.",
    diagramPoint: { x: 0.33, y: 0.7 },
  },
  pastern: {
    id: "pastern",
    displayName: "Pastern",
    memoryClue: "Pastern is the short support area just above the hoof.",
    diagramPoint: { x: 0.68, y: 0.86 },
  },
  hock: {
    id: "hock",
    displayName: "Hock",
    memoryClue: "Hock is the rear leg joint above the pastern.",
    diagramPoint: { x: 0.18, y: 0.74 },
  },
  stifle: {
    id: "stifle",
    displayName: "Stifle",
    memoryClue: "Stifle is the forward joint high on the rear leg.",
    diagramPoint: { x: 0.24, y: 0.56 },
  },
  brisket: {
    id: "brisket",
    displayName: "Brisket",
    memoryClue: "Brisket is the lower front chest.",
    diagramPoint: { x: 0.68, y: 0.57 },
  },
};

/** Matches iOS image aspect ~1456/1064; actual asset is 1448×1086 */
export const DIAGRAM_ASPECT = 1448 / 1086;
