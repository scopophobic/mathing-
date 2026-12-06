"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  DAILY_TEMPLATES,
  EXAM_TARGET_WINDOW,
  SUBJECT_WEIGHTAGE,
  type StudyPhaseId,
  type StudyWeek,
} from "@/lib/content/study-plan";

export type PlanWeekView = StudyWeek & {
  lessons: Array<{ id: string; title: string; published: boolean; path: string }>;
};

const STORAGE_KEY = "mathing-study-plan-milestones-v1";

function formatRange(startIso: string, endIso: string) {
  const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const start = new Date(`${startIso}T00:00:00Z`);
  const end = new Date(`${endIso}T00:00:00Z`);
  const endYear = end.getUTCFullYear();
  return `${fmt.format(start)} – ${fmt.format(end)}, ${endYear}`;
}

export function StudyPlanView({
  weeks,
  currentWeekNumber,
  daysUntilExam,
}: {
  weeks: PlanWeekView[];
  currentWeekNumber: number;
  daysUntilExam: number;
}) {
  const [phase, setPhase] = useState<"all" | StudyPhaseId>("all");
  const [tempo, setTempo] = useState<30 | 45 | 60>(45);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      // Ignore storage read failures in restricted contexts.
    }
  }, []);

  function toggleMilestone(key: string) {
    setChecked((current) => {
      const next = { ...current, [key]: !current[key] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write failures in restricted contexts.
      }
      return next;
    });
  }

  const totalMilestones = useMemo(
    () => weeks.reduce((sum, week) => sum + week.milestones.length, 0),
    [weeks],
  );
  const completedMilestones = useMemo(
    () =>
      weeks.reduce(
        (sum, week) =>
          sum + week.milestones.filter((_, idx) => Boolean(checked[`w${week.week}-m${idx}`])).length,
        0,
      ),
    [weeks, checked],
  );

  const visibleWeeks = useMemo(
    () => (phase === "all" ? weeks : weeks.filter((week) => week.phase === phase)),
    [weeks, phase],
  );

  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="plain-label">Exam roadmap · {EXAM_TARGET_WINDOW.label}</p>
        <h1>Ten weeks to steady, retained recall.</h1>
        <p>
          A weightage-aligned, spaced-repetition schedule from December 7, 2026 through exam week
          (February 8–14, 2027). No cramming in the final 48 hours.
        </p>
      </header>

      <section className="plan-summary" aria-label="Exam countdown and progress">
        <div>
          <strong>{daysUntilExam}</strong>
          <span>days to Feb 13 target</span>
        </div>
        <div>
          <strong>Week {currentWeekNumber}/10</strong>
          <span>current active block</span>
        </div>
        <div>
          <strong>
            {completedMilestones}/{totalMilestones}
          </strong>
          <span>weekly milestones checked</span>
        </div>
        <div className="plan-summary-note">
          <span className="plain-label">Active tempo · {DAILY_TEMPLATES[tempo].label}</span>
          <p>{DAILY_TEMPLATES[tempo].breakdown}</p>
        </div>
      </section>

      <section className="plan-weightage" aria-label="Recommended subject time split">
        <div className="plan-section-head">
          <h2>Time allocation by exam weightage</h2>
          <span>45% Probability &amp; stats · 32% Linear algebra · 18% Calculus · 5% Bridges</span>
        </div>
        <div className="allocation" role="img" aria-label="Subject allocation bar">
          {SUBJECT_WEIGHTAGE.map((subject) => (
            <span key={subject.id} style={{ flex: subject.sharePercent }}>
              {subject.label} {subject.sharePercent}%
            </span>
          ))}
        </div>
        <div className="weightage-grid">
          {SUBJECT_WEIGHTAGE.map((subject) => (
            <article key={subject.id}>
              <strong>
                {subject.label} · {subject.sharePercent}%
              </strong>
              <p>{subject.emphasis}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="plan-controls" aria-label="Plan filters">
        <div className="filter-pills" role="group" aria-label="Filter by phase">
          {(
            [
              ["all", "All 10 weeks"],
              ["phase-1", "Phase 1 · W1–W3"],
              ["phase-2", "Phase 2 · W4–W6"],
              ["phase-3", "Phase 3 · W7–W10"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={phase === id ? "selected" : ""}
              onClick={() => setPhase(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <fieldset className="budget-picker plan-tempo">
          <legend>Daily weekday tempo</legend>
          {([30, 45, 60] as const).map((minutes) => (
            <button
              key={minutes}
              type="button"
              className={tempo === minutes ? "selected" : ""}
              onClick={() => setTempo(minutes)}
            >
              {minutes} min
            </button>
          ))}
        </fieldset>
      </section>

      <div className="plan-weeks">
        {visibleWeeks.map((week) => {
          const isCurrent = week.week === currentWeekNumber;
          const isExamWeek = week.week === 10;
          return (
            <article
              key={week.week}
              className={`plan-week${isCurrent ? " current" : ""}${isExamWeek ? " exam-week" : ""}`}
            >
              <div className="plan-week-margin">
                <span className="plan-week-number">Week {String(week.week).padStart(2, "0")}</span>
                <p className="plan-week-dates">{formatRange(week.startDate, week.endDate)}</p>
                <p className="plan-week-phase">{week.phaseLabel}</p>
                {isCurrent ? <span className="plan-badge">Current week</span> : null}
                {isExamWeek ? <span className="plan-badge exam">Exam week</span> : null}
              </div>

              <div className="plan-week-body">
                <h2>{week.title}</h2>
                <p className="plan-week-goal">{week.goal}</p>

                <div className="plan-routines">
                  <div>
                    <strong>Weekday cadence</strong>
                    <p>{week.weekdayRoutine}</p>
                  </div>
                  <div>
                    <strong>Weekend checkpoint</strong>
                    <p>{week.weekendCheckpoint}</p>
                  </div>
                </div>

                <div className="plan-topics">
                  <strong>Mapped topics</strong>
                  <div className="topic-chip-list">
                    {week.lessons.map((lesson) =>
                      lesson.published ? (
                        <Link
                          key={lesson.id}
                          href={`/lesson/${lesson.id}`}
                          className="topic-chip published"
                        >
                          {lesson.title} ↗
                        </Link>
                      ) : (
                        <Link key={lesson.id} href="/topics" className="topic-chip">
                          {lesson.title}
                        </Link>
                      ),
                    )}
                  </div>
                </div>

                <div className="plan-milestones">
                  <strong>Weekly checkpoints</strong>
                  <ul>
                    {week.milestones.map((milestone, idx) => {
                      const key = `w${week.week}-m${idx}`;
                      const isDone = Boolean(checked[key]);
                      return (
                        <li key={key} className={isDone ? "done" : ""}>
                          <label>
                            <input
                              type="checkbox"
                              checked={isDone}
                              onChange={() => toggleMilestone(key)}
                            />
                            <span>{milestone}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
