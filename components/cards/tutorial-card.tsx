import { Badge } from "@/components/ui/badge";
import type { Tutorial } from "@/types/content";
import Link from "next/link";

interface TutorialCardProps {
  tutorial: Tutorial;
  ctaLabel?: string;
}

export function TutorialCard({ tutorial, ctaLabel = "Read Tutorial" }: TutorialCardProps) {
  return (
    <article className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge label={tutorial.level} tone="level" />
        <span className="text-sm text-slate-500">{tutorial.duration}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge label={tutorial.category} tone="category" />
        {tutorial.audience.slice(0, 2).map((item) => (
          <Badge key={item} label={item} tone="role" />
        ))}
      </div>
      <h3 className="mt-5 text-2xl font-semibold text-slate-950">
        <Link href={`/tutorials/${tutorial.slug}`} className="transition group-hover:text-orange-600">
          {tutorial.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{tutorial.description}</p>
      <p className="mt-4 text-sm font-medium text-slate-500">Audience: {tutorial.audience.join(", ")}</p>
      <Link
        href={`/tutorials/${tutorial.slug}`}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
      >
        {ctaLabel}
      </Link>
    </article>
  );
}
