import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import type { Tutorial } from "@/types/content";

interface TutorialHeroProps {
  tutorial: Tutorial;
}

export function TutorialHero({ tutorial }: TutorialHeroProps) {
  return (
    <section className="py-16">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Tutorials", href: "/tutorials" },
            { label: tutorial.title }
          ]}
        />

        <div className="mt-8 rounded-[2.5rem] bg-slate-950 px-8 py-10 text-white shadow-panel lg:px-10">
          <div className="flex flex-wrap gap-3">
            <Badge label={tutorial.level} tone="neutral" />
            <Badge label={tutorial.category} tone="neutral" />
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight">{tutorial.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{tutorial.summary}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Duration</p>
              <p className="mt-3 text-lg font-semibold text-white">{tutorial.duration}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Audience</p>
              <p className="mt-3 text-lg font-semibold text-white">{tutorial.audience.join(", ")}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Focus</p>
              <p className="mt-3 text-lg font-semibold text-white">{tutorial.description}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
