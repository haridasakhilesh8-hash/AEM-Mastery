import { Badge } from "@/components/ui/badge";
import type { Resource } from "@/types/content";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
      <Badge label={resource.type} tone="category" />
      <h3 className="mt-5 text-2xl font-semibold text-slate-950">{resource.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{resource.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {resource.audience.slice(0, 3).map((item) => (
          <Badge key={item} label={item} tone="role" />
        ))}
      </div>
    </article>
  );
}
