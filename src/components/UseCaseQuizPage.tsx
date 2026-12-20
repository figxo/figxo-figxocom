import React, { useCallback, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  RotateCcw,
} from "lucide-react";
import { AiPromptBridgeBox } from "./AiPromptBridgeBox";
import { useUiLanguage } from "../i18n/UiLanguageContext";

export type QuizTargetModule =
  | "dashboard"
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

export interface QuizNavigationTarget {
  module: QuizTargetModule;
  adsenseSubTab?: "monetization" | "widget";
}

interface UseCaseQuizPageProps {
  onNavigateTarget: (target: QuizNavigationTarget) => void;
}

type TrackId = "artikel" | "ideator" | "domain" | "monetisasi" | "struktur";

interface ToolCatalogItem {
  id: string;
  target: QuizNavigationTarget;
  name: string;
  shortRole: string;
  whenToUse: string;
  firstAction: string;
}

interface QuizOption {
  id: string;
  label: string;
  hint: string;
  scores: Partial<Record<string, number>>;
}

export const UseCaseQuizPage: React.FC<UseCaseQuizPageProps> = ({
  onNavigateTarget,
}) => {
  const { isEn, tr } = useUiLanguage();

  const [selectedTrack, setSelectedTrack] = useState<TrackId | null>(null);
  const [q1OptionId, setQ1OptionId] = useState<string | null>(null);
  const [q2OptionId, setQ2OptionId] = useState<string | null>(null);
  const [q3OptionId, setQ3OptionId] = useState<string | null>(null);

  const toolCatalog = useMemo<Record<string, ToolCatalogItem>>(
    () => ({
      dashboard: {
        id: "dashboard",
        target: { module: "dashboard" },
        name: "Content Advisors",
        shortRole: tr(
          "Kalkulator Target AdSense & Portofolio Artikel",
          "AdSense Target Calculator & Article Portfolio"
        ),
        whenToUse: tr(
          "Menghitung kebutuhan views/artikel untuk target Rp/bulan serta memantau daftar artikel yang traffic-nya kritis.",
          "Calculate required monthly views/articles for your income target and audit articles suffering critical traffic drops."
        ),
        firstAction: tr(
          "Isi target pendapatan bulanan (Rp) & RPM rata-rata Anda, lalu cek artikel dengan views < 50/bulan.",
          "Enter your monthly income target & average RPM, then review articles with fewer than 50 views/month."
        ),
      },
      aiguard: {
        id: "aiguard",
        target: { module: "aiguard" },
        name: tr("Detektor Risiko AI", "AI Risk Detector"),
        shortRole: tr(
          "Gatekeeper Pra-Tulis Anti-AI Search Resume",
          "Pre-Write Anti-AI Search Summary Gatekeeper"
        ),
        whenToUse: tr(
          "Menguji ide/judul artikel sebelum ditulis agar tidak kalah oleh ringkasan AI Overview / AI Search.",
          "Test an article title/idea before writing so AI Overview / AI Search doesn't cannibalize your clicks."
        ),
        firstAction: tr(
          "Masukkan judul rencana artikel + centang aset unik Anda untuk mendapat keputusan Hentikan atau Lanjut.",
          "Enter your planned title + check your unique proof assets to get a Kill or Proceed verdict."
        ),
      },
      rescue: {
        id: "rescue",
        target: { module: "rescue" },
        name: tr("Bedah Traffic", "Traffic Rescue"),
        shortRole: tr(
          "Penyelamatan Artikel Sepi (10–50 Views/Bulan)",
          "Low-Traffic Article Recovery (10–50 Views/Mo)"
        ),
        whenToUse: tr(
          "Memperbaiki artikel yang sudah terbit tetapi sepi pembaca lewat diagnosis SERP, 3 judul baru & Information Gain.",
          "Fix published articles stuck at low traffic using SERP diagnosis, 3 fresh angles, and Information Gain injections."
        ),
        firstAction: tr(
          "Pilih artikel dari portofolio atau tempel URL/cuplikan artikel untuk memindai penyebab sepinya.",
          "Select an article from your portfolio or paste its URL/snippet to diagnose why traffic stalled."
        ),
      },
      gtrends: {
        id: "gtrends",
        target: { module: "gtrends" },
        name: tr("Validator Google Trends", "Google Trends Validator"),
        shortRole: tr(
          "Feed Tren Live, Autocomplete & Rasio Spike vs Evergreen",
          "Live Trends Feed, Autocomplete & Spike vs Evergreen Ratio"
        ),
        whenToUse: tr(
          "Mencari topik harian yang sedang naik dan menjaga komposisi agar blog tidak kehabisan traffic setelah tren lewat.",
          "Find rising daily topics and keep your publishing ratio balanced so traffic doesn't collapse after a trend fades."
        ),
        firstAction: tr(
          "Ambil feed Google Trends harian sesuai niche atau uji pasangan topik spike + artikel pilar evergreen.",
          "Fetch the live daily Google Trends feed for your niche or test a spike + evergreen pillar pairing."
        ),
      },
      trends: {
        id: "trends",
        target: { module: "trends" },
        name: tr("Radar Tren & IT", "IT & Trend Radar"),
        shortRole: tr(
          "Pemindai Pergeseran Pembaca & Peluang Teknologi 2026+",
          "Reader Shift & 2026+ Tech Opportunity Scanner"
        ),
        whenToUse: tr(
          "Saat topik tutorial dasar mulai sepi ditinggal pembaca dan Anda butuh arah format konten atau sudut pandang baru.",
          "When basic tutorials lose readers and you need fresh content formats or high-momentum tech angles."
        ),
        firstAction: tr(
          "Pilih niche serta pasar Indonesia/Global untuk melihat topik mana yang menyusut dan mana yang sedang dicari.",
          "Choose a niche and Indonesia or Global market to see which topics are shrinking and which are rising."
        ),
      },
      adsense_bridge: {
        id: "adsense_bridge",
        target: { module: "adsense", adsenseSubTab: "monetization" },
        name: tr(
          "Lab AdSense (Audit Niche & RPM)",
          "AdSense Lab (Niche & RPM Audit)"
        ),
        shortRole: tr(
          "Niche Bridging Blog Gado-Gado & Subtopik CPC Tinggi",
          "Multi-Niche Bridging & High-CPC Subtopics"
        ),
        whenToUse: tr(
          "Blog terpecah ke banyak topik sehingga RPM kecil dan otoritas topik lemah di mata Google.",
          "Your blog covers too many disconnected topics, keeping RPM low and topical authority weak."
        ),
        firstAction: tr(
          "Masukkan daftar niche blog Anda untuk menghasilkan tema jembatan (Niche Bridging) & subtopik CPC tinggi.",
          "Enter your blog's existing niches to generate a unifying Niche Bridge & high-CPC subtopics."
        ),
      },
      adsense_widget: {
        id: "adsense_widget",
        target: { module: "adsense", adsenseSubTab: "widget" },
        name: tr("Generator Micro-Tool HTML/JS", "HTML/JS Micro-Tool Generator"),
        shortRole: tr(
          "Pembuat Kalkulator & Utilitas Interaktif Siap Tempel",
          "Embed-Ready Interactive Calculator & Utility Builder"
        ),
        whenToUse: tr(
          "Ingin membangun halaman tool/kalkulator ringan yang tahan rangkuman AI dan meningkatkan dwell time AdSense.",
          "Build lightweight calculator/tool pages that resist AI summaries and boost AdSense dwell time."
        ),
        firstAction: tr(
          "Ketik ide kalkulator atau alat konversi, uji di pratinjau langsung, lalu salin kode HTML/JS ke blog Anda.",
          "Enter a calculator or converter idea, test the live preview, and copy the embeddable HTML/JS code."
        ),
      },
      toolideas: {
        id: "toolideas",
        target: { module: "toolideas" },
        name: tr("Ideator Micro-Tool", "Micro-Tool Ideator"),
        shortRole: tr(
          "Analisis Domain/Subdomain, Tema & Judul -> Peluang Kalkulator",
          "Domain/Subdomain, Theme & Title -> Calculator Opportunities"
        ),
        whenToUse: tr(
          "Ingin mencari tahu kalkulator atau micro-tool interaktif apa yang paling potensial dibuat dari nama domain/subdomain, topik/tema, atau judul artikel tertentu.",
          "Discover the highest-potential interactive calculators or micro-tools from a domain/subdomain, topic theme, or article title."
        ),
        firstAction: tr(
          "Isi minimal salah satu dari nama domain/subdomain, topik/tema, atau judul artikel, lalu pilih peluang kalkulator untuk langsung dibuatkan kodenya.",
          "Fill at least one of domain/subdomain, topic/theme, or article title, then send the best opportunity straight to the code generator."
        ),
      },
      brief: {
        id: "brief",
        target: { module: "brief" },
        name: tr("Arsitek Brief", "Brief Architect"),
        shortRole: tr(
          "Outline H2–H3 Anti-AI, Slot Iklan & FAQ JSON-LD",
          "Anti-AI H2–H3 Outline, Ad Slots & FAQ JSON-LD"
        ),
        whenToUse: tr(
          "Topik sudah valid dan siap dieksekusi menjadi kerangka artikel terstruktur lengkap dengan saran internal link.",
          "Your topic is validated and ready to be structured into an execution-ready outline with internal links."
        ),
        firstAction: tr(
          "Masukkan topik terpilih untuk menyusun outline, catatan slot iklan aman, dan kode Schema JSON-LD.",
          "Enter your validated topic to generate the outline, safe ad-slot notes, and FAQPage JSON-LD schema."
        ),
      },
      links: {
        id: "links",
        target: { module: "links" },
        name: tr("Arsitek Link & Struktur", "Link & Structure Architect"),
        shortRole: tr(
          "Matriks Silo, Kelengkapan Teknis Blog & Lintas-Blog Aman",
          "Silo Matrix, Blog Readiness & Safe Multi-Site Linking"
        ),
        whenToUse: tr(
          "Menata internal link antar-artikel, audit 10 kelengkapan blog (sitemap/JSON-LD/penulis/tags), atau kerjasama blog.",
          "Plan internal links, audit 10 technical blog requirements (sitemap/JSON-LD/author/tags), or design safe partnerships."
        ),
        firstAction: tr(
          "Buka tab Matriks Internal Link atau Checklist Kelengkapan Blog untuk menyalin sitemap.xml & komponen wajib.",
          "Open the Internal Link Matrix or Blog Readiness Checklist tab to generate sitemap.xml and essential templates."
        ),
      },
      domains: {
        id: "domains",
        target: { module: "domains" },
        name: tr("Stok Domain & Audit Footprint", "Domain Stock & Footprint Audit"),
        shortRole: tr(
          "Inventaris Domain, Skor AdSense/AI & Cek Teknis Live",
          "Domain Inventory, AdSense/AI Score & Live Technical Checks"
        ),
        whenToUse: tr(
          "Memilah puluhan/ratusan domain (.web.id/.my.id), mengecek RDAP/kedaluwarsa <= 60 hari, dan audit DNS/SSL/parkir.",
          "Filter dozens or hundreds of domains, check RDAP expiry <= 60 days, and run live DNS/SSL/parking audits."
        ),
        firstAction: tr(
          "Filter domain berpotensi tinggi atau klik Audit Footprint 5 Teratas untuk memetakan status teknis domain.",
          "Filter high-potential domains or click Audit Top 5 Footprint to map each domain's technical readiness."
        ),
      },
      daily: {
        id: "daily",
        target: { module: "daily" },
        name: tr("Instruksi Harian", "Daily Instructions"),
        shortRole: tr(
          "Action Plan Top 3–5 Domain, Cek SERP Bertingkat & Ekspor D1",
          "Top 3–5 Domain Action Plan, Tiered SERP Checks & D1 Export"
        ),
        whenToUse: tr(
          "Bingung hari ini harus menggarap domain mana dulu, cek SERP (Grounding/1-Klik/GSC), atau putuskan renewal.",
          "Unsure which domain to work on today, run tiered SERP checks (Grounding/1-Click/GSC), or decide on renewals."
        ),
        firstAction: tr(
          "Lihat daftar Top 3–5 tugas hari ini berdasarkan Urgency Score (0–100) lalu jalankan cek SERP domain teratas.",
          "Review today's Top 3–5 prioritized tasks by Urgency Score (0–100) and run SERP validation on the top domain."
        ),
      },
      glossary: {
        id: "glossary",
        target: { module: "glossary" },
        name: tr("Kamus & Miskonsepsi", "Glossary & Myths"),
        shortRole: tr(
          "Simulator RPM/CPM/CPC & Kamus Istilah Pemula",
          "RPM/CPM/CPC Simulator & Publisher Glossary"
        ),
        whenToUse: tr(
          "Masih ragu soal hitungan views < 1.000, perbedaan CPM vs RPM vs CPC, bayaran tanpa klik, atau istilah teknis SEO.",
          "Clarify views < 1,000 math, CPM vs RPM vs CPC, impression-based pay without clicks, or SEO fundamentals."
        ),
        firstAction: tr(
          "Coba masukkan angka views & klik pada Simulator Fakta di bagian atas, lalu telusuri kartu Mitos vs Fakta.",
          "Test views and clicks in the Reality Simulator at the top, then browse the Myth vs Reality cards."
        ),
      },
    }),
    [tr]
  );

  const question1 = useMemo<{
    title: string;
    subtitle: string;
    options: Array<QuizOption & { track: TrackId }>;
  }>(
    () => ({
      title: tr(
        "01. Fokus utama apa yang sedang ada di depan Anda saat ini?",
        "01. What is your primary focus right now?"
      ),
      subtitle: tr(
        "Pilih satu kondisi yang paling mendekati pekerjaan Anda hari ini.",
        "Pick the option that best matches what you want to work on today."
      ),
      options: [
        {
          id: "q1-artikel",
          track: "artikel",
          label: tr(
            "Menulis ide artikel baru atau menyelamatkan artikel lama yang sepi",
            "Write a new article idea or rescue an underperforming post"
          ),
          hint: tr(
            "Validasi ide anti-AI, Google Trends, outline brief, atau bedah traffic artikel lama.",
            "Anti-AI idea validation, Google Trends, outline briefs, or low-traffic article rescue."
          ),
          scores: { aiguard: 2, rescue: 2, gtrends: 2, brief: 2, trends: 1 },
        },
        {
          id: "q1-ideator",
          track: "ideator",
          label: tr(
            "Mencari peluang Kalkulator / Micro-Tool dari domain, tema, atau judul artikel",
            "Find Calculator / Micro-Tool opportunities from a domain, theme, or title"
          ),
          hint: tr(
            "Gunakan Ideator Micro-Tool untuk menganalisis nama domain/subdomain, topik/tema, atau judul artikel tertentu.",
            "Use Micro-Tool Ideator to analyze a domain/subdomain, topic theme, or specific article title."
          ),
          scores: { toolideas: 5, adsense_widget: 2 },
        },
        {
          id: "q1-domain",
          track: "domain",
          label: tr(
            "Mengelola stok banyak domain (.web.id / .my.id) & kerja harian",
            "Manage domain stock (.web.id / .my.id) & daily webmaster tasks"
          ),
          hint: tr(
            "Urutan prioritas domain hari ini, audit DNS/SSL/AdSense, cek SERP, atau keputusan perpanjang.",
            "Today's top priority domains, DNS/SSL/AdSense footprint audits, SERP checks, or renewal verdicts."
          ),
          scores: { daily: 3, domains: 3 },
        },
        {
          id: "q1-monetisasi",
          track: "monetisasi",
          label: tr(
            "Mengejar target pendapatan AdSense, menaikkan RPM, atau bikin Micro-Tool",
            "Hit AdSense revenue targets, raise RPM, or build a Micro-Tool"
          ),
          hint: tr(
            "Hitung target views, satukan blog multi-niche, analisis peluang tool, atau buat kalkulator interaktif.",
            "Calculate required views, bridge multi-niche blogs, scout tool ideas, or build an interactive calculator."
          ),
          scores: {
            adsense_bridge: 2,
            adsense_widget: 2,
            toolideas: 2,
            dashboard: 2,
            glossary: 1,
          },
        },
        {
          id: "q1-struktur",
          track: "struktur",
          label: tr(
            "Merapikan struktur link blog, kelengkapan teknis, atau memahami istilah",
            "Organize blog link structure, technical readiness, or learn core metrics"
          ),
          hint: tr(
            "Internal link Silo/Hub-Spoke, sitemap XML/JSON-LD, kerjasama backlink aman, atau kamus pemula.",
            "Silo/Hub-Spoke internal linking, XML sitemap/JSON-LD, safe link outreach, or beginner glossary."
          ),
          scores: { links: 3, glossary: 2, brief: 1 },
        },
      ],
    }),
    [tr]
  );

  const question2ByTrack = useMemo<
    Record<TrackId, { title: string; subtitle: string; options: QuizOption[] }>
  >(
    () => ({
      artikel: {
        title: tr(
          "02. Di tahap mana posisi artikel atau ide Anda sekarang?",
          "02. Where are you in your article workflow right now?"
        ),
        subtitle: tr(
          "Kami akan memetakan apakah Anda perlu validasi, penyelamatan, atau langsung produksi.",
          "We will map whether you need ideation, rescue, or straight-to-draft execution."
        ),
        options: [
          {
            id: "q2-a-ide",
            label: tr(
              "Belum punya topik pasti — ingin cari ide yang sedang dicari pembaca",
              "No fixed topic yet — I want to find rising reader demand"
            ),
            hint: tr(
              "Butuh inspirasi tren harian, validasi autocomplete, dan penyeimbang evergreen.",
              "Daily trend discovery, Google Autocomplete validation, and evergreen balance."
            ),
            scores: { gtrends: 5, trends: 3 },
          },
          {
            id: "q2-a-uji-ai",
            label: tr(
              "Sudah punya judul/ide, tapi takut langsung dijawab habis oleh AI Search",
              "Have a title/idea, worried AI Search will answer it without clicks"
            ),
            hint: tr(
              "Perlu cek apakah artikel layak dilanjutkan atau diubah jadi peluang kalkulator/micro-tool.",
              "Check if it survives AI Overview or works better as an interactive calculator/micro-tool."
            ),
            scores: { aiguard: 6, toolideas: 2, adsense_widget: 1 },
          },
          {
            id: "q2-a-sepi",
            label: tr(
              "Artikel sudah lama terbit tapi pembacanya mentok 10–50 views/bulan",
              "Published article is stuck around 10–50 views/month"
            ),
            hint: tr(
              "Perlu diagnosis penyebab Zero-Click, judul baru, dan suntikan data pembeda.",
              "Diagnose Zero-Click causes, test new angles, and inject human Information Gain."
            ),
            scores: { rescue: 6, links: 1 },
          },
          {
            id: "q2-a-brief",
            label: tr(
              "Topik sudah pasti & aman — mau langsung buat outline H2–H3 + Schema",
              "Topic is validated — ready to generate an H2–H3 outline + Schema"
            ),
            hint: tr(
              "Siap menyusun struktur penulisan, catatan slot iklan, dan FAQ JSON-LD.",
              "Generate writing outline, safe ad-slot placement notes, and FAQ JSON-LD."
            ),
            scores: { brief: 6, links: 1 },
          },
        ],
      },
      ideator: {
        title: tr(
          "02. Bahan apa yang ingin Anda analisis menjadi peluang Kalkulator / Micro-Tool?",
          "02. Which input do you want to analyze for Calculator / Micro-Tool ideas?"
        ),
        subtitle: tr(
          "Ideator Micro-Tool menerima 1 sampai 3 bahan sekaligus untuk menemukan tool interaktif terbaik.",
          "Micro-Tool Ideator accepts 1 to 3 inputs at once to recommend high-value interactive tools."
        ),
        options: [
          {
            id: "q2-i-domain",
            label: tr(
              "Punya nama domain atau subdomain (mis. kpr.web.id / berat.my.id) & ingin gali ide tool",
              "Have a domain or subdomain (e.g., calc.site.com) & want tool ideas"
            ),
            hint: tr(
              "Analisis struktur domain/subdomain serta estimasi daya tahan era AI Answer & AI Chat.",
              "Analyze domain/subdomain structure and durability against AI Answers & AI Chat."
            ),
            scores: { toolideas: 6, domains: 2 },
          },
          {
            id: "q2-i-topic",
            label: tr(
              "Punya topik/tema niche tertentu dan mau tahu kalkulator apa yang paling dicari",
              "Have a niche topic/theme and want to find the highest-demand calculators"
            ),
            hint: tr(
              "Mengubah topik bacaan pasif menjadi simulasi interaktif ber-dwell-time tinggi.",
              "Turn passive reading topics into high-dwell-time interactive simulations."
            ),
            scores: { toolideas: 6, adsense_widget: 2 },
          },
          {
            id: "q2-i-title",
            label: tr(
              "Punya judul artikel spesifik yang ingin diubah/dilengkapi kalkulator pendamping",
              "Have a specific article title to upgrade with an embedded companion calculator"
            ),
            hint: tr(
              "Mencari peluang kalkulator dari judul artikel tertentu agar pembaca tidak cukup baca ringkasan AI.",
              "Extract calculator hooks from an article title so users cannot skip clicking via AI summaries."
            ),
            scores: { toolideas: 6, brief: 2, aiguard: 1 },
          },
          {
            id: "q2-i-ready",
            label: tr(
              "Ide kalkulatornya sudah ketemu & tinggal langsung membuat kode HTML/JS siap tempel",
              "Already have a calculator idea & want ready-to-paste HTML/JS code right now"
            ),
            hint: tr(
              "Langsung menuju Generator Micro-Tool HTML/JS di Lab AdSense untuk merakit dan mencoba pratinjau.",
              "Go straight to the HTML/JS Micro-Tool Generator inside AdSense Lab with live preview."
            ),
            scores: { adsense_widget: 6, toolideas: 1 },
          },
        ],
      },
      domain: {
        title: tr(
          "02. Apa keputusan atau pemeriksaan terpenting untuk domain Anda hari ini?",
          "02. What is the most important check or decision for your domains today?"
        ),
        subtitle: tr(
          "Pilih tugas yang paling ingin diselesaikan terlebih dahulu.",
          "Pick the workflow you want to complete first."
        ),
        options: [
          {
            id: "q2-d-daily",
            label: tr(
              "Mau tahu 3–5 domain mana yang paling mendesak digarap hari ini & cek SERP",
              "See which 3–5 domains are most urgent today & run SERP checks"
            ),
            hint: tr(
              "Panduan alokasi menit harian, Cek Cepat Grounding SERP, 1-klik Google, dan impor GSC.",
              "Daily time allocation, Quick SERP Grounding, 1-click Google queries, and GSC import."
            ),
            scores: { daily: 6, domains: 1 },
          },
          {
            id: "q2-d-stock",
            label: tr(
              "Mau menyaring inventaris domain, skor AdSense, RDAP umur, & cek halaman parkir",
              "Filter domain inventory, AdSense scores, RDAP age, & parking detection"
            ),
            hint: tr(
              "Filter domain berdasarkan niche, skor legal/demonetisasi, dan audit footprint massal.",
              "Filter domains by niche, legal/demonetization risk, and batch footprint auditing."
            ),
            scores: { domains: 6, daily: 1 },
          },
          {
            id: "q2-d-ai",
            label: tr(
              "Mau menganalisis nama domain/subdomain & topik agar keluar ide kalkulator/micro-tool",
              "Analyze domain/subdomain names & topics for calculator/micro-tool opportunities"
            ),
            hint: tr(
              "Mencari peluang micro-tool interaktif dari domain/subdomain sebelum menulis artikel biasa.",
              "Find interactive utility concepts tailored to each domain before writing generic posts."
            ),
            scores: { toolideas: 6, domains: 2, adsense_widget: 2 },
          },
          {
            id: "q2-d-build",
            label: tr(
              "Sudah punya ide kalkulator pasti dan ingin langsung generate kode HTML/JS",
              "Already picked a calculator concept and ready to generate HTML/JS code"
            ),
            hint: tr(
              "Menghasilkan kode widget HTML/JS mandiri untuk langsung dipasang ke domain tersebut.",
              "Generate standalone HTML/JS widget code ready to deploy onto that domain."
            ),
            scores: { adsense_widget: 6, brief: 2 },
          },
        ],
      },
      monetisasi: {
        title: tr(
          "02. Kendala monetisasi atau target mana yang paling mengganggu Anda?",
          "02. Which monetization bottleneck or goal is top priority?"
        ),
        subtitle: tr(
          "Pilih yang paling sesuai dengan kondisi blog atau akun AdSense Anda.",
          "Select the option matching your current site or AdSense account."
        ),
        options: [
          {
            id: "q2-m-target",
            label: tr(
              "Belum punya gambaran berapa views & artikel untuk mencapai target Rp/bulan",
              "Need to calculate how many views & articles are needed for my monthly revenue goal"
            ),
            hint: tr(
              "Simulasi matematis target penghasilan vs RPM dan audit kesehatan portofolio.",
              "Mathematical revenue vs. RPM modeling and portfolio health breakdown."
            ),
            scores: { dashboard: 6, glossary: 1 },
          },
          {
            id: "q2-m-gado",
            label: tr(
              "Blog terlanjur gado-gado (banyak niche) sehingga CPC & RPM terasa kecil",
              "Multi-niche blog suffers from scattered authority and low CPC/RPM"
            ),
            hint: tr(
              "Membutuhkan tema jembatan (Niche Bridging) agar pengiklan premium mau menawar mahal.",
              "Build a unifying Niche Bridge so high-bid advertisers compete for your inventory."
            ),
            scores: { adsense_bridge: 6, links: 1 },
          },
          {
            id: "q2-m-tool",
            label: tr(
              "Mau analisis topik/judul artikel untuk cari peluang kalkulator & bikin Micro-Tool",
              "Analyze topics/titles for calculator opportunities & build a Micro-Tool"
            ),
            hint: tr(
              "Menggali ide kalkulator interaktif dari domain/tema/judul agar user betah dan tidak pindah ke AI Chat.",
              "Scout interactive tool ideas to lift dwell time and prevent users defecting to AI Chat."
            ),
            scores: { toolideas: 5, adsense_widget: 4, aiguard: 1 },
          },
          {
            id: "q2-m-istilah",
            label: tr(
              "Masih bingung arti CPM, RPM, CPC, views < 1.000, atau bayaran tanpa klik iklan",
              "Unsure about CPM, RPM, CPC, <1,000 views payout, or impression-based earnings"
            ),
            hint: tr(
              "Ingin simulasi interaktif angka RPM/CPM/CPC dan meluruskan mitos pemula.",
              "Test real RPM/CPM/CPC math in a simulator and clear up common AdSense myths."
            ),
            scores: { glossary: 6, dashboard: 1 },
          },
        ],
      },
      struktur: {
        title: tr(
          "02. Bagian struktur blog atau pemahaman mana yang ingin Anda bereskan?",
          "02. Which part of your site structure or knowledge base do you want to fix?"
        ),
        subtitle: tr(
          "Semua elemen teknis blog & strategi linking tersedia di satu alur.",
          "Technical readiness, linking architecture, and terminology are covered here."
        ),
        options: [
          {
            id: "q2-s-internal",
            label: tr(
              "Merancang peta internal link antar-artikel (Silo / Hub & Spoke)",
              "Design an internal linking map across articles (Silo / Hub & Spoke)"
            ),
            hint: tr(
              "Mengalirkan otoritas halaman ramai ke artikel komersial ber-CPC tinggi.",
              "Channel authority from high-traffic posts to high-CPC commercial pages."
            ),
            scores: { links: 6, brief: 1 },
          },
          {
            id: "q2-s-kit",
            label: tr(
              "Mengecek kelengkapan blog (tags, profil penulis, komentar, share, sitemap XML, JSON-LD)",
              "Audit blog readiness (tags, author bio, comments, share buttons, XML sitemap, JSON-LD)"
            ),
            hint: tr(
              "Audit 10 elemen wajib blog agar lolos review AdSense dan mudah dirayapi mesin pencari.",
              "Run the 10-point readiness checklist for AdSense approval and clean crawling."
            ),
            scores: { links: 6, domains: 1 },
          },
          {
            id: "q2-s-network",
            label: tr(
              "Menghubungkan banyak blog milik sendiri atau kerjasama backlink dengan blog lain",
              "Interlink multiple owned sites or plan safe partner outreach"
            ),
            hint: tr(
              "Template outreach kerjasama, pola aman bebas jejak PBN, dan daftar larangan Google Spam.",
              "Safe outreach templates, footprint-free multi-site linking, and Link Spam guardrails."
            ),
            scores: { links: 6 },
          },
          {
            id: "q2-s-glossary",
            label: tr(
              "Memahami istilah & miskonsepsi teknis AdSense, SEO, serta Zero-Click AI",
              "Understand AdSense, SEO, and Zero-Click AI terms and myths"
            ),
            hint: tr(
              "Penjelasan sederhana untuk pemula tentang RPM, Crawled-Not-Indexed, dan metrik penting.",
              "Plain-language explanations of RPM, Crawled-Not-Indexed, and core publisher metrics."
            ),
            scores: { glossary: 6 },
          },
        ],
      },
    }),
    [tr]
  );

  const question3ByTrack = useMemo<
    Record<TrackId, { title: string; subtitle: string; options: QuizOption[] }>
  >(
    () => ({
      artikel: {
        title: tr(
          "03. Apa prioritas lanjutan Anda setelah langkah pertama selesai?",
          "03. What is your next priority once step 1 is done?"
        ),
        subtitle: tr(
          "Menentukan urutan tool lanjutan (Langkah 2 & 3) agar pekerjaan tidak berhenti di tengah jalan.",
          "Sets your follow-up steps (#2 & #3) so momentum continues seamlessly."
        ),
        options: [
          {
            id: "q3-a-brief",
            label: tr(
              "Segera menyusun kerangka penulisan + FAQ JSON-LD yang siap dikerjakan",
              "Draft an execution-ready outline + FAQ JSON-LD right away"
            ),
            hint: tr(
              "Menghasilkan outline anti-AI dan catatan penempatan iklan.",
              "Produces an anti-AI H2–H3 brief with safe ad placement notes."
            ),
            scores: { brief: 3, links: 1 },
          },
          {
            id: "q3-a-tool",
            label: tr(
              "Menyisipkan kalkulator/micro-tool agar pembaca tidak cukup baca ringkasan AI",
              "Embed a calculator/micro-tool so AI summaries can't replace your page"
            ),
            hint: tr(
              "Memberikan alasan kuat bagi user untuk mengklik masuk ke halaman Anda.",
              "Gives searchers an interactive reason to click through to your site."
            ),
            scores: { adsense_widget: 3, aiguard: 1 },
          },
          {
            id: "q3-a-trends",
            label: tr(
              "Memetakan pergeseran minat pembaca & tren IT agar tidak salah memilih format",
              "Map reader shifts & IT trends so you pick the right content format"
            ),
            hint: tr(
              "Memeriksa apakah format tutorial biasa sudah ditinggalkan di niche Anda.",
              "Verify whether basic tutorials are declining in your niche."
            ),
            scores: { trends: 4, gtrends: 1 },
          },
          {
            id: "q3-a-target",
            label: tr(
              "Menghubungkan artikel ke matriks internal link & target kalkulator penghasilan",
              "Connect posts to your internal link matrix & revenue target model"
            ),
            hint: tr(
              "Mengukur dampak traffic terhadap target RPM bulanan.",
              "Measure how traffic gains advance your monthly RPM goal."
            ),
            scores: { links: 2, dashboard: 3 },
          },
        ],
      },
      ideator: {
        title: tr(
          "03. Setelah peluang kalkulator ditemukan, langkah eksekusi Anda selanjutnya apa?",
          "03. Once calculator opportunities are identified, what's your next action?"
        ),
        subtitle: tr(
          "Menentukan tombol shortcut lanjutan setelah keluar rekomendasi dari Ideator Micro-Tool.",
          "Chooses the follow-up shortcuts right after Micro-Tool Ideator outputs your ideas."
        ),
        options: [
          {
            id: "q3-i-codegen",
            label: tr(
              "Langsung generate kode HTML/JS kalkulator siap tempel ke WordPress / Blogger",
              "Immediately generate paste-ready HTML/JS code for WordPress / Blogger"
            ),
            hint: tr(
              "Membawa peluang terpilih langsung ke Generator Micro-Tool HTML/JS.",
              "Sends your chosen concept directly to the HTML/JS Micro-Tool Generator."
            ),
            scores: { adsense_widget: 4, toolideas: 1 },
          },
          {
            id: "q3-i-brief",
            label: tr(
              "Membuat brief artikel pendamping (H2–H3 & FAQ JSON-LD) di sekitar kalkulator",
              "Generate a companion SEO article brief (H2–H3 & FAQ JSON-LD) around the tool"
            ),
            hint: tr(
              "Agar halaman tool punya konteks SEO yang kuat untuk menyalip kompetitor.",
              "Gives your tool page strong editorial context to outrank competitors."
            ),
            scores: { brief: 4, toolideas: 1 },
          },
          {
            id: "q3-i-domain",
            label: tr(
              "Mencocokkan ide tool ke daftar stok domain & jadwal Instruksi Harian",
              "Match the tool idea to your domain inventory & Daily Instructions queue"
            ),
            hint: tr(
              "Memeriksa apakah domain terkait sudah siap DNS, SSL, dan 4 halaman wajib AdSense.",
              "Verify DNS, SSL, and mandatory AdSense pages on the target domain."
            ),
            scores: { domains: 3, daily: 2 },
          },
        ],
      },
      domain: {
        title: tr(
          "03. Bagaimana gaya kerja Anda untuk domain tersebut hari ini?",
          "03. How do you prefer to tackle your domain queue today?"
        ),
        subtitle: tr(
          "Membantu memilih apakah mulai dari audit daftar stok atau langsung antrean aksi.",
          "Decides whether to start with a full inventory audit or the priority queue."
        ),
        options: [
          {
            id: "q3-d-urgent",
            label: tr(
              "Mau langsung fokus ke domain dengan masa aktif <= 60 hari atau hampir daftar AdSense",
              "Focus right away on domains expiring in <= 60 days or close to AdSense review"
            ),
            hint: tr(
              "Prioritas tinggi agar tidak telat perpanjang atau salah memperpanjang domain kosong.",
              "Avoid missing critical renewals or wasting budget on low-value empty domains."
            ),
            scores: { daily: 4 },
          },
          {
            id: "q3-d-audit",
            label: tr(
              "Mau periksa status DNS, SSL, halaman wajib AdSense & ekspor CSV/JSON D1",
              "Audit DNS, SSL, mandatory AdSense pages & export CSV/D1 JSON"
            ),
            hint: tr(
              "Melihat tabel inventaris lengkap sambil menyaring potensi risiko hukum.",
              "Inspect the full inventory table and filter legal/demonetization risks."
            ),
            scores: { domains: 4 },
          },
          {
            id: "q3-d-content",
            label: tr(
              "Domain sudah siap teknisnya, sekarang butuh konten pilar atau micro-tool pertama",
              "Technical setup is ready — now I need a pillar post or first micro-tool"
            ),
            hint: tr(
              "Memulai produksi aset agar domain naik dari Level 1–2 menuju Level 3–4.",
              "Start shipping assets to move the domain from Level 1–2 to Level 3–4."
            ),
            scores: { brief: 3, adsense_widget: 3 },
          },
        ],
      },
      monetisasi: {
        title: tr(
          "03. Berapa banyak waktu yang ingin Anda alokasikan sekarang?",
          "03. How much time do you have available right now?"
        ),
        subtitle: tr(
          "Menyesuaikan apakah mulai dari simulasi/pemahaman cepat atau eksekusi teknis.",
          "Balances quick math calibration versus hands-on technical execution."
        ),
        options: [
          {
            id: "q3-m-quick",
            label: tr(
              "10–15 menit: cek angka realistis views/RPM & luruskan istilah dulu",
              "10–15 mins: check realistic views/RPM targets & clarify core terms"
            ),
            hint: tr(
              "Cocok untuk menyusun target kerja sebelum menulis atau merombak blog.",
              "Ideal for setting clear baselines before editing or writing."
            ),
            scores: { dashboard: 3, glossary: 2 },
          },
          {
            id: "q3-m-medium",
            label: tr(
              "30–45 menit: susun strategi niche bridge & rencana artikel ber-CPC tinggi",
              "30–45 mins: design a niche bridge & high-CPC content plan"
            ),
            hint: tr(
              "Cocok untuk mengubah blog gado-gado menjadi otoritas yang lebih terarah.",
              "Ideal for unifying a multi-niche site into focused commercial hubs."
            ),
            scores: { adsense_bridge: 3, brief: 2 },
          },
          {
            id: "q3-m-build",
            label: tr(
              "Siap eksekusi: langsung buat 1 micro-tool HTML/JS atau optimasi slot iklan",
              "Ready to build: ship 1 HTML/JS micro-tool or optimize ad placements today"
            ),
            hint: tr(
              "Menghasilkan kode interaktif langsung yang bisa di-embed hari ini.",
              "Outputs ready-to-embed interactive code you can publish immediately."
            ),
            scores: { adsense_widget: 3, rescue: 1 },
          },
        ],
      },
      struktur: {
        title: tr(
          "03. Setelah struktur atau pemahaman beres, langkah berikutnya apa?",
          "03. After structure or fundamentals are clear, what's next?"
        ),
        subtitle: tr(
          "Memilih tool pendamping agar trafik mulai mengalir ke struktur yang baru dirapikan.",
          "Picks the follow-up tool to drive organic traffic into your cleaner structure."
        ),
        options: [
          {
            id: "q3-s-rescue",
            label: tr(
              "Menghidupkan artikel sepi agar ikut mengalirkan trafik ke halaman pilar",
              "Revive low-traffic posts so they pass traffic to your pillar pages"
            ),
            hint: tr(
              "Audit artikel yang sudah ada supaya internal link punya energi trafik nyata.",
              "Fix existing articles so internal links carry real reader flow."
            ),
            scores: { rescue: 3 },
          },
          {
            id: "q3-s-brief",
            label: tr(
              "Membuat brief artikel pilar baru sebagai pusat tautan (Hub)",
              "Create a new pillar brief as a central linking Hub"
            ),
            hint: tr(
              "Menambah artikel pengikat lengkap dengan schema FAQ JSON-LD.",
              "Add an anchor article complete with FAQ JSON-LD schema."
            ),
            scores: { brief: 3 },
          },
          {
            id: "q3-s-domain",
            label: tr(
              "Mengaplikasikan standar kelengkapan blog ini ke daftar domain stok saya",
              "Apply this technical checklist across my domain inventory"
            ),
            hint: tr(
              "Mengecek domain mana saja yang belum punya halaman About/Contact/Privacy/Disclaimer.",
              "Spot which domains lack mandatory About/Contact/Privacy/Disclaimer pages."
            ),
            scores: { domains: 2, daily: 2 },
          },
        ],
      },
    }),
    [tr]
  );

  const quickScenarioShortcuts = useMemo(
    () => [
      {
        scenario: tr(
          "Ragu apakah judul bakal digantikan AI Search Overview",
          "Unsure if your title will be replaced by AI Search Overview"
        ),
        toolKey: "aiguard",
      },
      {
        scenario: tr(
          "Punya banyak domain & bingung mulai garap yang mana hari ini",
          "Have many domains & unsure which ones to work on today"
        ),
        toolKey: "daily",
      },
      {
        scenario: tr(
          "Mau filter stok domain, cek umur RDAP & audit DNS/SSL/halaman wajib",
          "Filter domain stock, check RDAP age & run live DNS/SSL/page audits"
        ),
        toolKey: "domains",
      },
      {
        scenario: tr(
          "Artikel sudah terbit tapi sepi 10–50 views/bulan",
          "Published article is stuck around 10–50 views/month"
        ),
        toolKey: "rescue",
      },
      {
        scenario: tr(
          "Cari ide konten dari Google Trends & jaga rasio evergreen",
          "Find content ideas from Google Trends & balance evergreen ratio"
        ),
        toolKey: "gtrends",
      },
      {
        scenario: tr(
          "Analisis domain/subdomain, tema, atau judul artikel untuk cari peluang kalkulator/micro-tool",
          "Analyze domain/subdomain, theme, or title for calculator/micro-tool ideas"
        ),
        toolKey: "toolideas",
      },
      {
        scenario: tr(
          "Sudah punya ide kalkulator & ingin langsung generate kode HTML/JS siap tempel",
          "Have a calculator idea & want paste-ready HTML/JS widget code"
        ),
        toolKey: "adsense_widget",
      },
      {
        scenario: tr(
          "Blog gado-gado ingin fokus ke topik ber-CPC/RPM tinggi",
          "Unify a multi-niche blog around higher-CPC/RPM topics"
        ),
        toolKey: "adsense_bridge",
      },
      {
        scenario: tr(
          "Topik sudah siap dan mau susun outline H2–H3 + FAQ JSON-LD",
          "Validated topic ready for H2–H3 outline + FAQ JSON-LD"
        ),
        toolKey: "brief",
      },
      {
        scenario: tr(
          "Rapikan internal link Silo, Sitemap XML, Profil Penulis & Lintas-Blog",
          "Organize Silo links, XML Sitemap, Author Bio & Safe Multi-Site Links"
        ),
        toolKey: "links",
      },
      {
        scenario: tr(
          "Hitung target views & RPM untuk capai penghasilan bulanan",
          "Calculate target views & RPM to reach your monthly income goal"
        ),
        toolKey: "dashboard",
      },
      {
        scenario: tr(
          "Bingung arti CPM, RPM, CPC, views < 1.000 & mitos AdSense",
          "Understand CPM, RPM, CPC, <1,000 views payouts & AdSense myths"
        ),
        toolKey: "glossary",
      },
      {
        scenario: tr(
          "Cek pergeseran pembaca & tren IT di Indonesia / Global",
          "Check reader shifts & IT trends across Indonesia / Global markets"
        ),
        toolKey: "trends",
      },
    ],
    [tr]
  );

  const currentStep = useMemo(() => {
    if (!q1OptionId || !selectedTrack) return 1;
    if (!q2OptionId) return 2;
    if (!q3OptionId) return 3;
    return 4;
  }, [q1OptionId, q2OptionId, q3OptionId, selectedTrack]);

  const quizResult = useMemo(() => {
    if (currentStep !== 4 || !selectedTrack) return null;

    const scoreMap: Record<string, number> = {};
    const addScores = (scores: Partial<Record<string, number>>) => {
      for (const [k, v] of Object.entries(scores)) {
        if (typeof v === "number") {
          scoreMap[k] = (scoreMap[k] ?? 0) + v;
        }
      }
    };

    const opt1 = question1.options.find((o) => o.id === q1OptionId);
    const opt2 = question2ByTrack[selectedTrack].options.find(
      (o) => o.id === q2OptionId
    );
    const opt3 = question3ByTrack[selectedTrack].options.find(
      (o) => o.id === q3OptionId
    );

    if (opt1) addScores(opt1.scores);
    if (opt2) addScores(opt2.scores);
    if (opt3) addScores(opt3.scores);

    const ranked = Object.entries(scoreMap)
      .sort((a, b) => b[1] - a[1])
      .map(([key]) => toolCatalog[key])
      .filter((item): item is ToolCatalogItem => Boolean(item));

    const primary = ranked[0] ?? toolCatalog.dashboard;
    const secondary = ranked.slice(1, 3);

    return {
      primary,
      secondary,
      answersSummary: {
        q1: opt1?.label || "",
        q2: opt2?.label || "",
        q3: opt3?.label || "",
      },
    };
  }, [
    currentStep,
    q1OptionId,
    q2OptionId,
    q3OptionId,
    question1.options,
    question2ByTrack,
    question3ByTrack,
    selectedTrack,
    toolCatalog,
  ]);

  const handleReset = () => {
    setSelectedTrack(null);
    setQ1OptionId(null);
    setQ2OptionId(null);
    setQ3OptionId(null);
  };

  const handleBack = () => {
    if (currentStep === 4) {
      setQ3OptionId(null);
    } else if (currentStep === 3) {
      setQ2OptionId(null);
    } else if (currentStep === 2) {
      setQ1OptionId(null);
      setSelectedTrack(null);
    }
  };

  const buildAiPrompt = useCallback(() => {
    if (!quizResult) {
      return isEn
        ? `Act as a Webmaster & AdSense Publisher Productivity Consultant.
I use AI SHIELD COMMANDER with modules: Content Advisors, AI Risk Detector, Traffic Rescue, Google Trends Validator, IT & Trend Radar, AdSense Lab & Micro-Tool Generator, Micro-Tool Ideator (domain/subdomain, theme & title analysis), Brief Architect, Link & Structure Architect, Domain Stock, Daily Instructions, and Glossary & Myths.

Help me structure a practical 60-minute daily execution schedule so my blogs and domains grow organic traffic and pass AdSense without colliding with AI Search Overviews.`
        : `Bertindaklah sebagai Konsultan Produktivitas Webmaster & Publisher AdSense.
Saya memiliki web application AI SHIELD COMMANDER dengan modul: Content Advisors, Detektor Risiko AI, Bedah Traffic, Validator Google Trends, Radar Tren & IT, Lab AdSense & Micro-Tool, Ideator Micro-Tool (analisis domain/subdomain, tema & judul artikel), Arsitek Brief, Arsitek Link & Struktur, Stok Domain, Instruksi Harian, dan Kamus & Miskonsepsi.

Bantu saya menyusun jadwal urutan eksekusi harian selama 60 menit agar blog dan stok domain saya cepat menghasilkan trafik organik dan lolos AdSense tanpa bentrok dengan AI Search Overview.`;
    }

    return isEn
      ? `Act as a Content Strategy & AdSense Webmaster Consultant.

MY CURRENT SITUATION (AI SHIELD COMMANDER SCENARIO QUIZ):
1. Primary Focus: ${quizResult.answersSummary.q1}
2. Current Stage/Bottleneck: ${quizResult.answersSummary.q2}
3. Follow-Up Priority: ${quizResult.answersSummary.q3}

RECOMMENDED TOOL WORKFLOW:
- Step 1 (Primary): ${quizResult.primary.name} — ${quizResult.primary.shortRole}
${quizResult.secondary
  .map((s, idx) => `- Step ${idx + 2}: ${s.name} — ${s.shortRole}`)
  .join("\n")}

YOUR TASK:
1. Give me a practical 30–45 minute step-by-step action plan starting from "${quizResult.primary.name}" tailored to my scenario above.
2. List common beginner mistakes to avoid in this scenario so I don't waste effort on topics consumed by AI Search or violate AdSense policies.
3. Provide a quick checklist of inputs I should prepare before opening the tool.`
      : `Bertindaklah sebagai Konsultan Strategi Konten & Webmaster AdSense.

KONDISI SAYA SAAT INI (HASIL QUIZ SKENARIO AI SHIELD COMMANDER):
1. Fokus Pekerjaan: ${quizResult.answersSummary.q1}
2. Masalah/Tahap Utama: ${quizResult.answersSummary.q2}
3. Prioritas Lanjutan: ${quizResult.answersSummary.q3}

REKOMENDASI URUTAN TOOL YANG SAYA PILIH:
- Langkah 1 (Utama): ${quizResult.primary.name} — ${quizResult.primary.shortRole}
${quizResult.secondary
  .map((s, idx) => `- Langkah ${idx + 2}: ${s.name} — ${s.shortRole}`)
  .join("\n")}

TUGAS ANDA:
1. Berikan panduan kerja praktis langkah demi langkah (estimasi 30–45 menit) dimulai dari "${quizResult.primary.name}" berdasarkan skenario saya di atas.
2. Jelaskan kesalahan pemula yang harus saya hindari pada skenario ini agar tidak membuang waktu pada artikel/domain yang dirangkum AI Search atau melanggar kebijakan AdSense.
3. Siapkan daftar input data apa saja yang perlu saya siapkan sebelum membuka modul tersebut.`;
  }, [isEn, quizResult]);

  return (
    <div className="space-y-6 w-full">
      {/* Intro Header & Progress Bar */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-emerald-700">
              {tr("Panduan Skenario Interaktif", "Interactive Scenario Guide")}{" "}
              <span aria-hidden="true">·</span>{" "}
              {tr("3 Pertanyaan Cepat", "3 Quick Questions")}
            </p>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 mt-1">
              {tr(
                "Quiz Pilih Tool: Tentukan Mau Mulai Dari Mana Hari Ini",
                "Tool Picker Quiz: Decide Where to Start Today"
              )}
            </h1>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              {tr(
                "Jawab 3 pertanyaan singkat sesuai kondisi blog atau stok domain Anda sekarang. Sistem langsung menyimpulkan tujuan utama Anda dan menyediakan shortcut ke tool yang tepat beserta langkah lanjutannya.",
                "Answer 3 quick questions about your site or domain queue today. We immediately summarize your goal and provide direct shortcuts to the best starting module and next steps."
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {tr("Kembali", "Back")}
              </button>
            )}
            {(q1OptionId || q2OptionId || q3OptionId) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {tr("Ulangi Quiz", "Restart Quiz")}
              </button>
            )}
          </div>
        </div>

        {/* Clean Progress Step Indicator */}
        <div className="space-y-1.5 pt-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
            <span>
              {currentStep <= 3
                ? tr(
                    `Pertanyaan ${currentStep} dari 3`,
                    `Question ${currentStep} of 3`
                  )
                : tr(
                    "Selesai · Kesimpulan Skenario Siap",
                    "Complete · Scenario Recommendation Ready"
                  )}
            </span>
            <span>
              {currentStep === 1
                ? "0%"
                : currentStep === 2
                ? "33%"
                : currentStep === 3
                ? "67%"
                : "100%"}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{
                width:
                  currentStep === 1
                    ? "8%"
                    : currentStep === 2
                    ? "35%"
                    : currentStep === 3
                    ? "68%"
                    : "100%",
              }}
            />
          </div>
        </div>
      </section>

      {/* Active Quiz Card OR Quiz Result */}
      {currentStep === 1 && (
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {question1.title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {question1.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {question1.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedTrack(opt.track);
                  setQ1OptionId(opt.id);
                  setQ2OptionId(null);
                  setQ3OptionId(null);
                }}
                className="text-left p-4 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-400 rounded-lg transition-colors space-y-1.5 group"
              >
                <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-800">
                  {opt.label}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {opt.hint}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {currentStep === 2 && selectedTrack && (
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {question2ByTrack[selectedTrack].title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {question2ByTrack[selectedTrack].subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {question2ByTrack[selectedTrack].options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQ2OptionId(opt.id)}
                className="text-left p-4 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-400 rounded-lg transition-colors space-y-1.5 group"
              >
                <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-800">
                  {opt.label}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {opt.hint}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {currentStep === 3 && selectedTrack && (
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {question3ByTrack[selectedTrack].title}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {question3ByTrack[selectedTrack].subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {question3ByTrack[selectedTrack].options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQ3OptionId(opt.id)}
                className="text-left p-4 bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-400 rounded-lg transition-colors space-y-1.5 group"
              >
                <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-800">
                  {opt.label}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {opt.hint}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {currentStep === 4 && quizResult && (
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
          {/* Primary Conclusion & Direct Shortcut */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 pb-5 border-b border-slate-200">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-medium text-emerald-700">
                {tr("Kesimpulan Skenario Anda", "Your Scenario Verdict")}{" "}
                <span aria-hidden="true">·</span>{" "}
                {tr("Langkah 1 (Prioritas Utama)", "Step 1 (Top Priority)")}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {tr("Mulai dari:", "Start with:")} {quizResult.primary.name}
              </h2>
              <p className="text-xs font-medium text-slate-700">
                {quizResult.primary.shortRole}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>
                  {tr("Mengapa ini paling cocok:", "Why this fits best:")}
                </strong>{" "}
                {quizResult.primary.whenToUse}
              </p>
              <p className="text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-md p-3 leading-relaxed">
                <strong>
                  {tr(
                    "Yang perlu Anda lakukan pertama kali begitu masuk:",
                    "First action to take once inside:"
                  )}
                </strong>{" "}
                {quizResult.primary.firstAction}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateTarget(quizResult.primary.target)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-md transition-colors whitespace-nowrap"
              >
                {tr("Buka", "Open")} {quizResult.primary.name}{" "}
                {tr("Sekarang", "Now")}
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {tr("Coba Skenario Lain", "Try Another Scenario")}
              </button>
            </div>
          </div>

          {/* Summary of Chosen Answers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600">
            <div className="p-3 bg-slate-50 rounded-md">
              <span className="font-semibold text-slate-800 block mb-0.5">
                {tr("Fokus Utama:", "Primary Focus:")}
              </span>
              {quizResult.answersSummary.q1}
            </div>
            <div className="p-3 bg-slate-50 rounded-md">
              <span className="font-semibold text-slate-800 block mb-0.5">
                {tr("Kondisi Saat Ini:", "Current Condition:")}
              </span>
              {quizResult.answersSummary.q2}
            </div>
            <div className="p-3 bg-slate-50 rounded-md">
              <span className="font-semibold text-slate-800 block mb-0.5">
                {tr("Target Lanjutan:", "Follow-Up Goal:")}
              </span>
              {quizResult.answersSummary.q3}
            </div>
          </div>

          {/* Secondary / Next-Step Tools */}
          {quizResult.secondary.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                {tr(
                  "Rekomendasi Alur Lanjutan Setelah Langkah 1 Selesai:",
                  "Recommended Follow-Up Tools After Step 1:"
                )}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quizResult.secondary.map((tool, idx) => (
                  <div
                    key={tool.id}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-md flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-slate-500 tabular-nums">
                        {tr("Langkah", "Step")} {idx + 2}{" "}
                        <span aria-hidden="true">·</span> {tool.shortRole}
                      </p>
                      <h4 className="text-sm font-semibold text-slate-900">
                        {tool.name}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {tool.whenToUse}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigateTarget(tool.target)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline self-start"
                    >
                      {tr("Shortcut ke", "Go to")} {tool.name}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Quick Scenario Directory (Instant 1-Click Map) */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900 inline-flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-700" />
              {tr(
                "Peta Jalan Cepat: Semua Skenario & Shortcut Tool",
                "Quick Roadmap: All Scenarios & Direct Tool Shortcuts"
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {tr(
                "Sudah tahu mau ngapain? Klik langsung skenario di bawah untuk melompat ke tool terkait tanpa menunggu quiz.",
                "Already know what you need? Jump straight to the right tool without waiting for the quiz."
              )}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {quickScenarioShortcuts.length}{" "}
            {tr("skenario siap pakai", "ready scenarios")}
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {quickScenarioShortcuts.map((row) => {
            const tool = toolCatalog[row.toolKey];
            return (
              <div
                key={row.toolKey}
                className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-slate-900">
                    {row.scenario}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {tr("Gunakan:", "Use:")}{" "}
                    <strong className="text-slate-700">{tool.name}</strong>{" "}
                    <span aria-hidden="true">·</span> {tool.shortRole}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateTarget(tool.target)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  {tr("Buka", "Open")} {tool.name}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Auto-Generate AI Prompt Bridge */}
      <AiPromptBridgeBox
        toolLabel={tr(
          "Quiz Pilih Tool & Rencana Kerja",
          "Tool Picker Quiz & Action Plan"
        )}
        buildPrompt={buildAiPrompt}
      />
    </div>
  );
};
