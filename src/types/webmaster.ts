export type ProgressCheckpointLevel = 0 | 1 | 2 | 3 | 4 | 5;

export type SerpHealthStatus =
  | "Sehat & Siap Skala"
  | "Terkendala Indeks (Bottleneck)"
  | "Sinyal Momentum"
  | "Risiko AI Overview"
  | "Belum Dicek SERP";

export type RenewalVerdict =
  | "Prioritas Garap / Perpanjang"
  | "Jangan Perpanjang"
  | "Evaluasi / Abaikan"
  | "Garap Bertahap";

export type SerpVerificationSource =
  | "manual"
  | "grounding-estimate"
  | "gsc-import"
  | "hybrid"
  | "none";

export interface SerpGroundingSource {
  url: string;
  title?: string;
}

export interface SerpGroundingResult {
  domain: string;
  checkedAt: string;
  mainKeywordUsed: string;
  domainPresenceIndication: "terindikasi" | "minim-atau-belum" | "tidak-pasti";
  aiOverviewRisk: "yes" | "no" | "unknown";
  mainQueryNotes: string;
  summary: string;
  estimatedIndexedHint: string;
  sources: SerpGroundingSource[];
  isEstimate: true;
  fromCache?: boolean;
  error?: string;
}

export interface GscDomainMetrics {
  importedAt: string;
  gscIndexedCount: number | null;
  gscSubmittedCount: number | null;
  clicks28d: number | null;
  impressions28d: number | null;
  avgPosition: number | null;
  topQuery: string;
}

export interface FootprintAuditSnapshot {
  domain: string;
  auditedAt: string;
  dnsResolved: boolean;
  ips: string[];
  nameservers: string[];
  httpStatus: number | null;
  finalUrl: string;
  responseTimeMs: number | null;
  sslValid: boolean;
  sslExpiresAt: string;
  sslIssuer: string;
  isParked: boolean;
  parkedReason: string;
  robotsTxt: {
    found: boolean;
    blocksAll: boolean;
    sitemaps: string[];
  };
  sitemapXml: {
    found: boolean;
    url: string;
    estimatedUrls: number;
    isIndex: boolean;
  };
  requiredPages: {
    about: boolean;
    contact: boolean;
    privacyPolicy: boolean;
    disclaimer: boolean;
  };
  adsTxt: {
    found: boolean;
    hasGoogleLine: boolean;
  };
  scripts: {
    adsbygoogle: boolean;
    gtag: boolean;
    publisherId: string;
  };
  pageTitle: string;
  errors: string[];
}

export interface SerpHealthInput {
  indexedUrlsCount: number | null;
  brandedPosition: number | null;
  mainKeyword: string;
  hasAiOverview: "unknown" | "yes" | "no";
  momentumNotes: string;
  lastSerpCheckAt: string;
  verificationSource?: SerpVerificationSource;
  groundingAudit?: SerpGroundingResult | null;
  gscMetrics?: GscDomainMetrics | null;
}

export interface AuditHistoryEntry {
  id: string;
  timestamp: string;
  type: "footprint" | "serp" | "checkpoint" | "grounding" | "gsc";
  summary: string;
  levelAtTime: ProgressCheckpointLevel;
}

export interface DomainWebmasterState {
  domain: string;
  footprint: FootprintAuditSnapshot | null;
  serp: SerpHealthInput;
  manualLevelOverride: ProgressCheckpointLevel | null;
  history: AuditHistoryEntry[];
  updatedAt: string;
}

export interface DomainProgressEvaluation {
  effectiveLevel: ProgressCheckpointLevel;
  autoLevel: ProgressCheckpointLevel;
  levelLabel: string;
  serpStatus: SerpHealthStatus;
  serpConfidenceLabel: string;
  effectiveIndexedCount: number | null;
  submittedUrlCount: number | null;
  urgencyScore: number; // 0-100
  isStale: boolean;
  daysSinceLastUpdate: number | null;
  indexRatio: number | null;
  renewalVerdict: RenewalVerdict;
  renewalReason: string;
  recommendedMinutes: number;
  dailyTaskTitle: string;
  dailyTaskCategory:
    | "Keputusan Renewal"
    | "Fondasi Teknis"
    | "Kejar Approval AdSense"
    | "Perbaikan Indeks SERP"
    | "Optimasi Momentum & Skala"
    | "Validasi SERP Berkala";
  technicalAndSerpReason: string;
  actionChecklist: string[];
}
