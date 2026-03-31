import { ResourceCard } from "@/components/cards/resource-card";
import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import { resources } from "@/lib/data/site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEM Tools and Resources",
  description:
    "Explore Adobe Experience Manager tools, documentation, certifications, and community resources for continuous learning."
};

export default function ResourcesPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeader
          eyebrow="Resources"
          title="The tools and references that make AEM learning more practical."
          description="Use this resource library to support hands-on work, from repository inspection and project setup to documentation and certification planning."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </div>
      </Container>
    </section>
  );
}
