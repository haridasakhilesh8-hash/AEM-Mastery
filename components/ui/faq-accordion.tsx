import type { FaqItem } from "@/types/content";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-soft open:border-orange-200 open:bg-orange-50/40"
        >
          <summary className="cursor-pointer list-none text-lg font-semibold text-slate-950">
            <span className="flex items-center justify-between gap-4">
              {item.question}
              <span className="text-slate-400 transition group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
