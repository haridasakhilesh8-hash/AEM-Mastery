import { TutorialStepList } from "@/components/sections/tutorial-step-list";
import type { TutorialSection } from "@/types/content";

interface TutorialSectionBlockProps {
  section: TutorialSection;
  index: number;
}

export function TutorialSectionBlock({ section, index }: TutorialSectionBlockProps) {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">Section {index + 1}</p>
      <h2 className="mt-3 font-display text-3xl text-slate-950">{section.title}</h2>
      <p className="mt-4 text-base leading-8 text-slate-600">{section.description}</p>

      <div className="mt-6">
        <TutorialStepList steps={section.steps} />
      </div>

      {section.codeSample ? (
        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-950">
          <div className="border-b border-white/10 px-5 py-3 text-sm font-medium text-slate-300">
            {section.codeSample.caption ?? "Example"}
          </div>
          <pre className="overflow-x-auto p-5 text-sm leading-7 text-slate-100">
            <code>{section.codeSample.code}</code>
          </pre>
        </div>
      ) : null}
    </section>
  );
}
