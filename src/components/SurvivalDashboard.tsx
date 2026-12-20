import React, { useCallback, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Trash2,
  ArrowUpRight,
  Download,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import type { ArticleStatus, BlogArticle, SurvivalConfig } from "../types/blogger";
import { localizeStarterArticle, NICHE_RPM_PRESETS } from "../data/presets";
import { detectAiSummaryRiskHeuristic } from "../utils/aiRiskHeuristic";
import { useUiLanguage } from "../i18n/UiLanguageContext";
import { AiPromptBridgeBox } from "./AiPromptBridgeBox";
import {
  displayInputToIdr,
  formatLocaleNumber,
  formatMoney,
  formatRpm,
  idrToDisplayInput,
  idrToUsd,
} from "../utils/currency";

interface SurvivalDashboardProps {
  articles: BlogArticle[];
  config: SurvivalConfig;
  onUpdateConfig: (next: SurvivalConfig) => void;
  onAddArticle: (article: BlogArticle) => void;
  onDeleteArticle: (id: string) => void;
  onResetSampleData: () => void;
  onOpenRescue: (article: BlogArticle) => void;
  onCheckAiRisk: (article: BlogArticle) => void;
  onGoToBrief: (topic: string, niche: string) => void;
}

export const SurvivalDashboard: React.FC<SurvivalDashboardProps> = ({
  articles,
  config,
  onUpdateConfig,
  onAddArticle,
  onDeleteArticle,
  onResetSampleData,
  onOpenRescue,
  onCheckAiRisk,
  onGoToBrief,
}) => {
  const { isEn, tr } = useUiLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ArticleStatus>("all");
  const [showAddForm, setShowAddForm] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newNiche, setNewNiche] = useState(() =>
    tr("Teknologi & AI", "Tech & AI")
  );
  const [newLanguage, setNewLanguage] = useState<"id" | "en">(
    isEn ? "en" : "id"
  );
  const [newViews, setNewViews] = useState("10");
  const [newRpm, setNewRpm] = useState("15000");

  const displayArticles = useMemo(
    () => articles.map((a) => localizeStarterArticle(a, isEn)),
    [articles, isEn]
  );

  const statusMetaMap: Record<ArticleStatus, { text: string; className: string }> = {
    zombie: {
      text: tr("Kritis (<50 PV)", "Critical (<50 PV)"),
      className: "text-red-700 font-medium",
    },
    recovering: {
      text: tr("Pemulihan", "Recovering"),
      className: "text-amber-700 font-medium",
    },
    evergreen: {
      text: tr("Produktif", "Productive"),
      className: "text-emerald-700 font-medium",
    },
  };

  const portfolioStats = useMemo(() => {
    const totalViews = articles.reduce((sum, a) => sum + a.monthlyViews, 0);
    const estMonthlyRevenueIdr = articles.reduce(
      (sum, a) => sum + (a.monthlyViews / 1000) * a.currentRpmIdr,
      0
    );
    const zombieCount = articles.filter((a) => a.monthlyViews < 50).length;
    const weightedRpm =
      totalViews > 0
        ? (estMonthlyRevenueIdr / totalViews) * 1000
        : config.avgRpmIdr;
    return {
      totalViews,
      estMonthlyRevenueIdr,
      zombieCount,
      weightedRpm,
    };
  }, [articles, config.avgRpmIdr]);

  const survivalMath = useMemo(() => {
    const requiredMonthlyViews = Math.ceil(
      (config.targetMonthlyIncomeIdr / Math.max(config.avgRpmIdr, 1000)) * 1000
    );
    const articlesNeededAtCurrentViews = Math.ceil(
      requiredMonthlyViews / Math.max(config.avgViewsPerArticle, 1)
    );
    const targetViewsPerArticleRealistic = Math.ceil(
      requiredMonthlyViews / Math.max(config.activeArticlesCount, 1)
    );
    const bilingualRpm = 145000;
    const requiredViewsIfBilingual = Math.ceil(
      (config.targetMonthlyIncomeIdr / bilingualRpm) * 1000
    );
    const articlesNeededIfBilingual = Math.ceil(
      requiredViewsIfBilingual / Math.max(targetViewsPerArticleRealistic, 250)
    );

    const coveragePercent = Math.min(
      100,
      Math.round(
        (portfolioStats.estMonthlyRevenueIdr /
          Math.max(config.targetMonthlyIncomeIdr, 1)) *
          100
      )
    );

    return {
      requiredMonthlyViews,
      articlesNeededAtCurrentViews,
      targetViewsPerArticleRealistic,
      requiredViewsIfBilingual,
      articlesNeededIfBilingual,
      coveragePercent,
    };
  }, [config, portfolioStats.estMonthlyRevenueIdr]);

  const filteredArticles = useMemo(() => {
    return displayArticles.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.niche.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [displayArticles, searchQuery, statusFilter]);

  const handlePresetChange = (presetId: string) => {
    const found = NICHE_RPM_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    onUpdateConfig({
      ...config,
      selectedPreset: presetId,
      avgRpmIdr: found.avgRpmIdr,
    });
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const views = Math.max(0, Number(newViews) || 0);
    const rpm = Math.max(1000, Number(newRpm) || 12000);
    const status: ArticleStatus =
      views < 50 ? "zombie" : views < 500 ? "recovering" : "evergreen";

    onAddArticle({
      id: `art-${Date.now()}`,
      title: newTitle.trim(),
      url: newUrl.trim() || "",
      niche: newNiche.trim() || (isEn ? "General" : "Umum"),
      language: newLanguage,
      monthlyViews: views,
      currentRpmIdr: rpm,
      wordCount: 1000,
      publishedYear: 2026,
      status,
    });
    setNewTitle("");
    setNewUrl("");
    setNewViews("10");
    setShowAddForm(false);
  };

  const handleExportCsv = () => {
    const header = [
      isEn ? "Title" : "Judul",
      "URL",
      "Niche",
      isEn ? "Language" : "Bahasa",
      isEn ? "Monthly_Views" : "Pembaca_Per_Bulan",
      isEn ? "RPM_USD" : "RPM_IDR",
      isEn ? "Estimated_Revenue_USD" : "Estimasi_Pendapatan_IDR",
      "Status",
    ].join(",");
    const rows = displayArticles.map((a) => {
      const revIdr = (a.monthlyViews / 1000) * a.currentRpmIdr;
      const rpmVal = isEn
        ? idrToUsd(a.currentRpmIdr, config.usdToIdr).toFixed(2)
        : Math.round(a.currentRpmIdr);
      const revVal = isEn
        ? idrToUsd(revIdr, config.usdToIdr).toFixed(2)
        : Math.round(revIdr);
      return [
        `"${a.title.replace(/"/g, '""')}"`,
        `"${a.url}"`,
        `"${a.niche}"`,
        a.language,
        a.monthlyViews,
        rpmVal,
        revVal,
        a.status,
      ].join(",");
    });
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = isEn
      ? "content-advisors-adsense-portfolio.csv"
      : "portofolio-artikel-adsense.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const buildAiPrompt = useCallback(() => {
    const fmtMoney = (v: number) => formatMoney(v, isEn, config.usdToIdr);
    const fmtRpm = (v: number) => formatRpm(v, isEn, config.usdToIdr);
    const fmtNum = (v: number) => formatLocaleNumber(v, isEn);

    const zombieTitles = displayArticles
      .filter((a) => a.monthlyViews < 50)
      .slice(0, 6)
      .map(
        (a) =>
          `- "${a.title}" (${a.niche}, ${a.monthlyViews} PV/${isEn ? "mo" : "bln"}, RPM ${fmtRpm(a.currentRpmIdr)})`
      )
      .join("\n");

    if (isEn) {
      return `Act as an SEO Traffic Consultant, AdSense Analyst, and Multi-Niche Content Strategist.

MY CURRENT BLOG PORTFOLIO DATA (CONTENT ADVISORS):
- Target monthly net AdSense income: ${fmtMoney(config.targetMonthlyIncomeIdr)}
- Current average Page RPM: ${fmtRpm(config.avgRpmIdr)} / 1,000 PV
- Monthly pageviews mathematically required for target: ${fmtNum(survivalMath.requiredMonthlyViews)} PV/month
- Total articles in portfolio: ${articles.length} articles (${portfolioStats.zombieCount} critical articles < 50 PV/month)
- Current estimated portfolio revenue: ${fmtMoney(portfolioStats.estMonthlyRevenueIdr)} (${survivalMath.coveragePercent}% of target)
- Old low-view pattern (${config.avgViewsPerArticle} PV/article): would require ${fmtNum(survivalMath.articlesNeededAtCurrentViews)} articles (unrealistic)

SAMPLE CRITICAL / LOW-TRAFFIC ARTICLES:
${zombieTitles || "- No critical articles logged yet."}

YOUR TASKS:
1. Build a practical 90-day recovery roadmap (Weeks 1-4, Month 2, Month 3) focused on ${config.activeArticlesCount} strong pillar assets aiming toward ${fmtNum(survivalMath.targetViewsPerArticleRealistic)} PV/article.
2. For each critical article listed above, recommend one concrete action: MERGE, REWRITE for anti-AI-summary value, or PRUNE (delete/noindex).
3. Suggest 3 pivot ideas toward higher-RPM niches or bilingual/micro-tool formats to cut required monthly views down toward ${fmtNum(survivalMath.requiredViewsIfBilingual)} PV/month.`;
    }

    return `Bertindaklah sebagai Konsultan Traffic SEO, Analis AdSense, dan Strategist Konten Multi-Niche.

KONDISI BLOG SAYA SAAT INI (CONTENT ADVISORS):
- Target pendapatan bersih AdSense per bulan: ${fmtMoney(config.targetMonthlyIncomeIdr)}
- Rata-rata RPM halaman saat ini: ${fmtRpm(config.avgRpmIdr)} / 1.000 PV
- Kebutuhan tayangan matematis untuk mencapai target: ${fmtNum(survivalMath.requiredMonthlyViews)} PV/bulan
- Total artikel di portofolio: ${articles.length} artikel (${portfolioStats.zombieCount} artikel kritis < 50 PV/bulan)
- Estimasi pendapatan portofolio saat ini: ${fmtMoney(portfolioStats.estMonthlyRevenueIdr)} (${survivalMath.coveragePercent}% dari target)
- Beban pola lama (${config.avgViewsPerArticle} PV/artikel): butuh ${fmtNum(survivalMath.articlesNeededAtCurrentViews)} artikel (tidak realistis)

SAMPEL ARTIKEL KRITIS / SEPI PEMBACA:
${zombieTitles || "- Belum ada artikel kritis yang dicatat."}

TUGAS ANDA:
1. Susunkan roadmap penyelamatan 90 hari (Minggu 1-4, Bulan 2, Bulan 3) agar fokus pada ${config.activeArticlesCount} artikel pilar berpotensi naik menuju ${fmtNum(survivalMath.targetViewsPerArticleRealistic)} PV/artikel.
2. Untuk masing-masing artikel kritis di atas, berikan rekomendasi konkret: apakah harus di-MERGE (gabung), REWRITE anti-AI-summary, atau PRUNE (hapus/noindex).
3. Berikan 3 ide pivot menuju topik/niche ber-RPM lebih tinggi atau versi bilingual agar kebutuhan traffic turun menuju ${fmtNum(survivalMath.requiredViewsIfBilingual)} PV/bulan.`;
  }, [articles.length, config, displayArticles, isEn, portfolioStats, survivalMath]);

  return (
    <div className="space-y-8 w-full">
      {/* Top 4 KPI Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">
            {tr("Target Pendapatan / Bulan", "Monthly Income Target")}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
            {formatMoney(config.targetMonthlyIncomeIdr, isEn, config.usdToIdr)}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            {tr("Butuh", "Needs")}{" "}
            {formatLocaleNumber(survivalMath.requiredMonthlyViews, isEn)}{" "}
            {tr("tayangan/bln pada RPM", "views/mo at RPM")}{" "}
            {formatRpm(config.avgRpmIdr, isEn, config.usdToIdr)}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">
            {tr("Estimasi Pendapatan Portofolio", "Estimated Portfolio Revenue")}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
            {formatMoney(
              portfolioStats.estMonthlyRevenueIdr,
              isEn,
              config.usdToIdr
            )}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            {tr("Tercapai", "Reached")} {survivalMath.coveragePercent}%{" "}
            {tr("dari target", "of target")} <span aria-hidden="true">·</span>{" "}
            {formatLocaleNumber(portfolioStats.totalViews, isEn)} PV/
            {tr("bln", "mo")}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">
            {tr("Beban Artikel 10 Pembaca/Bln", "10-View/Mo Article Burden")}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-red-700 font-mono tabular-nums">
            {formatLocaleNumber(
              survivalMath.articlesNeededAtCurrentViews,
              isEn
            )}{" "}
            {tr("artikel", "articles")}
          </p>
          <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
            {tr("Dibutuhkan jika rata-rata hanya", "Required if avg stays")}{" "}
            {config.avgViewsPerArticle} PV/{tr("artikel", "article")}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <p className="text-xs font-medium text-slate-500">
            {tr("Artikel Kritis di Portofolio", "Critical Portfolio Articles")}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
            {portfolioStats.zombieCount} / {articles.length}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            {tr(
              "Berada di bawah 50 pembaca per bulan",
              "Below 50 monthly pageviews"
            )}
          </p>
        </div>
      </section>

      {/* Content Advisors Calculator + Real Diagnosis */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  {tr(
                    "Content Advisors: Kalkulator Realitas AdSense & Pemulihan",
                    "Content Advisors: AdSense Reality & Recovery Calculator"
                  )}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {tr(
                    "Hitung kebutuhan traffic nyata dan dampak menaikkan kualitas per artikel",
                    "Calculate real traffic requirements and the impact of raising per-article quality"
                  )}
                </p>
              </div>
              {!isEn && (
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  1 USD = {formatMoney(config.usdToIdr, false)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {tr(
                    "Target Penghasilan Bersih / Bulan (Rp)",
                    "Monthly Net Income Target ($)"
                  )}
                </label>
                <input
                  type="number"
                  min={isEn ? 10 : 500000}
                  step={isEn ? 10 : 500000}
                  value={idrToDisplayInput(
                    config.targetMonthlyIncomeIdr,
                    isEn,
                    config.usdToIdr,
                    0
                  )}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      targetMonthlyIncomeIdr: displayInputToIdr(
                        Math.max(isEn ? 10 : 100000, Number(e.target.value) || 0),
                        isEn,
                        config.usdToIdr
                      ),
                    })
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {tr(
                    "Preset Niche & Pasar Pembaca",
                    "Niche & Reader Market Preset"
                  )}
                </label>
                <select
                  value={config.selectedPreset}
                  onChange={(e) => handlePresetChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                >
                  {NICHE_RPM_PRESETS.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {isEn && preset.labelEn ? preset.labelEn : preset.label} (
                      {formatRpm(preset.avgRpmIdr, isEn, config.usdToIdr)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {tr(
                    "Rata-rata RPM Halaman Saat Ini (Rp / 1.000 PV)",
                    "Current Average Page RPM ($ / 1,000 PV)"
                  )}
                </label>
                <input
                  type="number"
                  min={isEn ? 0.1 : 1000}
                  step={isEn ? 0.1 : 1000}
                  value={idrToDisplayInput(
                    config.avgRpmIdr,
                    isEn,
                    config.usdToIdr,
                    2
                  )}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...config,
                      avgRpmIdr: displayInputToIdr(
                        Math.max(
                          isEn ? 0.1 : 1000,
                          Number(e.target.value) || (isEn ? 0.1 : 1000)
                        ),
                        isEn,
                        config.usdToIdr
                      ),
                    })
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    {tr("Rata-rata PV/Artikel", "Avg PV / Article")}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={config.avgViewsPerArticle}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        avgViewsPerArticle: Math.max(
                          1,
                          Number(e.target.value) || 1
                        ),
                      })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    {tr("Artikel Produktif", "Active Pillars")}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={config.activeArticlesCount}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...config,
                        activeArticlesCount: Math.max(
                          1,
                          Number(e.target.value) || 1
                        ),
                      })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
              <span>
                {tr(
                  "Progres Pendapatan Portofolio vs Target Bulanan",
                  "Portfolio Revenue Progress vs Monthly Target"
                )}
              </span>
              <span className="font-mono font-semibold tabular-nums text-slate-900">
                {survivalMath.coveragePercent}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-200"
                style={{ width: `${Math.max(2, survivalMath.coveragePercent)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Comparison Scenarios Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {tr(
                "3 Jalur Matematis Pertumbuhan Konten",
                "3 Mathematical Content Growth Paths"
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-5">
              {tr(
                "Mengapa mengejar kuantitas artikel 10 PV/bulan pasti gagal di era AI",
                "Why chasing 10 PV/month commodity volume fails in the AI search era"
              )}
            </p>

            <div className="divide-y divide-slate-100">
              <div className="py-3.5 first:pt-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-red-700">
                    {tr(
                      "1. Pola Lama (Volume 10 PV/artikel)",
                      "1. Old Pattern (10 PV/article Volume)"
                    )}
                  </span>
                  <span className="text-sm font-mono font-semibold tabular-nums text-slate-900">
                    {formatLocaleNumber(
                      survivalMath.articlesNeededAtCurrentViews,
                      isEn
                    )}{" "}
                    {tr("artikel", "articles")}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {tr(
                    `Artikel definisi umum mudah dirangkum AI Overview sehingga mustahil mengejar ${formatLocaleNumber(survivalMath.requiredMonthlyViews, false)} tayangan hanya dengan menulis lebih banyak.`,
                    `Generic definition posts get absorbed by AI Overviews, making it unrealistic to hit ${formatLocaleNumber(survivalMath.requiredMonthlyViews, true)} monthly views via volume alone.`
                  )}
                </p>
              </div>

              <div className="py-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-amber-700">
                    {tr(
                      `2. Penyelamatan Pilar (${config.activeArticlesCount} artikel fokus)`,
                      `2. Pillar Recovery (${config.activeArticlesCount} focused assets)`
                    )}
                  </span>
                  <span className="text-sm font-mono font-semibold tabular-nums text-slate-900">
                    {formatLocaleNumber(
                      survivalMath.targetViewsPerArticleRealistic,
                      isEn
                    )}{" "}
                    PV/{tr("artikel", "article")}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {tr(
                    `Gabungkan & perbarui ${config.activeArticlesCount} artikel terkuat dengan data unik, tabel komparasi, dan judul anti-zero-click.`,
                    `Consolidate and upgrade your ${config.activeArticlesCount} strongest articles with original data, comparison tables, and anti-zero-click headlines.`
                  )}
                </p>
              </div>

              <div className="py-3.5 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-emerald-700">
                    {tr(
                      "3. Pivot Bilingual + Micro-Tools (RPM Global)",
                      "3. Bilingual + Micro-Tools Pivot (Global RPM)"
                    )}
                  </span>
                  <span className="text-sm font-mono font-semibold tabular-nums text-slate-900">
                    {formatLocaleNumber(
                      survivalMath.articlesNeededIfBilingual,
                      isEn
                    )}{" "}
                    {tr("artikel", "articles")}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {tr(
                    `Dengan RPM Global (~Rp 145.000/1.000 PV) dan kalkulator interaktif, target ${formatMoney(config.targetMonthlyIncomeIdr, false, config.usdToIdr)} tercapai cukup dengan ${formatLocaleNumber(survivalMath.requiredViewsIfBilingual, false)} tayangan/bulan.`,
                    `With Global RPM (~${formatRpm(145000, true, config.usdToIdr)}/1,000 PV) and interactive calculators, hitting ${formatMoney(config.targetMonthlyIncomeIdr, true, config.usdToIdr)} takes only ${formatLocaleNumber(survivalMath.requiredViewsIfBilingual, true)} monthly views.`
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {tr(
                "Siap ubah artikel sepi jadi aset?",
                "Ready to turn stale posts into assets?"
              )}
            </span>
            <button
              type="button"
              onClick={() =>
                onGoToBrief(
                  tr(
                    "Kalkulator & Panduan Perbandingan Tools Niche",
                    "Interactive Niche Calculator & Comparison Guide"
                  ),
                  tr("Teknologi & AI", "Tech & AI")
                )
              }
              className="px-3.5 py-2 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {tr("Buat Brief Pilar Baru", "Draft New Pillar Brief")}
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio Table */}
      <section className="bg-white border border-slate-200 rounded-lg">
        <div className="p-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {tr(
                "Inventaris Artikel & Radar Traffic Pembaca",
                "Article Inventory & Reader Traffic Radar"
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {tr(
                'Klik "Bedah Traffic" pada artikel sepi pembaca untuk audit AI Overview & rencana pemulihan',
                'Click "Traffic Rescue" on low-traffic articles for AI Overview audit & recovery plan'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr("Cari judul atau niche...", "Search title or niche...")}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md w-48 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
              {(
                [
                  { id: "all", label: tr("Semua", "All") },
                  { id: "zombie", label: tr("Kritis", "Critical") },
                  { id: "recovering", label: tr("Pemulihan", "Recovering") },
                  { id: "evergreen", label: tr("Produktif", "Productive") },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    statusFilter === tab.id
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              {tr("Ekspor CSV", "Export CSV")}
            </button>

            <button
              type="button"
              onClick={onResetSampleData}
              title={tr("Kembalikan data contoh", "Restore sample dataset")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {tr("Reset Contoh", "Reset Samples")}
            </button>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-emerald-600 rounded-md hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              {tr("Tambah Artikel", "Add Article")}
            </button>
          </div>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleCreateArticle}
            className="p-5 bg-slate-50 border-b border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
          >
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr("Judul Artikel", "Article Title")}
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={tr(
                  "Misal: Cara Mengatasi Error Nginx 502 di VPS",
                  "e.g., How to Fix Nginx 502 Bad Gateway on VPS"
                )}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr("URL Artikel (Opsional)", "Article URL (Optional)")}
              </label>
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://yourblog.com/..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Niche
              </label>
              <input
                type="text"
                value={newNiche}
                onChange={(e) => setNewNiche(e.target.value)}
                placeholder={tr("Teknologi & AI", "Tech & AI")}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div className="md:col-span-1">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr("Bahasa", "Lang")}
              </label>
              <select
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value as "id" | "en")}
                className="w-full px-2 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="id">ID</option>
                <option value="en">EN</option>
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {tr("PV/Bln", "PV/Mo")}
              </label>
              <input
                type="number"
                min={0}
                value={newViews}
                onChange={(e) => setNewViews(e.target.value)}
                className="w-full px-2.5 py-2 text-xs font-mono tabular-nums bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div className="md:col-span-1 flex gap-2">
              <button
                type="submit"
                className="w-full px-3 py-2 text-xs font-medium text-white bg-emerald-600 rounded-md hover:bg-emerald-700 transition-colors whitespace-nowrap"
              >
                {tr("Simpan", "Save")}
              </button>
            </div>
          </form>
        )}

        {filteredArticles.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-slate-800">
              {tr(
                "Belum ada artikel yang cocok dengan filter ini.",
                "No articles match this filter yet."
              )}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {tr(
                "Tambahkan artikel blog Anda yang sepi pembaca untuk mulai menganalisis potensi penyelamatannya.",
                "Add a low-traffic blog post to analyze its recovery potential."
              )}
            </p>
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-emerald-600 rounded-md hover:bg-emerald-700 transition-colors"
            >
              {tr("Catat Artikel Pertama", "Log First Article")}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-5">{tr("Artikel & Niche", "Article & Niche")}</th>
                  <th className="py-3 px-4">{tr("Status Traffic", "Traffic Status")}</th>
                  <th className="py-3 px-4 text-right">{tr("Pembaca/Bln", "Views/Mo")}</th>
                  <th className="py-3 px-4 text-right">{tr("RPM Estimasi", "Est. RPM")}</th>
                  <th className="py-3 px-4 text-right">{tr("Hasil/Bln", "Rev/Mo")}</th>
                  <th className="py-3 px-5 text-right">{tr("Aksi", "Actions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredArticles.map((article) => {
                  const statusMeta = statusMetaMap[article.status];
                  const monthlyRev =
                    (article.monthlyViews / 1000) * article.currentRpmIdr;
                  const aiRisk = detectAiSummaryRiskHeuristic(article.title, isEn);
                  return (
                    <tr
                      key={article.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3 px-5 max-w-md">
                        <div className="font-medium text-slate-900 truncate">
                          {article.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5 truncate">
                          <span>{article.niche}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {article.language === "en"
                              ? "Global EN"
                              : tr("Indonesia", "Indonesian")}
                          </span>
                          {aiRisk.level === "Tinggi" && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-red-700 font-medium">
                                {tr(
                                  "Peringatan AI: Risiko Tergantikan",
                                  "AI Alert: Replacement Risk"
                                )}
                              </span>
                            </>
                          )}
                          {article.savedAudit && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-emerald-700 font-medium">
                                {tr("Sudah diaudit", "Audited")}
                              </span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs whitespace-nowrap">
                        <span className={statusMeta.className}>
                          {statusMeta.text}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                        {formatLocaleNumber(article.monthlyViews, isEn)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600 whitespace-nowrap">
                        {formatRpm(article.currentRpmIdr, isEn, config.usdToIdr)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900 font-medium whitespace-nowrap">
                        {formatMoney(monthlyRev, isEn, config.usdToIdr)}
                      </td>
                      <td className="py-3 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onCheckAiRisk(article)}
                            title={tr(
                              "Cek apakah artikel tergantikan ringkasan AI Search",
                              "Check if article is vulnerable to AI Search summary"
                            )}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors"
                          >
                            <ShieldAlert className="w-3.5 h-3.5" />
                            {tr("Cek AI", "AI Check")}
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenRescue(article)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded transition-colors"
                          >
                            {tr("Bedah Traffic", "Traffic Rescue")}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteArticle(article.id)}
                            aria-label={`${tr("Hapus", "Delete")} ${article.title}`}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <AiPromptBridgeBox
        toolLabel={tr(
          "Content Advisors & Strategi AdSense",
          "Content Advisors & AdSense Strategy"
        )}
        buildPrompt={buildAiPrompt}
      />
    </div>
  );
};
