import Link from "next/link";

interface TutorialCtaFooterProps {
  nextHref: string;
  nextLabel: string;
}

export function TutorialCtaFooter({ nextHref, nextLabel }: TutorialCtaFooterProps) {
  return (
    <section className="rounded-[2.5rem] bg-slate-950 px-8 py-10 text-white shadow-panel">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-300">Keep learning</p>
      <h2 className="mt-4 font-display text-4xl">Finish this lesson by taking the next practical step.</h2>
      <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
        AEM concepts stick better when you move from one connected tutorial to the next instead of stopping at a single page.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href={nextHref}
          className="rounded-full bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-orange-400"
        >
          {nextLabel}
        </Link>
        <Link
          href="/tutorials"
          className="rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Back to Tutorials
        </Link>
      </div>
    </section>
  );
}
