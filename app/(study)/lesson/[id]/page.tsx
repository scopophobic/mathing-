import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import { LessonEvidenceForms } from "@/components/lesson-evidence-forms";
import { requireLearner } from "@/lib/auth";
import { getLesson } from "@/lib/content/lessons";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const learner = await requireLearner();
  try {
    const lesson = await getLesson(id);
    return (
      <div className="lesson-layout">
        <aside className="lesson-margin">
          <span>{lesson.frontmatter.estimatedMinutes} min read</span>
          <h2>After this note</h2>
          <ul>
            {lesson.frontmatter.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
          <p>Version {lesson.frontmatter.contentVersion}</p>
        </aside>
        <article className="lesson-paper">
          <MDXRemote
            source={lesson.source}
            options={{ mdxOptions: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] } }}
          />
          <LessonEvidenceForms lessonId={id} isDemo={learner.id === "demo-learner"} />
          <footer className="source-note">
            <strong>Source trail</strong>
            {lesson.frontmatter.sources.map((source) => (
              <p key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.title}
                </a>{" "}
                · {source.licence}. Explanations and examples are original.
              </p>
            ))}
          </footer>
        </article>
      </div>
    );
  } catch {
    notFound();
  }
}
