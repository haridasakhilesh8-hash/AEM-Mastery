import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AEM Mastery",
  description:
    "Learn the mission behind AEM Mastery and how the platform helps Adobe Experience Manager learners grow with clarity."
};

const pillars = [
  {
    title: "Structured learning",
    description: "The platform is designed to move from basics into advanced delivery patterns without skipping critical foundations."
  },
  {
    title: "Role-aware guidance",
    description: "Authors, developers, admins, and architects each need different examples, priorities, and pacing."
  },
  {
    title: "Enterprise realism",
    description: "Topics are framed around how AEM work happens in real organizations, not just idealized demos."
  }
];

export default function AboutPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeader
          eyebrow="About"
          title="AEM Mastery was designed to make Adobe Experience Manager feel learnable."
          description="The goal is simple: help serious learners build confidence in AEM by combining clean sequencing, practical topic coverage, and clearer context around how the platform is used in enterprise teams."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-semibold text-slate-950">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{pillar.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-soft lg:p-10">
          <h2 className="font-display text-4xl text-slate-950">Who this platform is for</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
            AEM Mastery is built for new AEM learners, working practitioners broadening their platform knowledge, and teams who need a shared way to explain AEM across business and technical roles.
          </p>
        </div>
      </Container>
    </section>
  );
}
