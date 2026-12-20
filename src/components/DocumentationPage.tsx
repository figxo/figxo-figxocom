import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { useUiLanguage } from "../i18n/UiLanguageContext";
import { ToolTheorySection } from "./ToolTheorySection";

type DocSection = "all" | "usage" | "specs" | "deploy";

interface DocumentationPageProps {
  onNavigateModule: (
    module:
      | "dashboard"
      | "quiz"
      | "aiguard"
      | "rescue"
      | "gtrends"
      | "trends"
      | "adsense"
      | "toolideas"
      | "brief"
      | "links"
      | "domains"
      | "daily"
      | "glossary"
  ) => void;
  activeSubNav?: { id: string; nonce: number } | null;
  onSubNavChange?: (subId: string) => void;
}

const DEPLOY_COMMANDS_ID = `# Build bundle frontend (dist/) dan jalankan server full-stack di port 3000
npm install
npm run build
NODE_ENV=production GEMINI_API_KEY="your_api_key" npm start`;

const DEPLOY_COMMANDS_EN = `# Build frontend bundle (dist/) and start full-stack server on port 3000
npm install
npm run build
NODE_ENV=production GEMINI_API_KEY="your_api_key" npm start`;

export const DocumentationPage: React.FC<DocumentationPageProps> = ({
  onNavigateModule,
  activeSubNav,
  onSubNavChange,
}) => {
  const { isEn, tr } = useUiLanguage();
  const [sectionFilter, setSectionFilter] = useState<DocSection>("all");

  useEffect(() => {
    if (!activeSubNav) return;
    if (
      activeSubNav.id === "all" ||
      activeSubNav.id === "usage" ||
      activeSubNav.id === "specs" ||
      activeSubNav.id === "deploy"
    ) {
      setSectionFilter(activeSubNav.id);
    }
  }, [activeSubNav]);

  useEffect(() => {
    onSubNavChange?.(sectionFilter);
  }, [sectionFilter, onSubNavChange]);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const deployCmd = isEn ? DEPLOY_COMMANDS_EN : DEPLOY_COMMANDS_ID;

  const workflowModules = useMemo<
    Array<{
      step: string;
      name: string;
      moduleId:
        | "dashboard"
        | "quiz"
        | "aiguard"
        | "rescue"
        | "gtrends"
        | "trends"
        | "adsense"
        | "toolideas"
        | "brief"
        | "links"
        | "domains"
        | "daily"
        | "glossary";
      problemContext: string;
      howToUse: string;
    }>
  >(
    () => [
      {
        step: "00",
        name: tr(
          "Quiz Pilih Tool (Penentu Skenario Kerja)",
          "Tool Picker Quiz (Scenario Selector)"
        ),
        moduleId: "quiz",
        problemContext: tr(
          "Saat lupa atau bingung harus membuka tool yang mana terlebih dahulu di antara berbagai skenario ANTI AI BATTLE OPS.",
          "When you're unsure which ANTI AI BATTLE OPS module to open first for today's workflow."
        ),
        howToUse: tr(
          "Jawab 3 pertanyaan singkat sesuai fokus pekerjaan Anda hari ini (artikel, stok domain, monetisasi/micro-tool, atau struktur/kamus). Sistem langsung menyimpulkan tujuan Anda dan menyediakan tombol shortcut ke modul utama beserta langkah lanjutannya.",
          "Answer 3 quick questions about your priority (articles, micro-tool ideator, domains, monetization, or structure). It recommends the best primary tool and direct shortcuts."
        ),
      },
      {
        step: "01",
        name: tr(
          "Content Advisors (Kalkulator & Portofolio)",
          "Content Advisors (Calculator & Portfolio)"
        ),
        moduleId: "dashboard",
        problemContext: tr(
          "Saat penghasilan AdSense tidak cukup untuk kebutuhan bulanan dan banyak artikel lama hanya menghasilkan 10 pembaca/bulan.",
          "When AdSense revenue falls short of monthly needs and older posts stagnate at ~10 views/month."
        ),
        howToUse: tr(
          "Masukkan target penghasilan bulanan (Rp) dan rata-rata RPM niche Anda untuk melihat berapa tayangan dan artikel yang dibutuhkan. Catat artikel Anda ke tabel inventaris (atau ekspor CSV), lalu pantau penanda peringatan AI otomatis pada artikel berisiko tinggi.",
          "Enter your monthly income goal and niche RPM to calculate required views and articles. Log your URLs into the portfolio tracker (or export CSV) and spot high-AI-risk posts."
        ),
      },
      {
        step: "02",
        name: tr(
          "Detektor Risiko AI (Gatekeeper Pra-Tulis)",
          "AI Risk Detector (Pre-Write Gatekeeper)"
        ),
        moduleId: "aiguard",
        problemContext: tr(
          "Sebelum menghabiskan berjam-jam menulis artikel baru atau melanjutkan draft yang berpotensi langsung dirangkum oleh AI Search / AI Overview.",
          "Before spending hours drafting an article that AI Search / AI Overviews will summarize without sending clicks."
        ),
        howToUse: tr(
          "Ketik judul rencana artikel, kata kunci target, dan centang aset unik yang Anda miliki (data uji coba, studi kasus, atau micro-tool). Sistem mensimulasikan ringkasan AI Search dan mengeluarkan keputusan tegas: Hentikan, Lanjut dengan Syarat, atau Layak Dilanjutkan.",
          "Enter your planned title, target keyword, and unique assets (field tests, case study, or micro-tool). The system simulates the AI answer and outputs a Kill, Conditional, or Proceed verdict."
        ),
      },
      {
        step: "03",
        name: tr(
          "Bedah Traffic (Penyelamatan Artikel Sepi)",
          "Traffic Rescue (Recover Low-Traffic Posts)"
        ),
        moduleId: "rescue",
        problemContext: tr(
          "Untuk artikel lama yang sudah terbit tetapi mandek di kisaran 10–50 pembaca per bulan.",
          "For published posts stuck around 10–50 views per month."
        ),
        howToUse: tr(
          "Pilih artikel dari portofolio atau masukkan URL/cuplikan isi artikel. Sistem memeriksa kondisi SERP dan halaman Anda, mendiagnosis akar masalah Zero-Click, lalu menyarankan 3 judul baru, suntikan Information Gain, serta titik penempatan iklan AdSense.",
          "Select a portfolio post or paste its URL/excerpt. It inspects live SERP conditions, diagnoses Zero-Click causes, and proposes 3 sharper angles, Information Gain injections, and ad placement notes."
        ),
      },
      {
        step: "04",
        name: tr(
          "Validator Google Trends & Penyeimbang Spike vs Evergreen",
          "Google Trends Validator & Spike vs Evergreen Balancer"
        ),
        moduleId: "gtrends",
        problemContext: tr(
          "Saat bingung menentukan ide artikel dari tren harian yang ramai versus artikel evergreen yang stabil sepanjang tahun.",
          "When balancing fast-moving daily spikes against year-round evergreen traffic."
        ),
        howToUse: tr(
          "Di tab pertama, ambil feed RSS Google Trends live dan saring menjadi rekomendasi artikel sesuai niche, atau validasi hingga 5 ide sekaligus dengan Google Autocomplete. Di tab kedua, uji pasangan topik harian vs evergreen untuk memperoleh rasio produksi dan rencana jembatan internal link Hub & Spoke.",
          "Use Tab 1 to pull live Google Trends RSS filtered to your niche or check up to 5 keywords via Autocomplete. Use Tab 2 to balance spike vs evergreen ratios with a Hub & Spoke internal link plan."
        ),
      },
      {
        step: "05",
        name: tr("Radar Tren & IT", "IT & Trend Radar"),
        moduleId: "trends",
        problemContext: tr(
          "Ketika topik tutorial dasar mulai ditinggalkan pembaca dan Anda butuh arah tren teknologi informasi serta format konten baru.",
          "When basic how-to tutorials lose search share and you need 2026+ tech shifts and resilient content formats."
        ),
        howToUse: tr(
          "Pilih niche atau irisan topik, tentukan pasar Indonesia atau Global (Inggris), lalu pindai pergeseran perilaku pembaca dan peluang micro-tool yang membuat pengunjung kembali berulang kali.",
          "Pick a niche and Indonesia or Global market to scan shifting reader behavior and repeat-visit micro-tool angles."
        ),
      },
      {
        step: "06",
        name: tr(
          "Lab AdSense & Generator Micro-Tool",
          "AdSense Lab & Micro-Tool Generator"
        ),
        moduleId: "adsense",
        problemContext: tr(
          "Ketika blog memiliki banyak niche (gado-gado) dengan RPM rendah dan butuh peningkatan dwell time tanpa memperlambat halaman.",
          "When a multi-niche site suffers from low RPM and needs higher dwell time without heavy scripts."
        ),
        howToUse: tr(
          "Jalankan Audit Niche & RPM untuk menemukan jembatan tema (Niche Bridging) dan keyword CPC tinggi. Gunakan Generator Micro-Tool untuk membuat kalkulator HTML/JS mandiri yang bisa langsung diuji di pratinjau dan ditempel ke WordPress atau Blogger.",
          "Run Niche & RPM Audit to create a Niche Bridge and high-CPC subtopics, or use the HTML/JS Micro-Tool Generator to build & preview standalone calculators ready to embed."
        ),
      },
      {
        step: "06B",
        name: tr(
          "Ideator Micro-Tool (Analisis Domain/Subdomain, Tema & Judul)",
          "Micro-Tool Ideator (Domain/Subdomain, Theme & Title Analyzer)"
        ),
        moduleId: "toolideas",
        problemContext: tr(
          "Saat memiliki nama domain/subdomain, topik/tema, atau judul artikel tertentu dan ingin menemukan kalkulator atau micro-tool interaktif terbaik yang paling dibutuhkan pembaca.",
          "When you have a domain/subdomain, topic theme, or specific article title and want the strongest calculator/micro-tool opportunities."
        ),
        howToUse: tr(
          "Isi minimal salah satu dari 3 input (domain/subdomain, topik/tema, atau judul artikel), lihat pemindaian struktur lokal seketika, lalu jalankan analisis AI + Google Grounding untuk mendapatkan 4–5 peluang kalkulator/micro-tool lengkap dengan rumus, estimasi ketahanan AI, dan tombol langsung ke Generator HTML/JS maupun Arsitek Brief.",
          "Fill at least 1 of the 3 inputs, inspect instant domain structure detection, then run AI + Search Grounding analysis to get 4–5 calculator ideas with inputs/outputs and 1-click links to code generation & brief creation."
        ),
      },
      {
        step: "07",
        name: tr(
          "Arsitek Brief & Schema JSON-LD",
          "Brief Architect & FAQ JSON-LD"
        ),
        moduleId: "brief",
        problemContext: tr(
          "Saat mengeksekusi ide tervalidasi menjadi kerangka penulisan yang rapi, terstruktur, dan saling terhubung ke artikel lain.",
          "When turning a validated topic into an execution-ready outline connected to your existing content."
        ),
        howToUse: tr(
          "Masukkan topik terpilih (atau kirim langsung dari modul lain). Sistem menyusun struktur H2–H3 anti-AI, catatan slot iklan, rekomendasi internal link berdasarkan inventaris portofolio Anda, dan kode FAQPage JSON-LD siap salin.",
          "Enter your topic to generate an anti-AI H2–H3 outline, ad-slot spacing notes, internal link suggestions matched to your portfolio, and ready-to-copy FAQPage JSON-LD."
        ),
      },
      {
        step: "08",
        name: tr(
          "Arsitek Link & Struktur Blog",
          "Link & Structure Architect"
        ),
        moduleId: "links",
        problemContext: tr(
          "Saat ingin menata struktur internal link antar-artikel (Silo/Hub & Spoke), melengkapi elemen teknis blog (tags, writer profile, komentar, share buttons, sitemap XML, JSON-LD, robots.txt), atau merancang strategi linking lintas-blog milik sendiri dan kerjasama blog lain secara aman.",
          "When organizing Silo/Hub & Spoke internal links, auditing 10 blog readiness essentials (tags, author profile, comments, share, XML sitemap, JSON-LD, robots.txt), or planning safe multi-site linking."
        ),
        howToUse: tr(
          "Gunakan tab 01 untuk menyusun matriks internal link dari portofolio Anda, tab 02 untuk audit 10 kelengkapan teknis blog serta menyalin kode Sitemap XML, JSON-LD, dan Author+Share HTML, lalu tab 03 untuk merancang pola linking multi-blog bebas jejak PBN, template outreach kerjasama, daftar larangan Google Link Spam, dan mitigasi risiko.",
          "Use Tab 01 for internal link matrices, Tab 02 for the 10-point technical blog kit (with Sitemap XML, JSON-LD & Author+Share generators), and Tab 03 for PBN-free multi-site linking & outreach templates."
        ),
      },
      {
        step: "09",
        name: tr(
          "Kamus & Miskonsepsi (AdSense, Konten & Traffic)",
          "Glossary & Myths (AdSense, Content & Traffic)"
        ),
        moduleId: "glossary",
        problemContext: tr(
          "Saat bingung atau ragu terhadap istilah teknis maupun mitos pemula (seperti beda CPM/RPM/CPC, hitungan di bawah 1.000 views, bayaran tanpa klik, Zero-Click AI, atau Crawled-Not-Indexed).",
          "When clarifying beginner myths or publisher metrics (CPM vs RPM vs CPC, <1,000 views payouts, impression-only earnings, Zero-Click AI, Crawled-Not-Indexed)."
        ),
        howToUse: tr(
          "Gunakan Simulator Fakta RPM/CPM/CPC untuk menguji angka views dan klik secara langsung, lalu cari atau filter istilah berdasarkan kategori AdSense, Traffic/SEO, atau Konten Era AI lengkap dengan perbandingan Mitos vs Fakta.",
          "Use the interactive RPM/CPM/CPC Reality Simulator to test views & clicks directly, then search or filter glossary cards comparing Myth vs Reality."
        ),
      },
      {
        step: "10",
        name: tr(
          "Stok Domain & Live Footprint Checker",
          "Domain Stock & Live Footprint Checker"
        ),
        moduleId: "domains",
        problemContext: tr(
          "Saat mengelola stok banyak domain (.web.id / .my.id), mengecek umur RDAP/expired <= 60 hari, serta mengaudit apakah domain masih parkir, siap indeks, atau sudah lengkap halaman wajib AdSense.",
          "When managing a multi-domain inventory, tracking RDAP age & expiries <= 60 days, and auditing whether domains are parked, index-ready, or AdSense-compliant."
        ),
        howToUse: tr(
          "Filter stok domain berdasarkan kluster niche, skor ketahanan era AI, atau status Tracker & SERP; klik Audit Footprint (atau mode batch 5 teratas) untuk memeriksa DNS, SSL, robots.txt, sitemap.xml, 4 halaman wajib AdSense, ads.txt, dan skrip iklan; serta ekspor CSV atau JSON siap Cloudflare D1.",
          "Filter domains by niche, AI resilience, or Tracker/SERP status; run live Footprint Audits (single or Top-5 batch) for DNS, SSL, robots.txt, sitemap.xml, 4 AdSense pages, ads.txt, & ad scripts; export CSV or Cloudflare D1 JSON."
        ),
      },
      {
        step: "11",
        name: tr(
          "Instruksi Harian (Webmaster Tracker & Action Plan)",
          "Daily Instructions (Webmaster Tracker & Action Plan)"
        ),
        moduleId: "daily",
        problemContext: tr(
          "Saat punya puluhan hingga ratusan domain dan bingung hari ini harus mengerjakan domain mana dulu, berapa menit alokasinya, atau domain mana yang sebaiknya tidak diperpanjang.",
          "When managing dozens/hundreds of domains and deciding which top domains deserve today's minutes or which ones shouldn't be renewed."
        ),
        howToUse: tr(
          "Pilih tampilan Top 3 atau Top 5 tugas teratas berdasarkan Urgency Score (0–100). Gunakan tombol 1-klik Google Search (site:, branded, keyword), catat hasil indeks & AI Overview lewat form cepat SERP, lalu kirim domain terpilih ke AI Prompt Bridge atau generator Brief/Micro-Tool.",
          "View the Top 3 or Top 5 daily tasks ranked by Urgency Score (0–100). Run Tiered SERP Checks (Quick Grounding, 1-Click Google queries + quick modal, or GSC CSV import) and trigger next-step briefs or micro-tools."
        ),
      },
    ],
    [tr]
  );

  const handleCopyCommand = async () => {
    await navigator.clipboard.writeText(deployCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  const showUsage = sectionFilter === "all" || sectionFilter === "usage";
  const showSpecs = sectionFilter === "all" || sectionFilter === "specs";
  const showDeploy = sectionFilter === "all" || sectionFilter === "deploy";

  return (
    <div className="space-y-8 w-full">
      {/* Header & Section Switcher */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-emerald-700">
              {tr(
                "Dokumentasi Resmi Project",
                "Official Project Documentation"
              )}{" "}
              <span aria-hidden="true">·</span> ANTI AI BATTLE OPS
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
              {tr(
                "Panduan Operasi, Spesifikasi Teknis & Arsitektur Deploy",
                "Operations Guide, Technical Specs & Deployment Architecture"
              )}
            </h1>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {tr(
                "Referensi lengkap untuk mengoperasikan ANTI AI BATTLE OPS secara efektif dalam menjaga traffic organik dan pendapatan AdSense, memahami batasan kerjanya, serta menerapkan deploy produksi yang aman.",
                "Complete reference for operating ANTI AI BATTLE OPS effectively to protect organic traffic and AdSense revenue, understand system constraints, and deploy safely."
              )}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md shrink-0 self-start">
            {(
              [
                { id: "all", label: tr("Semua Bagian", "All Sections") },
                {
                  id: "usage",
                  label: tr("01. Cara Pakai & Kasus", "01. Usage & Workflows"),
                },
                {
                  id: "specs",
                  label: tr("02. Teknis & Batasan", "02. Specs & Limits"),
                },
                {
                  id: "deploy",
                  label: tr("03. Panduan Deploy", "03. Deployment Guide"),
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSectionFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  sectionFilter === tab.id
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1: USAGE & PROBLEM CONTEXT */}
      {showUsage && (
        <section className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
            <div className="pb-3 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">
                {tr(
                  "01. Cara Menggunakan ANTI AI BATTLE OPS & Konteks Masalah",
                  "01. How to Use ANTI AI BATTLE OPS & Core Workflows"
                )}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {tr(
                  "Alur kerja terstruktur dari validasi ide hingga optimasi pendapatan AdSense",
                  "Structured workflow from idea validation through domain operations and AdSense optimization"
                )}
              </p>
            </div>

            {/* Problem Context Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  {tr(
                    "Masalah Artikel 10 Pembaca/Bln",
                    "The 10-Views/Month Article Problem"
                  )}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {tr(
                    "Terjadi karena artikel bersifat definisi umum atau tutorial dasar yang langsung dirangkum AI Search. Gunakan Detektor Risiko AI sebelum menulis, dan Bedah Traffic untuk menyuntikkan data unik pada artikel lama.",
                    "Happens when posts cover basic definitions or generic tutorials directly answered by AI Search. Use AI Risk Detector pre-write, and Traffic Rescue to inject unique field data into existing posts."
                  )}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  {tr(
                    "Masalah Blog Multi-Niche (Gado-Gado)",
                    "The Multi-Niche Blog Problem"
                  )}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {tr(
                    "Topik yang terpencar membuat Google sulit mengenali otoritas blog Anda. Gunakan Lab AdSense untuk menyusun jembatan tema (Niche Bridging) dan satukan lewat internal link di Arsitek Brief.",
                    "Disconnected categories weaken topical authority and lower CPC/RPM. Use AdSense Lab to build a Niche Bridge and tie categories together in Brief & Link Architect."
                  )}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  {tr(
                    "Dilema Tren Harian vs Evergreen",
                    "Daily Spikes vs Evergreen Balance"
                  )}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {tr(
                    "Berita harian cepat naik namun mati dalam hitungan hari. Gunakan Validator Google Trends tab Penyeimbang untuk menjaga rasio 70–80% evergreen dan mengalirkan traffic harian ke artikel pilar.",
                    "News spikes peak fast and vanish within days. Use the Google Trends Validator balancer tab to maintain a 70–80% evergreen core linked from daily spikes."
                  )}
                </p>
              </div>
            </div>

            {/* Auto Prompt Bridge Note */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-md p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {tr(
                  "Jembatan Auto-Generate Prompt AI & Shortcut Direct Link",
                  "Auto-Generate AI Prompt Bridge & Direct Shortcuts"
                )}
              </h3>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                {tr(
                  "Di bagian bawah setiap fitur web tools tersedia panel Auto-Generate Prompt AI & Shortcut. Panel ini otomatis merakit input dan hasil analisis Anda menjadi perintah siap pakai (yang dapat disunting dan disalin), lengkap dengan tautan langsung ke Gemini, ChatGPT, Grok, Qwen, Claude, dan Perplexity. Fitur ini juga tetap bekerja penuh meskipun aplikasi dijalankan tanpa backend API (seperti di mode statis).",
                  "Every tool includes an Auto-Generate AI Prompt Bridge panel at the bottom that builds an editable prompt from your live inputs and results, with 1-click links to Gemini, ChatGPT, Grok, Qwen, Claude, and Perplexity—working even without live API quota."
                )}
              </p>
            </div>

            {/* Step by step modules */}
            <div className="divide-y divide-slate-100 pt-2">
              {workflowModules.map((mod) => (
                <div
                  key={mod.step}
                  className="py-4 first:pt-2 last:pb-0 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-4xl">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-emerald-700">
                        {mod.step}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-900 text-sm">
                        {mod.name}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      <span className="font-semibold text-slate-800">
                        {tr("Kapan digunakan:", "When to use:")}
                      </span>{" "}
                      {mod.problemContext}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-800">
                        {tr("Langkah penggunaan:", "How to use:")}
                      </span>{" "}
                      {mod.howToUse}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateModule(mod.moduleId)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded transition-colors whitespace-nowrap shrink-0 self-start"
                  >
                    {tr("Buka Modul", "Open Module")}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: TECHNICAL REQUIREMENTS, ASSUMPTIONS & LIMITATIONS */}
      {showSpecs && (
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900">
              {tr(
                "02. Requirement Teknis, Asumsi Kerja & Batasan Kegagalan",
                "02. Technical Requirements, Assumptions & Failure Limits"
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {tr(
                "Transparansi arsitektur sistem agar Anda memahami kapan hasil alat valid dan kapan harus ditangani secara manual",
                "Architectural transparency so you know when checks are authoritative and when manual handling applies"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Technical Requirements */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                {tr("A. Requirement Teknis", "A. Technical Requirements")}
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <li>
                  <span className="font-semibold text-slate-900 block">
                    1. Node.js (&ge; v22.x) + Express
                  </span>
                  {tr("Menjalankan", "Runs")}{" "}
                  <code className="font-mono bg-slate-100 px-1 rounded">
                    server.ts
                  </code>{" "}
                  {tr("pada port", "on port")}{" "}
                  <code className="font-mono bg-slate-100 px-1 rounded">
                    3000
                  </code>{" "}
                  {tr(
                    "sebagai proxy API dan penyaji antarmuka React/Vite.",
                    "as the API proxy and React/Vite server."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    2.{" "}
                    {tr(
                      "Variabel GEMINI_API_KEY Aktif di Server",
                      "Server-side GEMINI_API_KEY"
                    )}
                  </span>
                  {tr(
                    "Wajib disetel pada environment server (bukan di browser) dengan izin Interactions API serta grounding Google Search dan URL Context.",
                    "Configured on the server environment (never exposed to browser) with Search Grounding and URL Context permissions."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    3.{" "}
                    {tr(
                      "Akses Outbound ke Feed Google",
                      "Outbound Access to Google Feeds"
                    )}
                  </span>
                  {tr(
                    "Server memerlukan koneksi keluar ke",
                    "Server fetches live data from"
                  )}{" "}
                  <code className="font-mono bg-slate-100 px-1 rounded">
                    trends.google.com/trending/rss
                  </code>{" "}
                  {tr("dan", "and")}{" "}
                  <code className="font-mono bg-slate-100 px-1 rounded">
                    suggestqueries.google.com
                  </code>
                  .
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    4.{" "}
                    {tr(
                      "Browser Modern dengan localStorage",
                      "Modern Browser with localStorage"
                    )}
                  </span>
                  {tr(
                    "Portofolio artikel, target kalkulator Content Advisors, domain tracker, dan preferensi UI tersimpan lokal di browser pengguna.",
                    "Portfolio items, Content Advisors targets, domain tracker states, and UI preferences persist locally."
                  )}
                </li>
              </ul>
            </div>

            {/* Assumptions */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                {tr(
                  "B. Asumsi Agar Alat Bekerja Baik",
                  "B. Operating Assumptions"
                )}
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <li>
                  <span className="font-semibold text-slate-900 block">
                    1.{" "}
                    {tr(
                      "Data Input Traffic & RPM Realistis",
                      "Realistic Traffic & RPM Inputs"
                    )}
                  </span>
                  {tr(
                    "Simulasi kalkulator akurat jika angka tayangan per bulan dan RPM diambil dari laporan Google Analytics (GA4) dan AdSense Anda sendiri.",
                    "Calculator projections rely on real monthly pageviews and RPM pulled from GA4 and AdSense."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    2.{" "}
                    {tr(
                      "Penambahan Information Gain Manusia",
                      "Human Information Gain"
                    )}
                  </span>
                  {tr(
                    "Brief dan rekomendasi judul bekerja maksimal hanya jika penulis benar-benar menyisipkan hasil uji coba, screenshot, opini lapangan, atau micro-tool—bukan teks AI mentah.",
                    "Briefs and titles work best when paired with real tests, screenshots, field notes, or interactive micro-tools."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    3.{" "}
                    {tr(
                      "Validasi Grafik 12 Bulan pada Trends",
                      "12-Month Google Trends Verification"
                    )}
                  </span>
                  {tr(
                    "Data RSS harian menunjukkan lonjakan 24 jam terakhir; keputusan menulis artikel pilar tetap harus mengecek tautan grafik 12 bulan yang disediakan sistem.",
                    "Daily RSS shows 24h spikes; before investing in pillar posts, check the 12-month trend link."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    4.{" "}
                    {tr(
                      "Kesehatan Indeks & Kebijakan Blog",
                      "Index & Site Policy Health"
                    )}
                  </span>
                  {tr(
                    "Diasumsikan domain blog tidak sedang terkena penalti manual Google Spam Policy dan tidak diblokir oleh",
                    "Assumes domains are free from manual Google Spam actions and not blocked in"
                  )}{" "}
                  <code className="font-mono bg-slate-100 px-1 rounded">
                    robots.txt
                  </code>
                  .
                </li>
              </ul>
            </div>

            {/* Failure Conditions */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-red-800">
                {tr(
                  "C. Kondisi Alat Tidak Dapat Diharapkan",
                  "C. Known Failure Conditions"
                )}
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <li>
                  <span className="font-semibold text-slate-900 block">
                    1.{" "}
                    {tr(
                      "Kunci / Kuota API Gemini Kosong (403/429)",
                      "Missing or Rate-Limited Gemini Key (403/429)"
                    )}
                  </span>
                  {tr(
                    "Seluruh analisis AI, validasi SERP, dan generator widget akan berhenti dengan pesan error resmi; alat tidak memalsukan data.",
                    "AI analyses, grounded SERP scans, and widget generation will return explicit errors rather than synthetic data."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    2.{" "}
                    {tr(
                      "URL Dilindungi Firewall / Paywall / Login",
                      "Firewall / Paywall / Bot-Protected URLs"
                    )}
                  </span>
                  {tr(
                    "Pada Bedah Traffic, pembacaan URL otomatis gagal jika server blog memblokir bot (mis. Cloudflare Bot Fight Mode). Solusi: tempel cuplikan isi artikel secara manual.",
                    "Auto URL reading fails if strict WAF/Cloudflare rules block server fetches. Paste an excerpt manually instead."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    3.{" "}
                    {tr(
                      "Domain Baru Tanpa Otoritas atau Terkena Deindex",
                      "Deindexed Domains or Server 5xx Errors"
                    )}
                  </span>
                  {tr(
                    "Optimasi judul dan brief tidak bisa mengalahkan penalti spam manual atau masalah teknis server (error 5xx / kanonikal rusak) pada situs Anda.",
                    "Title tuning and briefs cannot overcome manual spam penalties or broken canonicals / 5xx server failures."
                  )}
                </li>
                <li>
                  <span className="font-semibold text-slate-900 block">
                    4.{" "}
                    {tr(
                      "Niche Terlarang & Data Tidak Dicadangkan",
                      "Restricted Niches & Unbacked Local Data"
                    )}
                  </span>
                  {tr(
                    "Tidak berlaku untuk niche yang melanggar kebijakan AdSense, dan data portofolio akan hilang saat cache browser dihapus jika Anda belum menekan Ekspor CSV / JSON D1.",
                    "Does not override AdSense policy prohibitions. Export CSV / D1 JSON regularly before clearing browser storage."
                  )}
                </li>
              </ul>
            </div>
          </div>

          {/* Webmaster Tracker Parameters, CORS Limitations & Hybrid SERP */}
          <div className="pt-5 border-t border-slate-100 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                {tr(
                  "D. Parameter Webmaster Tracker, Batas CORS & Alur Hibrida SERP",
                  "D. Webmaster Tracker Specs, CORS Limits & Tiered SERP Flow"
                )}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {tr(
                  "Standar penilaian Checkpoint Level 0–5, Urgency Score, arsitektur proxy fail-soft, serta sinkronisasi Cloudflare Workers + D1",
                  "Checkpoint Level 0–5 criteria, Urgency Score formula, fail-soft server proxy, and Cloudflare Workers + D1 schema"
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <h4 className="font-semibold text-slate-900">
                  1.{" "}
                  {tr(
                    "Checkpoint Level 0–5 & Urgency Score (0–100)",
                    "Checkpoint Levels 0–5 & Urgency Score (0–100)"
                  )}
                </h4>
                <ul className="space-y-1.5">
                  <li>
                    <strong>Level 0 ({tr("Parkir", "Parked")}):</strong>{" "}
                    {tr(
                      "DNS mati, halaman for-sale/parkir, atau HTTP gagal.",
                      "Dead DNS, parking/for-sale page, or HTTP failure."
                    )}
                  </li>
                  <li>
                    <strong>
                      Level 1 ({tr("Fondasi Teknis", "Tech Foundation")}):
                    </strong>{" "}
                    {tr(
                      "DNS + HTTP/SSL aktif dan bukan parkir.",
                      "DNS + HTTP/SSL live and not parked."
                    )}
                  </li>
                  <li>
                    <strong>Level 2 ({tr("Siap Indeks", "Index Ready")}):</strong>{" "}
                    <code className="font-mono">robots.txt</code>{" "}
                    {tr("aman &", "clear &")}{" "}
                    <code className="font-mono">sitemap.xml</code>{" "}
                    {tr("terdeteksi.", "detected.")}
                  </li>
                  <li>
                    <strong>
                      Level 3 ({tr("Siap Daftar AdSense", "AdSense Ready")}):
                    </strong>{" "}
                    {tr(
                      "4 halaman wajib (About, Contact, Privacy, Disclaimer) lengkap.",
                      "All 4 mandatory pages (About, Contact, Privacy, Disclaimer) present."
                    )}
                  </li>
                  <li>
                    <strong>
                      Level 4 ({tr("Terpasang AdSense", "AdSense Live")}):
                    </strong>{" "}
                    <code className="font-mono">ads.txt</code> Google /{" "}
                    <code className="font-mono">adsbygoogle.js</code>{" "}
                    {tr("aktif.", "active.")}
                  </li>
                  <li>
                    <strong>
                      Level 5 ({tr("Optimasi & Skala", "Scale & Optimize")}):
                    </strong>{" "}
                    {tr(
                      "AdSense aktif + indeks SERP >= 10 URL dan status SERP Sehat/Momentum.",
                      "AdSense active + SERP indexed >= 10 URLs with Healthy/Momentum status."
                    )}
                  </li>
                </ul>
                <p className="pt-1 text-slate-600">
                  <strong>Urgency Score:</strong>{" "}
                  {tr(
                    "Memprioritaskan domain Level 2–3 yang dekat monetisasi, kedaluwarsa <= 60 hari, serta memicu Stale Alert > 14 hari. Level 0 dengan skor AdSense rendah saat masa aktif <= 60 hari otomatis divonis Jangan Perpanjang.",
                    "Prioritizes Level 2–3 domains near monetization, expiry <= 60 days, and triggers Stale Alerts > 14 days without updates. Low-scoring Level 0 domains expiring <= 60 days are flagged Do Not Renew."
                  )}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <h4 className="font-semibold text-slate-900">
                  2.{" "}
                  {tr(
                    "Batas Akurasi Cek Browser / CORS & Proxy Server",
                    "Browser CORS Constraints & Server Proxy"
                  )}
                </h4>
                <p>
                  {tr(
                    "Browser secara keamanan melarang skrip frontend membaca robots.txt, sitemap.xml, ads.txt, atau HTML domain lain secara langsung (kebijakan CORS).",
                    "Browsers restrict cross-origin reads of robots.txt, sitemap.xml, ads.txt, and external HTML due to CORS security."
                  )}
                </p>
                <p>
                  {tr("Untuk itu ANTI AI BATTLE OPS menyediakan proxy server", "ANTI AI BATTLE OPS provides server route")}{" "}
                  <code className="font-mono">/api/domains/footprint-audit</code>{" "}
                  {tr("di", "in")}{" "}
                  <code className="font-mono">server.ts</code>{" "}
                  {tr(
                    "dengan pemeriksaan TLS, pembatasan timeout ketat, dan proteksi IP privat (anti-SSRF).",
                    "with TLS validation, strict timeouts, and anti-SSRF private-IP protection."
                  )}
                </p>
                <p className="text-slate-600">
                  <strong>{tr("Batasan:", "Limitation:")}</strong>{" "}
                  {tr(
                    "Server target yang memasang Cloudflare Bot Fight Mode atau WAF ketat bisa mengembalikan status 403/timeout. Sistem menanganinya secara fail-soft tanpa merusak UI, dan Anda dapat memakai Override Level Manual.",
                    "Hosts protected by strict WAF or Cloudflare Bot Fight Mode may return 403/timeouts. Errors are logged fail-soft without breaking the UI, and Manual Level Override remains available."
                  )}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <h4 className="font-semibold text-slate-900">
                  3.{" "}
                  {tr(
                    "Auto Check SERP Bertingkat & Skema Cloudflare D1",
                    "Tiered SERP Checks & Cloudflare D1 Schema"
                  )}
                </h4>
                <p>
                  {tr(
                    "Pencarian langsung berulang ke Google Search rawan terkena CAPTCHA. Karena itu validasi SERP dibagi menjadi 3 tier bertingkat:",
                    "Automated scraping of Google SERPs triggers CAPTCHAs, so SERP checking uses 3 safe tiers:"
                  )}
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>
                    <strong>Tier 1 — {tr("Cek Cepat (Grounding)", "Quick Check (Grounding)")}:</strong>{" "}
                    {tr(
                      "Indikasi SERP, risiko AI Overview, label Estimasi Non-Eksak, cache 6 jam, batch maks 5 domain/klik.",
                      "SERP visibility & AI Overview risk hints labeled Non-Exact Estimate, 6h cache, max 5 domains/batch."
                    )}
                  </li>
                  <li>
                    <strong>Tier 2 — {tr("Semi-Otomatis 1-Klik", "1-Click Semi-Auto")}:</strong>{" "}
                    {tr(
                      "Tombol site:, branded, & keyword utama + modal input cepat yang memperbarui Urgency Score.",
                      "Direct site:, brand, & main keyword search tabs + quick modal updating Urgency Score immediately."
                    )}
                  </li>
                  <li>
                    <strong>Tier 3 — {tr("Impor Metrik GSC (CSV/JSON)", "GSC Metrics Import (CSV/JSON)")}:</strong>{" "}
                    {tr(
                      "Membaca metrik Google Search Console untuk rasio indeksasi akurat.",
                      "Parses Google Search Console metrics for exact sitemap-to-indexed ratios."
                    )}
                  </li>
                </ol>
                <p className="pt-1 text-slate-600">
                  {tr(
                    "Ekspor JSON D1 menyertakan skema SQL 3 tabel (domains_inventory, domain_footprint_audits, domain_serp_snapshots) siap migrasi Cloudflare Workers + D1.",
                    "D1 JSON export includes a 3-table SQL schema (domains_inventory, domain_footprint_audits, domain_serp_snapshots) ready for Cloudflare Workers + D1."
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3: DEPLOYMENT GUIDE & PLATFORM COMPARISON */}
      {showDeploy && (
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
            <div className="pb-3 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">
                {tr(
                  "03. Panduan Deploy & Kelemahan Masing-Masing Platform",
                  "03. Deployment Guide & Platform Trade-Offs"
                )}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {tr(
                  "ANTI AI BATTLE OPS menggunakan arsitektur Full-Stack (React Frontend + Express Backend di server.ts) untuk melindungi GEMINI_API_KEY dan melewati batasan CORS.",
                  "ANTI AI BATTLE OPS runs a Full-Stack architecture (React Frontend + Express Backend in server.ts) to protect GEMINI_API_KEY and bypass CORS restrictions."
                )}
              </p>
            </div>

            {/* Production Build Snippet */}
            <div className="code-terminal-surface rounded-md p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium opacity-80">
                  {tr(
                    "Perintah Standar Produksi Full-Stack (Port 3000)",
                    "Standard Full-Stack Production Commands (Port 3000)"
                  )}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCommand}
                  className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="w-3.5 h-3.5" />{" "}
                      {tr("Tersalin", "Copied")}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />{" "}
                      {tr("Salin Perintah", "Copy Command")}
                    </>
                  )}
                </button>
              </div>
              <pre className="text-xs font-mono overflow-x-auto leading-relaxed">
                <code>{deployCmd}</code>
              </pre>
            </div>

            {/* 3 Platform Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* AI Studio */}
              <div className="border border-slate-200 rounded-md p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-emerald-700">
                      {tr("Direkomendasikan (Siap Pakai)", "Recommended (Turnkey)")}
                    </span>
                    <span className="text-slate-500">Full-Stack Native</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    1. Google AI Studio (Cloud Run)
                  </h3>
                  <div className="text-xs text-slate-700 space-y-2 leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-900">
                        {tr("Cara Deploy:", "Deploy Steps:")}
                      </span>{" "}
                      {tr(
                        "Gunakan tombol Publish / Deploy langsung dari workspace AI Studio, lalu pastikan GEMINI_API_KEY terpasang di Settings > Secrets. Platform otomatis menjalankan npm run build dan node server.ts.",
                        "Use the Publish / Deploy action directly from AI Studio and configure GEMINI_API_KEY under Settings > Secrets. Cloud Run builds and runs node server.ts automatically."
                      )}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        {tr("Kelangsungan Fungsi:", "Feature Support:")}
                      </span>{" "}
                      {tr(
                        "100% fitur berjalan utuh tanpa ubahan kode (RSS Trends, Autocomplete, Grounding, Footprint Audit, Micro-Tool Generator).",
                        "100% of features work out of the box (Live Trends RSS, Autocomplete, Search Grounding, Footprint Audit, Micro-Tool Generator)."
                      )}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-red-700 block mb-1">
                    {tr("Kelemahan:", "Trade-Offs:")}
                  </span>
                  {tr(
                    "Tergantung pada kuota & penagihan Google Cloud bila trafik tinggi; jeda cold start singkat bila kontainer lama diam; data masih tersimpan lokal di browser sebelum ekspor D1.",
                    "Subject to Cloud billing/quota at high load; brief cold-start latency after idle periods; portfolio data lives in localStorage unless synced to D1."
                  )}
                </div>
              </div>

              {/* Cloudflare Pages */}
              <div className="border border-slate-200 rounded-md p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-amber-700">
                      {tr("Butuh Adaptasi Backend", "Needs Edge Adapter")}
                    </span>
                    <span className="text-slate-500">Edge Functions</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    2. Cloudflare Pages
                  </h3>
                  <div className="text-xs text-slate-700 space-y-2 leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-900">
                        {tr("Cara Deploy:", "Deploy Steps:")}
                      </span>{" "}
                      {tr(
                        "Build ke dist/, lalu pindahkan seluruh endpoint /api/* di server.ts menjadi Cloudflare Pages Functions (Fetch API) serta pasang GEMINI_API_KEY sebagai Encrypted Secret.",
                        "Build dist/, port /api/* endpoints from server.ts to Cloudflare Pages Functions (Fetch API), and store GEMINI_API_KEY as an Encrypted Secret."
                      )}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        {tr("Kelangsungan Fungsi:", "Feature Support:")}
                      </span>{" "}
                      {tr(
                        "Semua fitur berjalan penuh setelah seluruh route Express dikonversi ke Pages Functions.",
                        "All features work once Express routes are ported to Pages Functions."
                      )}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-red-700 block mb-1">
                    {tr("Kelemahan:", "Trade-Offs:")}
                  </span>
                  {tr(
                    "V8 Isolate tidak mendukung app.listen() Express langsung; paket gratis membatasi CPU time 10 ms sehingga panggilan Gemini multi-tahap berisiko timeout pada tier gratis.",
                    "V8 Isolates do not support Express app.listen(); the free plan's 10 ms CPU cap can time out long Gemini calls."
                  )}
                </div>
              </div>

              {/* GitHub Pages */}
              <div className="border border-slate-200 rounded-md p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-red-700">
                      {tr("Statis Murni (Split-Host)", "Static Only (Split-Host)")}
                    </span>
                    <span className="text-slate-500">Static + External API</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    3. GitHub Pages
                  </h3>
                  <div className="text-xs text-slate-700 space-y-2 leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-900">
                        {tr("Cara Deploy:", "Deploy Steps:")}
                      </span>{" "}
                      {tr(
                        "GitHub Pages hanya melayani berkas statis dist/. Deploy server.ts di backend terpisah (Cloud Run / Railway / VPS), aktifkan CORS untuk *.github.io, lalu arahkan fetch frontend.",
                        "GitHub Pages serves static dist/ only. Host server.ts separately (Cloud Run, Railway, or VPS), enable CORS for *.github.io, and point API requests there."
                      )}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        {tr("Peringatan Keamanan:", "Security Note:")}
                      </span>{" "}
                      {tr(
                        "Jangan pernah menyisipkan GEMINI_API_KEY ke dalam build GitHub Actions atau bundle statis.",
                        "Never embed GEMINI_API_KEY inside static GitHub Actions builds or client bundles."
                      )}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-red-700 block mb-1">
                    {tr("Kelemahan:", "Trade-Offs:")}
                  </span>
                  {tr(
                    "Tanpa backend eksternal, hanya kalkulator lokal & localStorage yang berjalan (fitur AI & RSS akan 404). Split-host memerlukan pengelolaan 2 server dan CORS.",
                    "Without an external backend, only local calculators & localStorage run (AI & RSS routes 404). Requires maintaining two hosts and CORS."
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <ToolTheorySection moduleId="docs" />
    </div>
  );
};
