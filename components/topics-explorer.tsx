"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readLocalStore } from "@/lib/learning/local-store";
import type { LessonSummary } from "@/lib/learning/types";

type PathGroup = {
  id: string;
  title: string;
  lessons: LessonSummary[];
};

export function TopicsExplorer({
  paths,
  serverStates,
  isDemo,
}: {
  paths: PathGroup[];
  serverStates: Record<string, string>;
  isDemo: boolean;
}) {
  const [filter, setFilter] = useState<"ready" | "all">("ready");
  const [states, setStates] = useState<Record<string, string>>(serverStates);

  useEffect(() => {
    if (!isDemo) return;
    const store = readLocalStore();
    const next: Record<string, string> = {};
    for (const id of store.completedLessons) {
      next[id] = "practicing";
    }
    for (const attempt of store.attempts) {
      if (!next[attempt.lessonId]) next[attempt.lessonId] = "practicing";
    }
    setStates(next);
  }, [isDemo]);

  return (
    <>
      <div className="filter-pills" role="group" aria-label="Filter topic map">
        <button
          type="button"
          className={filter === "ready" ? "selected" : ""}
          onClick={() => setFilter("ready")}
        >
          Ready to study ({paths.reduce((n, p) => n + p.lessons.filter((l) => l.published).length, 0)})
        </button>
        <button
          type="button"
          className={filter === "all" ? "selected" : ""}
          onClick={() => setFilter("all")}
        >
          Full 110-lesson map
        </button>
      </div>

      <div className="path-list">
        {paths.map((path) => {
          const visibleLessons =
            filter === "ready" ? path.lessons.filter((lesson) => lesson.published) : path.lessons;
          if (!visibleLessons.length) return null;
          return (
            <section className="path" key={path.id}>
              <div className="path-heading">
                <h2>{path.title}</h2>
                <span>
                  {path.lessons.filter((l) => l.published).length}/{path.lessons.length} ready
                </span>
              </div>
              <ol>
                {visibleLessons.map((lesson) => {
                  const state = states[lesson.id];
                  return (
                    <li className={lesson.published ? "available" : "planned"} key={lesson.id}>
                      <span className="topic-number">{String(lesson.order).padStart(2, "0")}</span>
                      <div>
                        <strong>{lesson.title}</strong>
                        <p>{lesson.summary}</p>
                      </div>
                      {lesson.published ? (
                        <div className="topic-links">
                          {state ? <span className="topic-state-pill">{state}</span> : null}
                          <Link href={`/lesson/${lesson.id}`}>Read</Link>
                          <Link href={`/today?lesson=${lesson.id}`}>Practice</Link>
                        </div>
                      ) : (
                        <span className="status">In review</span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
