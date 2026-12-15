import { describe, expect, it } from "vitest";
import { validateAnswer } from "../learning/answers";
import { curriculum } from "./curriculum";
import { questions } from "./question-bank";

describe("reviewed question bank integrity", () => {
  it("validates every authored answer against its own question definition", () => {
    for (const question of questions) {
      expect(validateAnswer(question, question.answer), `Failed on ${question.id}`).toBe(true);
    }
  });

  it("covers every published curriculum lesson with at least two questions", () => {
    const publishedLessons = curriculum.filter((lesson) => lesson.published);
    for (const lesson of publishedLessons) {
      const count = questions.filter((q) => q.lessonId === lesson.id).length;
      expect(count).toBeGreaterThanOrEqual(2);
    }
  });
});
