import React, { useCallback, useMemo, useState } from "react";
import {
  Search,
  Calculator,
  ArrowUpRight,
  RotateCcw,
  BookMarked,
} from "lucide-react";
import {
  GLOSSARY_ENTRIES,
  localizeGlossaryEntry,
  type GlossaryCategory,
  type GlossaryEntry,
} from "../data/glossaryTerms";
import { AiPromptBridgeBox } from "./AiPromptBridgeBox";
import { useUiLanguage } from "../i18n/UiLanguageContext";
import {
  displayInputToIdr,
  formatLocaleNumber,
  formatMoneyPrecise,
  idrToDisplayInput,
} from "../utils/currency";

interface GlossaryPageProps {
  onNavigateModule: (
    module:
      | "dashboard"
      | "aiguard"
      | "rescue"
      | "gtrends"
      | "trends"
      | "adsense"
      | "brief"
      | "links"
  ) => void;
}

export const GlossaryPage: React.FC<GlossaryPageProps> = ({
  onNavigateModule,
}) => {
  const { isEn, tr } = useUiLanguage();

  // Interactive CPM/RPM/CPC Simulator state (stored internally in IDR)
  const [simPageviews, setSimPageviews] = useState<number>(250);
  const [simAdSlotsPerPage, setSimAdSlotsPerPage] = useState<number>(3);
  const [simImpressionCpmIdr, setSimImpressionCpmIdr] = useState<number>(() =>
    isEn ? 64000 : 4500
  );
  const [simClicks, setSimClicks] = useState<number>(2);
  const [simCpcIdr, setSimCpcIdr] = useState<number>(() =>
    isEn ? 8000 : 1800
  );

  // Dictionary Filter & Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | GlossaryCategory>(
    "all"
  );
  const [onlyMisconceptions, setOnlyMisconceptions] = useState(false);

  const categoryLabels = useMemo<Record<"all" | GlossaryCategory, string>>(
    () => ({
      all: tr("Semua Topik", "All Topics"),
      adsense: tr("AdSense & Monetisasi", "AdSense & Monetization"),
      traffic: tr("Traffic, Analitik & SEO", "Traffic, Analytics & SEO"),
      content: tr("Konten & Era AI Search", "Content & AI Search Era"),
    }),
    [tr]
  );

  const localizedEntries = useMemo(
    () => GLOSSARY_ENTRIES.map((e) => localizeGlossaryEntry(e, isEn)),
    [isEn]
  );

  const simMath = useMemo(() => {
    const safeViews = Math.max(1, simPageviews);
    const totalAdImpressions = safeViews * Math.max(1, simAdSlotsPerPage);
    const revenueFromImpressions =
      (totalAdImpressions / 1000) * Math.max(0, simImpressionCpmIdr);
    const revenueFromClicks =
      Math.max(0, simClicks) * Math.max(0, simCpcIdr);
    const totalEarnings = revenueFromImpressions + revenueFromClicks;
    const calculatedPageRpm = (totalEarnings / safeViews) * 1000;
    const calculatedImpressionRpm =
      (totalEarnings / Math.max(1, totalAdImpressions)) * 1000;
    const calculatedCtr = (Math.max(0, simClicks) / safeViews) * 100;

    return {
      safeViews,
      totalAdImpressions,
      revenueFromImpressions,
      revenueFromClicks,
      totalEarnings,
      calculatedPageRpm,
      calculatedImpressionRpm,
      calculatedCtr,
    };
  }, [
    simAdSlotsPerPage,
    simClicks,
    simCpcIdr,
    simImpressionCpmIdr,
    simPageviews,
  ]);

  const applyPreset = (
    views: number,
    slots: number,
    ecpm: number,
    clicks: number,
    cpc: number
  ) => {
    setSimPageviews(views);
    setSimAdSlotsPerPage(slots);
    setSimImpressionCpmIdr(ecpm);
    setSimClicks(clicks);
    setSimCpcIdr(cpc);
  };

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedEntries.filter((entry) => {
      const matchCategory =
        categoryFilter === "all" || entry.category === categoryFilter;
      const matchMyth = !onlyMisconceptions || entry.isMisconceptionProne;
      const matchSearch =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.fullName.toLowerCase().includes(q) ||
        entry.simpleDefinition.toLowerCase().includes(q) ||
        entry.commonMyth.toLowerCase().includes(q) ||
        entry.realityFact.toLowerCase().includes(q);
      return matchCategory && matchMyth && matchSearch;
    });
  }, [categoryFilter, localizedEntries, onlyMisconceptions, searchQuery]);

  const categoryCounts = useMemo(() => {
    return {
      all: localizedEntries.length,
      adsense: localizedEntries.filter((e) => e.category === "adsense").length,
      traffic: localizedEntries.filter((e) => e.category === "traffic").length,
      content: localizedEntries.filter((e) => e.category === "content").length,
    };
  }, [localizedEntries]);

  const buildAiPrompt = useCallback(() => {
    const visibleTerms = filteredEntries
      .slice(0, 8)
      .map((e) => `- ${e.term} (${e.fullName})`)
      .join("\n");

    return isEn
      ? `Act as a Practical Publisher Mentor, Google AdSense Analyst, and SEO Strategist explaining complex terms in clear, honest plain English.

MY CURRENT CONTEXT IN THE GLOSSARY:
- Category Filter: ${categoryLabels[categoryFilter]}
- Current Search Query: "${searchQuery.trim() || "(general — all terms & myths)"}"
- Misconceptions Only: ${onlyMisconceptions ? "Yes" : "All entries"}

MY LIVE SIMULATOR NUMBERS:
- Pageviews: ${simMath.safeViews} views
- Visible Ad Slots/Page: ${simAdSlotsPerPage} units (${simMath.totalAdImpressions} ad impressions)
- Ad Clicks: ${simClicks} clicks | CPC: ${formatMoneyPrecise(simCpcIdr, true)} | eCPM: ${formatMoneyPrecise(simImpressionCpmIdr, true)}
- Credited Earnings: ${formatMoneyPrecise(simMath.totalEarnings, true)} | Page RPM: ${formatMoneyPrecise(simMath.calculatedPageRpm, true)}

RELATED TERMS IN VIEW:
${visibleTerms || "- CPM, RPM, CPC, Active View, CTR, AI Overview"}

YOUR TASK:
1. Explain in simple analogies the term or question I am exploring (${searchQuery.trim() || "CPM vs RPM vs CPC, earnings below 1,000 views, and impression-only payouts"}).
2. Highlight the top beginner misconception here that costs publishers revenue or triggers ad limits.
3. Give 3 practical actions today to apply this on my blog.`
      : `Bertindaklah sebagai Mentor Blogging Pemula, Analis Google AdSense, dan Pakar SEO Praktis yang menjelaskan konsep rumit dengan bahasa sehari-hari yang jujur dan mudah dicerna.

KONTEKS YANG SEDANG SAYA PELAJARI DI KAMUS ISTILAH:
- Filter Kategori: ${categoryLabels[categoryFilter]}
- Kata Kunci Pencarian Saat Ini: "${searchQuery.trim() || "(umum — semua istilah & miskonsepsi)"}"
- Fokus Miskonsepsi Aktif: ${onlyMisconceptions ? "Ya (Hanya istilah rawan salah paham)" : "Semua istilah"}

ANGKA SIMULASI PRIBADI SAYA SAAT INI:
- Tayangan Halaman (Pageviews): ${simMath.safeViews} views
- Slot Iklan Terlihat per Halaman: ${simAdSlotsPerPage} unit (${simMath.totalAdImpressions} impresi iklan)
- Klik Iklan: ${simClicks} klik | CPC: ${formatMoneyPrecise(simCpcIdr, false)} | eCPM Impresi: ${formatMoneyPrecise(simImpressionCpmIdr, false)}
- Taksiran Masuk Saldo: ${formatMoneyPrecise(simMath.totalEarnings, false)} | Page RPM Tercatat: ${formatMoneyPrecise(simMath.calculatedPageRpm, false)}

DAFTAR ISTILAH TERKAIT YANG SEDANG SAYA BACA:
${visibleTerms || "- CPM, RPM, CPC, Active View, CTR, dan AI Overview"}

TUGAS ANDA:
1. Jelaskan ulang dengan analogi sederhana istilah atau pertanyaan yang sedang saya cari (${searchQuery.trim() || "perbedaan CPM, RPM, CPC, dan pembayaran 1.000 views tanpa klik"}).
2. Sebutkan miskonsepsi pemula paling fatal terkait istilah tersebut yang sering membuat blogger gagal mendapat bayaran atau terkena pembatasan iklan.
3. Berikan 3 langkah praktis hari ini untuk menerapkannya di blog saya agar pendapatan dan traffic pelan-pelan membaik.`;
  }, [
    categoryFilter,
    categoryLabels,
    filteredEntries,
    isEn,
    onlyMisconceptions,
    searchQuery,
    simAdSlotsPerPage,
    simClicks,
    simCpcIdr,
    simImpressionCpmIdr,
    simMath,
  ]);

  const renderEntryCard = (entry: GlossaryEntry) => (
    <article
      key={entry.id}
      className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
            <span className="font-medium text-slate-700">
              {categoryLabels[entry.category]}
            </span>
            {entry.isMisconceptionProne && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-amber-700">
                  {tr("Rawan Miskonsepsi Pemula", "Common Myth Trap")}
                </span>
              </>
            )}
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mt-1">
            {entry.term}
          </h3>
          <p className="text-xs text-slate-500">{entry.fullName}</p>
        </div>

        {entry.relatedModule && (
          <button
            type="button"
            onClick={() => onNavigateModule(entry.relatedModule!.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded transition-colors whitespace-nowrap shrink-0"
          >
            <span>{entry.relatedModule.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <p className="text-sm text-slate-800 leading-relaxed">
        {entry.simpleDefinition}
      </p>

      {entry.formulaOrMetric && (
        <div className="bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2.5 text-xs font-mono tabular-nums text-slate-800">
          {entry.formulaOrMetric}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        <div className="bg-red-50/60 border border-red-200 rounded-md p-4 space-y-1">
          <span className="block text-xs font-semibold text-red-800">
            {tr("Miskonsepsi / Jebakan Umum", "Common Myth / Trap")}
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            {entry.commonMyth}
          </p>
        </div>

        <div className="bg-emerald-50/60 border border-emerald-200 rounded-md p-4 space-y-1">
          <span className="block text-xs font-semibold text-emerald-800">
            {tr("Fakta Sebenarnya di Lapangan", "Reality in Practice")}
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            {entry.realityFact}
          </p>
        </div>
      </div>

      <p className="text-xs text-slate-600 pt-1">
        <span className="font-semibold text-slate-900">
          {tr("Contoh Nyata:", "Real Example:")}
        </span>{" "}
        {entry.practicalExample}
      </p>
    </article>
  );

  return (
    <div className="space-y-8 w-full">
      {/* Intro Header */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-emerald-700">
            {tr("Kamus Praktis Blogger", "Practical Publisher Glossary")}{" "}
            <span aria-hidden="true">·</span>{" "}
            {tr(
              "Anti-Salah Paham & Anti-Lupa",
              "Myth-Busting & Quick Reference"
            )}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            {tr(
              "Glossary & Pembongkar Miskonsepsi AdSense, Konten, dan Traffic",
              "AdSense, Content & Traffic Glossary & Myth Buster"
            )}
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {tr(
              "Kumpulan istilah, singkatan, dan jebakan logika yang sering membingungkan blogger pemula—mulai dari cara kerja nyata RPM/CPM/CPC saat pembaca belum genap 1.000, hitungan bayaran tanpa klik iklan, hingga istilah teknis SEO dan era AI Search.",
              "Plain-language definitions and myth busters covering RPM/CPM/CPC math under 1,000 views, impression-based payouts without ad clicks, and modern SEO/AI Search terminology."
            )}
          </p>
        </div>
      </section>

      {/* Interactive CPM vs RPM vs CPC Reality Simulator */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-start gap-2.5">
            <Calculator className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {tr(
                  "Simulator Fakta: Pembuktian Matematis RPM, CPM, CPC & Kasus Views < 1.000",
                  "Reality Simulator: RPM, CPM, CPC & < 1,000 Views Proof"
                )}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {tr(
                  "Coba ubah angka di bawah (atau pilih skenario preset) untuk melihat bagaimana saldo AdSense dihitung secara nyata",
                  "Adjust the numbers below (or test presets) to see how AdSense balances actually accrue"
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                isEn
                  ? applyPreset(10, 2, 48000, 0, 8000)
                  : applyPreset(10, 2, 3000, 0, 1500)
              }
              className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors whitespace-nowrap"
            >
              {tr("Skenario: 10 Views (0 Klik)", "Preset: 10 Views (0 Clicks)")}
            </button>
            <button
              type="button"
              onClick={() =>
                isEn
                  ? applyPreset(250, 3, 64000, 2, 8000)
                  : applyPreset(250, 3, 4500, 2, 1800)
              }
              className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors whitespace-nowrap"
            >
              {tr(
                "Skenario: 250 Views + 2 Klik",
                "Preset: 250 Views + 2 Clicks"
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                isEn
                  ? applyPreset(1000, 3, 80000, 0, 8000)
                  : applyPreset(1000, 3, 5000, 0, 1800)
              }
              className="px-2.5 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded transition-colors whitespace-nowrap"
            >
              {tr(
                "Skenario: 1.000 Views Tanpa Klik",
                "Preset: 1,000 Views Without Clicks"
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {tr(
                  "Jumlah Tayangan Halaman (Pageviews Saat Ini)",
                  "Current Pageviews"
                )}
              </label>
              <input
                type="number"
                min={1}
                value={simPageviews}
                onChange={(e) =>
                  setSimPageviews(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {tr("Iklan Terlihat / Halaman", "Visible Ads / Page")}
              </label>
              <input
                type="number"
                min={1}
                max={8}
                value={simAdSlotsPerPage}
                onChange={(e) =>
                  setSimAdSlotsPerPage(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {tr(
                  "eCPM Impresi (Rp / 1.000 Iklan)",
                  "Impression eCPM ($ / 1k Ads)"
                )}
              </label>
              <input
                type="number"
                min={0}
                step={isEn ? 0.1 : 500}
                value={idrToDisplayInput(simImpressionCpmIdr, isEn, undefined, 2)}
                onChange={(e) =>
                  setSimImpressionCpmIdr(
                    displayInputToIdr(
                      Math.max(0, Number(e.target.value) || 0),
                      isEn
                    )
                  )
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {tr("Jumlah Klik Iklan (Boleh 0)", "Ad Clicks (Can be 0)")}
              </label>
              <input
                type="number"
                min={0}
                value={simClicks}
                onChange={(e) =>
                  setSimClicks(Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {tr("Rata-rata CPC per Klik (Rp)", "Avg CPC per Click ($)")}
              </label>
              <input
                type="number"
                min={0}
                step={isEn ? 0.05 : 200}
                value={idrToDisplayInput(simCpcIdr, isEn, undefined, 2)}
                onChange={(e) =>
                  setSimCpcIdr(
                    displayInputToIdr(
                      Math.max(0, Number(e.target.value) || 0),
                      isEn
                    )
                  )
                }
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>
          </div>

          {/* Live Calculated Proof */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-md p-4">
                <span className="block text-xs font-medium text-emerald-800">
                  {tr("Pendapatan Riil Masuk Saldo", "Actual Credited Balance")}
                </span>
                <span className="mt-1.5 block text-xl font-bold font-mono tabular-nums text-slate-900">
                  {formatMoneyPrecise(simMath.totalEarnings, isEn)}
                </span>
                <span className="mt-1 block text-xs text-slate-600 tabular-nums">
                  {tr("Impresi:", "Impressions:")}{" "}
                  {formatMoneyPrecise(simMath.revenueFromImpressions, isEn)} +{" "}
                  {tr("Klik:", "Clicks:")}{" "}
                  {formatMoneyPrecise(simMath.revenueFromClicks, isEn)}
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
                <span className="block text-xs font-medium text-slate-600">
                  {tr("Page RPM Tercatat", "Reported Page RPM")}
                </span>
                <span className="mt-1.5 block text-xl font-bold font-mono tabular-nums text-slate-900">
                  {formatMoneyPrecise(simMath.calculatedPageRpm, isEn)}
                </span>
                <span className="mt-1 block text-xs text-slate-500 tabular-nums">
                  {tr("Skala per 1.000 pageviews", "Scaled per 1,000 pageviews")}
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
                <span className="block text-xs font-medium text-slate-600">
                  Impression RPM &amp; CTR
                </span>
                <span className="mt-1.5 block text-xl font-bold font-mono tabular-nums text-slate-900">
                  {formatMoneyPrecise(simMath.calculatedImpressionRpm, isEn)}
                </span>
                <span className="mt-1 block text-xs text-slate-500 tabular-nums">
                  {formatLocaleNumber(simMath.totalAdImpressions, isEn)}{" "}
                  {tr("impresi iklan", "ad impressions")}{" "}
                  <span aria-hidden="true">·</span> CTR{" "}
                  {simMath.calculatedCtr.toFixed(2)}%
                </span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
              {isEn ? (
                <>
                  <p>
                    <strong className="text-slate-900">
                      1. What if views are still below 1,000 (e.g.,{" "}
                      {simMath.safeViews} views)?
                    </strong>{" "}
                    The earned amount of{" "}
                    <strong className="font-mono text-slate-900">
                      {formatMoneyPrecise(simMath.totalEarnings, true)}
                    </strong>{" "}
                    <strong>still goes into your AdSense balance</strong> and is
                    never lost.{" "}
                    <strong className="font-mono text-slate-900">
                      {formatMoneyPrecise(simMath.calculatedPageRpm, true)}
                    </strong>{" "}
                    (Page RPM) is just a standardized rate (like miles per hour—your
                    distance still counts even before traveling a full hour).
                  </p>
                  <p>
                    <strong className="text-slate-900">
                      2. Do you still get paid for 1,000 views with zero ad clicks?
                    </strong>{" "}
                    <strong>Yes, proportionally</strong> as long as ad units
                    register as <em>Active View Viewable</em>, since modern AdSense
                    runs on impression-based CPM bidding. However, commercial topics
                    and viewable in-content slots still drive the biggest gains.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="text-slate-900">
                      1. Bagaimana jika views belum sampai 1.000 (misal baru{" "}
                      {simMath.safeViews} views)?
                    </strong>{" "}
                    Uang sebesar{" "}
                    <strong className="font-mono text-slate-900">
                      {formatMoneyPrecise(simMath.totalEarnings, false)}
                    </strong>{" "}
                    <strong>TETAP masuk ke saldo AdSense Anda</strong> dan tidak
                    hangus. Angka{" "}
                    <strong className="font-mono text-slate-900">
                      {formatMoneyPrecise(simMath.calculatedPageRpm, false)}
                    </strong>{" "}
                    (Page RPM) hanyalah taksiran pembanding jika laju performa
                    tersebut dijalankan sampai 1.000 views—sama seperti kecepatan
                    &ldquo;60 km/jam&rdquo; tetap berlaku meski Anda baru berjalan 5
                    km.
                  </p>
                  <p>
                    <strong className="text-slate-900">
                      2. Apa iya dibayar jika ada 1.000 views tanpa ada iklan yang
                      diklik?
                    </strong>{" "}
                    <strong>Ya, dibayar secara proporsional</strong> selama unit
                    iklan benar-benar tampil di layar pembaca (
                    <em>Active View Viewable</em>), karena sistem AdSense modern
                    sudah berbasis bidding impresi (CPM). Namun, tanpa niat
                    komersial tinggi atau pembaca dari negara pengiklan mahal,
                    pendapatan murni impresi pada blog Indonesia umumnya relatif
                    kecil per 1.000 views—itulah sebabnya kualitas topik, negara
                    pembaca, dan visibilitas slot iklan sangat menentukan.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tr(
                "Cari istilah, singkatan, atau mitos (misal: RPM, 1000, klik, zero-click)...",
                "Search terms, acronyms, or myths (e.g., RPM, 1000, clicks, zero-click)..."
              )}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
              {(["all", "adsense", "traffic", "content"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      categoryFilter === cat
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {categoryLabels[cat]} ({categoryCounts[cat]})
                  </button>
                )
              )}
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer px-3 py-2 border border-slate-200 rounded-md bg-slate-50 hover:bg-slate-100 transition-colors">
              <input
                type="checkbox"
                checked={onlyMisconceptions}
                onChange={(e) => setOnlyMisconceptions(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
              />
              <span>
                {tr("Fokus Rawan Miskonsepsi", "Myth-Prone Only")}
              </span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span className="tabular-nums">
            {tr(
              `Menampilkan ${filteredEntries.length} dari ${localizedEntries.length} entri kamus`,
              `Showing ${filteredEntries.length} of ${localizedEntries.length} glossary entries`
            )}
          </span>
          {(searchQuery || categoryFilter !== "all" || onlyMisconceptions) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("all");
                setOnlyMisconceptions(false);
              }}
              className="inline-flex items-center gap-1 text-emerald-700 font-medium hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              {tr("Reset Filter", "Reset Filter")}
            </button>
          )}
        </div>
      </section>

      {/* Glossary Entries List */}
      {filteredEntries.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-lg p-10 text-center">
          <BookMarked className="w-6 h-6 text-slate-400 mx-auto mb-2" />
          <h3 className="text-base font-semibold text-slate-900">
            {tr(
              "Istilah Tidak Ditemukan di Kamus Lokal",
              "Term Not Found in Local Glossary"
            )}
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mt-1.5">
            {tr(
              "Coba kata kunci lain, atau gunakan panel Auto-Generate Prompt AI di bawah untuk menanyakan istilah tersebut langsung ke Gemini, ChatGPT, Grok, atau Qwen.",
              "Try another keyword, or use the AI Prompt Bridge below to ask Gemini, ChatGPT, Grok, or Qwen directly."
            )}
          </p>
        </section>
      ) : (
        <section className="space-y-4">
          {filteredEntries.map(renderEntryCard)}
        </section>
      )}

      {/* Auto-Generate AI Prompt Bridge */}
      <AiPromptBridgeBox
        toolLabel={tr(
          "Kamus Istilah & Miskonsepsi",
          "Glossary & Myth Buster"
        )}
        buildPrompt={buildAiPrompt}
      />
    </div>
  );
};
