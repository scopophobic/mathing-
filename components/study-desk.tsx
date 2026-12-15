"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { submitAttempt } from "@/app/actions";
import { MathText } from "@/components/math-text";
import { SESSION_ALLOCATIONS } from "@/lib/learning/engine";
import { recordLocalAttempt } from "@/lib/learning/local-store";
import type { LessonSummary } from "@/lib/learning/types";

type Budget = keyof typeof SESSION_ALLOCATIONS;

export type PublicQuestion = {
  id: string;
  lessonId: string;
  contentVersion: number;
  prompt: string;
  type: "numeric" | "choice" | "multi_select" | "expression" | "ordering" | "reflection";
  choices?: string[];
  hints: string[];
  misconceptionTag?: string;
};

function formatClock(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function StudyDesk({
  initialReason,
  activeLesson,
  publishedLessons,
  allPublicQuestions,
  isDemo,
}: {
  initialReason: string;
  activeLesson: LessonSummary;
  publishedLessons: LessonSummary[];
  allPublicQuestions: PublicQuestion[];
  isDemo: boolean;
}) {
  const [budget, setBudget] = useState<Budget>(30);
  const [timerSeconds, setTimerSeconds] = useState(30 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [selectedLessonId, setSelectedLessonId] = useState<string>(activeLesson.id);
  const [practiceMode, setPracticeMode] = useState<"topic" | "mixed">("topic");
  const [questionIndex, setQuestionIndex] = useState(0);

  const [answer, setAnswer] = useState("");
  const [multiAnswer, setMultiAnswer] = useState<string[]>([]);
  const [orderAnswer, setOrderAnswer] = useState<string[]>([]);

  const [confidence, setConfidence] = useState<"low" | "medium" | "high">("medium");
  const [hintShown, setHintShown] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean | null; explanation: string } | null>(
    null,
  );
  const [pending, setPending] = useState(false);
  const [sessionStats, setSessionStats] = useState({ total: 0, correct: 0 });
  const startedAt = useRef(Date.now());

  const currentLesson = useMemo(
    () => publishedLessons.find((lesson) => lesson.id === selectedLessonId) ?? activeLesson,
    [publishedLessons, selectedLessonId, activeLesson],
  );

  const activeQuestions = useMemo(() => {
    if (practiceMode === "mixed") {
      return allPublicQuestions;
    }
    const matching = allPublicQuestions.filter((q) => q.lessonId === currentLesson.id);
    return matching.length ? matching : allPublicQuestions;
  }, [allPublicQuestions, currentLesson.id, practiceMode]);

  const safeIndex = activeQuestions.length ? questionIndex % activeQuestions.length : 0;
  const question = activeQuestions[safeIndex];

  useEffect(() => {
    if (!question) return;
    if (question.type === "ordering" && question.choices?.length) {
      setOrderAnswer(question.choices);
    } else {
      setOrderAnswer([]);
    }
    setAnswer("");
    setMultiAnswer([]);
    setFeedback(null);
    setHintShown(false);
    startedAt.current = Date.now();
  }, [question?.id, selectedLessonId, practiceMode]);

  useEffect(() => {
    if (!timerRunning) return;
    const handle = window.setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(handle);
  }, [timerRunning]);

  function selectBudget(next: Budget) {
    setBudget(next);
    setTimerSeconds(next * 60);
    setTimerRunning(false);
  }

  const allocation = SESSION_ALLOCATIONS[budget];
  const segments = useMemo(() => Object.entries(allocation), [allocation]);

  const canSubmit = useMemo(() => {
    if (!question || pending) return false;
    if (question.type === "multi_select") return multiAnswer.length > 0;
    if (question.type === "ordering") return orderAnswer.length > 0;
    return answer.trim().length > 0;
  }, [question, pending, multiAnswer, orderAnswer, answer]);

  async function checkAnswer() {
    if (!question || !canSubmit) return;
    setPending(true);
    const submittedPayload =
      question.type === "multi_select"
        ? multiAnswer
        : question.type === "ordering"
          ? orderAnswer
          : answer;
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000));

    const result = await submitAttempt({
      questionId: question.id,
      contentVersion: question.contentVersion,
      answer: submittedPayload,
      confidence,
      hintsUsed: hintShown ? 1 : 0,
      elapsedSeconds,
    });

    if (isDemo) {
      recordLocalAttempt({
        questionId: question.id,
        lessonId: question.lessonId,
        correct: result.correct,
        confidence,
        hintsUsed: hintShown ? 1 : 0,
        elapsedSeconds,
        misconceptionTag: question.misconceptionTag,
      });
    }

    setSessionStats((prev) => ({
      total: prev.total + 1,
      correct: prev.correct + (result.correct === true ? 1 : 0),
    }));
    setFeedback(result);
    setPending(false);
  }

  function nextQuestion() {
    setQuestionIndex((current) => (current + 1) % activeQuestions.length);
  }

  function moveOrderItem(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= orderAnswer.length) return;
    const copy = [...orderAnswer];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setOrderAnswer(copy);
  }

  function toggleMultiChoice(choice: string) {
    setMultiAnswer((prev) =>
      prev.includes(choice) ? prev.filter((item) => item !== choice) : [...prev, choice],
    );
  }

  if (!question) {
    return (
      <section className="diagnostic-card">
        <h2>No practice questions are published yet.</h2>
        <p>Open the topic map or study plan to pick an available lesson.</p>
      </section>
    );
  }

  return (
    <>
      <section className="session-heading">
        <div>
          <p className="date-line">Your next useful hour starts smaller than an hour.</p>
          <h1>Make one idea clearer.</h1>
          <p>Choose the time you actually have. The work will fit inside it.</p>
        </div>
        <div className="desk-controls-right">
          <fieldset className="budget-picker">
            <legend>I have</legend>
            {([15, 30, 45, 60] as Budget[]).map((value) => (
              <button
                className={budget === value ? "selected" : ""}
                onClick={() => selectBudget(value)}
                type="button"
                key={value}
              >
                {value} min
              </button>
            ))}
          </fieldset>
          <div className="session-timer" aria-label="Study session timer">
            <strong>{formatClock(timerSeconds)}</strong>
            <button
              type="button"
              className="quiet-button"
              onClick={() => setTimerRunning((prev) => !prev)}
            >
              {timerRunning ? "Pause" : "Start timer"}
            </button>
            <button
              type="button"
              className="quiet-button"
              onClick={() => {
                setTimerRunning(false);
                setTimerSeconds(budget * 60);
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </section>

      <section className="recommendation">
        <div className="proof-margin">
          <span>Because</span>
          <p>{initialReason}</p>
          {sessionStats.total > 0 ? (
            <p className="desk-stat-line">
              This session: {sessionStats.correct}/{sessionStats.total} solved
            </p>
          ) : null}
        </div>
        <div className="recommendation-main">
          <div className="desk-topic-header">
            <div>
              <p className="plain-label">
                {practiceMode === "mixed" ? "Mixed interleaved recall" : "Active topic"}
              </p>
              <h2>{practiceMode === "mixed" ? "All published subjects" : currentLesson.title}</h2>
            </div>
            <div className="desk-switchers">
              <label className="desk-select-label">
                <span>Topic</span>
                <select
                  value={selectedLessonId}
                  onChange={(event) => {
                    setSelectedLessonId(event.target.value);
                    setPracticeMode("topic");
                    setQuestionIndex(0);
                  }}
                >
                  {publishedLessons.map((lesson) => (
                    <option key={lesson.id} value={lesson.id}>
                      {lesson.title}
                    </option>
                  ))}
                </select>
              </label>
              <div className="filter-pills" role="group" aria-label="Practice mode">
                <button
                  type="button"
                  className={practiceMode === "topic" ? "selected" : ""}
                  onClick={() => {
                    setPracticeMode("topic");
                    setQuestionIndex(0);
                  }}
                >
                  Topic focus
                </button>
                <button
                  type="button"
                  className={practiceMode === "mixed" ? "selected" : ""}
                  onClick={() => {
                    setPracticeMode("mixed");
                    setQuestionIndex(0);
                  }}
                >
                  Mixed ({allPublicQuestions.length})
                </button>
              </div>
            </div>
          </div>
          <p>{currentLesson.summary}</p>
          <div className="allocation" aria-label="Session allocation">
            {segments.map(([name, minutes]) => (
              <span style={{ flex: minutes }} key={name}>
                {name} {minutes}
              </span>
            ))}
          </div>
          <div className="desk-action-links">
            <Link className="primary-button" href={`/lesson/${currentLesson.id}`}>
              Read {currentLesson.title}
            </Link>
            <Link className="secondary-button" href="/plan">
              Open study plan
            </Link>
          </div>
        </div>
      </section>

      <section className="practice-sheet">
        <div className="sheet-index">
          <span>Practice</span>
          <strong>
            {safeIndex + 1}/{activeQuestions.length}
          </strong>
          <span className="question-type-tag">{question.type.replace("_", " ")}</span>
        </div>
        <div className="practice-copy">
          <h2>
            {practiceMode === "mixed"
              ? question.lessonId.replaceAll("-", " ")
              : currentLesson.title}
          </h2>
          <p className="problem">
            <MathText text={question.prompt} />
          </p>

          {question.type === "choice" && question.choices ? (
            <fieldset className="choice-list">
              <legend>Your answer</legend>
              {question.choices.map((choice) => (
                <label key={choice}>
                  <input
                    type="radio"
                    name={`answer-${question.id}`}
                    value={choice}
                    checked={answer === choice}
                    onChange={(event) => setAnswer(event.target.value)}
                  />
                  <span>
                    <MathText text={choice} />
                  </span>
                </label>
              ))}
            </fieldset>
          ) : null}

          {question.type === "multi_select" && question.choices ? (
            <fieldset className="choice-list multi">
              <legend>Select all statements that apply</legend>
              {question.choices.map((choice) => (
                <label key={choice}>
                  <input
                    type="checkbox"
                    checked={multiAnswer.includes(choice)}
                    onChange={() => toggleMultiChoice(choice)}
                  />
                  <span>
                    <MathText text={choice} />
                  </span>
                </label>
              ))}
            </fieldset>
          ) : null}

          {question.type === "ordering" ? (
            <fieldset className="ordering-list">
              <legend>Arrange from first to last</legend>
              {orderAnswer.map((step, idx) => (
                <div key={step} className="ordering-row">
                  <span className="order-index">{idx + 1}.</span>
                  <span className="order-label">
                    <MathText text={step} />
                  </span>
                  <div className="order-buttons">
                    <button
                      type="button"
                      className="quiet-button"
                      disabled={idx === 0}
                      onClick={() => moveOrderItem(idx, -1)}
                      aria-label={`Move ${step} up`}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="quiet-button"
                      disabled={idx === orderAnswer.length - 1}
                      onClick={() => moveOrderItem(idx, 1)}
                      aria-label={`Move ${step} down`}
                    >
                      ↓
                    </button>
                  </div>
                </div>
              ))}
            </fieldset>
          ) : null}

          {question.type === "numeric" ||
          question.type === "expression" ||
          question.type === "reflection" ? (
            <label className="answer-field">
              <span>
                {question.type === "expression"
                  ? "Your mathematical expression (e.g. x^2 + 1 or 2/3)"
                  : "Your answer (number or fraction, e.g. 2/3)"}
              </span>
              <input
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && canSubmit && !feedback) {
                    event.preventDefault();
                    void checkAnswer();
                  }
                }}
                placeholder={question.type === "expression" ? "e.g. P(A\\cap B)/P(B)" : "e.g. 2/3"}
              />
            </label>
          ) : null}

          <fieldset className="confidence">
            <legend>How sure are you?</legend>
            {(["low", "medium", "high"] as const).map((value) => (
              <label key={value}>
                <input
                  type="radio"
                  name="confidence"
                  checked={confidence === value}
                  onChange={() => setConfidence(value)}
                />
                <span>
                  {value === "low" ? "Not sure" : value === "medium" ? "Fairly sure" : "Very sure"}
                </span>
              </label>
            ))}
          </fieldset>

          {hintShown && question.hints[0] ? (
            <p className="hint">
              <strong>One hint:</strong> <MathText text={question.hints[0]} />
            </p>
          ) : null}

          {feedback ? (
            <div className={`feedback ${feedback.correct ? "correct" : "wrong"}`} role="status">
              <strong>{feedback.correct ? "That holds." : "Not yet."}</strong>
              <p>
                <MathText text={feedback.explanation} />
              </p>
            </div>
          ) : null}

          <div className="button-row">
            {!feedback ? (
              <>
                {question.hints[0] ? (
                  <button
                    className="quiet-button"
                    type="button"
                    onClick={() => setHintShown(true)}
                  >
                    Give me one hint
                  </button>
                ) : null}
                <button
                  className="primary-button"
                  type="button"
                  disabled={!canSubmit}
                  onClick={checkAnswer}
                >
                  {pending ? "Checking…" : "Check answer"}
                </button>
              </>
            ) : (
              <button className="primary-button" type="button" onClick={nextQuestion}>
                Try a fresh question
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
