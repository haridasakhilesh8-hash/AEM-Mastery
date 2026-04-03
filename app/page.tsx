import { DocsShell } from "@/components/docs/docs-shell";
import { getDocsPageContent, getInterviewGuidePageData } from "@/lib/data/interview-guide-data";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const pageContent = await getDocsPageContent();

  return {
    title: pageContent.metadata.title,
    description: pageContent.metadata.description
  };
}

export default async function HomePage() {
  const { pageContent, topics } = await getInterviewGuidePageData();

  return <DocsShell pageContent={pageContent} topics={topics} />;
}
