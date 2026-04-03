import "server-only";

import { readdir, readFile } from "fs/promises";
import path from "path";

import type {
  DocCodeSnippet,
  DocCommonMistake,
  DocConcept,
  DocDebuggingScenario,
  DocInterviewQuestion,
  DocRealWorldExample,
  DocTopic,
  DocTopicFile,
  DocsPageContent,
  DocsTextBlock
} from "@/types/docs";

const docsContentDirectory = path.join(process.cwd(), "content", "docs");
const topicsDirectory = path.join(docsContentDirectory, "topics");
const pageContentFile = path.join(docsContentDirectory, "page.json");

export async function getInterviewGuidePageData() {
  const [pageContent, topics] = await Promise.all([getDocsPageContent(), getInterviewGuideTopics()]);

  return {
    pageContent,
    topics
  };
}

export async function getInterviewGuideTopics(): Promise<DocTopic[]> {
  const fileNames = (await readdir(topicsDirectory))
    .filter((fileName) => fileName.endsWith(".json"))
    .sort((left, right) => left.localeCompare(right));

  const topics = await Promise.all(
    fileNames.map(async (fileName) => {
      const filePath = path.join(topicsDirectory, fileName);
      return parseTopicFile(await readJsonFile(filePath), filePath);
    })
  );

  return topics
    .sort((left, right) => left.order - right.order)
    .map(({ order, ...topic }) => topic);
}

export async function getDocsPageContent(): Promise<DocsPageContent> {
  return parseDocsPageContent(await readJsonFile(pageContentFile), pageContentFile);
}

async function readJsonFile(filePath: string): Promise<unknown> {
  return JSON.parse(await readFile(filePath, "utf8")) as unknown;
}

function parseTopicFile(value: unknown, source: string): DocTopicFile {
  const entry = expectRecord(value, source);

  return {
    order: expectNumber(entry.order, `${source}.order`),
    id: expectString(entry.id, `${source}.id`),
    title: expectString(entry.title, `${source}.title`),
    description: expectString(entry.description, `${source}.description`),
    beginnerExplanation: expectStringArray(entry.beginnerExplanation, `${source}.beginnerExplanation`),
    keyConcepts: expectArray(entry.keyConcepts, `${source}.keyConcepts`).map((item, index) =>
      parseConcept(item, `${source}.keyConcepts[${index}]`)
    ),
    realWorldExamples: expectArray(entry.realWorldExamples, `${source}.realWorldExamples`).map((item, index) =>
      parseExample(item, `${source}.realWorldExamples[${index}]`)
    ),
    debuggingScenarios: expectArray(entry.debuggingScenarios, `${source}.debuggingScenarios`).map((item, index) =>
      parseDebuggingScenario(item, `${source}.debuggingScenarios[${index}]`)
    ),
    commonMistakes: expectArray(entry.commonMistakes, `${source}.commonMistakes`).map((item, index) =>
      parseCommonMistake(item, `${source}.commonMistakes[${index}]`)
    ),
    codeSnippets: expectArray(entry.codeSnippets, `${source}.codeSnippets`).map((item, index) =>
      parseCodeSnippet(item, `${source}.codeSnippets[${index}]`)
    ),
    interviewQuestions: expectArray(entry.interviewQuestions, `${source}.interviewQuestions`).map((item, index) =>
      parseInterviewQuestion(item, `${source}.interviewQuestions[${index}]`)
    )
  };
}

function parseDocsPageContent(value: unknown, source: string): DocsPageContent {
  const entry = expectRecord(value, source);
  const metadata = expectRecord(entry.metadata, `${source}.metadata`);
  const hero = expectRecord(entry.hero, `${source}.hero`);
  const stats = expectRecord(entry.stats, `${source}.stats`);
  const sidebar = expectRecord(entry.sidebar, `${source}.sidebar`);
  const emptyState = expectRecord(entry.emptyState, `${source}.emptyState`);
  const topicHero = expectRecord(entry.topicHero, `${source}.topicHero`);
  const featureCards = expectRecord(entry.featureCards, `${source}.featureCards`);
  const sections = expectRecord(entry.sections, `${source}.sections`);
  const realWorldExamples = expectRecord(sections.realWorldExamples, `${source}.sections.realWorldExamples`);
  const debuggingScenarios = expectRecord(sections.debuggingScenarios, `${source}.sections.debuggingScenarios`);
  const commonMistakes = expectRecord(sections.commonMistakes, `${source}.sections.commonMistakes`);
  const interviewQuestions = expectRecord(sections.interviewQuestions, `${source}.sections.interviewQuestions`);

  return {
    metadata: {
      title: expectString(metadata.title, `${source}.metadata.title`),
      description: expectString(metadata.description, `${source}.metadata.description`)
    },
    hero: {
      badge: expectString(hero.badge, `${source}.hero.badge`),
      title: expectString(hero.title, `${source}.hero.title`),
      description: expectString(hero.description, `${source}.hero.description`),
      searchPlaceholder: expectString(hero.searchPlaceholder, `${source}.hero.searchPlaceholder`),
      clearSearchLabel: expectString(hero.clearSearchLabel, `${source}.hero.clearSearchLabel`)
    },
    stats: {
      topicsVisibleLabel: expectString(stats.topicsVisibleLabel, `${source}.stats.topicsVisibleLabel`),
      topicsVisibleDetail: expectString(stats.topicsVisibleDetail, `${source}.stats.topicsVisibleDetail`),
      questionsLabel: expectString(stats.questionsLabel, `${source}.stats.questionsLabel`),
      questionsDetail: expectString(stats.questionsDetail, `${source}.stats.questionsDetail`),
      questionsFilteredDetail: expectString(stats.questionsFilteredDetail, `${source}.stats.questionsFilteredDetail`),
      experienceLabel: expectString(stats.experienceLabel, `${source}.stats.experienceLabel`),
      experienceValue: expectString(stats.experienceValue, `${source}.stats.experienceValue`),
      experienceDetail: expectString(stats.experienceDetail, `${source}.stats.experienceDetail`)
    },
    sidebar: {
      eyebrow: expectString(sidebar.eyebrow, `${source}.sidebar.eyebrow`),
      title: expectString(sidebar.title, `${source}.sidebar.title`),
      description: expectString(sidebar.description, `${source}.sidebar.description`)
    },
    emptyState: {
      eyebrow: expectString(emptyState.eyebrow, `${source}.emptyState.eyebrow`),
      title: expectString(emptyState.title, `${source}.emptyState.title`),
      description: expectString(emptyState.description, `${source}.emptyState.description`)
    },
    topicHero: {
      badge: expectString(topicHero.badge, `${source}.topicHero.badge`),
      conceptsLabel: expectString(topicHero.conceptsLabel, `${source}.topicHero.conceptsLabel`),
      examplesLabel: expectString(topicHero.examplesLabel, `${source}.topicHero.examplesLabel`),
      questionsLabel: expectString(topicHero.questionsLabel, `${source}.topicHero.questionsLabel`)
    },
    featureCards: {
      beginnerFriendly: parseFeatureCard(featureCards.beginnerFriendly, `${source}.featureCards.beginnerFriendly`),
      structuredConcepts: parseFeatureCard(featureCards.structuredConcepts, `${source}.featureCards.structuredConcepts`),
      realInterviewPrep: parseFeatureCard(featureCards.realInterviewPrep, `${source}.featureCards.realInterviewPrep`)
    },
    sections: {
      beginnerExplanation: parseTextBlock(sections.beginnerExplanation, `${source}.sections.beginnerExplanation`),
      keyConcepts: parseTextBlock(sections.keyConcepts, `${source}.sections.keyConcepts`),
      realWorldExamples: {
        ...parseTextBlock(realWorldExamples, `${source}.sections.realWorldExamples`),
        whyItMattersLabel: expectString(
          realWorldExamples.whyItMattersLabel,
          `${source}.sections.realWorldExamples.whyItMattersLabel`
        )
      },
      debuggingScenarios: {
        ...parseTextBlock(debuggingScenarios, `${source}.sections.debuggingScenarios`),
        symptomLabel: expectString(
          debuggingScenarios.symptomLabel,
          `${source}.sections.debuggingScenarios.symptomLabel`
        ),
        checksLabel: expectString(debuggingScenarios.checksLabel, `${source}.sections.debuggingScenarios.checksLabel`),
        resolutionLabel: expectString(
          debuggingScenarios.resolutionLabel,
          `${source}.sections.debuggingScenarios.resolutionLabel`
        )
      },
      commonMistakes: {
        ...parseTextBlock(commonMistakes, `${source}.sections.commonMistakes`),
        impactLabel: expectString(commonMistakes.impactLabel, `${source}.sections.commonMistakes.impactLabel`),
        betterApproachLabel: expectString(
          commonMistakes.betterApproachLabel,
          `${source}.sections.commonMistakes.betterApproachLabel`
        )
      },
      codeSnippets: parseTextBlock(sections.codeSnippets, `${source}.sections.codeSnippets`),
      interviewQuestions: {
        ...parseTextBlock(interviewQuestions, `${source}.sections.interviewQuestions`),
        matchingDescription: expectString(
          interviewQuestions.matchingDescription,
          `${source}.sections.interviewQuestions.matchingDescription`
        ),
        defaultDescription: expectString(
          interviewQuestions.defaultDescription,
          `${source}.sections.interviewQuestions.defaultDescription`
        ),
        noQuestionMatchNotice: expectString(
          interviewQuestions.noQuestionMatchNotice,
          `${source}.sections.interviewQuestions.noQuestionMatchNotice`
        ),
        answerLabel: expectString(interviewQuestions.answerLabel, `${source}.sections.interviewQuestions.answerLabel`),
        shortExplanationLabel: expectString(
          interviewQuestions.shortExplanationLabel,
          `${source}.sections.interviewQuestions.shortExplanationLabel`
        )
      }
    }
  };
}

function parseFeatureCard(value: unknown, source: string) {
  const entry = expectRecord(value, source);

  return {
    title: expectString(entry.title, `${source}.title`),
    text: expectString(entry.text, `${source}.text`)
  };
}

function parseTextBlock(value: unknown, source: string): DocsTextBlock {
  const entry = expectRecord(value, source);

  return {
    title: expectString(entry.title, `${source}.title`),
    description: expectString(entry.description, `${source}.description`)
  };
}

function parseConcept(value: unknown, source: string): DocConcept {
  const entry = expectRecord(value, source);

  return {
    title: expectString(entry.title, `${source}.title`),
    description: expectString(entry.description, `${source}.description`)
  };
}

function parseExample(value: unknown, source: string): DocRealWorldExample {
  const entry = expectRecord(value, source);

  return {
    title: expectString(entry.title, `${source}.title`),
    scenario: expectString(entry.scenario, `${source}.scenario`),
    takeaway: expectString(entry.takeaway, `${source}.takeaway`)
  };
}

function parseCodeSnippet(value: unknown, source: string): DocCodeSnippet {
  const entry = expectRecord(value, source);

  return {
    title: expectString(entry.title, `${source}.title`),
    language: expectString(entry.language, `${source}.language`),
    code: expectString(entry.code, `${source}.code`),
    explanation: expectString(entry.explanation, `${source}.explanation`)
  };
}

function parseDebuggingScenario(value: unknown, source: string): DocDebuggingScenario {
  const entry = expectRecord(value, source);

  return {
    title: expectString(entry.title, `${source}.title`),
    symptom: expectString(entry.symptom, `${source}.symptom`),
    checks: expectStringArray(entry.checks, `${source}.checks`),
    resolution: expectString(entry.resolution, `${source}.resolution`)
  };
}

function parseCommonMistake(value: unknown, source: string): DocCommonMistake {
  const entry = expectRecord(value, source);

  return {
    title: expectString(entry.title, `${source}.title`),
    mistake: expectString(entry.mistake, `${source}.mistake`),
    impact: expectString(entry.impact, `${source}.impact`),
    betterApproach: expectString(entry.betterApproach, `${source}.betterApproach`)
  };
}

function parseInterviewQuestion(value: unknown, source: string): DocInterviewQuestion {
  const entry = expectRecord(value, source);
  const difficulty = expectEnum(entry.difficulty, ["Beginner", "Intermediate", "Advanced"], `${source}.difficulty`);
  const kind = expectEnum(entry.kind, ["Concept", "Scenario"], `${source}.kind`);

  return {
    difficulty,
    kind,
    question: expectString(entry.question, `${source}.question`),
    answer: expectString(entry.answer, `${source}.answer`),
    explanation: expectString(entry.explanation, `${source}.explanation`)
  };
}

function expectStringArray(value: unknown, source: string) {
  return expectArray(value, source).map((item, index) => expectString(item, `${source}[${index}]`));
}

function expectArray(value: unknown, source: string) {
  if (!Array.isArray(value)) {
    throw new Error(`Expected an array at ${source}`);
  }

  return value;
}

function expectRecord(value: unknown, source: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`Expected an object at ${source}`);
  }

  return value as Record<string, unknown>;
}

function expectString(value: unknown, source: string): string {
  if (typeof value !== "string") {
    throw new Error(`Expected a string at ${source}`);
  }

  return value;
}

function expectNumber(value: unknown, source: string): number {
  if (typeof value !== "number") {
    throw new Error(`Expected a number at ${source}`);
  }

  return value;
}

function expectEnum<const T extends readonly string[]>(value: unknown, validValues: T, source: string): T[number] {
  if (typeof value !== "string" || !validValues.includes(value)) {
    throw new Error(`Expected one of ${validValues.join(", ")} at ${source}`);
  }

  return value;
}
