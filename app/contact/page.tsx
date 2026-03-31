import { ContactForm } from "@/components/sections/contact-form";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { SectionHeader } from "@/components/sections/section-header";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach out about AEM learning paths, content suggestions, and roadmap questions."
};

export default function ContactPage() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeader
          eyebrow="Contact"
          title="Tell us what you want to learn next."
          description="Use the contact form to request topics, suggest improvements, or share what kind of AEM learning content would help your role most."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <div className="space-y-6">
            <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">Need help choosing a path?</p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-950">Start with your current role, not every topic at once.</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Authors usually begin with templates, fragments, and publishing. Developers should start with architecture, project setup, Sling, HTL, and component patterns.
              </p>
            </article>
            <NewsletterForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
