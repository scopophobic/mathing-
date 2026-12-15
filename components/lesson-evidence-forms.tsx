"use client";

import Link from "next/link";
import { useState } from "react";
import { completeLesson, saveDoubt, saveReflection } from "@/app/actions";
import {
  completeLocalLesson,
  saveLocalDoubt,
  saveLocalReflection,
} from "@/lib/learning/local-store";

export function LessonEvidenceForms({
  lessonId,
  isDemo,
}: {
  lessonId: string;
  isDemo: boolean;
}) {
  const [reflectionText, setReflectionText] = useState("");
  const [clarity, setClarity] = useState<"foggy" | "forming" | "clear">("forming");
  const [doubtText, setDoubtText] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleReflection(formData: FormData) {
    if (isDemo) {
      saveLocalReflection(lessonId, reflectionText, clarity);
    } else {
      await saveReflection(formData);
    }
    setReflectionText("");
    setStatusMessage("Reflection saved to your study log.");
  }

  async function handleDoubt(formData: FormData) {
    if (isDemo) {
      saveLocalDoubt(lessonId, doubtText);
    } else {
      await saveDoubt(formData);
    }
    setDoubtText("");
    setStatusMessage("Doubt saved to Memory.");
  }

  async function handleComplete(formData: FormData) {
    if (isDemo) {
      completeLocalLesson(lessonId);
    } else {
      await completeLesson(formData);
    }
    setStatusMessage("Reading marked complete. Continue to practice on Today.");
  }

  return (
    <section className="lesson-response">
      <h2>Leave evidence for your future self</h2>
      {statusMessage ? (
        <p className="feedback correct" role="status">
          {statusMessage}
        </p>
      ) : null}

      <form action={handleReflection}>
        <input type="hidden" name="lessonId" value={lessonId} />
        <label className="answer-field">
          <span>Explain the idea without copying the formula</span>
          <textarea
            name="explanation"
            rows={4}
            required
            value={reflectionText}
            onChange={(event) => setReflectionText(event.target.value)}
          />
        </label>
        <div className="radio-row">
          {(["foggy", "forming", "clear"] as const).map((level) => (
            <label key={level}>
              <input
                type="radio"
                name="clarity"
                value={level}
                checked={clarity === level}
                onChange={() => setClarity(level)}
              />
              <span>{level}</span>
            </label>
          ))}
        </div>
        <button className="primary-button" type="submit">
          Save reflection
        </button>
      </form>

      <form action={handleDoubt}>
        <input type="hidden" name="lessonId" value={lessonId} />
        <label className="answer-field">
          <span>What remains unclear?</span>
          <textarea
            name="body"
            rows={3}
            required
            value={doubtText}
            onChange={(event) => setDoubtText(event.target.value)}
          />
        </label>
        <button className="secondary-button" type="submit">
          Save as a doubt
        </button>
      </form>

      <form action={handleComplete} className="lesson-complete-row">
        <input type="hidden" name="lessonId" value={lessonId} />
        <button className="primary-button" type="submit">
          Mark reading complete
        </button>
        <Link className="secondary-button" href={`/today?lesson=${lessonId}`}>
          Practice this topic ↗
        </Link>
      </form>
    </section>
  );
}
