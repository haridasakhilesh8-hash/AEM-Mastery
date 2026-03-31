"use client";

import { TopicCard } from "@/components/cards/topic-card";
import { SearchFilterBar } from "@/components/ui/search-filter-bar";
import { categoryOptions, difficultyOptions, roleOptions } from "@/lib/data/site-data";
import type { Topic } from "@/types/content";
import { useMemo, useState } from "react";

interface TopicsBrowserProps {
  topics: Topic[];
}

export function TopicsBrowser({ topics }: TopicsBrowserProps) {
  const [search, setSearch] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase();

    return topics.filter((topic) => {
      const matchesSearch =
        !query ||
        topic.title.toLowerCase().includes(query) ||
        topic.description.toLowerCase().includes(query) ||
        topic.keyConcepts.some((concept) => concept.toLowerCase().includes(query));

      const matchesLevel = selectedLevel === "All" || topic.level === selectedLevel;
      const matchesRole =
        selectedRole === "All" || topic.audience.some((audience) => audience === selectedRole);
      const matchesCategory =
        selectedCategory === "All" ||
        topic.category === topicsCategoryFromTitle(selectedCategory);

      return matchesSearch && matchesLevel && matchesRole && matchesCategory;
    });
  }, [search, selectedCategory, selectedLevel, selectedRole, topics]);

  return (
    <div className="space-y-8">
      <SearchFilterBar
        search={search}
        selectedLevel={selectedLevel}
        selectedRole={selectedRole}
        selectedCategory={selectedCategory}
        levelOptions={difficultyOptions}
        roleOptions={roleOptions}
        categoryOptions={categoryOptions}
        onSearchChange={setSearch}
        onLevelChange={setSelectedLevel}
        onRoleChange={setSelectedRole}
        onCategoryChange={setSelectedCategory}
      />

      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-600">{filteredTopics.length} topics found</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredTopics.map((topic) => (
          <TopicCard key={topic.slug} topic={topic} />
        ))}
      </div>
    </div>
  );
}

function topicsCategoryFromTitle(title: string) {
  const lookup = new Map([
    ["AEM Basics & Introduction", "fundamentals"],
    ["Authoring", "authoring"],
    ["Development in AEM", "development"],
    ["Workflows & Automation", "workflows"],
    ["Advanced Features", "advanced"],
    ["Delivery & Operations", "operations"],
    ["Testing, Optimization & Best Practices", "optimization"],
    ["Tools & Resources", "resources"]
  ]);

  return lookup.get(title);
}
