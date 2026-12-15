import { Diagnostic } from "@/components/diagnostic";
import { requireLearner } from "@/lib/auth";

export default async function DiagnosticPage() {
  const learner = await requireLearner();
  return (
    <div className="page-stack">
      <header className="page-heading">
        <p className="plain-label">Placement, not judgment</p>
        <h1>Find the smallest useful starting point.</h1>
        <p>Skip anything unfamiliar. A skip means “not assessed,” never incorrect.</p>
      </header>
      <Diagnostic isDemo={learner.id === "demo-learner"} />
    </div>
  );
}
