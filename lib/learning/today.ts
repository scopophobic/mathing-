import "server-only";
import { requireLearner } from "@/lib/auth";
import { curriculum } from "@/lib/content/curriculum";
import { getPublicQuestion, questions } from "@/lib/content/questions";
import { getCurrentStudyWeek } from "@/lib/content/study-plan";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { buildSessionPlan } from "./engine";
import type { LessonSummary, RecommendationCandidate, SessionPlan } from "./types";

export async function getTodayPlan(
  budgetMinutes: SessionPlan["budgetMinutes"] = 30,
  requestedLessonId?: string,
) {
  const learner = await requireLearner();
  const candidates: RecommendationCandidate[] = [];
  const retainedIds = new Set<string>();
  const supabase = await createSupabaseServerClient();

  if (supabase && learner.id !== "demo-learner") {
    const now = new Date().toISOString();
    const [{ data: reviews }, { data: mistakes }, { data: progress }] = await Promise.all([
      supabase
        .from("review_items")
        .select("id, lesson_id, source")
        .lte("due_at", now)
        .is("completed_at", null)
        .limit(8),
      supabase
        .from("mistakes")
        .select("id, category, priority")
        .is("resolved_at", null)
        .limit(8),
      supabase.from("lesson_progress").select("lesson_id, state"),
    ]);

    reviews?.forEach((item) =>
      candidates.push({
        id: item.id,
        kind: "review",
        minutes: 4,
        reason: `A ${item.lesson_id.replaceAll("-", " ")} review is due today.`,
      }),
    );
    mistakes?.forEach((item) =>
      candidates.push({
        id: item.id,
        kind: item.priority === "high" ? "confident_error" : "mistake",
        minutes: 5,
        reason: `Repair the ${item.category.replaceAll("-", " ")} turn before moving on.`,
        priority: item.priority === "high" ? 2 : 1,
      }),
    );
    progress?.forEach((row) => {
      if (row.state === "retained") retainedIds.add(row.lesson_id);
    });
  }

  const publishedLessons = curriculum.filter((lesson) => lesson.published);
  const currentWeek = getCurrentStudyWeek();
  const weekPriorityPublished = currentWeek.lessonIds
    .map((id) => publishedLessons.find((lesson) => lesson.id === id))
    .filter((lesson): lesson is LessonSummary => Boolean(lesson));

  const fallbackLesson =
    publishedLessons.find((lesson) => lesson.id === requestedLessonId) ??
    weekPriorityPublished.find((lesson) => !retainedIds.has(lesson.id)) ??
    publishedLessons.find((lesson) => !retainedIds.has(lesson.id)) ??
    publishedLessons[0];

  if (fallbackLesson) {
    const inCurrentWeek = currentWeek.lessonIds.includes(fallbackLesson.id);
    candidates.push({
      id: fallbackLesson.id,
      kind: "lesson",
      minutes: fallbackLesson.estimatedMinutes,
      reason: requestedLessonId
        ? `Selected focus from your study desk: ${fallbackLesson.title}.`
        : inCurrentWeek
          ? `Week ${currentWeek.week} priority: ${fallbackLesson.title} builds core fluency for your exam track.`
          : `Next ready lesson in sequence: ${fallbackLesson.title}.`,
    });
  }

  const interleaveCandidates = questions.filter((q) => q.lessonId !== fallbackLesson?.id);
  for (const extra of interleaveCandidates.slice(0, 2)) {
    candidates.push({
      id: extra.id,
      kind: "interleave",
      minutes: 4,
      reason: "Mixed recall across earlier tracks keeps method choice sharp.",
    });
  }

  const plan = buildSessionPlan(budgetMinutes, candidates);
  const activeLesson =
    publishedLessons.find((lesson) => lesson.id === (requestedLessonId ?? plan.lessonId)) ??
    fallbackLesson;

  const lessonQuestions = questions.filter((q) => q.lessonId === activeLesson?.id);
  const mixedQuestions = questions.filter((q) => q.lessonId !== activeLesson?.id).slice(0, 2);
  const sessionQuestions = [...lessonQuestions, ...mixedQuestions].map(getPublicQuestion);

  return {
    plan,
    activeLesson,
    publishedLessons,
    sessionQuestions,
    allPublicQuestions: questions.map(getPublicQuestion),
    isDemo: learner.id === "demo-learner",
  };
}
