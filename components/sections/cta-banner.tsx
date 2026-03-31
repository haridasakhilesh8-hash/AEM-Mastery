import Link from "next/link";
import { Container } from "@/components/ui/container";

interface CtaBannerProps {
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CtaBanner({ title, description, primaryCta, secondaryCta }: CtaBannerProps) {
  return (
    <section className="py-16">
      <Container>
        <div className="rounded-[2.5rem] bg-slate-950 px-8 py-10 text-white shadow-panel lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">Next Step</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">{title}</h2>
            <p className="mt-4 text-base leading-8 text-slate-300">{description}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 lg:mt-0">
            <Link
              href={primaryCta.href}
              className="rounded-full bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-400"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
