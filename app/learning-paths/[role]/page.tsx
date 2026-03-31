import { ResourceCard } from "@/components/cards/resource-card";
import { TopicCard } from "@/components/cards/topic-card";
import { TutorialCard } from "@/components/cards/tutorial-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import {
  getLearningPathBySlug,
  getResourcesBySlugs,
  getTopicsBySlugs,
  getTutorialsBySlugs,
  learningPaths
} from "@/lib/data/site-data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface LearningPathDetailPageProps {
  params: Promise<{
    role: string;
  }>;
}

export function generateStaticParams() {
  return learningPaths.map((path) => ({ role: path.slug }));
}

export async function generateMetadata({ params }: LearningPathDetailPageProps): Promise<Metadata> {
  const { role } = await params;
  const path = getLearningPathBySlug(role);

  if (!path) {
    return {};
  }

  return {
    title: path.title,
    description: path.description
  };
}

export default async function LearningPathDetailPage({ params }: LearningPathDetailPageProps) {
  const { role } = await params;
  const path = getLearningPathBySlug(role);

  if (!path) {
    notFound();
  }

  const roadmapTopics = getTopicsBySlugs(path.roadmap);
  const relatedTutorials = getTutorialsBySlugs(path.tutorialSlugs);
  const relatedResources = getResourcesBySlugs(path.resourceSlugs);

  return (
    <section className="py-16">
      <Container>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Learning Paths", href: "/learning-paths" },
            { label: path.shortLabel }
          ]}
        />

        <div className="mt-8 rounded-[2.5rem] bg-slate-950 px-8 py-10 text-white shadow-panel lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">{path.level}</p>
          <h1 className="mt-4 font-display text-5xl leading-tight">{path.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{path.overview}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Duration</p>
              <p className="mt-3 text-xl font-semibold text-white">{path.estimatedDuration}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Audience</p>
              <p className="mt-3 text-xl font-semibold text-white">{path.targetAudience}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Focus</p>
              <p className="mt-3 text-xl font-semibold text-white">{path.tagline}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="font-display text-3xl text-slate-950">What you will be able to do</h2>
            <div className="mt-6 space-y-4">
              {path.outcomes.map((outcome) => (
                <p key={outcome} className="text-sm leading-7 text-slate-600">
                  - {outcome}
                </p>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="font-display text-3xl text-slate-950">Suggested projects</h2>
            <div className="mt-6 space-y-4">
              {path.suggestedProjects.map((project) => (
                <div key={project} className="rounded-[1.5rem] bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-600">
                  {project}
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-14">
          <h2 className="font-display text-4xl text-slate-950">Roadmap</h2>
          <div className="mt-6 grid gap-4">
            {roadmapTopics.map((topic, index) => (
              <div
                key={topic.slug}
                className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft md:grid-cols-[auto_1fr]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">
                  {index + 1}
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-950">{topic.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{topic.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-display text-4xl text-slate-950">Recommended modules</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {roadmapTopics.slice(0, 6).map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-8 xl:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl text-slate-950">Related tutorials</h2>
            <div className="mt-6 grid gap-6">
              {relatedTutorials.map((tutorial) => (
                <TutorialCard key={tutorial.slug} tutorial={tutorial} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-4xl text-slate-950">Useful resources</h2>
            <div className="mt-6 grid gap-6">
              {relatedResources.map((resource) => (
                <ResourceCard key={resource.slug} resource={resource} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
