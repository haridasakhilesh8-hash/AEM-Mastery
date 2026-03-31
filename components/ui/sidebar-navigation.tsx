import { cn } from "@/lib/utils/cn";

interface SidebarNavigationProps {
  items: Array<{
    href: string;
    label: string;
  }>;
  className?: string;
}

export function SidebarNavigation({ items, className }: SidebarNavigationProps) {
  return (
    <aside
      className={cn(
        "sticky top-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft",
        className
      )}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">On this page</p>
      <nav className="mt-4 space-y-2" aria-label="In-page navigation">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="block rounded-2xl px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
