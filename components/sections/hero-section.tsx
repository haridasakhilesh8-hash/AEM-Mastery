import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

interface HeroSectionProps {
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const stats = [
  { value: "20+", label: "guided AEM topics" },
  { value: "4", label: "role-based learning paths" },
  { value: "30+", label: "practical tutorials" }
];

export function HeroSection({ title, description, primaryCta, secondaryCta }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-hero-grid py-24 text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      <div className="absolute left-[-12%] top-16 h-72 w-72 rounded-full bg-orange-500/15 blur-3xl" />
      <div className="absolute right-[-10%] bottom-6 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

      <Container className="relative grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <Badge label="AEM Learning Academy" tone="neutral" />
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{description}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={primaryCta.href}
              className="rounded-full bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-400"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-panel backdrop-blur"
            >
              <p className="text-4xl font-display text-white">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
