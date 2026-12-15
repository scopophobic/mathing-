"use client";

import { nextReviewInterval } from "./engine";

export type LocalAttempt = {
  id: string;
  questionId: string;
  lessonId: string;
  correct: boolean | null;
  confidence: "low" | "medium" | "high";
  hintsUsed: number;
  elapsedSeconds: number;
  createdAt: string;
};

export type LocalReviewItem = {
  id: string;
  lesson_id: string;
  question_id: string | null;
  source: string;
  due_at: string;
  interval_days: number;
  successful_reviews: number;
  completed_at: string | null;
};

export type LocalMistake = {
  id: string;
  lesson_id: string;
  category: string;
  priority: "normal" | "high";
  learner_note: string | null;
  resolved_at: string | null;
  created_at: string;
};

export type LocalDoubt = {
  id: string;
  lesson_id: string;
  body: string;
  status: "open" | "investigating" | "resolved";
  resolution?: string;
  created_at: string;
};

export type LocalReflection = {
  id: string;
  lesson_id: string;
  explanation: string;
  clarity: "foggy" | "forming" | "clear";
  created_at: string;
};

export type LocalDiagnostic = {
  assessedAt: string;
  assessedCount: number;
  correctCount: number;
  recommendedTrack: string;
  areaResults: Record<string, "correct" | "needs_review" | "not_assessed">;
};

export type LocalStudyStore = {
  attempts: LocalAttempt[];
  reviews: LocalReviewItem[];
  mistakes: LocalMistake[];
  doubts: LocalDoubt[];
  reflections: LocalReflection[];
  completedLessons: string[];
  diagnostic?: LocalDiagnostic;
};

const STORE_KEY = "mathing-local-study-store-v1";

const EMPTY_STORE: LocalStudyStore = {
  attempts: [],
  reviews: [],
  mistakes: [],
  doubts: [],
  reflections: [],
  completedLessons: [],
};

export function readLocalStore(): LocalStudyStore {
  if (typeof window === "undefined") return EMPTY_STORE;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return EMPTY_STORE;
    return { ...EMPTY_STORE, ...(JSON.parse(raw) as Partial<LocalStudyStore>) };
  } catch {
    return EMPTY_STORE;
  }
}

function writeLocalStore(next: LocalStudyStore) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-browsing errors.
  }
}

export function recordLocalAttempt(input: {
  questionId: string;
  lessonId: string;
  correct: boolean | null;
  confidence: "low" | "medium" | "high";
  hintsUsed: number;
  elapsedSeconds: number;
  misconceptionTag?: string;
}) {
  const store = readLocalStore();
  const nowIso = new Date().toISOString();
  const attempt: LocalAttempt = {
    id: crypto.randomUUID(),
    questionId: input.questionId,
    lessonId: input.lessonId,
    correct: input.correct,
    confidence: input.confidence,
    hintsUsed: input.hintsUsed,
    elapsedSeconds: input.elapsedSeconds,
    createdAt: nowIso,
  };
  store.attempts = [attempt, ...store.attempts].slice(0, 300);

  if (input.correct === false) {
    store.mistakes = [
      {
        id: crypto.randomUUID(),
        lesson_id: input.lessonId,
        category: input.misconceptionTag ?? "concept-gap",
        priority: input.confidence === "high" ? "high" : "normal",
        learner_note: null,
        resolved_at: null,
        created_at: nowIso,
      },
      ...store.mistakes,
    ];
  }

  const openIndex = store.reviews.findIndex(
    (item) => item.question_id === input.questionId && !item.completed_at,
  );
  const prevSuccess = openIndex >= 0 ? store.reviews[openIndex].successful_reviews : 0;
  if (openIndex >= 0) {
    store.reviews[openIndex] = { ...store.reviews[openIndex], completed_at: nowIso };
  }
  const isCorrect = input.correct === true;
  const intervalDays = nextReviewInterval(prevSuccess, isCorrect);
  const due = new Date();
  due.setUTCDate(due.getUTCDate() + intervalDays);

  store.reviews = [
    ...store.reviews,
    {
      id: crypto.randomUUID(),
      lesson_id: input.lessonId,
      question_id: input.questionId,
      source: isCorrect ? "practice" : "repair",
      due_at: due.toISOString(),
      interval_days: intervalDays,
      successful_reviews: isCorrect ? prevSuccess + 1 : 0,
      completed_at: null,
    },
  ];

  writeLocalStore(store);
}

export function resolveLocalMistake(id: string, note: string) {
  const store = readLocalStore();
  store.mistakes = store.mistakes.map((item) =>
    item.id === id ? { ...item, resolved_at: new Date().toISOString(), learner_note: note } : item,
  );
  writeLocalStore(store);
}

export function completeLocalReview(id: string) {
  const store = readLocalStore();
  const target = store.reviews.find((item) => item.id === id);
  const nowIso = new Date().toISOString();
  store.reviews = store.reviews.map((item) =>
    item.id === id ? { ...item, completed_at: nowIso } : item,
  );
  if (target) {
    const nextInterval = nextReviewInterval(target.successful_reviews, true);
    const due = new Date();
    due.setUTCDate(due.getUTCDate() + nextInterval);
    store.reviews.push({
      id: crypto.randomUUID(),
      lesson_id: target.lesson_id,
      question_id: target.question_id,
      source: "recall",
      due_at: due.toISOString(),
      interval_days: nextInterval,
      successful_reviews: target.successful_reviews + 1,
      completed_at: null,
    });
  }
  writeLocalStore(store);
}

export function saveLocalDoubt(lessonId: string, body: string) {
  const store = readLocalStore();
  store.doubts = [
    {
      id: crypto.randomUUID(),
      lesson_id: lessonId,
      body,
      status: "open",
      created_at: new Date().toISOString(),
    },
    ...store.doubts,
  ];
  writeLocalStore(store);
}

export function resolveLocalDoubt(id: string, resolution: string) {
  const store = readLocalStore();
  store.doubts = store.doubts.map((item) =>
    item.id === id ? { ...item, status: "resolved", resolution } : item,
  );
  writeLocalStore(store);
}

export function saveLocalReflection(lessonId: string, explanation: string, clarity: "foggy" | "forming" | "clear") {
  const store = readLocalStore();
  store.reflections = [
    {
      id: crypto.randomUUID(),
      lesson_id: lessonId,
      explanation,
      clarity,
      created_at: new Date().toISOString(),
    },
    ...store.reflections,
  ];
  writeLocalStore(store);
}

export function completeLocalLesson(lessonId: string) {
  const store = readLocalStore();
  if (!store.completedLessons.includes(lessonId)) {
    store.completedLessons = [...store.completedLessons, lessonId];
  }
  writeLocalStore(store);
}

export function saveLocalDiagnostic(diagnostic: LocalDiagnostic) {
  const store = readLocalStore();
  store.diagnostic = diagnostic;
  writeLocalStore(store);
}
