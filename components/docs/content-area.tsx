import { CodeSnippetBlock } from "@/components/docs/code-snippet-block";
import { FaqAccordion } from "@/components/docs/faq-accordion";
import { HighlightedText } from "@/components/docs/highlighted-text";
import { formatCopy } from "@/lib/utils/format-copy";
import type { DocTopic, DocsPageContent } from "@/types/docs";
import { AlertTriangle, BookOpen, Briefcase, Bug, CircleHelp, Code2, LayoutGrid, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface ContentAreaProps {
  copy: DocsPageContent;
  topic: DocTopic | null;
  searchTokens: string[];
  matchedQuestions: DocTopic["interviewQuestions"];
}

export function ContentArea({ copy, topic, searchTokens, matchedQuestions }: ContentAreaProps) {
  if (!topic) {
    return (
      <section className="animate-fade-up rounded-[2rem] border border-dashed border-slate-300 bg-white/85 p-10 text-center shadow-soft backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">{copy.emptyState.eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl text-slate-950">{copy.emptyState.title}</h2>
        <p className="mt-4 text-sm leading-7 text-slate-600">{copy.emptyState.description}</p>
      </section>
    );
  }

  const showMatchedQuestionsOnly = searchTokens.length > 0 && matchedQuestions.length > 0;
  const visibleQuestions = showMatchedQuestionsOnly ? matchedQuestions : topic.interviewQuestions;

  return (
    <article className="animate-fade-up space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/90 shadow-[0_28px_80px_rgba(15,23,42,0.12)] backdrop-blur">
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-6 py-7 text-white md:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">
                <Sparkles className="h-4 w-4" />
                {copy.topicHero.badge}
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight text-white sm:text-4xl">
                <HighlightedText
                  text={topic.title}
                  tokens={searchTokens}
                  highlightClassName="bg-orange-300/30 text-white"
                />
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-300">
                <HighlightedText
                  text={topic.description}
                  tokens={searchTokens}
                  highlightClassName="bg-white/15 text-white"
                />
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <MetricCard label={copy.topicHero.conceptsLabel} value={String(topic.keyConcepts.length)} />
              <MetricCard label={copy.topicHero.examplesLabel} value={String(topic.realWorldExamples.length)} />
              <MetricCard label={copy.topicHero.questionsLabel} value={String(topic.interviewQuestions.length)} />
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-6 md:grid-cols-3 md:p-8">
          <MiniCard
            icon={<BookOpen className="h-5 w-5 text-orange-500" />}
            title={copy.featureCards.beginnerFriendly.title}
            text={copy.featureCards.beginnerFriendly.text}
          />
          <MiniCard
            icon={<LayoutGrid className="h-5 w-5 text-sky-500" />}
            title={copy.featureCards.structuredConcepts.title}
            text={copy.featureCards.structuredConcepts.text}
          />
          <MiniCard
            icon={<Briefcase className="h-5 w-5 text-emerald-500" />}
            title={copy.featureCards.realInterviewPrep.title}
            text={copy.featureCards.realInterviewPrep.text}
          />
        </div>
      </section>

      <SectionCard
        icon={<BookOpen className="h-5 w-5 text-orange-500" />}
        title={copy.sections.beginnerExplanation.title}
        description={copy.sections.beginnerExplanation.description}
      >
        <div className="space-y-4">
          {topic.beginnerExplanation.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-8 text-slate-700">
              <HighlightedText text={paragraph} tokens={searchTokens} />
            </p>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        icon={<LayoutGrid className="h-5 w-5 text-sky-500" />}
        title={copy.sections.keyConcepts.title}
        description={copy.sections.keyConcepts.description}
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {topic.keyConcepts.map((concept) => (
            <li
              key={concept.title}
              className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-5 py-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-orange-500" />
                <div>
                  <h4 className="text-sm font-semibold text-slate-950">
                    <HighlightedText text={concept.title} tokens={searchTokens} />
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    <HighlightedText text={concept.description} tokens={searchTokens} />
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard
        icon={<Briefcase className="h-5 w-5 text-emerald-500" />}
        title={copy.sections.realWorldExamples.title}
        description={copy.sections.realWorldExamples.description}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {topic.realWorldExamples.map((example) => (
            <article
              key={example.title}
              className="rounded-[1.75rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft"
            >
              <h4 className="text-lg font-semibold text-slate-950">
                <HighlightedText text={example.title} tokens={searchTokens} />
              </h4>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                <HighlightedText text={example.scenario} tokens={searchTokens} />
              </p>
              <p className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-700">
                <span className="font-semibold text-slate-950">{copy.sections.realWorldExamples.whyItMattersLabel}</span>{" "}
                <HighlightedText text={example.takeaway} tokens={searchTokens} />
              </p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        icon={<Bug className="h-5 w-5 text-rose-500" />}
        title={copy.sections.debuggingScenarios.title}
        description={copy.sections.debuggingScenarios.description}
      >
        <div className="grid gap-4 xl:grid-cols-3">
          {topic.debuggingScenarios.map((scenario) => (
            <article
              key={scenario.title}
              className="rounded-[1.75rem] border border-rose-100 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/70 p-5"
            >
              <h4 className="text-lg font-semibold text-slate-950">
                <HighlightedText text={scenario.title} tokens={searchTokens} />
              </h4>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {copy.sections.debuggingScenarios.symptomLabel}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    <HighlightedText text={scenario.symptom} tokens={searchTokens} />
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {copy.sections.debuggingScenarios.checksLabel}
                  </p>
                  <ul className="mt-2 space-y-2 text-sm leading-7 text-slate-700">
                    {scenario.checks.map((check) => (
                      <li key={check} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 flex-none rounded-full bg-rose-400" />
                        <span>
                          <HighlightedText text={check} tokens={searchTokens} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-rose-100 bg-white/90 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {copy.sections.debuggingScenarios.resolutionLabel}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    <HighlightedText text={scenario.resolution} tokens={searchTokens} />
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        icon={<AlertTriangle className="h-5 w-5 text-amber-500" />}
        title={copy.sections.commonMistakes.title}
        description={copy.sections.commonMistakes.description}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {topic.commonMistakes.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-amber-100 bg-gradient-to-br from-amber-50/70 via-white to-white p-5"
            >
              <h4 className="text-lg font-semibold text-slate-950">
                <HighlightedText text={item.title} tokens={searchTokens} />
              </h4>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                <HighlightedText text={item.mistake} tokens={searchTokens} />
              </p>
              <div className="mt-4 grid gap-3 lg:grid-cols-2">
                <div className="rounded-2xl border border-amber-100 bg-white/90 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {copy.sections.commonMistakes.impactLabel}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    <HighlightedText text={item.impact} tokens={searchTokens} />
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                    {copy.sections.commonMistakes.betterApproachLabel}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    <HighlightedText text={item.betterApproach} tokens={searchTokens} />
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionCard>

      {topic.codeSnippets.length ? (
        <SectionCard
          icon={<Code2 className="h-5 w-5 text-orange-500" />}
          title={copy.sections.codeSnippets.title}
          description={copy.sections.codeSnippets.description}
        >
          <div className="space-y-4">
            {topic.codeSnippets.map((snippet) => (
              <CodeSnippetBlock key={snippet.title} snippet={snippet} searchTokens={searchTokens} />
            ))}
          </div>
        </SectionCard>
      ) : null}

      <SectionCard
        icon={<CircleHelp className="h-5 w-5 text-sky-500" />}
        title={copy.sections.interviewQuestions.title}
        description={
          showMatchedQuestionsOnly
            ? formatCopy(copy.sections.interviewQuestions.matchingDescription, { count: visibleQuestions.length })
            : formatCopy(copy.sections.interviewQuestions.defaultDescription, {
                count: topic.interviewQuestions.length
              })
        }
      >
        {searchTokens.length > 0 && matchedQuestions.length === 0 ? (
          <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-600">
            {copy.sections.interviewQuestions.noQuestionMatchNotice}
          </div>
        ) : null}

        <FaqAccordion items={visibleQuestions} searchTokens={searchTokens} copy={copy.sections.interviewQuestions} />
      </SectionCard>
    </article>
  );
}

function SectionCard({
  icon,
  title,
  description,
  children
}: {
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[1.9rem] border border-slate-200/70 bg-white/90 p-6 shadow-soft backdrop-blur md:p-7">
      <div className="mb-5 flex items-start gap-4">
        <div className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-slate-100">{icon}</div>
        <div>
          <h3 className="text-2xl font-semibold text-slate-950">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function MiniCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white/70 p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100">{icon}</div>
      <h3 className="mt-4 text-sm font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
    </article>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
