import { Badge } from "@/components/ui/badge";
import type { LearningPath } from "@/types/content";
import Link from "next/link";

interface LearningPathCardProps {
  path: LearningPath;
}

export function LearningPathCard({ path }: LearningPathCardProps) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <Badge label={path.level} tone="level" />
      <h3 className="mt-5 font-display text-3xl text-slate-950">{path.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{path.description}</p>
      <div className="mt-6 grid gap-3 text-sm text-slate-600">
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <span className="font-semibold text-slate-900">Duration:</span> {path.estimatedDuration}
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <span className="font-semibold text-slate-900">Audience:</span> {path.targetAudience}
        </div>
      </div>
      <div className="mt-6 space-y-2">
        {path.outcomes.slice(0, 3).map((outcome) => (
          <p key={outcome} className="text-sm text-slate-600">
            - {outcome}
          </p>
        ))}
      </div>
      <Link
        href={`/learning-paths/${path.slug}`}
        className="mt-7 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
      >
        View Path
      </Link>
    </article>
  );
}
