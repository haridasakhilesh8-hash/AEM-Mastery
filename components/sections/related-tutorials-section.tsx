import { TutorialCard } from "@/components/cards/tutorial-card";
import type { Tutorial } from "@/types/content";

interface RelatedTutorialsSectionProps {
  title: string;
  tutorials: Tutorial[];
  ctaLabel?: string;
}

export function RelatedTutorialsSection({
  title,
  tutorials,
  ctaLabel = "Read Tutorial"
}: RelatedTutorialsSectionProps) {
  if (tutorials.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="font-display text-4xl text-slate-950">{title}</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {tutorials.map((tutorial) => (
          <TutorialCard key={tutorial.slug} tutorial={tutorial} ctaLabel={ctaLabel} />
        ))}
      </div>
    </section>
  );
}
