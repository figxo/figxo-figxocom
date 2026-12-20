import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bot,
  Check,
  Clock,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  Globe,
  RefreshCw,
  Search,
  Sparkles,
  Upload,
  Wrench,
} from "lucide-react";
import type { DomainStockItem, DomainStockStatus } from "../data/domainStock";
import type {
  DomainWebmasterState,
  FootprintAuditSnapshot,
  GscDomainMetrics,
  ProgressCheckpointLevel,
  SerpGroundingResult,
  SerpHealthInput,
} from "../types/webmaster";
import {
  buildCloudflareD1ExportPayload,
  buildGoogleSearchUrls,
  CHECKPOINT_META,
  CLOUDFLARE_D1_SCHEMA_SQL,
  deriveDefaultKeywordFromDomain,
  evaluateDomainProgress,
  isGroundingCacheFresh,
} from "../utils/webmasterTracker";
import { AiPromptBridgeBox } from "./AiPromptBridgeBox";
import { GscImportModal } from "./GscImportModal";
import { SerpCheckModal } from "./SerpCheckModal";
import { useUiLanguage } from "../i18n/UiLanguageContext";

interface DailyInstructionsPageProps {
  domains: DomainStockItem[];
  trackerByDomain: Record<string, DomainWebmasterState>;
  auditingDomain: string | null;
  groundingLoadingDomain: string | null;
  focusedDomain: string | null;
  onFocusDomain: (domain: string | null) => void;
  onRunFootprintAudit: (
    domain: string
  ) => Promise<FootprintAuditSnapshot | null>;
  onRunSerpGrounding: (
    item: DomainStockItem,
    mainKeyword?: string,
    forceRefresh?: boolean
  ) => Promise<SerpGroundingResult | null>;
  onApplyGscMetrics: (
    entries: Array<{ domain: string; metrics: GscDomainMetrics }>
  ) => void;
  onSaveSerp: (
    domain: string,
    serp: SerpHealthInput,
    manualLevelOverride: ProgressCheckpointLevel | null
  ) => void;
  onUpdateDomainStatus: (domain: string, status: DomainStockStatus) => void;
  onGoToBrief: (topic: string, niche: string) => void;
  onGoToWidget: (idea: string, niche: string) => void;
  onGoToDomainStock: () => void;
  activeSubNav?: { id: string; nonce: number } | null;
  onSubNavChange?: (subId: string) => void;
}

type QueueFocusMode =
  | "all"
  | "near-adsense"
  | "expiring-60"
  | "serp-issues"
  | "do-not-renew";

function getVerdictTextClass(verdict: string): string {
  if (verdict === "Jangan Perpanjang") return "text-red-700 font-semibold";
  if (verdict === "Prioritas Garap / Perpanjang") {
    return "text-emerald-700 font-semibold";
  }
  if (verdict === "Evaluasi / Abaikan") return "text-amber-700 font-medium";
  return "text-slate-700 font-medium";
}

function getUrgencyTextClass(score: number): string {
  if (score >= 75) return "text-red-700 font-semibold";
  if (score >= 55) return "text-amber-700 font-semibold";
  return "text-emerald-700 font-semibold";
}

const VERDICT_EN_MAP: Record<string, string> = {
  "Jangan Perpanjang": "Do Not Renew",
  "Prioritas Garap / Perpanjang": "Priority Build / Renew",
  "Evaluasi / Abaikan": "Evaluate / Skip",
  "Garap Bertahap": "Incremental Build",
};

const SERP_STATUS_EN_MAP: Record<string, string> = {
  "Belum Dicek SERP": "SERP Not Checked",
  "Terkendala Indeks (Bottleneck)": "Index Bottleneck",
  "Sinyal Momentum": "Momentum Signal",
  "Risiko AI Overview": "AI Overview Risk",
  "Sehat & Siap Skala": "Healthy & Ready to Scale",
};

const CONFIDENCE_EN_MAP: Record<string, string> = {
  "Belum Dicek": "Unchecked",
  "Hibrida (GSC + 1-Klik)": "Hybrid (GSC + 1-Click)",
  "Akurat (Impor GSC)": "Verified (GSC Import)",
  "Cek Manual 1-Klik": "Manual 1-Click Check",
  "Estimasi Grounding (Non-Eksak)": "Grounding Estimate (Non-Exact)",
};

const LEVEL_EN_MAP: Record<string, string> = {
  "L0 Parkir": "L0 Parked",
  "L1 Fondasi": "L1 Foundation",
  "L2 Siap Indeks": "L2 Index Ready",
  "L3 Siap AdSense": "L3 AdSense Ready",
  "L4 AdSense Aktif": "L4 AdSense Live",
  "L5 Skala": "L5 Scaling",
};

const TASK_CAT_EN_MAP: Record<string, string> = {
  "Keputusan Renewal": "Renewal Decision",
  "Fondasi Teknis": "Technical Foundation",
  "Perbaikan Indeks SERP": "SERP Index Fix",
  "Kejar Approval AdSense": "AdSense Approval Push",
  "Optimasi Momentum & Skala": "Momentum & Scale Optimization",
  "Validasi SERP Berkala": "Periodic SERP Check",
};

export const DailyInstructionsPage: React.FC<DailyInstructionsPageProps> = ({
  domains,
  trackerByDomain,
  auditingDomain,
  groundingLoadingDomain,
  focusedDomain,
  onFocusDomain,
  onRunFootprintAudit,
  onRunSerpGrounding,
  onApplyGscMetrics,
  onSaveSerp,
  onUpdateDomainStatus,
  onGoToBrief,
  onGoToWidget,
  onGoToDomainStock,
  activeSubNav,
  onSubNavChange,
}) => {
  const { isEn, tr } = useUiLanguage();

  const [cardLimit, setCardLimit] = useState<3 | 5>(5);
  const [queueFocus, setQueueFocus] = useState<QueueFocusMode>("all");

  useEffect(() => {
    if (!activeSubNav) return;
    if (
      activeSubNav.id === "all" ||
      activeSubNav.id === "near-adsense" ||
      activeSubNav.id === "expiring-60" ||
      activeSubNav.id === "serp-issues" ||
      activeSubNav.id === "do-not-renew"
    ) {
      setQueueFocus(activeSubNav.id);
    }
  }, [activeSubNav]);

  useEffect(() => {
    onSubNavChange?.(queueFocus);
  }, [queueFocus, onSubNavChange]);
  const [serpModalItem, setSerpModalItem] = useState<DomainStockItem | null>(
    null
  );
  const [showGscModal, setShowGscModal] = useState(false);
  const [batchGroundingProgress, setBatchGroundingProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [showD1Sql, setShowD1Sql] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const formatNumber = useCallback(
    (val: number) =>
      new Intl.NumberFormat(isEn ? "en-US" : "id-ID").format(val),
    [isEn]
  );

  const evaluatedList = useMemo(() => {
    return domains
      .map((item) => {
        const state = trackerByDomain[item.domain];
        const evalRes = evaluateDomainProgress(item, state, isEn);
        return { item, state, evalRes };
      })
      .sort((a, b) => {
        if (focusedDomain) {
          if (a.item.domain === focusedDomain && b.item.domain !== focusedDomain) {
            return -1;
          }
          if (b.item.domain === focusedDomain && a.item.domain !== focusedDomain) {
            return 1;
          }
        }
        return b.evalRes.urgencyScore - a.evalRes.urgencyScore;
      });
  }, [domains, focusedDomain, trackerByDomain, isEn]);

  const portfolioSummary = useMemo(() => {
    const nearAdsense = evaluatedList.filter(
      (e) => e.evalRes.effectiveLevel === 2 || e.evalRes.effectiveLevel === 3
    ).length;
    const staleCount = evaluatedList.filter((e) => e.evalRes.isStale).length;
    const doNotRenewCount = evaluatedList.filter(
      (e) => e.evalRes.renewalVerdict === "Jangan Perpanjang"
    ).length;
    const auditedCount = evaluatedList.filter(
      (e) => Boolean(e.state?.footprint)
    ).length;
    return { nearAdsense, staleCount, doNotRenewCount, auditedCount };
  }, [evaluatedList]);

  const filteredQueue = useMemo(() => {
    return evaluatedList.filter(({ item, evalRes }) => {
      if (focusedDomain && item.domain === focusedDomain) return true;
      if (queueFocus === "near-adsense") {
        return evalRes.effectiveLevel === 2 || evalRes.effectiveLevel === 3;
      }
      if (queueFocus === "expiring-60") {
        return item.daysToExpiry <= 60;
      }
      if (queueFocus === "serp-issues") {
        return (
          evalRes.serpStatus === "Terkendala Indeks (Bottleneck)" ||
          evalRes.serpStatus === "Sinyal Momentum" ||
          evalRes.serpStatus === "Risiko AI Overview"
        );
      }
      if (queueFocus === "do-not-renew") {
        return evalRes.renewalVerdict === "Jangan Perpanjang";
      }
      return true;
    });
  }, [evaluatedList, focusedDomain, queueFocus]);

  const dailyCards = useMemo(
    () => filteredQueue.slice(0, cardLimit),
    [cardLimit, filteredQueue]
  );

  const totalAllocatedMinutes = useMemo(
    () =>
      dailyCards.reduce((sum, entry) => sum + entry.evalRes.recommendedMinutes, 0),
    [dailyCards]
  );

  const promptTargetDomain = useMemo(() => {
    if (focusedDomain) {
      const found = evaluatedList.find((e) => e.item.domain === focusedDomain);
      if (found) return found;
    }
    return dailyCards[0] ?? evaluatedList[0] ?? null;
  }, [dailyCards, evaluatedList, focusedDomain]);

  const handleExportD1Json = () => {
    const payload = buildCloudflareD1ExportPayload(domains, trackerByDomain);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "writing-tool-cloudflare-d1-payload.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySql = async () => {
    await navigator.clipboard.writeText(CLOUDFLARE_D1_SCHEMA_SQL);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 1800);
  };

  const handleBatchGroundingTop = async () => {
    const targets = dailyCards.slice(0, 5);
    if (targets.length === 0) return;

    setBatchGroundingProgress({ done: 0, total: targets.length });
    setActionFeedback(null);
    let cacheHits = 0;
    let liveSuccess = 0;
    let failSoftErrors = 0;

    for (let i = 0; i < targets.length; i++) {
      const targetItem = targets[i].item;
      const existingSerp = trackerByDomain[targetItem.domain]?.serp;
      const hadFreshCache = isGroundingCacheFresh(existingSerp);
      const res = await onRunSerpGrounding(
        targetItem,
        existingSerp?.mainKeyword || deriveDefaultKeywordFromDomain(targetItem),
        false
      );
      if (hadFreshCache || res?.fromCache) {
        cacheHits++;
      } else if (res && !res.error) {
        liveSuccess++;
      } else {
        failSoftErrors++;
      }
      setBatchGroundingProgress({ done: i + 1, total: targets.length });
    }

    setBatchGroundingProgress(null);
    setActionFeedback(
      tr(
        `Cek Cepat SERP Grounding selesai (${targets.length} domain maks): ${liveSuccess} live, ${cacheHits} dari cache, ${failSoftErrors} fallback fail-soft.`,
        `SERP Quick Grounding finished (max ${targets.length} domains): ${liveSuccess} live, ${cacheHits} cached, ${failSoftErrors} fail-soft fallback.`
      )
    );
    setTimeout(() => setActionFeedback(null), 5500);
  };

  const buildAiPrompt = useCallback(() => {
    if (!promptTargetDomain) {
      return tr(
        "Belum ada domain terpilih di inventaris stok domain.",
        "No domain selected in the domain stock inventory yet."
      );
    }
    const { item, state, evalRes } = promptTargetDomain;
    const fp = state?.footprint;
    const serp = state?.serp;
    const missingPages = fp
      ? [
          !fp.requiredPages.about && "About",
          !fp.requiredPages.contact && "Contact",
          !fp.requiredPages.privacyPolicy && "Privacy Policy",
          !fp.requiredPages.disclaimer && "Disclaimer",
        ]
          .filter(Boolean)
          .join(", ") || tr("Lengkap (4/4)", "Complete (4/4)")
      : tr("Belum diaudit", "Not audited yet");

    if (isEn) {
      return `Act as a Senior Webmaster, Technical AdSense Auditor, and SERP Recovery Specialist.

SELECTED DOMAIN DATA:
- Domain: ${item.domain} (Niche: ${item.niche} | Strategy: ${item.strategyType})
- Expiry Window: ${item.daysToExpiry} days left (Expires: ${item.expires || "-"}) | Age: ${item.ageDays} days
- Progress Checkpoint: Level ${evalRes.effectiveLevel} (${LEVEL_EN_MAP[evalRes.levelLabel] || evalRes.levelLabel})
- Urgency Score: ${evalRes.urgencyScore}/100 | Recommendation: ${VERDICT_EN_MAP[evalRes.renewalVerdict] || evalRes.renewalVerdict}
- AI Answer & Chat Durability: ${item.aiResilience.level} (${item.aiResilience.score}/10)

LIVE FOOTPRINT TECHNICAL AUDIT:
${
  fp
    ? `- DNS Resolved: ${fp.dnsResolved ? "Yes" : "No"} | HTTP Status: ${fp.httpStatus ?? "-"} | Valid SSL: ${fp.sslValid ? "Yes" : "No"}
- Parked/For-Sale: ${fp.isParked ? `Yes (${fp.parkedReason})` : "No (Active Site)"}
- robots.txt: ${fp.robotsTxt.found ? (fp.robotsTxt.blocksAll ? "BLOCKING (/)" : "OK") : "Missing"} | sitemap.xml: ${fp.sitemapXml.found ? `Present (~${fp.sitemapXml.estimatedUrls} URLs)` : "Missing"}
- Missing Mandatory AdSense Pages: ${missingPages}
- ads.txt Google Line: ${fp.adsTxt.hasGoogleLine ? "Valid" : "Missing"} | adsbygoogle.js: ${fp.scripts.adsbygoogle ? "Active" : "Missing"}`
    : "- Live Footprint Check has not been run yet."
}

SERP HEALTH DATA:
- SERP Status: ${SERP_STATUS_EN_MAP[evalRes.serpStatus] || evalRes.serpStatus}
- Indexed URLs (site:): ${serp?.indexedUrlsCount ?? "Not checked"}
- Branded Query Rank: ${serp?.brandedPosition ?? "Not checked"}
- Main Keyword AI Overview (${serp?.mainKeyword || deriveDefaultKeywordFromDomain(item)}): ${serp?.hasAiOverview ?? "unknown"}
- Momentum Notes (Pos 11-25): ${serp?.momentumNotes || "-"}

YOUR TASKS FOR TODAY'S SESSION (${evalRes.recommendedMinutes} MINUTES):
1. Provide exact technical steps to advance this domain from Level ${evalRes.effectiveLevel} to Level ${Math.min(5, evalRes.effectiveLevel + 1)} based on the footprint findings above.
2. If indexation bottlenecks or AI Overview risks appear, outline page structure upgrades plus interactive assets (micro-tools/unique data) I can ship today.
3. Confirm the ROI argument for "${VERDICT_EN_MAP[evalRes.renewalVerdict] || evalRes.renewalVerdict}" versus shifting effort to another domain in my stock.`;
    }

    return `Bertindaklah sebagai Senior Webmaster, Auditor Teknis AdSense, dan Spesialis Pemulihan SERP.

DATA DOMAIN TERPILIH:
- Domain: ${item.domain} (Niche: ${item.niche} | Strategi: ${item.strategyType})
- Masa Aktif: Sisa ${item.daysToExpiry} hari (Expired: ${item.expires || "-"}) | Umur: ${item.ageDays} hari
- Checkpoint Progres: ${CHECKPOINT_META[evalRes.effectiveLevel].title}
- Urgency Score: ${evalRes.urgencyScore}/100 | Rekomendasi: ${evalRes.renewalVerdict}
- Daya Tahan Era AI Answer & AI Chat: ${item.aiResilience.level} (${item.aiResilience.score}/10)

HASIL AUDIT FOOTPRINT TEKNIS:
${
  fp
    ? `- DNS Resolved: ${fp.dnsResolved ? "Ya" : "Tidak"} | HTTP Status: ${fp.httpStatus ?? "-"} | SSL Valid: ${fp.sslValid ? "Ya" : "Tidak"}
- Parkir/For-Sale: ${fp.isParked ? `Ya (${fp.parkedReason})` : "Tidak (Aktif)"}
- robots.txt: ${fp.robotsTxt.found ? (fp.robotsTxt.blocksAll ? "MEMBLOKIR (/)" : "Aman") : "Tidak ada"} | sitemap.xml: ${fp.sitemapXml.found ? `Ada (~${fp.sitemapXml.estimatedUrls} URL)` : "Tidak ada"}
- Halaman Wajib AdSense Kurang: ${missingPages}
- ads.txt Google Line: ${fp.adsTxt.hasGoogleLine ? "Valid" : "Belum ada"} | adsbygoogle.js: ${fp.scripts.adsbygoogle ? "Aktif" : "Belum"}`
    : "- Belum pernah dijalankan Cek Footprint Live."
}

DATA KESEHATAN SERP:
- Status SERP: ${evalRes.serpStatus}
- Jumlah Terindeks (site:): ${serp?.indexedUrlsCount ?? "Belum dicek"}
- Posisi Branded Query: ${serp?.brandedPosition ?? "Belum dicek"}
- AI Overview Keyword Utama (${serp?.mainKeyword || deriveDefaultKeywordFromDomain(item)}): ${serp?.hasAiOverview ?? "unknown"}
- Catatan Momentum (Posisi 11-25): ${serp?.momentumNotes || "-"}

TUGAS ANDA UNTUK EKSEKUSI HARI INI (${evalRes.recommendedMinutes} MENIT):
1. Berikan langkah teknis persis untuk menaikkan domain ini dari Level ${evalRes.effectiveLevel} ke Level ${Math.min(5, evalRes.effectiveLevel + 1)} sesuai temuan footprint di atas.
2. Jika statusnya terindikasi masalah indeksasi atau AI Overview, susun perbaikan struktur halaman + aset interaktif (micro-tool/data unik) yang langsung dapat saya kerjakan hari ini.
3. Jika rekomendasi sistem adalah "${evalRes.renewalVerdict}", konfirmasi argumen untung-rugi memperpanjang domain ini dibanding mengalihkan fokus ke domain stok lain.`;
  }, [isEn, promptTargetDomain, tr]);

  return (
    <div className="w-full space-y-6">
      {/* 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">
            {tr(
              `Alokasi Kerja Top ${dailyCards.length} Hari Ini`,
              `Today's Top ${dailyCards.length} Time Allocation`
            )}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
            {formatNumber(totalAllocatedMinutes)} {tr("menit", "min")}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            {tr(
              `Total ${formatNumber(portfolioSummary.auditedCount)} dari ${formatNumber(domains.length)} domain sudah diaudit footprint`,
              `${formatNumber(portfolioSummary.auditedCount)} of ${formatNumber(domains.length)} domains footprint-audited`
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setQueueFocus((prev) =>
              prev === "near-adsense" ? "all" : "near-adsense"
            )
          }
          className="text-left bg-white border border-slate-200 hover:border-emerald-300 rounded-lg p-5 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500">
            {tr(
              "Siap Dorong AdSense (Level 2–3)",
              "AdSense Ready Push (Level 2–3)"
            )}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-emerald-700 font-mono tabular-nums">
            {formatNumber(portfolioSummary.nearAdsense)}{" "}
            {tr("domain", "domains")}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            {tr(
              "Klik untuk memfokuskan domain yang paling dekat monetisasi",
              "Click to filter domains closest to AdSense monetization"
            )}
          </p>
        </button>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">
            {tr(
              "Stale Alert (> 14 Hari / Belum Cek)",
              "Stale Alert (> 14 Days / Unchecked)"
            )}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-amber-700 font-mono tabular-nums">
            {formatNumber(portfolioSummary.staleCount)}{" "}
            {tr("domain", "domains")}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            {tr(
              "Perlu audit footprint atau pembaruan hasil SERP berkala",
              "Needs footprint audit or periodic SERP update"
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setQueueFocus((prev) =>
              prev === "do-not-renew" ? "all" : "do-not-renew"
            )
          }
          className="text-left bg-white border border-slate-200 hover:border-red-300 rounded-lg p-5 transition-colors"
        >
          <p className="text-xs font-medium text-slate-500">
            {tr(
              "Rekomendasi Jangan Perpanjang",
              "Do Not Renew Recommendations"
            )}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-red-700 font-mono tabular-nums">
            {formatNumber(portfolioSummary.doNotRenewCount)}{" "}
            {tr("domain", "domains")}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            {tr(
              "Kedaluwarsa ≤ 60 hari, masih Level 0 & skor AdSense rendah",
              "Expiring ≤ 60 days, still Level 0 & low AdSense score"
            )}
          </p>
        </button>
      </section>

      {/* Action Plan Controls & Cloudflare D1 Export */}
      <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-base font-semibold text-slate-900">
              {tr(
                `Instruksi Harian Webmaster (Top ${cardLimit} Prioritas Eksekusi)`,
                `Webmaster Daily Instructions (Top ${cardLimit} Execution Priorities)`
              )}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {tr(
                "Menggabungkan Urgency Score (0–100), hasil audit teknis footprint, sisa masa aktif domain, status Stale (> 14 hari), serta validasi SERP hibrida.",
                "Combines Urgency Score (0–100), technical footprint audits, remaining domain expiry, Stale alerts (> 14 days), and hybrid SERP verification."
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-md">
              <button
                type="button"
                onClick={() => setCardLimit(3)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  cardLimit === 3
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tr("Top 3 Tugas", "Top 3 Tasks")}
              </button>
              <button
                type="button"
                onClick={() => setCardLimit(5)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  cardLimit === 5
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tr("Top 5 Tugas", "Top 5 Tasks")}
              </button>
            </div>

            <button
              type="button"
              onClick={handleBatchGroundingTop}
              disabled={
                batchGroundingProgress !== null ||
                groundingLoadingDomain !== null ||
                dailyCards.length === 0
              }
              title={tr(
                "Jalankan Cek Cepat Gemini Grounding SERP untuk maksimal 5 domain prioritas teratas (memakai cache 6 jam bila tersedia)",
                "Run Quick Gemini SERP Grounding for up to top 5 priority domains (uses 6h cache if fresh)"
              )}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {batchGroundingProgress ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              {batchGroundingProgress
                ? `Grounding ${batchGroundingProgress.done}/${batchGroundingProgress.total}`
                : tr(
                    `Cek Cepat SERP (Maks ${Math.min(5, dailyCards.length)})`,
                    `Quick SERP Check (Max ${Math.min(5, dailyCards.length)})`
                  )}
            </button>

            <button
              type="button"
              onClick={() => setShowGscModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5" />
              {tr("Impor GSC (CSV/JSON)", "Import GSC (CSV/JSON)")}
            </button>

            <button
              type="button"
              onClick={handleExportD1Json}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              {tr("Ekspor JSON D1", "Export D1 JSON")}
            </button>

            <button
              type="button"
              onClick={() => setShowD1Sql((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Database className="w-3.5 h-3.5" />
              {tr("Skema SQL D1", "D1 SQL Schema")}
            </button>
          </div>
        </div>

        {actionFeedback && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-900">
            {actionFeedback}
          </div>
        )}

        {/* Queue Filter & Focused Domain Notice */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={queueFocus}
              onChange={(e) => setQueueFocus(e.target.value as QueueFocusMode)}
              className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="all">
                {tr(
                  "Antrean Utama (Semua Urgency Tertinggi)",
                  "Main Queue (Highest Urgency Overall)"
                )}
              </option>
              <option value="near-adsense">
                {tr(
                  "Fokus Level 2–3 (Siap Kejar AdSense)",
                  "Focus Level 2–3 (AdSense Push Ready)"
                )}
              </option>
              <option value="expiring-60">
                {tr(
                  "Fokus Kedaluwarsa ≤ 60 Hari",
                  "Focus Expiring ≤ 60 Days"
                )}
              </option>
              <option value="serp-issues">
                {tr(
                  "Fokus Bottleneck / Momentum / AI Overview",
                  "Focus Bottleneck / Momentum / AI Overview"
                )}
              </option>
              <option value="do-not-renew">
                {tr(
                  "Fokus Kandidat Jangan Perpanjang",
                  "Focus Do Not Renew Candidates"
                )}
              </option>
            </select>

            {focusedDomain && (
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-900">
                <span>
                  {tr("Dipin dari Stok Domain:", "Pinned from Domain Stock:")}{" "}
                  <strong className="font-mono">{focusedDomain}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onFocusDomain(null)}
                  className="text-emerald-700 hover:underline font-medium"
                >
                  {tr("Lepas Pin", "Unpin")}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onGoToDomainStock}
            className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5" />
            {tr("Kelola Semua di Stok Domain", "Manage All in Domain Stock")}
          </button>
        </div>

        {/* Collapsible D1 Schema Preview */}
        {showD1Sql && (
          <div className="code-terminal-surface rounded-md p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium opacity-80">
                {tr(
                  "Skema Tabel Cloudflare D1 (Siap Migrasi Workers + D1)",
                  "Cloudflare D1 Table Schema (Workers + D1 Ready)"
                )}
              </span>
              <button
                type="button"
                onClick={handleCopySql}
                className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline"
              >
                {copiedSql ? (
                  <>
                    <Check className="w-3.5 h-3.5" />{" "}
                    {tr("Tersalin", "Copied")}
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />{" "}
                    {tr("Salin SQL", "Copy SQL")}
                  </>
                )}
              </button>
            </div>
            <pre className="text-[11px] font-mono overflow-x-auto leading-relaxed">
              <code>{CLOUDFLARE_D1_SCHEMA_SQL}</code>
            </pre>
          </div>
        )}
      </section>

      {/* Top 3-5 Daily Action Cards */}
      {dailyCards.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-lg p-10 text-center">
          <p className="text-sm font-medium text-slate-800">
            {tr(
              "Tidak ada domain pada filter antrean ini.",
              "No domains match this queue filter."
            )}
          </p>
          <button
            type="button"
            onClick={() => setQueueFocus("all")}
            className="mt-2 text-xs font-medium text-emerald-700 hover:underline"
          >
            {tr("Kembali ke Antrean Utama", "Return to Main Queue")}
          </button>
        </section>
      ) : (
        <section className="space-y-4">
          {dailyCards.map(({ item, state, evalRes }, index) => {
            const fp = state?.footprint ?? null;
            const serp = state?.serp;
            const googleUrls = buildGoogleSearchUrls(
              item.domain,
              serp?.mainKeyword || deriveDefaultKeywordFromDomain(item)
            );
            const isAuditing = auditingDomain === item.domain;
            const isSelectedForPrompt =
              promptTargetDomain?.item.domain === item.domain;

            const displayLevel = isEn
              ? LEVEL_EN_MAP[evalRes.levelLabel] || evalRes.levelLabel
              : evalRes.levelLabel;
            const displaySerpStatus = isEn
              ? SERP_STATUS_EN_MAP[evalRes.serpStatus] || evalRes.serpStatus
              : evalRes.serpStatus;
            const displayConfidence = isEn
              ? CONFIDENCE_EN_MAP[evalRes.serpConfidenceLabel] ||
                evalRes.serpConfidenceLabel
              : evalRes.serpConfidenceLabel;
            const displayVerdict = isEn
              ? VERDICT_EN_MAP[evalRes.renewalVerdict] || evalRes.renewalVerdict
              : evalRes.renewalVerdict;
            const displayTaskCategory = isEn
              ? TASK_CAT_EN_MAP[evalRes.dailyTaskCategory] ||
                evalRes.dailyTaskCategory
              : evalRes.dailyTaskCategory;

            return (
              <article
                key={item.id}
                className={`bg-white border rounded-lg p-5 space-y-4 ${
                  isSelectedForPrompt
                    ? "border-emerald-400"
                    : "border-slate-200"
                }`}
              >
                {/* Card Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-slate-900">
                        #{index + 1}
                      </span>
                      <span className="font-mono text-base font-semibold text-slate-900">
                        {item.domain}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-slate-600">{item.niche}</span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-mono font-semibold text-slate-800">
                        {displayLevel}
                      </span>
                      {evalRes.isStale && (
                        <span className="text-amber-700 font-medium">
                          · {tr("Stale (>14h)", "Stale (>14d)")}
                        </span>
                      )}
                      {item.daysToExpiry <= 60 && (
                        <span className="text-red-700 font-semibold font-mono tabular-nums">
                          ·{" "}
                          {tr(
                            `Expired ${item.daysToExpiry}h lagi`,
                            `Expires in ${item.daysToExpiry}d`
                          )}
                        </span>
                      )}
                    </div>

                    <h2 className="text-sm font-semibold text-slate-900">
                      {evalRes.dailyTaskTitle}
                    </h2>
                  </div>

                  {/* Right Metrics: Urgency Score + Minutes + Verdict */}
                  <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums shrink-0">
                    <div>
                      <span className="text-slate-500 block">
                        {tr("Urgency Score", "Urgency Score")}
                      </span>
                      <span
                        className={`font-mono text-base ${getUrgencyTextClass(
                          evalRes.urgencyScore
                        )}`}
                      >
                        {evalRes.urgencyScore}/100
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block">
                        {tr("Alokasi Waktu", "Time Allocation")}
                      </span>
                      <span className="font-mono text-base font-semibold text-slate-900 inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        {evalRes.recommendedMinutes} {tr("mnt", "min")}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block">
                        {tr("Keputusan", "Verdict")}
                      </span>
                      <span className={getVerdictTextClass(evalRes.renewalVerdict)}>
                        {displayVerdict}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body Grid: Reason + Checklist + Technical/SERP Snapshot */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
                  {/* Left: Reason & Checklist */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
                      <p className="font-semibold text-slate-900">
                        {tr("Alasan Teknis & SERP", "Technical & SERP Rationale")}{" "}
                        ({displayTaskCategory})
                      </p>
                      <p className="text-slate-700 leading-relaxed">
                        {evalRes.technicalAndSerpReason}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-semibold text-slate-900">
                        {tr(
                          "Checklist Eksekusi Hari Ini:",
                          "Today's Execution Checklist:"
                        )}
                      </p>
                      <ul className="space-y-1 text-slate-700">
                        {evalRes.actionChecklist.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="font-mono text-emerald-700 font-semibold shrink-0">
                              {idx + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right: Footprint & SERP Quick Status */}
                  <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {tr(
                          "Status Footprint & SERP",
                          "Footprint & SERP Status"
                        )}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {fp
                          ? `${tr("Audit:", "Audit:")} ${fp.auditedAt.slice(0, 10)}`
                          : tr("Belum audit live", "No live audit")}
                      </span>
                    </div>

                    {fp ? (
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] tabular-nums">
                        <span className="text-slate-500">DNS / HTTP / SSL:</span>
                        <span className="font-mono text-slate-900">
                          {fp.dnsResolved ? "DNS OK" : "No DNS"} ·{" "}
                          {fp.httpStatus ?? "-"} ·{" "}
                          {fp.sslValid ? "SSL OK" : "No SSL"}
                        </span>

                        <span className="text-slate-500">
                          {tr("Status Situs:", "Site Status:")}
                        </span>
                        <span
                          className={
                            fp.isParked
                              ? "text-red-700 font-semibold"
                              : "text-emerald-700 font-medium"
                          }
                        >
                          {fp.isParked
                            ? tr("Terdeteksi Parkir", "Parked Detected")
                            : tr("Aktif / Non-Parkir", "Active / Non-Parked")}
                        </span>

                        <span className="text-slate-500">
                          {tr("Robots & Sitemap:", "Robots & Sitemap:")}
                        </span>
                        <span className="font-mono text-slate-900">
                          {fp.robotsTxt.found
                            ? fp.robotsTxt.blocksAll
                              ? tr("BLOKIR /", "BLOCKS /")
                              : "robots OK"
                            : "no robots"}{" "}
                          ·{" "}
                          {fp.sitemapXml.found
                            ? `${fp.sitemapXml.estimatedUrls} URL`
                            : "no sitemap"}
                        </span>

                        <span className="text-slate-500">
                          {tr("Halaman Wajib:", "Required Pages:")}
                        </span>
                        <span className="font-mono text-slate-900">
                          {[
                            fp.requiredPages.about,
                            fp.requiredPages.contact,
                            fp.requiredPages.privacyPolicy,
                            fp.requiredPages.disclaimer,
                          ].filter(Boolean).length}
                          /4 {tr("lengkap", "ready")}
                        </span>

                        <span className="text-slate-500">AdSense / ads.txt:</span>
                        <span className="font-mono text-slate-900">
                          {fp.adsTxt.hasGoogleLine ? "ads.txt OK" : "no ads.txt"} ·{" "}
                          {fp.scripts.adsbygoogle ? "script OK" : "no script"}
                        </span>
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-600">
                        {tr(
                          "Klik Cek Footprint untuk memindai DNS, SSL, halaman parkir, robots.txt, sitemap, 4 halaman AdSense & ads.txt secara otomatis.",
                          "Click Check Footprint to scan DNS, SSL, parking state, robots.txt, sitemap, 4 AdSense pages & ads.txt automatically."
                        )}
                      </p>
                    )}

                    <div className="pt-2 border-t border-slate-200 space-y-1.5 text-[11px] tabular-nums">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">
                          {tr("SERP Health:", "SERP Health:")}
                        </span>
                        <span className="font-semibold text-slate-900">
                          {displaySerpStatus}
                          {evalRes.effectiveIndexedCount !== null
                            ? ` (${evalRes.effectiveIndexedCount}${
                                evalRes.submittedUrlCount
                                  ? `/${evalRes.submittedUrlCount}`
                                  : ""
                              } URL)`
                            : ""}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">
                          {tr("Akurasi Data:", "Data Confidence:")}
                        </span>
                        <span className="font-medium text-slate-700">
                          {displayConfidence}
                          {evalRes.indexRatio !== null
                            ? ` · ${tr("Rasio", "Ratio")} ${Math.round(evalRes.indexRatio * 100)}%`
                            : ""}
                        </span>
                      </div>

                      {serp?.gscMetrics && (
                        <p className="text-[11px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 rounded px-2 py-1">
                          GSC: {tr("Klik", "Clicks")}{" "}
                          {serp.gscMetrics.clicks28d ?? "-"} · Imp{" "}
                          {serp.gscMetrics.impressions28d ?? "-"} · Pos{" "}
                          {serp.gscMetrics.avgPosition ?? "-"}
                        </p>
                      )}

                      {serp?.groundingAudit && (
                        <div className="p-2 bg-white border border-slate-200 rounded space-y-1">
                          <div className="flex items-center justify-between gap-1 text-[11px]">
                            <span className="font-semibold text-amber-800">
                              {tr(
                                "Estimasi Grounding (Bukan Eksak)",
                                "Grounding Estimate (Non-Exact)"
                              )}
                            </span>
                            <span className="font-mono text-slate-500">
                              {serp.groundingAudit.fromCache
                                ? tr("Cache", "Cached")
                                : "Live"}
                            </span>
                          </div>
                          {serp.groundingAudit.error ? (
                            <p className="text-red-700">
                              Fail-Soft: {serp.groundingAudit.error}
                            </p>
                          ) : (
                            <>
                              <p className="text-slate-700">
                                {tr("Kehadiran:", "Presence:")}{" "}
                                <strong>
                                  {serp.groundingAudit.domainPresenceIndication}
                                </strong>{" "}
                                · {tr("Risiko AIO:", "AIO Risk:")}{" "}
                                <strong>{serp.groundingAudit.aiOverviewRisk}</strong>
                              </p>
                              <p className="text-slate-600">
                                {serp.groundingAudit.mainQueryNotes}
                              </p>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {fp && fp.errors.length > 0 && (
                      <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1">
                        {tr("Catatan fail-soft:", "Fail-soft note:")}{" "}
                        {fp.errors[0]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions: 1-Click Google SERP + Live Actions */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                  {/* 1-Click Google Search Shortcuts */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-slate-500 mr-1 inline-flex items-center gap-1">
                      <Search className="w-3.5 h-3.5" />
                      {tr("Cek Google:", "Check Google:")}
                    </span>
                    <a
                      href={googleUrls.siteQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded transition-colors"
                    >
                      site:{item.domain}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={googleUrls.brandedQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded transition-colors"
                    >
                      &ldquo;{item.domain}&rdquo;
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={googleUrls.mainKeywordUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded transition-colors"
                    >
                      {tr("Keyword Utama", "Main Keyword")}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Interactive Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRunFootprintAudit(item.domain)}
                      disabled={auditingDomain !== null}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded transition-colors whitespace-nowrap"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${isAuditing ? "animate-spin" : ""}`}
                      />
                      {isAuditing
                        ? tr("Mengaudit...", "Auditing...")
                        : tr("Cek Footprint", "Check Footprint")}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onRunSerpGrounding(
                          item,
                          serp?.mainKeyword || deriveDefaultKeywordFromDomain(item),
                          false
                        )
                      }
                      disabled={groundingLoadingDomain !== null}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium text-slate-900 bg-amber-50 border border-amber-200 hover:bg-amber-100 disabled:opacity-50 rounded transition-colors whitespace-nowrap"
                    >
                      {groundingLoadingDomain === item.domain ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      {groundingLoadingDomain === item.domain
                        ? "Grounding..."
                        : tr("Cek Cepat (Grounding)", "Quick Check (Grounding)")}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSerpModalItem(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded transition-colors whitespace-nowrap"
                    >
                      <Activity className="w-3.5 h-3.5" />
                      {tr("Input SERP / GSC", "Update SERP / GSC")}
                    </button>

                    {evalRes.renewalVerdict === "Jangan Perpanjang" &&
                      item.status !== "risk-skip" && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateDomainStatus(item.domain, "risk-skip")
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 font-medium text-red-700 bg-red-50 border border-red-200 hover:bg-red-100 rounded transition-colors whitespace-nowrap"
                        >
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {tr("Tandai Skip", "Mark Skip")}
                        </button>
                      )}

                    {item.strategyType === "Micro-Tool Magnet" && (
                      <button
                        type="button"
                        onClick={() =>
                          onGoToWidget(
                            `${item.domain} — ${item.suggestedConcept}`,
                            item.niche
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded transition-colors whitespace-nowrap"
                      >
                        <Wrench className="w-3.5 h-3.5" />
                        Tool
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onGoToBrief(
                          tr(
                            `Artikel Pilar Utama untuk ${item.domain}: ${item.suggestedConcept}`,
                            `Core Pillar Article for ${item.domain}: ${item.suggestedConcept}`
                          ),
                          item.niche
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Brief
                    </button>

                    <button
                      type="button"
                      onClick={() => onFocusDomain(item.domain)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 font-medium rounded border transition-colors whitespace-nowrap ${
                        isSelectedForPrompt
                          ? "text-emerald-800 bg-emerald-50 border-emerald-300"
                          : "text-slate-700 bg-white border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <Bot className="w-3.5 h-3.5" />
                      {isSelectedForPrompt
                        ? tr("Aktif di Prompt AI", "Active in AI Prompt")
                        : tr("Pilih Prompt", "Select for Prompt")}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Selected Domain Selector + AI Prompt Bridge */}
      <section className="space-y-3">
        <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-900">
              {tr(
                "Basis Domain untuk Prompt Instruksi AI:",
                "Target Domain for AI Execution Prompt:"
              )}
            </p>
            <p className="text-xs text-slate-500">
              {tr(
                "Pilih domain mana saja untuk menyusun prompt eksekusi berbasis footprint, SERP, dan level checkpoint terbaru.",
                "Pick any domain to compose an execution prompt grounded in its latest footprint, SERP, and checkpoint status."
              )}
            </p>
          </div>
          <select
            value={promptTargetDomain?.item.domain || ""}
            onChange={(e) => onFocusDomain(e.target.value || null)}
            className="px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {evaluatedList.map((entry) => (
              <option key={entry.item.id} value={entry.item.domain}>
                {entry.item.domain} (U:{entry.evalRes.urgencyScore} · L
                {entry.evalRes.effectiveLevel})
              </option>
            ))}
          </select>
        </div>

        <AiPromptBridgeBox
          toolLabel={tr(
            `Instruksi Harian (${promptTargetDomain?.item.domain || "Domain"})`,
            `Daily Instructions (${promptTargetDomain?.item.domain || "Domain"})`
          )}
          buildPrompt={buildAiPrompt}
        />
      </section>

      {/* Quick SERP Verification Modal (3 Tiers) */}
      <SerpCheckModal
        item={serpModalItem}
        trackerState={
          serpModalItem ? trackerByDomain[serpModalItem.domain] : undefined
        }
        groundingLoadingDomain={groundingLoadingDomain}
        onRunGrounding={onRunSerpGrounding}
        onClose={() => setSerpModalItem(null)}
        onSave={onSaveSerp}
      />

      {/* Batch / Single GSC CSV/JSON Import Modal */}
      <GscImportModal
        open={showGscModal}
        domains={domains}
        defaultDomain={focusedDomain || undefined}
        onClose={() => setShowGscModal(false)}
        onApplyGscMetrics={(entries) => {
          onApplyGscMetrics(entries);
          setActionFeedback(
            tr(
              `Berhasil mengimpor metrik GSC akurat untuk ${entries.length} domain.`,
              `Successfully imported verified GSC metrics for ${entries.length} domain(s).`
            )
          );
          setTimeout(() => setActionFeedback(null), 5000);
        }}
      />
    </div>
  );
};
