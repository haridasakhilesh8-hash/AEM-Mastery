"use client";

import { HighlightedText } from "@/components/docs/highlighted-text";
import { cn } from "@/lib/utils/cn";
import type { DocInterviewQuestion, DocsPageContent } from "@/types/docs";
import { BookOpen, Briefcase, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

interface FaqAccordionProps {
  items: DocInterviewQuestion[];
  searchTokens: string[];
  copy: DocsPageContent["sections"]["interviewQuestions"];
}

export function FaqAccordion({ items, searchTokens, copy }: FaqAccordionProps) {
  const [openItem, setOpenItem] = useState(items[0]?.question ?? "");

  useEffect(() => {
    setOpenItem(items[0]?.question ?? "");
  }, [items]);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = item.question === openItem;
        const KindIcon = item.kind === "Scenario" ? Briefcase : BookOpen;

        return (
          <article
            key={item.question}
            className={cn(
              "overflow-hidden rounded-2xl border bg-white transition duration-300",
              isOpen ? "border-orange-200 shadow-soft" : "border-slate-200 hover:border-slate-300"
            )}
          >
            <button
              type="button"
              onClick={() => setOpenItem(isOpen ? "" : item.question)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50/80"
              aria-expanded={isOpen}
            >
              <span className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <span className="mb-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-700">
                      {item.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">
                      <KindIcon className="h-3.5 w-3.5" />
                      {item.kind}
                    </span>
                  </span>
                  <span className="block text-sm font-semibold leading-6 text-slate-900">
                    <HighlightedText text={item.question} tokens={searchTokens} />
                  </span>
                </span>
              </span>

              <ChevronDown
                className={cn(
                  "h-5 w-5 flex-none text-slate-400 transition duration-300",
                  isOpen ? "rotate-180 text-orange-500" : ""
                )}
              />
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-70"
              )}
            >
              <div className="overflow-hidden">
                <div className="border-t border-slate-100 px-5 py-4">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{copy.answerLabel}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        <HighlightedText text={item.answer} tokens={searchTokens} />
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{copy.shortExplanationLabel}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        <HighlightedText text={item.explanation} tokens={searchTokens} />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
