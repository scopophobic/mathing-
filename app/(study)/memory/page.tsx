import { requireLearner } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { MemoryBoard } from "@/components/memory-board";

export default async function MemoryPage() {
  const learner = await requireLearner();
  const isDemo = learner.id === "demo-learner";
  const supabase = await createSupabaseServerClient();
  const [{ data: mistakes }, { data: reviews }, { data: doubts }] =
    supabase && !isDemo
      ? await Promise.all([
          supabase
            .from("mistakes")
            .select("id, category, priority, learner_note, created_at")
            .is("resolved_at", null)
            .order("created_at", { ascending: false }),
          supabase
            .from("review_items")
            .select("id, lesson_id, question_id, source, due_at, interval_days")
            .is("completed_at", null)
            .order("due_at"),
          supabase
            .from("doubts")
            .select("id, lesson_id, body, status")
            .neq("status", "resolved")
            .order("created_at", { ascending: false }),
        ])
      : [{ data: [] }, { data: [] }, { data: [] }];

  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="plain-label">Your mathematical memory</p>
        <h1>Keep the useful friction.</h1>
        <p>
          Wrong turns, unanswered questions, and due reviews return here as future work—not as a
          score.
        </p>
      </header>
      <MemoryBoard
        isDemo={isDemo}
        initialReviews={reviews ?? []}
        initialMistakes={mistakes ?? []}
        initialDoubts={doubts ?? []}
      />
    </div>
  );
}
