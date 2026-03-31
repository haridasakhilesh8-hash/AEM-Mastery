import { CaseStudyCard } from "@/components/cards/case-study-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import { caseStudies } from "@/lib/data/site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEM Case Studies",
  description: "Real-world Adobe Experience Manager case studies covering authoring, delivery, headless, and operations."
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeader
            eyebrow="Case Studies"
            title="Learn from delivery scenarios that feel like real AEM work."
            description="These stories connect platform capabilities to enterprise constraints such as governance, reuse, performance, release readiness, and multi-region delivery."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((caseStudy) => (
              <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Use the case studies as reference points while exploring the full topic catalog."
        description="Every scenario in this section maps back to deeper AEM concepts, tutorials, and role-based paths."
        primaryCta={{ label: "Browse Topics", href: "/topics" }}
      />
    </>
  );
}
