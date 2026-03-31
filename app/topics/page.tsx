import { SectionHeader } from "@/components/sections/section-header";
import { TopicsBrowser } from "@/components/sections/topics-browser";
import { Container } from "@/components/ui/container";
import { topics } from "@/lib/data/site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEM Topic Library",
  description:
    "Browse Adobe Experience Manager topics across basics, authoring, development, workflows, advanced features, and operations."
};

export default function TopicsPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeader
          eyebrow="Topic Library"
          title="Explore the full AEM curriculum."
          description="Search and filter topics by role, level, and category to build your own learning route or complement a structured path."
        />
        <div className="mt-12">
          <TopicsBrowser topics={topics} />
        </div>
      </Container>
    </section>
  );
}
