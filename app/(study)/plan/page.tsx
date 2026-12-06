import type { Metadata } from "next";
import { StudyPlanView } from "@/components/study-plan-view";
import {
  getCurrentStudyWeek,
  getDaysUntilExam,
  getWeekLessons,
  studyPlanWeeks,
} from "@/lib/content/study-plan";

export const metadata: Metadata = {
  title: "Study plan",
};

export const dynamic = "force-dynamic";

export default function PlanPage() {
  const now = new Date();
  const currentWeek = getCurrentStudyWeek(now);
  const daysUntilExam = getDaysUntilExam(now);
  const weeks = studyPlanWeeks.map((week) => ({
    ...week,
    lessons: getWeekLessons(week).map(({ id, title, published, path }) => ({
      id,
      title,
      published,
      path,
    })),
  }));

  return (
    <StudyPlanView
      weeks={weeks}
      currentWeekNumber={currentWeek.week}
      daysUntilExam={daysUntilExam}
    />
  );
}
