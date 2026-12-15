import { TopicsExplorer } from "@/components/topics-explorer";
import { requireLearner } from "@/lib/auth";
import { curriculum, curriculumPaths } from "@/lib/content/curriculum";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function TopicsPage() {
  const learner = await requireLearner();
  const isDemo = learner.id === "demo-learner";
  const serverStates: Record<string, string> = {};
  const supabase = await createSupabaseServerClient();

  if (supabase && !isDemo) {
    const { data } = await supabase.from("lesson_progress").select("lesson_id, state");
    data?.forEach((row) => {
      serverStates[row.lesson_id] = row.state;
    });
  }

  const publishedCount = curriculum.filter((lesson) => lesson.published).length;

  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="plain-label">The whole path</p>
        <h1>Ideas are easier when you can see what they rest on.</h1>
        <p>
          {curriculum.length} micro-lessons ordered by dependency across four tracks.{" "}
          {publishedCount} lessons are published and ready to read and practice today.
        </p>
      </header>
      <TopicsExplorer paths={curriculumPaths} serverStates={serverStates} isDemo={isDemo} />
    </div>
  );
}
