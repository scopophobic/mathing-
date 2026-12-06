import { curriculum } from "./curriculum";
import type { LessonSummary } from "@/lib/learning/types";

export type StudyPhaseId = "phase-1" | "phase-2" | "phase-3";

export type StudyWeek = {
  week: number;
  phase: StudyPhaseId;
  phaseLabel: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  title: string;
  goal: string;
  tracks: LessonSummary["path"][];
  lessonIds: string[];
  weekdayRoutine: string;
  weekendCheckpoint: string;
  milestones: string[];
};

export const EXAM_TARGET_WINDOW = {
  label: "February 2nd week, 2027",
  windowStart: "2027-02-08",
  windowEnd: "2027-02-14",
  targetDate: "2027-02-13",
} as const;

export const SUBJECT_WEIGHTAGE = [
  {
    id: "probability",
    label: "Probability & statistics",
    sharePercent: 45,
    emphasis: "Highest weightage (~14–21 marks): distributions, Bayes, moments, CLT, and hypothesis tests.",
  },
  {
    id: "linear-algebra",
    label: "Linear algebra",
    sharePercent: 32,
    emphasis: "Core (~8–12 marks): systems, rank/nullity, eigenstructure, special matrices, and SVD.",
  },
  {
    id: "calculus",
    label: "Calculus & optimisation",
    sharePercent: 18,
    emphasis: "Focused (~2–11 marks): limits, continuity, differentiability, Taylor series, and extrema.",
  },
  {
    id: "foundations",
    label: "Foundation bridges",
    sharePercent: 5,
    emphasis: "Targeted repair in Weeks 1–2 and whenever algebra or function notation blocks a proof.",
  },
] as const;

export const DAILY_TEMPLATES = {
  30: { label: "30 min weekday", breakdown: "4m recall · 6m read · 16m solve · 4m reflect" },
  45: { label: "45 min weekday (recommended)", breakdown: "6m recall · 9m read · 23m solve · 7m reflect" },
  60: { label: "60 min weekday", breakdown: "8m recall · 12m read · 31m solve · 9m reflect" },
} as const;

export const studyPlanWeeks: StudyWeek[] = [
  {
    week: 1,
    phase: "phase-1",
    phaseLabel: "Phase 1 · Foundations & Core",
    startDate: "2026-12-07",
    endDate: "2026-12-13",
    title: "Diagnostic, foundation bridges, and counting rules",
    goal: "Establish your baseline without guessing, patch algebra/function gaps, and lock in counting and probability axioms.",
    tracks: ["foundations", "probability"],
    lessonIds: [
      "linear-equations",
      "inequalities",
      "function-notation",
      "exponential-functions",
      "logarithms",
      "sequences-and-sums",
      "sets-and-operations",
      "counting-principles",
      "counting-with-permutations",
      "counting-with-combinations",
      "sample-spaces-and-events",
      "probability-rules",
    ],
    weekdayRoutine: "Run the starter diagnostic on Day 1, clear 1–2 foundation bridges daily, then finish counting and event rules.",
    weekendCheckpoint: "12 mixed counting & probability-axiom problems without formula labels (order vs selection, complements).",
    milestones: [
      "Complete the starter diagnostic and set a default daily budget",
      "Separate permutations vs combinations without keyword guessing",
      "Log every algebra or sign slip in Memory for repair",
    ],
  },
  {
    week: 2,
    phase: "phase-1",
    phaseLabel: "Phase 1 · Foundations & Core",
    startDate: "2026-12-14",
    endDate: "2026-12-20",
    title: "Conditional probability, Bayes' rule, and linear systems",
    goal: "Master conditioning inside reduced sample spaces and launch linear algebra through concrete linear systems.",
    tracks: ["probability", "linear-algebra"],
    lessonIds: [
      "mutually-exclusive-events",
      "joint-and-marginal-probability",
      "conditional-probability",
      "independence",
      "bayes-rule",
      "vectors-and-geometry",
      "vector-operations",
      "dot-product",
      "systems-of-equations",
      "row-reduction",
      "gaussian-elimination",
    ],
    weekdayRoutine: "Open each session with 2 counting/event recall checks, study one new idea, and interleave 1 linear-system problem.",
    weekendCheckpoint: "Probability tree/table set (Bayes + independence) and 3×3 Gaussian elimination across unique/none/infinite cases.",
    milestones: [
      "Complete the Conditional probability lesson and practice set",
      "Distinguish independent vs mutually exclusive events in words",
      "Classify 3×3 linear systems cleanly by pivot structure",
    ],
  },
  {
    week: 3,
    phase: "phase-1",
    phaseLabel: "Phase 1 · Foundations & Core",
    startDate: "2026-12-21",
    endDate: "2026-12-27",
    title: "Random variables, densities, and vector spaces",
    goal: "Build fluency with PMF/PDF/CDF representations alongside span, linear independence, and basis.",
    tracks: ["probability", "linear-algebra"],
    lessonIds: [
      "random-variables",
      "probability-mass-functions",
      "cumulative-distribution-functions",
      "continuous-random-variables",
      "probability-density-functions",
      "expectation",
      "variance-and-standard-deviation",
      "matrices-as-transformations",
      "matrix-arithmetic",
      "linear-combinations-and-span",
      "linear-independence",
      "basis-and-dimension",
    ],
    weekdayRoutine: "Mix 1 discrete/continuous RV problem with 1 vector-space check daily; write one plain-language reflection every 2 days.",
    weekendCheckpoint: "Validate PMF/PDF/CDF normalisation and solve basis/dimension problems without option elimination.",
    milestones: [
      "Never treat PDF height f(x) as an interval probability",
      "Connect matrix multiplication to composition of linear maps",
      "Clear all Week 1–2 due reviews on schedule",
    ],
  },
  {
    week: 4,
    phase: "phase-2",
    phaseLabel: "Phase 2 · Depth & Interleaving",
    startDate: "2026-12-28",
    endDate: "2027-01-03",
    title: "Distribution families, rank-nullity, and LU factorisation",
    goal: "Identify discrete/continuous families from problem assumptions and master rank-nullity and determinants.",
    tracks: ["probability", "linear-algebra"],
    lessonIds: [
      "discrete-uniform-models",
      "bernoulli-and-binomial-models",
      "poisson-models",
      "uniform-and-exponential-models",
      "normal-distribution",
      "standard-normal-calculations",
      "lu-factorisation",
      "existence-and-uniqueness",
      "column-space-and-null-space",
      "rank",
      "nullity-and-rank-nullity",
      "inverse-matrices",
      "determinants",
    ],
    weekdayRoutine: "Interleave one distribution-selection task with one rank/determinant question; practice exact fraction/z-score steps.",
    weekendCheckpoint: "Unlabeled distribution-model drill + fundamental-subspace and rank-nullity mixed test.",
    milestones: [
      "State assumptions before applying Binomial, Poisson, or Normal models",
      "Apply rank + nullity = n confidently on rectangular matrices",
      "Verify LU multipliers with forward/back substitution",
    ],
  },
  {
    week: 5,
    phase: "phase-2",
    phaseLabel: "Phase 2 · Depth & Interleaving",
    startDate: "2027-01-04",
    endDate: "2027-01-10",
    title: "Joint moments, special matrices, and eigenstructure",
    goal: "Consolidate bivariate expectation/correlation and master eigenvalues, diagonalisation, and special matrix classes.",
    tracks: ["probability", "linear-algebra"],
    lessonIds: [
      "joint-distributions",
      "conditional-distributions",
      "conditional-expectation-and-variance",
      "covariance-and-correlation",
      "mean-median-and-mode",
      "describing-spread",
      "orthogonal-matrices",
      "idempotent-matrices",
      "projection-matrices",
      "partitioned-matrices",
      "eigenvectors-and-eigenvalues",
      "diagonalisation",
    ],
    weekdayRoutine: "Alternate joint-moment calculations with eigenpair and special-matrix definition checks (QᵀQ=I, P²=P).",
    weekendCheckpoint: "Law of total expectation/variance problems + eigenstructure and orthogonal/projection matrix verification.",
    milestones: [
      "Compute conditional expectation and verify covariance != independence",
      "Verify special matrices via defining equations, not visual pattern guessing",
      "Resolve all high-priority confident errors logged so far",
    ],
  },
  {
    week: 6,
    phase: "phase-2",
    phaseLabel: "Phase 2 · Depth & Interleaving",
    startDate: "2027-01-11",
    endDate: "2027-01-17",
    title: "Statistical inference, SVD, and calculus foundations",
    goal: "Complete sampling, CLT, intervals, and tests; finish quadratic forms & SVD; start single-variable calculus.",
    tracks: ["probability", "linear-algebra", "calculus"],
    lessonIds: [
      "student-t-distribution",
      "chi-squared-distribution",
      "sampling-and-estimators",
      "sampling-distributions",
      "central-limit-theorem",
      "confidence-intervals",
      "hypothesis-testing-logic",
      "z-tests",
      "t-tests",
      "chi-squared-tests",
      "quadratic-forms",
      "orthogonality-and-projections",
      "symmetric-matrices",
      "singular-value-decomposition",
      "limits",
      "continuity",
      "derivative-from-first-principles",
      "derivative-rules",
      "chain-rule",
    ],
    weekdayRoutine: "Run 3-track rotation (Inference + SVD/Quadratic Forms + Limits/Derivatives) and keep 20% of time for earlier recall.",
    weekendCheckpoint: "60-minute timed 3-subject checkpoint covering hypothesis tests, SVD/quadratic forms, and continuity/differentiability.",
    milestones: [
      "Choose cleanly between z, t, and chi-squared reference distributions",
      "Separate eigenvalues from singular values on non-square matrices",
      "Explain why continuity does not imply differentiability",
    ],
  },
  {
    week: 7,
    phase: "phase-3",
    phaseLabel: "Phase 3 · Integration, Mocks & Taper",
    startDate: "2027-01-18",
    endDate: "2027-01-24",
    title: "Optimisation, Taylor series, and full-syllabus integration",
    goal: "Finish Calculus & Optimisation and shift 100% into mixed, unlabeled problem solving.",
    tracks: ["calculus", "probability"],
    lessonIds: [
      "derivative-as-local-linear-model",
      "increasing-decreasing-and-curvature",
      "local-extrema",
      "global-extrema",
      "optimisation-modelling",
      "taylor-polynomials",
      "taylor-error",
      "convexity",
      "single-variable-gradient-methods",
      "regression-foundations",
      "law-of-large-numbers",
    ],
    weekdayRoutine: "Complete optimisation/Taylor modules in the first 25 minutes; spend the rest on mixed Probability + Linear Algebra recall.",
    weekendCheckpoint: "Full 90-minute mixed mathematics simulation under exam rules + full error classification.",
    milestones: [
      "Check domain endpoints and non-differentiable points on extrema problems",
      "Complete 100% of core mathematics syllabus coverage",
      "Eliminate all overdue items in the Memory queue",
    ],
  },
  {
    week: 8,
    phase: "phase-3",
    phaseLabel: "Phase 3 · Integration, Mocks & Taper",
    startDate: "2027-01-25",
    endDate: "2027-01-31",
    title: "Timed mixed sets and misconception repair",
    goal: "Eliminate high-cost traps across numerical, multi-select, and conceptual questions under realistic pacing.",
    tracks: ["probability", "linear-algebra", "calculus"],
    lessonIds: [
      "bayes-rule",
      "central-limit-theorem",
      "hypothesis-testing-logic",
      "nullity-and-rank-nullity",
      "eigenvectors-and-eigenvalues",
      "singular-value-decomposition",
      "global-extrema",
    ],
    weekdayRoutine: "50% timed randomised 15-question blocks (no topic labels) + 50% targeted repair from Memory mistakes and doubts.",
    weekendCheckpoint: "Two full-length timed mathematics blocks with zero hints; classify every error as concept, method, or arithmetic.",
    milestones: [
      "Hit >=80% accuracy on timed mixed sets across all 3 tracks",
      "Verify numerical-answer rounding and sign checks habitually",
      "Clear every open doubt or convert it to a crisp check rule",
    ],
  },
  {
    week: 9,
    phase: "phase-3",
    phaseLabel: "Phase 3 · Integration, Mocks & Taper",
    startDate: "2027-02-01",
    endDate: "2027-02-07",
    title: "Final mock consolidation and formula calibration",
    goal: "Sharpen problem selection speed, numerical sanity checks, and decision confidence one week out.",
    tracks: ["probability", "linear-algebra", "calculus"],
    lessonIds: [
      "conditional-expectation-and-variance",
      "confidence-intervals",
      "chi-squared-tests",
      "quadratic-forms",
      "projection-matrices",
      "taylor-polynomials",
      "optimisation-modelling",
    ],
    weekdayRoutine: "Alternate 45-minute randomised mixed drills with 45-minute mistake-log replays; stop introducing new problem types by Sunday.",
    weekendCheckpoint: "Final timed calibration set on Saturday Feb 6 + concise 2-page assumption & edge-case summary on Sunday Feb 7.",
    milestones: [
      "Complete final timed calibration check cleanly",
      "Lock a 2-page summary of distribution assumptions, matrix tests, and calculus edge cases",
      "Freeze heavy new problem discovery by Sunday night (Feb 7)",
    ],
  },
  {
    week: 10,
    phase: "phase-3",
    phaseLabel: "Phase 3 · Integration, Mocks & Taper",
    startDate: "2027-02-08",
    endDate: "2027-02-14",
    title: "Exam week: light recall, taper, and execution",
    goal: "Keep recall sharp without fatigue before your exam in the 2nd week of February.",
    tracks: ["probability", "linear-algebra", "calculus"],
    lessonIds: [
      "conditional-probability",
      "bayes-rule",
      "eigenvectors-and-eigenvalues",
      "local-extrema",
    ],
    weekdayRoutine: "Mon–Tue: 30 min light active recall. Wed–Thu: 20 min assumption/trap scan only. Final 48h: rest and light solved-example review.",
    weekendCheckpoint: "Exam week execution: read domain/constraint conditions first, sanity-check bounds, and stay calm on hard items.",
    milestones: [
      "Zero cramming in the final 48 hours",
      "Quickly scan common traps (denominators, degrees of freedom, boundary extrema)",
      "Arrive rested and clear-headed for exam day",
    ],
  },
];

const curriculumMap = new Map(curriculum.map((lesson) => [lesson.id, lesson]));

export function getWeekLessons(week: StudyWeek): LessonSummary[] {
  return week.lessonIds
    .map((id) => curriculumMap.get(id))
    .filter((lesson): lesson is LessonSummary => Boolean(lesson));
}

export function getDaysUntilExam(referenceDate = new Date()): number {
  const target = new Date(`${EXAM_TARGET_WINDOW.targetDate}T00:00:00Z`);
  const todayUtc = Date.UTC(referenceDate.getUTCFullYear(), referenceDate.getUTCMonth(), referenceDate.getUTCDate());
  return Math.max(0, Math.ceil((target.getTime() - todayUtc) / (1000 * 60 * 60 * 24)));
}

export function getCurrentStudyWeek(referenceDate = new Date()): StudyWeek {
  const iso = referenceDate.toISOString().slice(0, 10);
  const matching = studyPlanWeeks.find((week) => iso >= week.startDate && iso <= week.endDate);
  if (matching) return matching;
  if (iso < studyPlanWeeks[0].startDate) return studyPlanWeeks[0];
  return studyPlanWeeks[studyPlanWeeks.length - 1];
}
