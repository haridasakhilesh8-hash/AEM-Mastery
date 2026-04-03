"use client";

import { formatCopy } from "@/lib/utils/format-copy";
import type { DocsPageContent } from "@/types/docs";
import { BookOpen, CircleHelp, Search, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface HeaderProps {
  copy: DocsPageContent;
  search: string;
  topicCount: number;
  totalTopics: number;
  totalQuestions: number;
  matchedQuestionTotal: number;
  searchActive: boolean;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
}

export function Header({
  copy,
  search,
  topicCount,
  totalTopics,
  totalQuestions,
  matchedQuestionTotal,
  searchActive,
  onSearchChange,
  onClearSearch
}: HeaderProps) {
  return (
    <section className="animate-fade-up overflow-hidden rounded-[1.9rem] border border-slate-200/70 bg-white/85 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.1)] backdrop-blur md:p-6">
      <div className="space-y-6">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">
            <Sparkles className="h-4 w-4" />
            {copy.hero.badge}
          </div>

          <div className="space-y-4">
            <h1 className="max-w-4xl font-display text-3xl leading-[1.03] text-slate-950 sm:text-4xl xl:text-[3.1rem]">
              {copy.hero.title}
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {formatCopy(copy.hero.description, { totalQuestions })}
            </p>
          </div>

          <label
            htmlFor="topic-search"
            className="group flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 ring-1 ring-transparent transition duration-300 focus-within:border-orange-300 focus-within:bg-white focus-within:ring-orange-100 xl:max-w-3xl"
          >
            <Search className="h-5 w-5 flex-none text-slate-400 transition group-focus-within:text-orange-500" />
            <input
              id="topic-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={copy.hero.searchPlaceholder}
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
            {search ? (
              <button
                type="button"
                onClick={onClearSearch}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-950"
              >
                {copy.hero.clearSearchLabel}
              </button>
            ) : null}
          </label>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <StatCard
            icon={<BookOpen className="h-5 w-5 text-orange-500" />}
            label={copy.stats.topicsVisibleLabel}
            value={`${topicCount}/${totalTopics}`}
            detail={copy.stats.topicsVisibleDetail}
          />
          <StatCard
            icon={<CircleHelp className="h-5 w-5 text-sky-500" />}
            label={copy.stats.questionsLabel}
            value={String(searchActive ? matchedQuestionTotal : totalQuestions)}
            detail={searchActive ? copy.stats.questionsFilteredDetail : copy.stats.questionsDetail}
          />
          <StatCard
            icon={<Sparkles className="h-5 w-5 text-emerald-500" />}
            label={copy.stats.experienceLabel}
            value={copy.stats.experienceValue}
            detail={copy.stats.experienceDetail}
          />
        </div>
      </div>
    </section>
  );
}

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
}

function StatCard({ icon, label, value, detail }: StatCardProps) {
  return (
    <article className="h-full rounded-[1.5rem] border border-slate-200/80 bg-gradient-to-br from-white via-slate-50 to-slate-100/80 p-4 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-sm">{icon}</div>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-950">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
    </article>
  );
}
