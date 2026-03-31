import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { faqs } from "@/lib/data/site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEM FAQ",
  description: "Answers to common Adobe Experience Manager questions for beginners and growing practitioners."
};

export default function FaqPage() {
  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeader
            eyebrow="FAQ"
            title="Common questions from people getting serious about AEM."
            description="This section covers starting points, role differences, cloud versus on-premise context, and how to approach learning the platform effectively."
          />
          <div className="mt-12">
            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Ready to move from questions into a structured learning path?"
        description="Choose the role-based route that best matches your current focus and build from there."
        primaryCta={{ label: "Open Learning Paths", href: "/learning-paths" }}
      />
    </>
  );
}
