import { cn } from "@/lib/utils/cn";
import { getHighlightParts } from "@/lib/utils/search";

interface HighlightedTextProps {
  text: string;
  tokens: string[];
  className?: string;
  highlightClassName?: string;
}

export function HighlightedText({
  text,
  tokens,
  className,
  highlightClassName
}: HighlightedTextProps) {
  const parts = getHighlightParts(text, tokens);

  return (
    <span className={className}>
      {parts.map((part, index) =>
        part.match ? (
          <mark
            key={`${part.text}-${index}`}
            className={cn(
              "rounded-md bg-amber-200/70 px-1 py-0.5 text-inherit",
              highlightClassName
            )}
          >
            {part.text}
          </mark>
        ) : (
          <span key={`${part.text}-${index}`}>{part.text}</span>
        )
      )}
    </span>
  );
}
