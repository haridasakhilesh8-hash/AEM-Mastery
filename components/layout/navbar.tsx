import { siteConfig } from "@/lib/data/site-data";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-2xl">
      <Container className="relative flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 text-sm font-bold uppercase tracking-[0.24em] text-white shadow-lg shadow-orange-500/20">
            AM
          </span>
          <span>
            <span className="block font-display text-xl text-white">{siteConfig.name}</span>
            <span className="block text-xs uppercase tracking-[0.22em] text-slate-400">Developer interview platform</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
          <Sparkles className="h-4 w-4 text-orange-300" />
          Premium Prep
        </div>

        <MobileMenu items={siteConfig.navItems} />
      </Container>
    </header>
  );
}
