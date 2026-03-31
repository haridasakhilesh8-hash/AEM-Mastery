import { cn } from "@/lib/utils/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  align?: "left" | "center";
  tone?: "default" | "light";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  className
}: SectionHeaderProps) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "text-sm font-semibold uppercase tracking-[0.24em]",
            tone === "light" ? "text-orange-300" : "text-orange-600"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-3 font-display text-4xl leading-tight sm:text-5xl",
          tone === "light" ? "text-white" : "text-slate-950"
        )}
      >
        {title}
      </h2>
      <p className={cn("mt-4 max-w-3xl text-base leading-8", tone === "light" ? "text-slate-300" : "text-slate-600")}>
        {description}
      </p>
    </div>
  );
}
