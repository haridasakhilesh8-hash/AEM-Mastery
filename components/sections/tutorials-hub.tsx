"use client";

import { TutorialCard } from "@/components/cards/tutorial-card";
import { Badge } from "@/components/ui/badge";
import type { Tutorial } from "@/types/content";
import Link from "next/link";
import { useMemo, useState } from "react";

interface TutorialsHubProps {
  tutorials: Tutorial[];
  categories: string[];
  featuredTutorial: Tutorial;
}

const levels = ["Beginner", "Intermediate", "Advanced"] as const;

export function TutorialsHub({ tutorials, categories, featuredTutorial }: TutorialsHubProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTutorials = useMemo(() => {
    if (selectedCategory === "All") {
      return tutorials;
    }

    return tutorials.filter((tutorial) => tutorial.category === selectedCategory);
  }, [selectedCategory, tutorials]);

  return (
    <div className="space-y-14">
      <article className="rounded-[2.5rem] bg-slate-950 px-8 py-10 text-white shadow-panel lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">Featured Tutorial</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">{featuredTutorial.title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">{featuredTutorial.summary}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Badge label={featuredTutorial.level} tone="neutral" />
            <Badge label={featuredTutorial.category} tone="neutral" />
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/tutorials/${featuredTutorial.slug}`}
              className="rounded-full bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-400"
            >
              Start Tutorial
            </Link>
            <span className="self-center text-sm text-slate-400">{featuredTutorial.duration}</span>
          </div>
        </div>

        <div className="mt-8 space-y-4 lg:mt-0">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Why this matters</p>
            <p className="mt-3 text-sm leading-7 text-slate-200">{featuredTutorial.description}</p>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Learning goals</p>
            <div className="mt-3 space-y-2">
              {featuredTutorial.objectives.slice(0, 3).map((objective) => (
                <p key={objective} className="text-sm leading-7 text-slate-200">
                  - {objective}
                </p>
              ))}
            </div>
          </div>
        </div>
      </article>

      <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Filter by category</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {["All", ...categories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {levels.map((level) => {
        const levelTutorials = filteredTutorials.filter((tutorial) => tutorial.level === level);

        if (levelTutorials.length === 0) {
          return null;
        }

        return (
          <section key={level}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-4xl text-slate-950">{level}</h2>
                <p className="mt-2 text-sm text-slate-500">
                  {levelTutorials.length} tutorials in the {selectedCategory === "All" ? "full" : selectedCategory} track
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {levelTutorials.map((tutorial) => (
                <TutorialCard key={tutorial.slug} tutorial={tutorial} ctaLabel="Read Tutorial" />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
