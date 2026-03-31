import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  label: string;
  tone?: "level" | "role" | "category" | "neutral";
}

const toneStyles = {
  level: "border-emerald-200 bg-emerald-50 text-emerald-800",
  role: "border-orange-200 bg-orange-50 text-orange-800",
  category: "border-slate-200 bg-slate-100 text-slate-700",
  neutral: "border-white/15 bg-white/10 text-slate-200"
};

export function Badge({ label, tone = "category" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
        toneStyles[tone]
      )}
    >
      {label}
    </span>
  );
}
