import { Badge } from "@/components/ui/badge";
import { getCategoryTitle } from "@/lib/data/site-data";
import type { Topic } from "@/types/content";
import Link from "next/link";

interface TopicCardProps {
  topic: Topic;
}

export function TopicCard({ topic }: TopicCardProps) {
  return (
    <article className="group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-panel">
      <div className="flex flex-wrap gap-2">
        <Badge label={topic.level} tone="level" />
        <Badge label={getCategoryTitle(topic.category)} tone="category" />
      </div>
      <h3 className="mt-5 text-2xl font-semibold leading-tight text-slate-950">
        <Link href={`/topics/${topic.slug}`} className="transition group-hover:text-orange-600">
          {topic.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{topic.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {topic.audience.slice(0, 3).map((role) => (
          <Badge key={role} label={role} tone="role" />
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
        <span>{topic.estimatedTime}</span>
        <Link href={`/topics/${topic.slug}`} className="font-semibold text-orange-600">
          Explore Topic
        </Link>
      </div>
    </article>
  );
}
