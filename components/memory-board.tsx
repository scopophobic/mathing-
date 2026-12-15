"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { completeReview, resolveDoubt, resolveMistake } from "@/app/actions";
import {
  completeLocalReview,
  readLocalStore,
  resolveLocalDoubt,
  resolveLocalMistake,
} from "@/lib/learning/local-store";

export type MemoryReviewItem = {
  id: string;
  lesson_id: string;
  question_id: string | null;
  source: string;
  due_at: string;
  interval_days: number;
};

export type MemoryMistakeItem = {
  id: string;
  category: string;
  priority: string;
  learner_note: string | null;
  created_at: string;
};

export type MemoryDoubtItem = {
  id: string;
  lesson_id: string;
  body: string;
  status: string;
};

export function MemoryBoard({
  isDemo,
  initialReviews,
  initialMistakes,
  initialDoubts,
}: {
  isDemo: boolean;
  initialReviews: MemoryReviewItem[];
  initialMistakes: MemoryMistakeItem[];
  initialDoubts: MemoryDoubtItem[];
}) {
  const [reviews, setReviews] = useState(initialReviews);
  const [mistakes, setMistakes] = useState(initialMistakes);
  const [doubts, setDoubts] = useState(initialDoubts);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [resolutions, setResolutions] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isDemo) return;
    const store = readLocalStore();
    setReviews(
      store.reviews
        .filter((item) => !item.completed_at)
        .toSorted((a, b) => a.due_at.localeCompare(b.due_at)),
    );
    setMistakes(store.mistakes.filter((item) => !item.resolved_at));
    setDoubts(store.doubts.filter((item) => item.status !== "resolved"));
  }, [isDemo]);

  function refreshDemo() {
    const store = readLocalStore();
    setReviews(
      store.reviews
        .filter((item) => !item.completed_at)
        .toSorted((a, b) => a.due_at.localeCompare(b.due_at)),
    );
    setMistakes(store.mistakes.filter((item) => !item.resolved_at));
    setDoubts(store.doubts.filter((item) => item.status !== "resolved"));
  }

  return (
    <div className="memory-grid">
      <section>
        <h2>
          Due &amp; scheduled reviews <span>{reviews.length}</span>
        </h2>
        {reviews.length ? (
          reviews.map((item) => {
            const dueDate = item.due_at.slice(0, 10);
            const isDueNow = item.due_at <= new Date().toISOString();
            return (
              <article key={item.id}>
                <strong>{item.lesson_id.replaceAll("-", " ")}</strong>
                <p>
                  {item.source === "repair" ? "Repair a recent mistake" : "Delayed recall"} ·{" "}
                  {isDueNow ? "Due now" : `Scheduled ${dueDate}`} ({item.interval_days}d cycle)
                </p>
                <div className="memory-actions">
                  <Link href={`/today?lesson=${item.lesson_id}`} className="quiet-button">
                    Practice topic ↗
                  </Link>
                  {isDemo ? (
                    <button
                      type="button"
                      className="quiet-button"
                      onClick={() => {
                        completeLocalReview(item.id);
                        refreshDemo();
                      }}
                    >
                      Mark recalled
                    </button>
                  ) : (
                    <form action={completeReview}>
                      <input type="hidden" name="id" value={item.id} />
                      <button className="quiet-button">Mark recalled</button>
                    </form>
                  )}
                </div>
              </article>
            );
          })
        ) : (
          <Empty text="No reviews are scheduled yet. Solve questions on Today to start your spaced queue." />
        )}
      </section>

      <section>
        <h2>
          Mistakes to repair <span>{mistakes.length}</span>
        </h2>
        {mistakes.length ? (
          mistakes.map((item) => (
            <article key={item.id}>
              <strong>{item.category.replaceAll("-", " ")}</strong>
              <p>{item.priority === "high" ? "Confident error — return soon." : "A useful turn to inspect."}</p>
              {isDemo ? (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    resolveLocalMistake(item.id, notes[item.id] ?? "");
                    refreshDemo();
                  }}
                >
                  <input
                    aria-label="Repair note"
                    placeholder="What will you do differently?"
                    value={notes[item.id] ?? ""}
                    onChange={(event) => setNotes({ ...notes, [item.id]: event.target.value })}
                  />
                  <button className="quiet-button">Mark repaired</button>
                </form>
              ) : (
                <form action={resolveMistake}>
                  <input type="hidden" name="id" value={item.id} />
                  <input name="note" aria-label="Repair note" placeholder="What will you do differently?" />
                  <button className="quiet-button">Mark repaired</button>
                </form>
              )}
            </article>
          ))
        ) : (
          <Empty text="Incorrect attempts will appear here with their likely misconception." />
        )}
      </section>

      <section>
        <h2>
          Open doubts <span>{doubts.length}</span>
        </h2>
        {doubts.length ? (
          doubts.map((item) => (
            <article key={item.id}>
              <strong>{item.lesson_id.replaceAll("-", " ")}</strong>
              <p>{item.body}</p>
              {isDemo ? (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    resolveLocalDoubt(item.id, resolutions[item.id] ?? "");
                    refreshDemo();
                  }}
                >
                  <input
                    aria-label="Resolution note"
                    placeholder="Write what clarified it"
                    value={resolutions[item.id] ?? ""}
                    onChange={(event) =>
                      setResolutions({ ...resolutions, [item.id]: event.target.value })
                    }
                  />
                  <button className="quiet-button">Resolve doubt</button>
                </form>
              ) : (
                <form action={resolveDoubt}>
                  <input type="hidden" name="id" value={item.id} />
                  <input
                    name="resolution"
                    aria-label="Resolution note"
                    placeholder="Write what clarified it"
                  />
                  <button className="quiet-button">Resolve doubt</button>
                </form>
              )}
            </article>
          ))
        ) : (
          <Empty text="Mark an unclear idea during a lesson to keep it visible." />
        )}
      </section>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <div className="empty-state">
      <span>∅</span>
      <p>{text}</p>
    </div>
  );
}
