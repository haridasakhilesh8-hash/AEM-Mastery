export interface DocInterviewQuestion {
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  kind: "Concept" | "Scenario";
  question: string;
  answer: string;
  explanation: string;
}

export interface DocConcept {
  title: string;
  description: string;
}

export interface DocRealWorldExample {
  title: string;
  scenario: string;
  takeaway: string;
}

export interface DocCodeSnippet {
  title: string;
  language: string;
  code: string;
  explanation: string;
}

export interface DocDebuggingScenario {
  title: string;
  symptom: string;
  checks: string[];
  resolution: string;
}

export interface DocCommonMistake {
  title: string;
  mistake: string;
  impact: string;
  betterApproach: string;
}

export interface DocTopic {
  id: string;
  title: string;
  description: string;
  beginnerExplanation: string[];
  keyConcepts: DocConcept[];
  realWorldExamples: DocRealWorldExample[];
  debuggingScenarios: DocDebuggingScenario[];
  commonMistakes: DocCommonMistake[];
  codeSnippets: DocCodeSnippet[];
  interviewQuestions: DocInterviewQuestion[];
}

export interface DocTopicFile extends DocTopic {
  order: number;
}

export interface DocsTextBlock {
  title: string;
  description: string;
}

export interface DocsFeatureCardCopy {
  title: string;
  text: string;
}

export interface DocsPageContent {
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    badge: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    clearSearchLabel: string;
  };
  stats: {
    topicsVisibleLabel: string;
    topicsVisibleDetail: string;
    questionsLabel: string;
    questionsDetail: string;
    questionsFilteredDetail: string;
    experienceLabel: string;
    experienceValue: string;
    experienceDetail: string;
  };
  sidebar: {
    eyebrow: string;
    title: string;
    description: string;
  };
  emptyState: {
    eyebrow: string;
    title: string;
    description: string;
  };
  topicHero: {
    badge: string;
    conceptsLabel: string;
    examplesLabel: string;
    questionsLabel: string;
  };
  featureCards: {
    beginnerFriendly: DocsFeatureCardCopy;
    structuredConcepts: DocsFeatureCardCopy;
    realInterviewPrep: DocsFeatureCardCopy;
  };
  sections: {
    beginnerExplanation: DocsTextBlock;
    keyConcepts: DocsTextBlock;
    realWorldExamples: DocsTextBlock & {
      whyItMattersLabel: string;
    };
    debuggingScenarios: DocsTextBlock & {
      symptomLabel: string;
      checksLabel: string;
      resolutionLabel: string;
    };
    commonMistakes: DocsTextBlock & {
      impactLabel: string;
      betterApproachLabel: string;
    };
    codeSnippets: DocsTextBlock;
    interviewQuestions: DocsTextBlock & {
      matchingDescription: string;
      defaultDescription: string;
      noQuestionMatchNotice: string;
      answerLabel: string;
      shortExplanationLabel: string;
    };
  };
}
