import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import { blogPosts } from "@/lib/data/site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEM Blog",
  description:
    "Browse blog ideas and thought-starters on Adobe Experience Manager basics, architecture, development, and best practices."
};

export default function BlogPage() {
  const [featured, ...posts] = blogPosts;

  return (
    <section className="py-20">
      <Container>
        <SectionHeader
          eyebrow="Blog"
          title="Notes, roadmaps, and implementation thinking for AEM teams."
          description="The blog layout highlights practical topics that support learners between formal tutorials and project work."
        />

        {featured ? (
          <article className="mt-12 rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-panel lg:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">{featured.category}</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight">{featured.title}</h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">{featured.excerpt}</p>
            <p className="mt-6 text-sm text-slate-400">{featured.readTime}</p>
          </article>
        ) : null}

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">{post.category}</p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">{post.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
              <p className="mt-5 text-sm text-slate-500">{post.readTime}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
