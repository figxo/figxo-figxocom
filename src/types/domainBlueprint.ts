export type BlueprintMarketMode = "auto" | "id" | "en";

export interface BlueprintSource {
  url: string;
  title?: string;
}

export interface BlueprintPillar {
  name: string;
  focus: string;
  exampleAngles: string[];
}

export interface BlueprintEatenTopic {
  topicOrKeyword: string;
  category: string;
  whyZeroClick: string;
}

export interface BlueprintArticleIdea {
  title: string;
  targetKeyword: string;
  intentType: string;
  whyAiFails: string;
}

export interface BlueprintAffiliatePick {
  platform: string;
  scope: "Lokal" | "Global" | "Lokal & Global";
  commissionNote: string;
  whyRelevant: string;
  articlePlacement: string;
}

export interface BlueprintDigitalProduct {
  name: string;
  priceRange: string;
  format: string;
  buyerTrigger: string;
}

export interface BlueprintChecklistGroup {
  groupTitle: string;
  items: string[];
}

export interface DomainFutureBlueprint {
  domain: string;
  marketOverride: BlueprintMarketMode;
  recommendedMarket: "Indonesia (Lokal)" | "Global (Bahasa Inggris)";
  recommendedLanguage: "id" | "en";
  tldType: "ccTLD" | "gTLD" | "Lainnya";
  nicheDetected: string;
  futureOutlookVerdict: "Sangat Potensial" | "Potensial dengan Pivot" | "Berisiko Tinggi";
  futureOutlookSummary: string;
  section1Geotargeting: {
    nameAndExtensionEvaluation: string;
    targetAudienceAndLanguage: string;
    topicalPillars: BlueprintPillar[];
  };
  section2EatenByAi: BlueprintEatenTopic[];
  section3SafeOpportunities: {
    clusterATransactional: BlueprintArticleIdea[];
    clusterBFieldExperience: BlueprintArticleIdea[];
    clusterCCostAndModular: BlueprintArticleIdea[];
  };
  section4AntiAiWriting2026: {
    localProofDetails: string[];
    aboveTheFoldWidgets: string[];
    insiderOpeningExample: string;
    insiderStyleNotes: string;
  };
  section5DualMonetization: {
    affiliates: BlueprintAffiliatePick[];
    digitalProducts: BlueprintDigitalProduct[];
  };
  section6AdSenseReadiness: {
    languageAndVisualStandards: string[];
    mandatoryPagesNote: string;
    initialArticleTargetNote: string;
    checklistGroups: BlueprintChecklistGroup[];
  };
  sources: BlueprintSource[];
  generatedAt: string;
  modelUsed?: string;
}
