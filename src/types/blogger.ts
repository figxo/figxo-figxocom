export type ArticleStatus = "zombie" | "recovering" | "evergreen";

export type NicheCategory =
  | "Teknologi & AI"
  | "Coding & Tutorial"
  | "Keuangan & Bisnis"
  | "Produktivitas & Karir"
  | "Gadget & Review"
  | "Gaya Hidup & Edukasi";

export interface BlogArticle {
  id: string;
  title: string;
  url: string;
  niche: string;
  language: "id" | "en";
  monthlyViews: number;
  currentRpmIdr: number;
  wordCount: number;
  publishedYear: number;
  status: ArticleStatus;
  lastAuditedAt?: string;
  savedAudit?: ArticleAuditResult;
}

export interface GroundedSource {
  url: string;
  title?: string;
}

export interface ArticleAuditResult {
  zeroClickRisk: "Tinggi" | "Sedang" | "Rendah";
  zeroClickReason: string;
  diagnosisSummary: string;
  rootCauses: Array<{
    category: string;
    severity: "Kritis" | "Tinggi" | "Sedang";
    explanation: string;
  }>;
  antiAiTitles: Array<{
    title: string;
    hookType: string;
    whyItClicks: string;
  }>;
  informationGainUpgrades: Array<{
    actionTitle: string;
    detail: string;
    impactLevel: "Tinggi" | "Sedang";
  }>;
  adsenseMonetizationTips: Array<{
    placement: string;
    highCpcKeywords: string[];
    rationale: string;
  }>;
  projectedViews90Days: number;
  projectedRpmBoostPercent: number;
  actionChecklist: string[];
  sources: GroundedSource[];
}

export interface TrendRadarResult {
  marketSummary: string;
  risingTopics: Array<{
    topic: string;
    category: string;
    readerShift: string;
    antiAiAngle: string;
    adsensePotential: "Sangat Tinggi" | "Tinggi" | "Sedang";
    suggestedFormat: string;
  }>;
  readerBehaviorShifts: Array<{
    shiftTitle: string;
    oldHabit: string;
    newHabit: string;
    adaptationRule: string;
  }>;
  microToolOpportunities: Array<{
    toolName: string;
    problemSolved: string;
    stickinessReason: string;
  }>;
  sources: GroundedSource[];
}

export interface AdSenseAuditResult {
  nicheDiagnosis: string;
  authorityStrategy: string;
  nicheBridges: Array<{
    bridgeTheme: string;
    connectedNiches: string[];
    commercialIntent: string;
    estRpmRangeUsd: string;
  }>;
  highCpcSubtopics: Array<{
    keyword: string;
    intentType: string;
    competition: "Rendah" | "Sedang" | "Tinggi";
    monetizationAngle: string;
    estCpcTier: "Premium" | "Menengah-Atas" | "Standar";
  }>;
  bilingualPivotPlan: string;
  sources: GroundedSource[];
}

export interface GeneratedWidgetResult {
  title: string;
  description: string;
  seoPlacementTip: string;
  htmlCode: string;
  externalJsCode?: string;
  jsonLdSnippet?: string;
  canonicalNote?: string;
  pageStructureTip?: string;
}

export interface ContentBriefResult {
  h1Title: string;
  metaDescription: string;
  searchIntent: string;
  openingHook: string;
  outline: Array<{
    heading: string;
    level: "H2" | "H3";
    keyPoints: string[];
    informationGainElement: string;
    adSlotNote: string;
  }>;
  internalLinkIdeas: Array<{
    anchorText: string;
    targetArticleTitle: string;
    reason: string;
  }>;
  faqSchemaJsonLd: string;
}

export interface SurvivalConfig {
  targetMonthlyIncomeIdr: number;
  usdToIdr: number;
  avgRpmIdr: number;
  avgViewsPerArticle: number;
  activeArticlesCount: number;
  selectedPreset: string;
}

export interface GoogleTrendLiveItem {
  title: string;
  approxTraffic: string;
  pubDate: string;
  newsTitle?: string;
  newsSource?: string;
  newsUrl?: string;
  exploreUrl: string;
}

export interface TrendIdeaRecommendation {
  basedOnTrend: string;
  articleTitle: string;
  niche: string;
  angleType: "Newsjacking Evergreen" | "Panduan Komparasi" | "Micro-Tool Pendamping" | "Analisis Mendalam";
  whyItSurvivesAi: string;
  adsensePotential: "Tinggi" | "Menengah-Tinggi" | "Standar";
  urgencyWindow: string;
}

export interface IdeaValidationResult {
  idea: string;
  verdict: "Layak Tulis Sekarang" | "Perlu Pivot Sudut Pandang" | "Hindari / Jenuh";
  trendMomentum: "Naik Tajam" | "Evergreen Stabil" | "Musiman" | "Menurun";
  zeroClickRisk: "Tinggi" | "Sedang" | "Rendah";
  adsenseRpmPotential: "Tinggi" | "Menengah" | "Rendah";
  validationSummary: string;
  recommendedTitle: string;
  pivotSuggestion: string;
  autocompleteQueries: string[];
  googleTrendsExploreUrl: string;
  sources: GroundedSource[];
}

export interface SpikeVsEvergreenBalanceResult {
  recommendedMixRatio: {
    spikePercent: number;
    evergreenPercent: number;
    rationale: string;
  };
  spikeAssessment: {
    topic: string;
    trendPattern: "Jarum Sesaat (1-7 Hari)" | "Gelombang Menengah (2-6 Minggu)" | "Pemicu Tren Baru";
    estimatedLifespan: string;
    adsenseRole: string;
    autocompleteQueries: string[];
  };
  evergreenAssessment: {
    topic: string;
    trendPattern: "Stabil Sepanjang Tahun" | "Musiman Berulang" | "Bertumbuh Perlahan";
    estimatedLifespan: string;
    adsenseRole: string;
    autocompleteQueries: string[];
  };
  validationChecklist: Array<{
    criterion: string;
    howToCheckInTrends: string;
    passCondition: string;
  }>;
  hubAndSpokePlan: {
    bridgeSummary: string;
    internalLinkAnchorFromSpikeToEvergreen: string;
    evergreenUpgradeToCatchSpike: string;
    publishingCadence: string;
  };
  compare12MonthsUrl: string;
  compare7DaysUrl: string;
  sources: GroundedSource[];
}

export interface AiReplacementWarningResult {
  alertLevel: "BAHAYA TINGGI" | "PERINGATAN SEDANG" | "AMAN";
  decision: "Hentikan & Ganti Konsep" | "Lanjut dengan Syarat Ketat" | "Layak Dilanjutkan";
  replacementProbabilityPercent: number;
  simulatedAiResume: string;
  stopOrGoReasons: Array<{
    factor: string;
    stance: "Mendukung Lanjut" | "Menghambat / Berisiko";
    explanation: string;
  }>;
  mandatoryConditionsToProceed: string[];
  antiAiPivotAngles: Array<{
    newTitle: string;
    whyAiCannotReplace: string;
    suggestedAsset: string;
  }>;
  adsenseSurvivalNote: string;
  sources: GroundedSource[];
}

export interface InternalLinkArchitectureResult {
  architectureModel: string;
  strategySummary: string;
  siloClusters: Array<{
    pillarTitle: string;
    pillarRole: string;
    supportingArticles: string[];
    monetizationFocus: string;
  }>;
  linkMatrix: Array<{
    sourceArticle: string;
    targetArticle: string;
    recommendedAnchor: string;
    placementNote: string;
    seoAndRpmImpact: string;
  }>;
  orphanOrCannibalWarnings: Array<{
    articleTitle: string;
    issueType: "Orphan Risk" | "Keyword Cannibalization" | "Weak Topical Bridge";
    fixAction: string;
  }>;
  anchorDistributionRule: {
    brandedOrUrlPercent: number;
    naturalContextualPercent: number;
    partialMatchPercent: number;
    exactMatchMaxPercent: number;
    explanation: string;
  };
}

export interface NetworkLinkingStrategyResult {
  mode: "own-blogs" | "partner-blogs" | "both";
  topologyRecommendation: string;
  ownBlogsStrategy: {
    safeLinkingPattern: string;
    crossBlogBridges: Array<{
      fromBlog: string;
      toBlog: string;
      contextualBridgeIdea: string;
      relAttribute: string;
      frequencyLimit: string;
    }>;
    footprintAndPbnAvoidance: string[];
  };
  partnerCollaborationStrategy: {
    outreachPitchTemplate: string;
    collaborationModels: Array<{
      modelName: string;
      howItWorksTechnically: string;
      mutualBenefit: string;
      requiredRelAttribute: string;
    }>;
    strictProhibitions: string[];
    riskMitigationSteps: string[];
  };
  sources: GroundedSource[];
}

export interface MicroToolOpportunityItem {
  toolTitle: string;
  toolCategory:
    | "Kalkulator Finansial"
    | "Konverter / Utilitas"
    | "Simulasi & Skor Interaktif"
    | "Generator / Template"
    | "Pembanding Data (Comparator)";
  recommendedPlacement:
    | "Halaman Utama (Domain/Subdomain Tool)"
    | "Embed di Tengah Artikel"
    | "Subfolder Khusus (/tools/)";
  opportunityScore: number;
  buildComplexity: "Ringan (<100 baris JS)" | "Menengah (Logika Multi-Tahap)";
  adsenseRpmPotential: "Tinggi" | "Menengah-Atas" | "Sedang";
  targetIntent: "Transactional" | "Commercial" | "Utility / Tool" | "Diagnostic";
  whyItWins: string;
  coreInputs: string[];
  coreOutputs: string[];
  adPlacementTip: string;
  companionArticleTitle: string;
  readyWidgetIdea: string;
}

export interface MicroToolOpportunityResult {
  inputDiagnosis: string;
  subdomainStrategy: string;
  aiResilienceBoost: string;
  detectedNiche: string;
  opportunities: MicroToolOpportunityItem[];
  sources: GroundedSource[];
}
