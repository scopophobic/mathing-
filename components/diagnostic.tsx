"use client";

import Link from "next/link";
import { useState } from "react";
import { saveDiagnostic } from "@/app/actions";
import { MathText } from "@/components/math-text";
import { saveLocalDiagnostic } from "@/lib/learning/local-store";

type DiagnosticItem = {
  id: string;
  area: string;
  prompt: string;
  accepted: string[];
  lessonId: string;
};

const items: DiagnosticItem[] = [
  {
    id: "algebra",
    area: "Algebra",
    prompt: "Solve $3x + 5 = 20$ for $x$.",
    accepted: ["5"],
    lessonId: "linear-equations",
  },
  {
    id: "functions",
    area: "Functions",
    prompt: "If $f(x) = x^2 - 1$, find $f(3)$.",
    accepted: ["8"],
    lessonId: "function-notation",
  },
  {
    id: "probability",
    area: "Probability",
    prompt: "A fair coin is tossed twice. Find $P(\\text{exactly one head})$.",
    accepted: ["1/2", "0.5", ".5"],
    lessonId: "conditional-probability",
  },
  {
    id: "linear-algebra",
    area: "Linear algebra",
    prompt: "What is the dot product of $(1, 2)$ and $(3, 4)$?",
    accepted: ["11"],
    lessonId: "dot-product",
  },
  {
    id: "calculus",
    area: "Calculus",
    prompt: "Evaluate $\\lim_{x \\to 2} (x^2 + 1)$.",
    accepted: ["5"],
    lessonId: "limits",
  },
];

function normalize(value: string) {
  return value.trim().replace(/\s+/g, "");
}

export function Diagnostic({ isDemo }: { isDemo: boolean }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const item = items[index];

  async function finalize(finalAnswers: Record<number, string>) {
    setDone(true);
    setSaving(true);
    const areaResults: Record<string, "correct" | "needs_review" | "not_assessed"> = {};
    let assessedCount = 0;
    let correctCount = 0;

    items.forEach((entry, idx) => {
      const raw = finalAnswers[idx] ?? "skipped";
      if (raw === "skipped" || !raw.trim()) {
        areaResults[entry.area] = "not_assessed";
      } else {
        assessedCount += 1;
        const ok = entry.accepted.includes(normalize(raw));
        if (ok) correctCount += 1;
        areaResults[entry.area] = ok ? "correct" : "needs_review";
      }
    });

    const firstWeak = items.find(
      (entry) => areaResults[entry.area] === "needs_review" || areaResults[entry.area] === "not_assessed",
    );
    const recommendedTrack = firstWeak ? firstWeak.lessonId : "conditional-probability";

    if (isDemo) {
      saveLocalDiagnostic({
        assessedAt: new Date().toISOString(),
        assessedCount,
        correctCount,
        recommendedTrack,
        areaResults,
      });
    } else {
      await saveDiagnostic({
        assessedCount,
        correctCount,
        recommendedTrack,
        areaResults,
      });
    }
    setSaving(false);
  }

  function move(value: string) {
    const nextAnswers = { ...answers, [index]: value };
    setAnswers(nextAnswers);
    if (index === items.length - 1) {
      void finalize(nextAnswers);
    } else {
      setIndex(index + 1);
    }
  }

  if (done) {
    const breakdown = items.map((entry, idx) => {
      const raw = answers[idx] ?? "skipped";
      if (raw === "skipped" || !raw.trim()) return { ...entry, status: "Not assessed" as const };
      return {
        ...entry,
        status: entry.accepted.includes(normalize(raw)) ? ("Solid" as const) : ("Needs review" as const),
      };
    });
    const assessed = breakdown.filter((b) => b.status !== "Not assessed").length;
    const solid = breakdown.filter((b) => b.status === "Solid").length;
    const suggested =
      breakdown.find((b) => b.status === "Needs review") ??
      breakdown.find((b) => b.status === "Not assessed") ??
      breakdown[2];

    return (
      <section className="diagnostic-card">
        <span className="proof-mark">✓</span>
        <h2>
          Start with {suggested.area.toLowerCase()}, then follow your Week 2 plan.
        </h2>
        <p>
          {assessed} of {items.length} areas assessed ({solid} solid).{" "}
          {items.length - assessed} left as “not assessed.”
          {saving ? " Saving placement…" : " Placement saved."}
        </p>
        <ul className="diagnostic-results">
          {breakdown.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.area}</strong>
              <span className={`diag-pill ${entry.status.toLowerCase().replace(" ", "-")}`}>
                {entry.status}
              </span>
              <Link href={`/lesson/${entry.lessonId}`}>Open bridge ↗</Link>
            </li>
          ))}
        </ul>
        <div className="button-row">
          <button
            className="quiet-button"
            type="button"
            onClick={() => {
              setAnswers({});
              setIndex(0);
              setDone(false);
            }}
          >
            Retake check
          </button>
          <Link className="primary-button" href={`/today?lesson=${suggested.lessonId}`}>
            Open today’s desk
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="diagnostic-card">
      <div className="diagnostic-progress">
        <span>{item.area}</span>
        <span>
          {index + 1} of {items.length}
        </span>
      </div>
      <h2>
        <MathText text={item.prompt} />
      </h2>
      <label className="answer-field">
        <span>Your answer</span>
        <input
          autoFocus
          value={answers[index] === "skipped" ? "" : (answers[index] ?? "")}
          onChange={(event) => setAnswers({ ...answers, [index]: event.target.value })}
          onKeyDown={(event) => {
            if (event.key === "Enter" && answers[index]?.trim()) {
              event.preventDefault();
              move(answers[index]);
            }
          }}
        />
      </label>
      <div className="button-row">
        <button className="quiet-button" onClick={() => move("skipped")} type="button">
          Skip for now
        </button>
        <button
          className="primary-button"
          disabled={!answers[index]?.trim()}
          onClick={() => move(answers[index])}
          type="button"
        >
          Save and continue
        </button>
      </div>
    </section>
  );
}
