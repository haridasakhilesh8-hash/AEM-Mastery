import { siteConfig } from "@/lib/data/site-data";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { MobileMenu } from "@/components/layout/mobile-menu";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <Container className="relative flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-bold uppercase tracking-[0.24em] text-white">
            AM
          </span>
          <span>
            <span className="block font-display text-xl text-white">{siteConfig.name}</span>
            <span className="block text-xs uppercase tracking-[0.22em] text-slate-400">Learn AEM with structure</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {siteConfig.navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-300 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/learning-paths"
            className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-400"
          >
            Start Learning
          </Link>
        </div>

        <MobileMenu items={siteConfig.navItems} />
      </Container>
    </header>
  );
}
