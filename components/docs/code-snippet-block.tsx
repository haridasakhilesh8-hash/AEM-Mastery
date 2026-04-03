import { HighlightedText } from "@/components/docs/highlighted-text";
import type { DocCodeSnippet } from "@/types/docs";
import { Code2 } from "lucide-react";

interface CodeSnippetBlockProps {
  snippet: DocCodeSnippet;
  searchTokens: string[];
}

export function CodeSnippetBlock({ snippet, searchTokens }: CodeSnippetBlockProps) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-slate-950 shadow-[0_24px_48px_rgba(15,23,42,0.18)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/5 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <Code2 className="h-5 w-5 text-orange-300" />
          </span>
          <div>
            <h4 className="text-sm font-semibold text-white">
              <HighlightedText
                text={snippet.title}
                tokens={searchTokens}
                highlightClassName="bg-orange-300/30 text-white"
              />
            </h4>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">{snippet.language}</p>
          </div>
        </div>
      </div>

      <pre className="overflow-x-auto px-5 py-5 text-sm leading-7 text-slate-100">
        <code>
          <HighlightedText
            text={snippet.code}
            tokens={searchTokens}
            highlightClassName="bg-orange-300/20 text-white"
          />
        </code>
      </pre>

      <div className="border-t border-white/10 bg-white/5 px-5 py-4">
        <p className="text-sm leading-7 text-slate-300">
          <HighlightedText
            text={snippet.explanation}
            tokens={searchTokens}
            highlightClassName="bg-orange-300/20 text-white"
          />
        </p>
      </div>
    </article>
  );
}
