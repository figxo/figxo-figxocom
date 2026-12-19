import React, { useEffect, useState } from "react";
import {
  Database,
  ExternalLink,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import type { DomainStockItem } from "../data/domainStock";
import type {
  DomainWebmasterState,
  GscDomainMetrics,
  ProgressCheckpointLevel,
  SerpGroundingResult,
  SerpHealthInput,
} from "../types/webmaster";
import {
  buildGoogleSearchUrls,
  CHECKPOINT_META,
  deriveDefaultKeywordFromDomain,
  EMPTY_SERP_INPUT,
} from "../utils/webmasterTracker";
import { useUiLanguage } from "../i18n/UiLanguageContext";

interface SerpCheckModalProps {
  item: DomainStockItem | null;
  trackerState?: DomainWebmasterState;
  groundingLoadingDomain?: string | null;
  onRunGrounding?: (
    item: DomainStockItem,
    mainKeyword?: string,
    forceRefresh?: boolean
  ) => Promise<SerpGroundingResult | null>;
  onClose: () => void;
  onSave: (
    domain: string,
    serp: SerpHealthInput,
    manualLevelOverride: ProgressCheckpointLevel | null
  ) => void;
}

const CHECKPOINT_EN_TITLES: Record<ProgressCheckpointLevel, string> = {
  0: "Level 0 — Parked / Empty",
  1: "Level 1 — Technical Foundation",
  2: "Level 2 — Index Ready",
  3: "Level 3 — AdSense Review Ready",
  4: "Level 4 — AdSense Active",
  5: "Level 5 — Optimizing & Scaling",
};

export const SerpCheckModal: React.FC<SerpCheckModalProps> = ({
  item,
  trackerState,
  groundingLoadingDomain,
  onRunGrounding,
  onClose,
  onSave,
}) => {
  const { isEn, tr } = useUiLanguage();

  const [indexedStr, setIndexedStr] = useState("");
  const [brandedPosStr, setBrandedPosStr] = useState("");
  const [mainKeyword, setMainKeyword] = useState("");
  const [hasAiOverview, setHasAiOverview] =
    useState<SerpHealthInput["hasAiOverview"]>("unknown");
  const [momentumNotes, setMomentumNotes] = useState("");
  const [lastSerpCheckAt, setLastSerpCheckAt] = useState("");
  const [manualOverride, setManualOverride] = useState<string>("auto");

  // Optional Tier-3 GSC metrics
  const [showGscFields, setShowGscFields] = useState(false);
  const [gscIndexedStr, setGscIndexedStr] = useState("");
  const [gscSubmittedStr, setGscSubmittedStr] = useState("");
  const [gscClicksStr, setGscClicksStr] = useState("");
  const [gscImprStr, setGscImprStr] = useState("");
  const [gscAvgPosStr, setGscAvgPosStr] = useState("");
  const [gscTopQuery, setGscTopQuery] = useState("");

  useEffect(() => {
    if (!item) return;
    const serp = trackerState?.serp ?? EMPTY_SERP_INPUT;
    setIndexedStr(
      serp.indexedUrlsCount !== null && serp.indexedUrlsCount !== undefined
        ? String(serp.indexedUrlsCount)
        : ""
    );
    setBrandedPosStr(
      serp.brandedPosition !== null && serp.brandedPosition !== undefined
        ? String(serp.brandedPosition)
        : ""
    );
    setMainKeyword(serp.mainKeyword || deriveDefaultKeywordFromDomain(item));
    setHasAiOverview(
      serp.hasAiOverview !== "unknown"
        ? serp.hasAiOverview
        : serp.groundingAudit?.aiOverviewRisk || "unknown"
    );
    setMomentumNotes(serp.momentumNotes || "");
    setLastSerpCheckAt(
      serp.lastSerpCheckAt
        ? serp.lastSerpCheckAt.slice(0, 10)
        : new Date().toISOString().slice(0, 10)
    );
    setManualOverride(
      trackerState?.manualLevelOverride !== null &&
        trackerState?.manualLevelOverride !== undefined
        ? String(trackerState.manualLevelOverride)
        : "auto"
    );

    const gsc = serp.gscMetrics;
    const hasGscData = Boolean(
      gsc &&
        (gsc.gscIndexedCount !== null ||
          gsc.gscSubmittedCount !== null ||
          gsc.clicks28d !== null ||
          gsc.impressions28d !== null)
    );
    setShowGscFields(hasGscData);
    setGscIndexedStr(
      gsc?.gscIndexedCount !== null && gsc?.gscIndexedCount !== undefined
        ? String(gsc.gscIndexedCount)
        : ""
    );
    setGscSubmittedStr(
      gsc?.gscSubmittedCount !== null && gsc?.gscSubmittedCount !== undefined
        ? String(gsc.gscSubmittedCount)
        : ""
    );
    setGscClicksStr(
      gsc?.clicks28d !== null && gsc?.clicks28d !== undefined
        ? String(gsc.clicks28d)
        : ""
    );
    setGscImprStr(
      gsc?.impressions28d !== null && gsc?.impressions28d !== undefined
        ? String(gsc.impressions28d)
        : ""
    );
    setGscAvgPosStr(
      gsc?.avgPosition !== null && gsc?.avgPosition !== undefined
        ? String(gsc.avgPosition)
        : ""
    );
    setGscTopQuery(gsc?.topQuery || "");
  }, [item, trackerState]);

  if (!item) return null;

  const googleUrls = buildGoogleSearchUrls(item.domain, mainKeyword);
  const grounding = trackerState?.serp?.groundingAudit ?? null;
  const isGroundingRunning = groundingLoadingDomain === item.domain;

  const handleTriggerGrounding = async (forceRefresh: boolean) => {
    if (!onRunGrounding) return;
    const result = await onRunGrounding(item, mainKeyword, forceRefresh);
    if (result && !result.error) {
      if (result.aiOverviewRisk !== "unknown" && hasAiOverview === "unknown") {
        setHasAiOverview(result.aiOverviewRisk);
      }
      if (!momentumNotes.trim() && result.mainQueryNotes) {
        setMomentumNotes(
          `[${tr("Estimasi Grounding", "Grounding Estimate")}] ${result.mainQueryNotes}`
        );
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedIndexed =
      indexedStr.trim() === "" ? null : Math.max(0, Number(indexedStr) || 0);
    const parsedBranded =
      brandedPosStr.trim() === ""
        ? null
        : Math.max(1, Number(brandedPosStr) || 1);
    const overrideLevel =
      manualOverride === "auto"
        ? null
        : (Number(manualOverride) as ProgressCheckpointLevel);

    const anyGscEntered =
      gscIndexedStr.trim() !== "" ||
      gscSubmittedStr.trim() !== "" ||
      gscClicksStr.trim() !== "" ||
      gscImprStr.trim() !== "" ||
      gscAvgPosStr.trim() !== "" ||
      gscTopQuery.trim() !== "";

    const nextGscMetrics: GscDomainMetrics | null = anyGscEntered
      ? {
          importedAt:
            trackerState?.serp?.gscMetrics?.importedAt ||
            new Date().toISOString(),
          gscIndexedCount:
            gscIndexedStr.trim() === ""
              ? null
              : Math.max(0, Number(gscIndexedStr) || 0),
          gscSubmittedCount:
            gscSubmittedStr.trim() === ""
              ? null
              : Math.max(0, Number(gscSubmittedStr) || 0),
          clicks28d:
            gscClicksStr.trim() === ""
              ? null
              : Math.max(0, Number(gscClicksStr) || 0),
          impressions28d:
            gscImprStr.trim() === ""
              ? null
              : Math.max(0, Number(gscImprStr) || 0),
          avgPosition:
            gscAvgPosStr.trim() === ""
              ? null
              : Math.max(1, Number(gscAvgPosStr) || 1),
          topQuery: gscTopQuery.trim(),
        }
      : null;

    const hasManualInput =
      parsedIndexed !== null ||
      parsedBranded !== null ||
      momentumNotes.trim() !== "" ||
      hasAiOverview !== "unknown";

    onSave(
      item.domain,
      {
        indexedUrlsCount: parsedIndexed,
        brandedPosition: parsedBranded,
        mainKeyword: mainKeyword.trim(),
        hasAiOverview,
        momentumNotes: momentumNotes.trim(),
        lastSerpCheckAt:
          lastSerpCheckAt || new Date().toISOString().slice(0, 10),
        verificationSource:
          nextGscMetrics && hasManualInput
            ? "hybrid"
            : nextGscMetrics
            ? "gsc-import"
            : "manual",
        groundingAudit: grounding,
        gscMetrics: nextGscMetrics,
      },
      overrideLevel
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="bg-white border border-slate-200 rounded-lg w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-lg">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {tr("Auto Check SERP Bertingkat:", "Tiered SERP Verification:")}{" "}
              <span className="font-mono">{item.domain}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {tr(
                "Tier 1 Estimasi Grounding → Tier 2 Validasi 1-Klik Google → Tier 3 Metrik Akurat GSC.",
                "Tier 1 Grounding Estimate → Tier 2 1-Click Google Check → Tier 3 Verified GSC Metrics."
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr("Tutup modal SERP", "Close SERP modal")}
            className="p-1.5 text-slate-400 hover:text-slate-900 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* TIER 1: Gemini Search Grounding (Estimate, Cached) */}
          {onRunGrounding && (
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-900">
                    {tr(
                      "Tier 1 — Cek Cepat (Gemini Search Grounding · Estimasi Non-Eksak)",
                      "Tier 1 — Quick Check (Gemini Search Grounding · Non-Exact Estimate)"
                    )}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {tr(
                      "Mengambil indikasi eksistensi SERP, risiko AI Overview & catatan kueri utama via backend (cache 6 jam).",
                      "Fetches SERP presence hints, AI Overview risk, and main query notes via backend (6-hour cache)."
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleTriggerGrounding(false)}
                    disabled={groundingLoadingDomain !== null}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded transition-colors whitespace-nowrap"
                  >
                    {isGroundingRunning ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                    {isGroundingRunning
                      ? tr("Memeriksa...", "Checking...")
                      : tr("Cek Cepat (Grounding)", "Quick Check (Grounding)")}
                  </button>
                  {grounding && (
                    <button
                      type="button"
                      onClick={() => handleTriggerGrounding(true)}
                      disabled={groundingLoadingDomain !== null}
                      title={tr(
                        "Paksa pindai ulang melewati cache server",
                        "Force re-scan bypassing server cache"
                      )}
                      className="p-1.5 text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {grounding && (
                <div className="pt-2 border-t border-slate-200 space-y-1.5 text-[11px]">
                  {grounding.error ? (
                    <p className="text-red-700 font-medium">
                      {tr("Fallback Fail-Soft:", "Fail-Soft Fallback:")}{" "}
                      {grounding.error}.{" "}
                      {tr(
                        "Silakan lanjutkan via pintasan 1-Klik di bawah.",
                        "Please proceed using the 1-Click shortcuts below."
                      )}
                    </p>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-slate-800">
                        <span>
                          {tr("Label:", "Tag:")}{" "}
                          <strong className="text-amber-700">
                            {tr("ESTIMASI (Bukan Eksak)", "ESTIMATE (Non-Exact)")}
                          </strong>
                        </span>
                        <span>
                          {tr("Kehadiran SERP:", "SERP Presence:")}{" "}
                          <strong>{grounding.domainPresenceIndication}</strong>
                        </span>
                        <span>
                          {tr("Risiko AIO:", "AIO Risk:")}{" "}
                          <strong>{grounding.aiOverviewRisk}</strong>
                        </span>
                        {grounding.fromCache && (
                          <span className="text-slate-500">
                            · {tr("Dari Cache", "Cached")}
                          </span>
                        )}
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        {grounding.summary}
                      </p>
                      <p className="text-slate-600">
                        <strong>
                          {tr("Catatan Kueri Utama:", "Main Query Notes:")}
                        </strong>{" "}
                        {grounding.mainQueryNotes} ({grounding.estimatedIndexedHint})
                      </p>
                      {grounding.sources.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          {grounding.sources.slice(0, 4).map((src, i) => (
                            <a
                              key={i}
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 text-emerald-700 hover:underline max-w-[240px] truncate"
                            >
                              {src.title || src.url}
                              <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TIER 2: 1-Click Google Verification Shortcuts */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-2">
            <p className="text-xs font-medium text-slate-700">
              {tr(
                "Tier 2 — Semi-Otomatis 1-Klik Cek Google Langsung:",
                "Tier 2 — Semi-Automatic 1-Click Direct Google Check:"
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={googleUrls.siteQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded transition-colors"
              >
                <span className="font-mono">site:{item.domain}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={googleUrls.brandedQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded transition-colors"
              >
                <span className="font-mono">&ldquo;{item.domain}&rdquo;</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={googleUrls.mainKeywordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded transition-colors"
              >
                <span>
                  {tr("Keyword:", "Keyword:")} {mainKeyword || item.domain}
                </span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr("Jumlah URL Terindeks", "Indexed URLs Count")} (
                <code className="font-mono">site:</code>)
              </label>
              <input
                type="number"
                min={0}
                value={indexedStr}
                onChange={(e) => setIndexedStr(e.target.value)}
                placeholder={tr("Misal: 0, 12, atau 45", "e.g., 0, 12, or 45")}
                className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr(
                  "Posisi Branded Query (1–100)",
                  "Branded Query Position (1–100)"
                )}
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={brandedPosStr}
                onChange={(e) => setBrandedPosStr(e.target.value)}
                placeholder={tr(
                  "Kosongkan jika belum masuk",
                  "Leave blank if not ranking"
                )}
                className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr("Keyword Utama yang Diuji", "Primary Target Keyword")}
              </label>
              <input
                type="text"
                value={mainKeyword}
                onChange={(e) => setMainKeyword(e.target.value)}
                placeholder={tr(
                  "Misal: kalkulator kpr online",
                  "e.g., online mortgage calculator"
                )}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr(
                  "Muncul AI Overview di Keyword Utama?",
                  "AI Overview Present on Main Keyword?"
                )}
              </label>
              <select
                value={hasAiOverview}
                onChange={(e) =>
                  setHasAiOverview(
                    e.target.value as SerpHealthInput["hasAiOverview"]
                  )
                }
                className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              >
                <option value="unknown">
                  {tr("Belum Diamati", "Not Observed Yet")}
                </option>
                <option value="yes">
                  {tr("Ya — Ada AI Overview di Atas", "Yes — AI Overview on Top")}
                </option>
                <option value="no">
                  {tr(
                    "Tidak — SERP Organik/Tool Langsung",
                    "No — Direct Organic/Tool SERP"
                  )}
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              {tr(
                "Catatan Posisi Momentum (Hal 2–3 / Posisi 11–25)",
                "Momentum Position Notes (Page 2–3 / Rank 11–25)"
              )}
            </label>
            <textarea
              rows={2}
              value={momentumNotes}
              onChange={(e) => setMomentumNotes(e.target.value)}
              placeholder={tr(
                "Misal: /kalkulator-bmi di posisi 14, /simulasi-kpr di posisi 19 (butuh tambah spoke & FAQ)",
                "e.g., /bmi-calculator at rank 14, /loan-simulator at rank 19 (needs spokes & FAQ)"
              )}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
            />
          </div>

          {/* TIER 3: Optional Verified GSC Metrics */}
          <div className="border border-slate-200 rounded-md p-3 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-800">
                <Database className="w-3.5 h-3.5 text-slate-600" />
                {tr(
                  "Tier 3 — Slot Metrik GSC Akurat (Opsional)",
                  "Tier 3 — Verified GSC Metrics Slot (Optional)"
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowGscFields((prev) => !prev)}
                className="text-xs font-medium text-emerald-700 hover:underline"
              >
                {showGscFields
                  ? tr("Sembunyikan Slot GSC", "Hide GSC Fields")
                  : tr("Isi / Ubah Metrik GSC", "Enter / Edit GSC Metrics")}
              </button>
            </div>

            {showGscFields && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-slate-600 mb-1">
                    {tr("Terindeks (GSC Pages)", "Indexed (GSC Pages)")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={gscIndexedStr}
                    onChange={(e) => setGscIndexedStr(e.target.value)}
                    placeholder={tr("Misal: 18", "e.g., 18")}
                    className="w-full px-2.5 py-1.5 font-mono bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">
                    {tr("Submitted Sitemap (GSC)", "Submitted Sitemap (GSC)")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={gscSubmittedStr}
                    onChange={(e) => setGscSubmittedStr(e.target.value)}
                    placeholder={tr("Misal: 24", "e.g., 24")}
                    className="w-full px-2.5 py-1.5 font-mono bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">
                    {tr("Rata-rata Posisi GSC", "GSC Avg. Position")}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={1}
                    value={gscAvgPosStr}
                    onChange={(e) => setGscAvgPosStr(e.target.value)}
                    placeholder={tr("Misal: 14.2", "e.g., 14.2")}
                    className="w-full px-2.5 py-1.5 font-mono bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">
                    {tr("Klik (28 Hari)", "Clicks (28 Days)")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={gscClicksStr}
                    onChange={(e) => setGscClicksStr(e.target.value)}
                    placeholder={tr("Misal: 142", "e.g., 142")}
                    className="w-full px-2.5 py-1.5 font-mono bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">
                    {tr("Tayangan (28 Hari)", "Impressions (28 Days)")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={gscImprStr}
                    onChange={(e) => setGscImprStr(e.target.value)}
                    placeholder={tr("Misal: 3890", "e.g., 3890")}
                    className="w-full px-2.5 py-1.5 font-mono bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">
                    {tr("Top Query GSC", "GSC Top Query")}
                  </label>
                  <input
                    type="text"
                    value={gscTopQuery}
                    onChange={(e) => setGscTopQuery(e.target.value)}
                    placeholder={tr(
                      "Kueri pemicu klik",
                      "Primary click query"
                    )}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr("Tanggal Cek SERP Terakhir", "Last SERP Check Date")}
              </label>
              <input
                type="date"
                value={lastSerpCheckAt}
                onChange={(e) => setLastSerpCheckAt(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr(
                  "Checkpoint Progres (Level 0–5)",
                  "Progress Checkpoint (Level 0–5)"
                )}
              </label>
              <select
                value={manualOverride}
                onChange={(e) => setManualOverride(e.target.value)}
                className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              >
                <option value="auto">
                  {tr(
                    "Otomatis (Hitung dari Footprint + SERP)",
                    "Automatic (Compute from Footprint + SERP)"
                  )}
                </option>
                {([0, 1, 2, 3, 4, 5] as ProgressCheckpointLevel[]).map(
                  (lvl) => (
                    <option key={lvl} value={String(lvl)}>
                      Manual:{" "}
                      {isEn
                        ? CHECKPOINT_EN_TITLES[lvl]
                        : CHECKPOINT_META[lvl].title}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              {tr("Batal", "Cancel")}
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-md transition-colors whitespace-nowrap"
            >
              {tr(
                "Simpan Hasil SERP & Checkpoint",
                "Save SERP & Checkpoint"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
