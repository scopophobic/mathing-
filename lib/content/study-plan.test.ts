import { describe, expect, it } from "vitest";
import { curriculum } from "./curriculum";
import {
  EXAM_TARGET_WINDOW,
  SUBJECT_WEIGHTAGE,
  getCurrentStudyWeek,
  getDaysUntilExam,
  getWeekLessons,
  studyPlanWeeks,
} from "./study-plan";

describe("February 2027 study plan", () => {
  it("spans 10 contiguous weeks through the 2nd week of February 2027", () => {
    expect(studyPlanWeeks).toHaveLength(10);
    expect(studyPlanWeeks[0].startDate).toBe("2026-12-07");
    expect(studyPlanWeeks[9].startDate).toBe(EXAM_TARGET_WINDOW.windowStart);
    expect(studyPlanWeeks[9].endDate).toBe(EXAM_TARGET_WINDOW.windowEnd);
    for (let i = 1; i < studyPlanWeeks.length; i += 1) {
      const prevEnd = new Date(`${studyPlanWeeks[i - 1].endDate}T00:00:00Z`);
      const nextStart = new Date(`${studyPlanWeeks[i].startDate}T00:00:00Z`);
      const diffDays = (nextStart.getTime() - prevEnd.getTime()) / (1000 * 60 * 60 * 24);
      expect(diffDays).toBe(1);
    }
  });

  it("references only valid curriculum lesson IDs", () => {
    const validIds = new Set(curriculum.map((lesson) => lesson.id));
    for (const week of studyPlanWeeks) {
      expect(week.lessonIds.length).toBeGreaterThan(0);
      for (const id of week.lessonIds) {
        expect(validIds.has(id)).toBe(true);
      }
      expect(getWeekLessons(week).length).toBe(week.lessonIds.length);
    }
  });

  it("allocates 100% subject weightage and resolves active week and exam countdown", () => {
    const totalShare = SUBJECT_WEIGHTAGE.reduce((sum, item) => sum + item.sharePercent, 0);
    expect(totalShare).toBe(100);

    expect(getCurrentStudyWeek(new Date("2026-12-06T12:00:00Z")).week).toBe(1);
    expect(getCurrentStudyWeek(new Date("2026-12-16T12:00:00Z")).week).toBe(2);
    expect(getCurrentStudyWeek(new Date("2027-02-10T12:00:00Z")).week).toBe(10);
    expect(getDaysUntilExam(new Date("2026-12-06T12:00:00Z"))).toBe(69);
  });
});
