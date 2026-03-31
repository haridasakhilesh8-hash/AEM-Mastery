import { LearningPathCard } from "@/components/cards/learning-path-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import { learningPaths } from "@/lib/data/site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEM Learning Paths",
  description:
    "Explore role-based Adobe Experience Manager learning paths for authors, developers, admins, and architects."
};

const principles = [
  "Start with shared fundamentals before role-specific depth.",
  "Use practical projects to reinforce each phase of the roadmap.",
  "Blend content, code, and operations so your AEM understanding is job-ready."
];

export default function LearningPathsPage() {
  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeader
            eyebrow="Learning Paths"
            title="Choose a structured path based on how you work with AEM."
            description="Each roadmap is sequenced to reduce confusion, show what matters most first, and connect directly to real project responsibilities."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {learningPaths.map((path) => (
              <LearningPathCard key={path.slug} path={path} />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="grid gap-6 md:grid-cols-3">
          {principles.map((principle, index) => (
            <article key={principle} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">Step {index + 1}</p>
              <p className="mt-4 text-base leading-8 text-slate-700">{principle}</p>
            </article>
          ))}
        </Container>
      </section>

      <CtaBanner
        title="Need a deeper topic view before choosing a path?"
        description="Browse the complete AEM topic library and filter by level, role, and category."
        primaryCta={{ label: "View All Topics", href: "/topics" }}
      />
    </>
  );
}
