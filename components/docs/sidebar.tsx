"use client";

import { cn } from "@/lib/utils/cn";
import { HighlightedText } from "@/components/docs/highlighted-text";
import type { TopicSearchResult } from "@/components/docs/docs-shell";
import type { DocsPageContent } from "@/types/docs";
import {
  BookOpen,
  Cloud,
  Code2,
  Database,
  FolderOpen,
  Gauge,
  LayoutGrid,
  Shield,
  Workflow
} from "lucide-react";

const topicIcons = {
  "aem-basics": BookOpen,
  sling: Code2,
  "components-htl": LayoutGrid,
  osgi: Database,
  dispatcher: Shield,
  workflows: Workflow,
  dam: FolderOpen,
  security: Shield,
  performance: Gauge,
  advanced: Cloud
} as const;

interface SidebarProps {
  copy: DocsPageContent["sidebar"];
  topics: TopicSearchResult[];
  searchTokens: string[];
  activeTopicId: string;
  onTopicSelect: (topicId: string) => void;
}

export function Sidebar({ copy, topics, searchTokens, activeTopicId, onTopicSelect }: SidebarProps) {
  return (
    <aside className="animate-fade-up lg:sticky lg:top-28 lg:self-start">
      <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white/90 shadow-soft backdrop-blur">
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-950 to-slate-900 px-5 py-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{copy.eyebrow}</p>
          <p className="mt-2 text-lg font-semibold">{copy.title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">{copy.description}</p>
        </div>

        <nav className="max-h-[calc(100vh-10rem)] space-y-2 overflow-y-auto p-4" aria-label="AEM topics">
          {topics.map((result) => {
            const isActive = result.topic.id === activeTopicId;
            const Icon = topicIcons[result.topic.id as keyof typeof topicIcons] ?? BookOpen;

            return (
              <button
                key={result.topic.id}
                type="button"
                onClick={() => onTopicSelect(result.topic.id)}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition duration-300",
                  isActive
                    ? "border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 text-slate-950 shadow-sm"
                    : "border-transparent text-slate-600 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-950"
                )}
                aria-current={isActive ? "true" : undefined}
              >
                <div
                  className={cn(
                    "flex h-11 w-11 flex-none items-center justify-center rounded-2xl border transition",
                    isActive
                      ? "border-orange-200 bg-white text-orange-600"
                      : "border-slate-200 bg-white text-slate-400 group-hover:text-slate-700"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    <HighlightedText text={result.topic.title} tokens={searchTokens} />
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {searchTokens.length
                      ? `${result.matchedQuestionCount} matching questions`
                      : `${result.topic.interviewQuestions.length} questions`}
                  </p>
                </div>

                <span
                  className={cn(
                    "ml-auto h-2.5 w-2.5 flex-none rounded-full transition",
                    isActive ? "bg-orange-500 shadow-[0_0_0_6px_rgba(249,115,22,0.12)]" : "bg-slate-300"
                  )}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
