import { TutorialCard } from "@/components/cards/tutorial-card";
import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import { tutorials } from "@/lib/data/site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEM Tutorials",
  description: "Practical Adobe Experience Manager tutorials for beginner, intermediate, and advanced learners."
};

const levels = ["Beginner", "Intermediate", "Advanced"] as const;

export default function TutorialsPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeader
          eyebrow="Tutorials"
          title="Hands-on walkthroughs that connect concept to implementation."
          description="These tutorials focus on practical learning, from page authoring and component basics to headless delivery and release planning."
        />

        <div className="mt-12 space-y-14">
          {levels.map((level) => (
            <div key={level}>
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-3xl text-slate-950">{level}</h2>
                <p className="text-sm text-slate-500">
                  {tutorials.filter((tutorial) => tutorial.level === level).length} tutorials
                </p>
              </div>
              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {tutorials
                  .filter((tutorial) => tutorial.level === level)
                  .map((tutorial) => (
                    <TutorialCard key={tutorial.slug} tutorial={tutorial} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
