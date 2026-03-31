"use client";

import { cn } from "@/lib/utils/cn";
import type { NavItem } from "@/types/content";
import Link from "next/link";
import { useState } from "react";

interface MobileMenuProps {
  items: NavItem[];
}

export function MobileMenu({ items }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/15"
        aria-expanded={open}
        aria-label="Toggle navigation menu"
      >
        <span className="space-y-1">
          <span className={cn("block h-0.5 w-4 rounded bg-current transition", open && "translate-y-1.5 rotate-45")} />
          <span className={cn("block h-0.5 w-4 rounded bg-current transition", open && "opacity-0")} />
          <span className={cn("block h-0.5 w-4 rounded bg-current transition", open && "-translate-y-1.5 -rotate-45")} />
        </span>
      </button>

      {open ? (
        <div className="absolute inset-x-4 top-20 rounded-[2rem] border border-white/15 bg-slate-950/95 p-4 shadow-panel backdrop-blur">
          <nav className="flex flex-col gap-2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
