import seedsData from "@/data/seeds.json";
import { GOAT_PARTS } from "./goat-parts";
import type {
  Difficulty,
  GoatPartId,
  QuestionImageKind,
  QuestionSeed,
  QuizQuestion,
} from "./types";

export const TOPICS = [
  "Anatomy",
  "Goat Parts",
  "Breeds",
  "Care",
  "Equipment",
  "Health",
  "Nutrition",
  "Showmanship",
] as const;

type SeedGroup = {
  topic: string;
  difficulty: Difficulty;
  seeds: QuestionSeed[];
};

const seedGroups = seedsData as SeedGroup[];

const GOAT_PART_SETS: Record<Difficulty, GoatPartId[]> = {
  easy: ["poll", "withers", "rump", "brisket", "pastern"],
  medium: ["heartGirth", "barrel", "flank", "chine", "loin"],
  hard: [
    "foreUdderAttachment",
    "rearUdderAttachment",
    "medialSuspensoryLigament",
    "hock",
    "stifle",
  ],
};

const OBVIOUS_FRAGMENTS = [
  "horn",
  "ear tag",
  "ribbon",
  "cloud",
  "candy",
  "swimming",
  "paint",
  "breed type",
  "coat color",
  "bucket",
  "phone",
  "jokes",
  "sleep",
  "shortens tails",
  "cools",
  "scoop size",
  "grooming hair",
  "count steps",
  "guarantees",
  "exact same",
  "every goat",
  "skip",
];

function imageKind(forTopic: string): QuestionImageKind {
  switch (forTopic) {
    case "Anatomy":
      return "anatomy";
    case "Goat Parts":
      return "goatParts";
    case "Breeds":
      return "breeds";
    case "Care":
      return "water";
    case "Equipment":
      return "equipment";
    case "Health":
      return "health";
    case "Nutrition":
      return "feed";
    case "Showmanship":
      return "showmanship";
    default:
      return "health";
  }
}

function slug(value: string): string {
  return value.toLowerCase().replace(/ /g, "-");
}

function isObviouslyWrong(value: string): boolean {
  const lowercased = value.toLowerCase();
  return OBVIOUS_FRAGMENTS.some((f) => lowercased.includes(f));
}

function plausibleDistractorPool(
  category: string,
  difficulty: Difficulty,
): string[] {
  switch (category) {
    case "Anatomy":
      return [
        "It supports normal rumen fill",
        "It helps evaluate body structure",
        "It describes another digestive chamber",
        "It relates to hoof and leg soundness",
        "It affects how feed moves through the gut",
      ];
    case "Breeds":
      return ["Alpine", "LaMancha", "Toggenburg", "Oberhasli", "Nubian"];
    case "Care":
      return [
        "It lowers stress during handling",
        "It helps spot health changes sooner",
        "It keeps pens drier and cleaner",
        "It supports safer feeding routines",
        "It reduces avoidable exposure",
      ];
    case "Equipment":
      return [
        "It improves handling safety",
        "It keeps measurements consistent",
        "It reduces contamination between animals",
        "It helps restrain the goat calmly",
        "It protects both handler and goat",
      ];
    case "Health":
      return [
        "Respiratory irritation",
        "Digestive upset",
        "Parasite pressure",
        "Dehydration risk",
        "Pain or lameness",
      ];
    case "Nutrition":
      return [
        "Rumen balance",
        "Body condition",
        "Forage quality",
        "Mineral balance",
        "Life-stage nutrient needs",
      ];
    case "Showmanship":
      return [
        "It keeps the judge's sight line open",
        "It presents balance and structure",
        "It keeps the goat calm and controlled",
        "It shows project knowledge",
        "It supports a cleaner ring pattern",
      ];
    default:
      return difficulty === "hard"
        ? [
            "A closely related structural term",
            "A nearby body region",
            "A similar dairy conformation term",
          ]
        : [
            "A nearby body part",
            "A related goat term",
            "Another labeled region",
          ];
  }
}

function nextFallback(
  values: string[],
  startIndex: { value: number },
  excluding: string[],
): string {
  if (values.length === 0) return "Another similar answer";
  for (let offset = 0; offset < values.length; offset++) {
    const candidate = values[(startIndex.value + offset) % values.length];
    if (!excluding.includes(candidate)) {
      startIndex.value = startIndex.value + offset + 1;
      return candidate;
    }
  }
  startIndex.value += 1;
  return values[(startIndex.value - 1) % values.length];
}

function refinedDistractors(
  seed: QuestionSeed,
  difficulty: Difficulty,
  category: string,
): string[] {
  if (difficulty === "easy") return [...seed.distractors];

  const refined: string[] = [];
  const startIndex = { value: 0 };
  const fallback = plausibleDistractorPool(category, difficulty);

  for (const distractor of seed.distractors) {
    const candidate = isObviouslyWrong(distractor)
      ? nextFallback(fallback, startIndex, [...refined, seed.answer])
      : distractor;
    if (!refined.includes(candidate) && candidate !== seed.answer) {
      refined.push(candidate);
    }
  }

  while (refined.length < 3) {
    refined.push(
      nextFallback(fallback, startIndex, [...refined, seed.answer]),
    );
  }

  return refined.slice(0, 3);
}

function makeQuestion(
  seed: QuestionSeed,
  id: string,
  difficulty: Difficulty,
  category: string,
  kind: QuestionImageKind,
  correctSlot: number,
): QuizQuestion {
  const choices = refinedDistractors(seed, difficulty, category);
  const slot = Math.min(Math.max(correctSlot, 0), choices.length);
  choices.splice(slot, 0, seed.answer);

  return {
    id,
    difficulty,
    category,
    prompt: seed.prompt,
    choices,
    correctAnswerIndex: slot,
    explanation: seed.explanation,
    memoryTip: seed.memoryTip,
    imageKind: kind,
    visualPrompt: seed.visualPrompt,
  };
}

function goatPartPrompt(difficulty: Difficulty): string {
  switch (difficulty) {
    case "easy":
      return "Which goat part is the arrow pointing to?";
    case "medium":
      return "Study the dairy goat diagram. Which labeled body part is being pointed out?";
    case "hard":
      return "On this dairy goat diagram, which more specific structural term matches the pointer?";
  }
}

function goatPartDistractors(
  part: GoatPartId,
  difficulty: Difficulty,
): string[] {
  const easyPool: GoatPartId[] = [
    "poll",
    "withers",
    "rump",
    "brisket",
    "pastern",
  ];
  const mediumPool: GoatPartId[] = [
    "chine",
    "loin",
    "heartGirth",
    "barrel",
    "flank",
    "withers",
    "rump",
  ];
  const hardPool: GoatPartId[] = [
    "foreUdderAttachment",
    "rearUdderAttachment",
    "medialSuspensoryLigament",
    "hock",
    "stifle",
    "pastern",
    "flank",
  ];
  const pool =
    difficulty === "easy"
      ? easyPool
      : difficulty === "medium"
        ? mediumPool
        : hardPool;

  return pool
    .filter((p) => p !== part)
    .slice(0, 3)
    .map((p) => GOAT_PARTS[p].displayName);
}

function goatPartSeeds(
  parts: GoatPartId[],
  difficulty: Difficulty,
): QuestionSeed[] {
  return parts.map((part) => {
    const info = GOAT_PARTS[part];
    return {
      prompt: goatPartPrompt(difficulty),
      answer: info.displayName,
      distractors: goatPartDistractors(part, difficulty),
      explanation: `${info.displayName} is the labeled part on the dairy goat diagram.`,
      memoryTip: info.memoryClue,
      visualPrompt: { targetPart: part, pointerStyle: "arrow" },
    };
  });
}

function seedsFor(topic: string, difficulty: Difficulty): QuestionSeed[] {
  if (topic === "Goat Parts") {
    return goatPartSeeds(GOAT_PART_SETS[difficulty], difficulty);
  }
  const group = seedGroups.find(
    (g) => g.topic === topic && g.difficulty === difficulty,
  );
  return group?.seeds ?? [];
}

function buildQuestions(): QuizQuestion[] {
  const difficulties: Difficulty[] = ["easy", "medium", "hard"];
  const questions: QuizQuestion[] = [];

  for (const difficulty of difficulties) {
    for (const topic of TOPICS) {
      const seeds = seedsFor(topic, difficulty);
      seeds.forEach((seed, offset) => {
        const correctSlot =
          (offset + difficulty.length + topic.length) % 4;
        questions.push(
          makeQuestion(
            seed,
            `${difficulty}-${slug(topic)}-${offset + 1}`,
            difficulty,
            topic,
            imageKind(topic),
            correctSlot,
          ),
        );
      });
    }
  }

  return questions;
}

export const allQuestions: QuizQuestion[] = buildQuestions();

export function sampleQuestions(
  difficulty: Difficulty,
  limit = 6,
): QuizQuestion[] {
  return allQuestions
    .filter((q) => q.difficulty === difficulty)
    .slice(0, limit);
}

export function categoriesFor(difficulty: Difficulty): string[] {
  const cats = allQuestions
    .filter((q) => q.difficulty === difficulty)
    .map((q) => q.category);
  return Array.from(new Set(cats)).sort();
}

export function questionsForCategory(
  category: string,
  limit = 6,
): QuizQuestion[] {
  if (limit <= 0) return [];
  const difficulties: Difficulty[] = ["easy", "medium", "hard"];
  const grouped = difficulties.map((d) =>
    allQuestions.filter((q) => q.category === category && q.difficulty === d),
  );

  const questions: QuizQuestion[] = [];
  let questionIndex = 0;

  while (questions.length < limit) {
    let added = false;
    for (const group of grouped) {
      if (questionIndex < group.length) {
        questions.push(group[questionIndex]);
        added = true;
        if (questions.length === limit) break;
      }
    }
    if (!added) break;
    questionIndex += 1;
  }

  return questions;
}

export function questionsFor(
  difficulty: Difficulty,
  category: string,
  limit = 6,
): QuizQuestion[] {
  return allQuestions
    .filter((q) => q.difficulty === difficulty && q.category === category)
    .slice(0, limit);
}
