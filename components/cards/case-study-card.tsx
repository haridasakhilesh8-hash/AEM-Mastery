import type { CaseStudy } from "@/types/content";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">Case Study</p>
      <h3 className="mt-4 font-display text-3xl text-slate-950">{caseStudy.title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-600">{caseStudy.summary}</p>
      <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
        <p><span className="font-semibold text-slate-900">Challenge:</span> {caseStudy.challenge}</p>
        <p><span className="font-semibold text-slate-900">Solution:</span> {caseStudy.solution}</p>
        <p><span className="font-semibold text-slate-900">Outcome:</span> {caseStudy.outcome}</p>
      </div>
    </article>
  );
}
