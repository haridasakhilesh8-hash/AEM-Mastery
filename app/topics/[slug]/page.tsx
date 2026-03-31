import { ResourceCard } from "@/components/cards/resource-card";
import { TopicCard } from "@/components/cards/topic-card";
import { TutorialCard } from "@/components/cards/tutorial-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { SidebarNavigation } from "@/components/ui/sidebar-navigation";
import {
  getResourcesBySlugs,
  getTopicBySlug,
  getTopicsBySlugs,
  getTutorialsBySlugs,
  topics
} from "@/lib/data/site-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface TopicDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const sidebarItems = [
  { href: "#overview", label: "Overview" },
  { href: "#why-it-matters", label: "Why it matters" },
  { href: "#key-concepts", label: "Key concepts" },
  { href: "#real-world-example", label: "Real-world example" },
  { href: "#next-topics", label: "Next topics" }
];

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: TopicDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    return {};
  }

  return {
    title: topic.title,
    description: topic.description
  };
}

export default async function TopicDetailPage({ params }: TopicDetailPageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  const relatedTopics = getTopicsBySlugs(topic.relatedTopics);
  const relatedTutorials = getTutorialsBySlugs(topic.tutorialSlugs);
  const relatedResources = getResourcesBySlugs(topic.resourceSlugs);

  return (
    <section className="py-16">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Topics", href: "/topics" },
            { label: topic.title }
          ]}
        />

        <div className="mt-8 rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-soft lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">{topic.level}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight text-slate-950">{topic.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600">{topic.summary}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span>Estimated time: {topic.estimatedTime}</span>
            <span>Audience: {topic.audience.join(", ")}</span>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.72fr_0.28fr]">
          <div className="space-y-8">
            <section id="overview" className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="font-display text-3xl text-slate-950">Overview</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{topic.description}</p>

              <div className="mt-6">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Prerequisites</p>
                <div className="mt-4 space-y-3">
                  {topic.prerequisites.map((item) => (
                    <div key={item} className="rounded-[1.5rem] bg-slate-50 px-5 py-4 text-sm text-slate-600">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="why-it-matters" className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="font-display text-3xl text-slate-950">Why it matters</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{topic.whyItMatters}</p>
            </section>

            <section id="key-concepts" className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="font-display text-3xl text-slate-950">Key concepts</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {topic.keyConcepts.map((concept) => (
                  <div key={concept} className="rounded-[1.5rem] bg-slate-50 px-5 py-4 text-sm font-medium text-slate-700">
                    {concept}
                  </div>
                ))}
              </div>
            </section>

            <section id="real-world-example" className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="font-display text-3xl text-slate-950">Real-world example</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{topic.realWorldExample}</p>
            </section>

            <section id="next-topics" className="space-y-8">
              <div>
                <h2 className="font-display text-4xl text-slate-950">Recommended next topics</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {relatedTopics.map((relatedTopic) => (
                    <TopicCard key={relatedTopic.slug} topic={relatedTopic} />
                  ))}
                </div>
              </div>

              <div className="grid gap-8 xl:grid-cols-2">
                <div>
                  <h3 className="font-display text-3xl text-slate-950">Related tutorials</h3>
                  <div className="mt-6 grid gap-6">
                    {relatedTutorials.map((tutorial) => (
                      <TutorialCard key={tutorial.slug} tutorial={tutorial} />
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-3xl text-slate-950">Resources</h3>
                  <div className="mt-6 grid gap-6">
                    {relatedResources.map((resource) => (
                      <ResourceCard key={resource.slug} resource={resource} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>

          <SidebarNavigation items={sidebarItems} />
        </div>
      </Container>
    </section>
  );
}
