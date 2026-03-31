import { CaseStudyCard } from "@/components/cards/case-study-card";
import { LearningPathCard } from "@/components/cards/learning-path-card";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { TopicCard } from "@/components/cards/topic-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { HeroSection } from "@/components/sections/hero-section";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import {
  caseStudies,
  getFeaturedTopics,
  learningPaths,
  siteConfig,
  testimonials,
  topicCategories
} from "@/lib/data/site-data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Learn AEM from Beginner to Architect Level",
  description:
    "Structured Adobe Experience Manager learning paths, topic libraries, tutorials, case studies, and resources for authors, developers, admins, and architects."
};

const benefits = [
  {
    title: "Role-based roadmaps",
    description: "Choose a clear path whether you work in authoring, development, administration, or solution design."
  },
  {
    title: "Real-world case studies",
    description: "See how reusable components, MSM, dispatcher, and cloud delivery decisions play out in enterprise programs."
  },
  {
    title: "Practical topic depth",
    description: "Move from fundamentals into headless delivery, Cloud Manager, SEO, accessibility, and operational readiness."
  }
];

export default function HomePage() {
  const featuredTopics = getFeaturedTopics();

  return (
    <>
      <HeroSection
        title="Learn Adobe Experience Manager with a serious, structured roadmap."
        description="AEM Mastery helps authors, developers, admins, and architects move from fundamentals to production-grade AEM delivery through curated topics, tutorials, and real implementation patterns."
        primaryCta={{ label: "Explore Learning Paths", href: "/learning-paths" }}
        secondaryCta={{ label: "Browse Topics", href: "/topics" }}
      />

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeader
            eyebrow="Why Learn AEM"
            title="Understand the platform the way enterprise teams actually use it."
            description="This academy is designed to connect business authoring, technical implementation, and operational delivery instead of teaching them as disconnected silos."
          />
          <div className="grid gap-5">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
                <h3 className="text-2xl font-semibold text-slate-950">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{benefit.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeader
            eyebrow="Learning Paths"
            title="Choose the path that matches how you work in AEM."
            description="Each path gives you a role-focused roadmap, realistic projects, and a sequence that builds skill without leaving gaps."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {learningPaths.map((path) => (
              <LearningPathCard key={path.slug} path={path} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeader
            eyebrow="Topic Categories"
            title="A complete AEM curriculum from basics to platform strategy."
            description="The curriculum is organized around how teams actually learn and deliver AEM: fundamentals, authoring, development, workflows, advanced capability, and operations."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {topicCategories.map((category) => (
              <article key={category.slug} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">{category.highlight}</p>
                <h3 className="mt-4 text-2xl font-semibold text-slate-950">{category.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{category.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Featured Topics"
              title="Start with the ideas every AEM professional should know."
              description="These topics are strong starting points whether you are just entering the platform or refreshing your fundamentals."
            />
            <Link href="/topics" className="text-sm font-semibold text-orange-600">
              View all topics
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredTopics.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeader
            eyebrow="Case Studies"
            title="See how AEM comes together in real delivery scenarios."
            description="Each case study translates features into implementation choices so learners can connect theory to project work."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((caseStudy) => (
              <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-950 py-20">
        <Container>
          <SectionHeader
            eyebrow="Trusted by Practitioners"
            title="Built for learners who want more than scattered tutorials."
            description="The platform is designed to support serious AEM learning and practical day-to-day delivery understanding."
            tone="light"
            className="max-w-3xl"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Stay Current"
              title={`Keep learning with ${siteConfig.name}.`}
              description="Join the newsletter to get roadmap tips, platform updates, and practical notes on topics like headless AEM, Cloud Manager, dispatcher, and authoring governance."
            />
          </div>
          <NewsletterForm />
        </Container>
      </section>

      <CtaBanner
        title="Start with a role-based roadmap or jump straight into the full topic library."
        description="Whether you are preparing for an AEM role, planning a migration, or building delivery skills, the platform is organized to help you move deliberately."
        primaryCta={{ label: "Open Learning Paths", href: "/learning-paths" }}
        secondaryCta={{ label: "Browse Resources", href: "/resources" }}
      />
    </>
  );
}
