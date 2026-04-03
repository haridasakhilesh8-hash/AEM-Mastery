import { siteConfig } from "@/lib/data/site-data";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-slate-300">
      <Container className="grid gap-12 py-14 lg:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <p className="font-display text-2xl text-white">{siteConfig.name}</p>
          <p className="mt-4 text-sm leading-7 text-slate-400">{siteConfig.tagline}</p>
          <p className="mt-5 text-sm leading-7 text-slate-400">
            Premium interview prep for AEM fundamentals, platform architecture, and real-world implementation scenarios.
          </p>
        </div>

        {siteConfig.footerColumns.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">{column.title}</p>
            <div className="mt-4 flex flex-col gap-3">
              {column.links.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </Container>

      <Container className="border-t border-white/10 py-5 text-sm text-slate-500">
        Copyright {new Date().getFullYear()} {siteConfig.name}. Built for modern AEM learners.
      </Container>
    </footer>
  );
}
