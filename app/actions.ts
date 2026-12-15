"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin, requireLearner } from "@/lib/auth";
import { curriculum } from "@/lib/content/curriculum";
import { getQuestion, questions } from "@/lib/content/questions";
import { validateAnswer } from "@/lib/learning/answers";
import { isRetained, nextReviewInterval } from "@/lib/learning/engine";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const attemptSchema = z.object({
  questionId: z.string(),
  contentVersion: z.number().int().positive(),
  answer: z.unknown(),
  confidence: z.enum(["low", "medium", "high"]),
  hintsUsed: z.number().int().min(0),
  elapsedSeconds: z.number().int().min(0),
});

export async function submitAttempt(input: unknown) {
  const learner = await requireLearner();
  const submission = attemptSchema.parse(input);
  const question = getQuestion(submission.questionId);
  if (!question || question.contentVersion !== submission.contentVersion) {
    return {
      correct: false,
      explanation: "This question changed. Refresh the lesson before trying again.",
    };
  }
  const correct = validateAnswer(question, submission.answer);
  const supabase = await createSupabaseServerClient();

  if (supabase && learner.id !== "demo-learner") {
    const { data: attempt, error } = await supabase
      .from("attempts")
      .insert({
        user_id: learner.id,
        question_id: question.id,
        content_version: question.contentVersion,
        submitted_answer: submission.answer,
        correct,
        confidence: submission.confidence,
        hints_used: submission.hintsUsed,
        elapsed_seconds: submission.elapsedSeconds,
      })
      .select("id")
      .single();
    if (error) throw new Error("Your answer could not be saved.");

    if (correct === false) {
      await supabase.from("mistakes").insert({
        user_id: learner.id,
        attempt_id: attempt.id,
        category: question.misconceptionTag ?? "concept-gap",
        priority: submission.confidence === "high" ? "high" : "normal",
      });
    }

    const { data: openReview } = await supabase
      .from("review_items")
      .select("id, successful_reviews")
      .eq("user_id", learner.id)
      .eq("question_id", question.id)
      .is("completed_at", null)
      .order("due_at")
      .limit(1)
      .maybeSingle();

    const nowIso = new Date().toISOString();
    const prevSuccess = openReview?.successful_reviews ?? 0;
    const isCorrect = correct === true;
    if (openReview) {
      await supabase
        .from("review_items")
        .update({ completed_at: nowIso })
        .eq("id", openReview.id)
        .eq("user_id", learner.id);
    }

    const intervalDays = nextReviewInterval(prevSuccess, isCorrect);
    const due = new Date();
    due.setUTCDate(due.getUTCDate() + intervalDays);
    await supabase.from("review_items").insert({
      user_id: learner.id,
      lesson_id: question.lessonId,
      question_id: question.id,
      source: isCorrect ? "practice" : "repair",
      due_at: due.toISOString(),
      interval_days: intervalDays,
      successful_reviews: isCorrect ? prevSuccess + 1 : 0,
    });

    const lessonQuestionIds = questions
      .filter((item) => item.lessonId === question.lessonId)
      .map((item) => item.id);
    const { data: lessonAttempts } = await supabase
      .from("attempts")
      .select("correct, hints_used, created_at, session_id")
      .eq("user_id", learner.id)
      .in("question_id", lessonQuestionIds)
      .order("created_at", { ascending: false })
      .limit(30);

    const independentAttempts = (lessonAttempts ?? [])
      .filter((row) => row.hints_used === 0 && row.correct !== null)
      .map((row) => ({
        correct: Boolean(row.correct),
        sessionId: row.session_id ?? row.created_at.slice(0, 10),
        occurredAt: row.created_at,
      }));
    const retained = isRetained({
      independentAttempts,
      delayedFreshSuccess: Boolean(openReview && isCorrect),
      hasHighPriorityGap: submission.confidence === "high" && !isCorrect,
    });

    await supabase.from("lesson_progress").upsert(
      {
        user_id: learner.id,
        lesson_id: question.lessonId,
        state: retained ? "retained" : "practicing",
        mastery_evidence: {
          independentCount: independentAttempts.length,
          recentAccuracy: independentAttempts.length
            ? Number(
                (
                  independentAttempts.slice(0, 10).filter((a) => a.correct).length /
                  Math.min(10, independentAttempts.length)
                ).toFixed(2),
              )
            : 0,
        },
        last_activity_at: nowIso,
      },
      { onConflict: "user_id,lesson_id" },
    );
  }

  revalidatePath("/memory");
  revalidatePath("/topics");
  revalidatePath("/today");
  return { correct, explanation: question.explanation };
}

export async function saveOnboarding(formData: FormData) {
  const learner = await requireLearner();
  if (learner.id === "demo-learner") redirect("/today");
  const level = z.enum(["foundations", "refresher", "core"]).parse(formData.get("level"));
  const minutes = z.coerce
    .number()
    .pipe(z.union([z.literal(15), z.literal(30), z.literal(45), z.literal(60)]))
    .parse(formData.get("minutes"));
  const admin = createSupabaseAdminClient();
  if (!admin) throw new Error("The database is not configured.");
  await admin
    .from("profiles")
    .update({
      starting_level: level,
      default_session_minutes: minutes,
      timezone: formData.get("timezone") || "UTC",
    })
    .eq("id", learner.id);
  await admin
    .from("enrollments")
    .upsert(
      {
        user_id: learner.id,
        path_id: "mathematics-core",
        placement: { startingLevel: level, status: "not_assessed" },
      },
      { onConflict: "user_id,path_id" },
    );
  redirect("/diagnostic");
}

const diagnosticSchema = z.object({
  assessedCount: z.number().int().min(0),
  correctCount: z.number().int().min(0),
  recommendedTrack: z.string().min(1),
  areaResults: z.record(z.string(), z.enum(["correct", "needs_review", "not_assessed"])),
});

export async function saveDiagnostic(input: unknown) {
  const learner = await requireLearner();
  const payload = diagnosticSchema.parse(input);
  if (learner.id === "demo-learner") return { saved: true };
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { saved: false };
  await supabase.from("enrollments").upsert(
    {
      user_id: learner.id,
      path_id: "mathematics-core",
      placement: {
        status: "assessed",
        assessedAt: new Date().toISOString(),
        ...payload,
      },
    },
    { onConflict: "user_id,path_id" },
  );
  revalidatePath("/today");
  return { saved: true };
}

function betaReady() {
  return curriculum.every((lesson) => lesson.published) && questions.length >= 900;
}

export async function inviteLearner(formData: FormData) {
  const adminUser = await requireAdmin();
  if (!betaReady()) {
    throw new Error("Invitations stay locked until the curriculum quality threshold is met.");
  }
  const email = z.string().email().parse(formData.get("email")).trim().toLowerCase();
  const admin = createSupabaseAdminClient();
  if (!admin) throw new Error("The database is not configured.");
  const { error } = await admin
    .from("beta_invites")
    .upsert({ email, status: "active", invited_by: adminUser.id }, { onConflict: "email" });
  if (error) throw new Error("The invitation could not be saved.");
  revalidatePath("/admin/invites");
}

export async function revokeInvite(formData: FormData) {
  await requireAdmin();
  const id = z.string().uuid().parse(formData.get("id"));
  const admin = createSupabaseAdminClient();
  if (!admin) return;
  await admin
    .from("beta_invites")
    .update({ status: "revoked", updated_at: new Date().toISOString() })
    .eq("id", id);
  revalidatePath("/admin/invites");
}

export async function saveDoubt(formData: FormData) {
  const learner = await requireLearner();
  const input = z
    .object({ lessonId: z.string().min(1), body: z.string().trim().min(1).max(4000) })
    .parse({ lessonId: formData.get("lessonId"), body: formData.get("body") });
  if (learner.id === "demo-learner") return;
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase!
    .from("doubts")
    .insert({ user_id: learner.id, lesson_id: input.lessonId, body: input.body });
  if (error) throw new Error("The doubt could not be saved.");
  revalidatePath("/memory");
}

export async function resolveDoubt(formData: FormData) {
  const learner = await requireLearner();
  const id = z.string().uuid().parse(formData.get("id"));
  if (learner.id === "demo-learner") return;
  const supabase = await createSupabaseServerClient();
  await supabase!
    .from("doubts")
    .update({
      status: "resolved",
      resolution: String(formData.get("resolution") ?? ""),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("user_id", learner.id);
  revalidatePath("/memory");
}

export async function saveReflection(formData: FormData) {
  const learner = await requireLearner();
  const input = z
    .object({
      lessonId: z.string(),
      explanation: z.string().trim().min(1).max(8000),
      clarity: z.enum(["foggy", "forming", "clear"]),
    })
    .parse({
      lessonId: formData.get("lessonId"),
      explanation: formData.get("explanation"),
      clarity: formData.get("clarity"),
    });
  if (learner.id === "demo-learner") return;
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase!
    .from("reflections")
    .insert({
      user_id: learner.id,
      lesson_id: input.lessonId,
      explanation: input.explanation,
      clarity: input.clarity,
    });
  if (error) throw new Error("The reflection could not be saved.");
}

export async function completeLesson(formData: FormData) {
  const learner = await requireLearner();
  const lessonId = z.string().min(1).parse(formData.get("lessonId"));
  if (learner.id === "demo-learner") return;
  const supabase = await createSupabaseServerClient();
  await supabase!.from("lesson_progress").upsert(
    {
      user_id: learner.id,
      lesson_id: lessonId,
      state: "practicing",
      last_activity_at: new Date().toISOString(),
    },
    { onConflict: "user_id,lesson_id" },
  );
  revalidatePath("/topics");
}

export async function resolveMistake(formData: FormData) {
  const learner = await requireLearner();
  const id = z.string().uuid().parse(formData.get("id"));
  if (learner.id === "demo-learner") return;
  const supabase = await createSupabaseServerClient();
  await supabase!
    .from("mistakes")
    .update({
      resolved_at: new Date().toISOString(),
      learner_note: String(formData.get("note") ?? ""),
    })
    .eq("id", id)
    .eq("user_id", learner.id);
  revalidatePath("/memory");
}

export async function completeReview(formData: FormData) {
  const learner = await requireLearner();
  const id = z.string().uuid().parse(formData.get("id"));
  if (learner.id === "demo-learner") return;
  const supabase = await createSupabaseServerClient();
  const { data: review } = await supabase!
    .from("review_items")
    .select("lesson_id, question_id, successful_reviews")
    .eq("id", id)
    .eq("user_id", learner.id)
    .maybeSingle();

  const nowIso = new Date().toISOString();
  await supabase!
    .from("review_items")
    .update({ completed_at: nowIso })
    .eq("id", id)
    .eq("user_id", learner.id);

  if (review) {
    const nextInterval = nextReviewInterval(review.successful_reviews, true);
    const due = new Date();
    due.setUTCDate(due.getUTCDate() + nextInterval);
    await supabase!.from("review_items").insert({
      user_id: learner.id,
      lesson_id: review.lesson_id,
      question_id: review.question_id,
      source: "recall",
      due_at: due.toISOString(),
      interval_days: nextInterval,
      successful_reviews: review.successful_reviews + 1,
    });
  }
  revalidatePath("/memory");
  revalidatePath("/today");
}

export async function completeSession(sessionId: string) {
  const learner = await requireLearner();
  if (learner.id === "demo-learner") return;
  const id = z.string().uuid().parse(sessionId);
  const supabase = await createSupabaseServerClient();
  await supabase!
    .from("study_sessions")
    .update({ completed_at: new Date().toISOString(), current_step: "complete" })
    .eq("id", id)
    .eq("user_id", learner.id);
}
