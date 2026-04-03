"use client";

import { ContentArea } from "@/components/docs/content-area";
import { Header } from "@/components/docs/header";
import { Sidebar } from "@/components/docs/sidebar";
import { Container } from "@/components/ui/container";
import type { DocTopic, DocsPageContent } from "@/types/docs";
import { getSearchTokens, textMatchesTokens } from "@/lib/utils/search";
import { startTransition, useDeferredValue, useEffect, useState } from "react";

interface DocsShellProps {
  pageContent: DocsPageContent;
  topics: DocTopic[];
}

export interface TopicSearchResult {
  topic: DocTopic;
  matchedQuestions: DocTopic["interviewQuestions"];
  matchedQuestionCount: number;
  score: number;
}

export function DocsShell({ pageContent, topics }: DocsShellProps) {
  const [search, setSearch] = useState("");
  const [activeTopicId, setActiveTopicId] = useState(topics[0]?.id ?? "");
  const deferredSearch = useDeferredValue(search);
  const searchTokens = getSearchTokens(deferredSearch);

  const topicSearchResults: TopicSearchResult[] = searchTokens.length
    ? topics
        .map((topic) => {
          const titleMatch = textMatchesTokens(topic.title, searchTokens);
          const descriptionMatch = textMatchesTokens(topic.description, searchTokens);
          const explanationMatchCount = topic.beginnerExplanation.filter((paragraph) =>
            textMatchesTokens(paragraph, searchTokens)
          ).length;
          const conceptMatchCount = topic.keyConcepts.filter((item) =>
            textMatchesTokens(`${item.title} ${item.description}`, searchTokens)
          ).length;
          const exampleMatchCount = topic.realWorldExamples.filter((item) =>
            textMatchesTokens(`${item.title} ${item.scenario} ${item.takeaway}`, searchTokens)
          ).length;
          const debuggingMatchCount = topic.debuggingScenarios.filter((item) =>
            textMatchesTokens(`${item.title} ${item.symptom} ${item.checks.join(" ")} ${item.resolution}`, searchTokens)
          ).length;
          const mistakeMatchCount = topic.commonMistakes.filter((item) =>
            textMatchesTokens(`${item.title} ${item.mistake} ${item.impact} ${item.betterApproach}`, searchTokens)
          ).length;
          const codeMatchCount = topic.codeSnippets.filter((item) =>
            textMatchesTokens(`${item.title} ${item.explanation} ${item.code}`, searchTokens)
          ).length;
          const matchedQuestions = topic.interviewQuestions.filter((item) =>
            textMatchesTokens(
              `${item.question} ${item.answer} ${item.explanation} ${item.difficulty} ${item.kind}`,
              searchTokens
            )
          );
          const aggregatedMatch = textMatchesTokens(
            [
              topic.title,
              topic.description,
              ...topic.beginnerExplanation,
              ...topic.keyConcepts.flatMap((item) => [item.title, item.description]),
              ...topic.realWorldExamples.flatMap((item) => [item.title, item.scenario, item.takeaway]),
              ...topic.debuggingScenarios.flatMap((item) => [item.title, item.symptom, ...item.checks, item.resolution]),
              ...topic.commonMistakes.flatMap((item) => [item.title, item.mistake, item.impact, item.betterApproach]),
              ...topic.codeSnippets.flatMap((item) => [item.title, item.explanation, item.code]),
              ...topic.interviewQuestions.flatMap((item) => [
                item.question,
                item.answer,
                item.explanation,
                item.difficulty,
                item.kind
              ])
            ].join(" "),
            searchTokens
          );

          let score = 0;

          if (titleMatch) {
            score += 140;
          }

          if (descriptionMatch) {
            score += 80;
          }

          score += explanationMatchCount * 18;
          score += conceptMatchCount * 22;
          score += exampleMatchCount * 20;
          score += debuggingMatchCount * 24;
          score += mistakeMatchCount * 22;
          score += codeMatchCount * 18;
          score += matchedQuestions.length * 32;

          if (aggregatedMatch) {
            score += 12;
          }

          return {
            topic,
            matchedQuestions,
            matchedQuestionCount: matchedQuestions.length,
            score
          };
        })
        .filter((result) => result.score > 0)
        .sort((left, right) => right.score - left.score)
    : topics.map((topic) => ({
        topic,
        matchedQuestions: topic.interviewQuestions,
        matchedQuestionCount: topic.interviewQuestions.length,
        score: 0
      }));

  const filteredTopics = topicSearchResults.map((result) => result.topic);

  useEffect(() => {
    if (!filteredTopics.length) {
      return;
    }

    if (!filteredTopics.some((topic) => topic.id === activeTopicId)) {
      startTransition(() => {
        setActiveTopicId(filteredTopics[0].id);
      });
    }
  }, [activeTopicId, filteredTopics]);

  const activeTopicResult =
    topicSearchResults.find((result) => result.topic.id === activeTopicId) ?? topicSearchResults[0] ?? null;
  const activeTopic = activeTopicResult?.topic ?? null;
  const totalQuestions = topics.reduce((sum, topic) => sum + topic.interviewQuestions.length, 0);
  const matchedQuestionTotal = searchTokens.length
    ? topicSearchResults.reduce((sum, result) => sum + result.matchedQuestionCount, 0)
    : totalQuestions;

  return (
    <div className="pb-24 pt-5 sm:pt-6">
      <Container className="space-y-6">
        <Header
          copy={pageContent}
          search={search}
          topicCount={filteredTopics.length}
          totalTopics={topics.length}
          totalQuestions={totalQuestions}
          matchedQuestionTotal={matchedQuestionTotal}
          searchActive={searchTokens.length > 0}
          onSearchChange={setSearch}
          onClearSearch={() => setSearch("")}
        />

        <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)]">
          <Sidebar
            copy={pageContent.sidebar}
            topics={topicSearchResults}
            searchTokens={searchTokens}
            activeTopicId={activeTopic?.id ?? ""}
            onTopicSelect={setActiveTopicId}
          />
          <ContentArea
            copy={pageContent}
            topic={activeTopic}
            searchTokens={searchTokens}
            matchedQuestions={activeTopicResult?.matchedQuestions ?? []}
          />
        </div>
      </Container>
    </div>
  );
}
