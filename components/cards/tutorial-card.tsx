import { Badge } from "@/components/ui/badge";
import type { Tutorial } from "@/types/content";

interface TutorialCardProps {
  tutorial: Tutorial;
}

export function TutorialCard({ tutorial }: TutorialCardProps) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <Badge label={tutorial.level} tone="level" />
        <span className="text-sm text-slate-500">{tutorial.duration}</span>
      </div>
      <h3 className="mt-5 text-2xl font-semibold text-slate-950">{tutorial.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{tutorial.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tutorial.audience.slice(0, 3).map((item) => (
          <Badge key={item} label={item} tone="role" />
        ))}
      </div>
    </article>
  );
}
