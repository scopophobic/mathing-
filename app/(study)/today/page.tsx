import { StudyDesk } from "@/components/study-desk";
import { getTodayPlan } from "@/lib/learning/today";

export const dynamic = "force-dynamic";

export default async function TodayPage({
  searchParams,
}: {
  searchParams: Promise<{ lesson?: string }>;
}) {
  const { lesson } = await searchParams;
  const { plan, activeLesson, publishedLessons, allPublicQuestions, isDemo } =
    await getTodayPlan(30, lesson);

  return (
    <StudyDesk
      initialReason={plan.reason}
      activeLesson={activeLesson}
      publishedLessons={publishedLessons}
      allPublicQuestions={allPublicQuestions}
      isDemo={isDemo}
    />
  );
}
