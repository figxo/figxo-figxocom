import type { BlogArticle, SurvivalConfig } from "../types/blogger";

export interface NicheRpmPreset {
  id: string;
  label: string;
  market: "ID" | "Global";
  avgRpmIdr: number;
  note: string;
}

export const NICHE_RPM_PRESETS: NicheRpmPreset[] = [
  {
    id: "id-lifestyle",
    label: "Gaya Hidup & Tutorial Umum (ID)",
    market: "ID",
    avgRpmIdr: 8500,
    note: "RPM rata-rata Indonesia Rp 6.000–11.000 per 1.000 tayangan.",
  },
  {
    id: "id-tech",
    label: "Teknologi, Gadget & Coding (ID)",
    market: "ID",
    avgRpmIdr: 16500,
    note: "RPM lebih baik karena pengiklan SaaS, cloud, dan gadget.",
  },
  {
    id: "id-finance",
    label: "Keuangan, Pajak & Investasi (ID)",
    market: "ID",
    avgRpmIdr: 28000,
    note: "Salah satu niche lokal dengan CPC pengiklan tertinggi.",
  },
  {
    id: "global-tech",
    label: "Tech, AI Tools & Dev (Global EN)",
    market: "Global",
    avgRpmIdr: 145000,
    note: "Traffic Tier-1 berbahasa Inggris ($7–$14 RPM).",
  },
  {
    id: "global-saas",
    label: "B2B Software & Fintech (Global EN)",
    market: "Global",
    avgRpmIdr: 240000,
    note: "Niche premium pengiklan global ($12–$22 RPM).",
  },
];

export const DEFAULT_SURVIVAL_CONFIG: SurvivalConfig = {
  targetMonthlyIncomeIdr: 5000000,
  usdToIdr: 16000,
  avgRpmIdr: 16500,
  avgViewsPerArticle: 10,
  activeArticlesCount: 45,
  selectedPreset: "id-tech",
};

export const STARTER_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    title: "Cara Membuat Website HTML Sederhana untuk Pemula",
    url: "https://contohblog.com/cara-membuat-website-html",
    niche: "Coding & Tutorial",
    language: "id",
    monthlyViews: 10,
    currentRpmIdr: 11000,
    wordCount: 850,
    publishedYear: 2023,
    status: "zombie",
  },
  {
    id: "art-2",
    title: "7 Rekomendasi Aplikasi Catatan Keuangan Harian Gratis",
    url: "https://contohblog.com/aplikasi-catatan-keuangan",
    niche: "Keuangan & Bisnis",
    language: "id",
    monthlyViews: 14,
    currentRpmIdr: 24000,
    wordCount: 1100,
    publishedYear: 2024,
    status: "zombie",
  },
  {
    id: "art-3",
    title: "Pengertian Cloud Computing dan Manfaatnya untuk Bisnis Kecil",
    url: "https://contohblog.com/pengertian-cloud-computing",
    niche: "Teknologi & AI",
    language: "id",
    monthlyViews: 9,
    currentRpmIdr: 15000,
    wordCount: 720,
    publishedYear: 2022,
    status: "zombie",
  },
  {
    id: "art-4",
    title: "Simulasi Pajak Freelancer IT & Perbandingan Skema PPh 21 Terbaru",
    url: "https://contohblog.com/simulasi-pajak-freelancer-it",
    niche: "Keuangan & Bisnis",
    language: "id",
    monthlyViews: 420,
    currentRpmIdr: 31000,
    wordCount: 2100,
    publishedYear: 2025,
    status: "recovering",
  },
  {
    id: "art-5",
    title: "Self-Hosted n8n vs Make.com Cost Calculator for Small Agencies",
    url: "https://contohblog.com/en/n8n-vs-make-cost-calculator",
    niche: "Teknologi & AI",
    language: "en",
    monthlyViews: 890,
    currentRpmIdr: 155000,
    wordCount: 2450,
    publishedYear: 2026,
    status: "evergreen",
  },
];

export const SYSTEM_INTEGRATOR_CHECKLIST = [
  {
    id: "ads-txt",
    title: "Validasi file /ads.txt & Seller JSON",
    category: "Kepatuhan AdSense",
    impact: "Mencegah penahanan penayangan iklan & invalid inventory.",
  },
  {
    id: "cls-reserve",
    title: "Reservasi tinggi container iklan (min-height)",
    category: "Core Web Vitals (CLS)",
    impact: "Menjaga skor CLS < 0.1 agar artikel tidak turun peringkat di Google.",
  },
  {
    id: "lazy-ads",
    title: "Tunda eksekusi skrip iklan di bawah lipatan (Below the Fold)",
    category: "Kecepatan LCP & INP",
    impact: "Mempercepat waktu muat konten utama & mengurangi bounce rate pembaca.",
  },
  {
    id: "no-top-overload",
    title: "Batasi unit iklan di Above the Fold (maks. 1 unit atau tanpa iklan di atas H1)",
    category: "Pengalaman Pembaca",
    impact: "Menaikkan waktu baca (dwell time) sehingga sinyal kualitas halaman meningkat.",
  },
  {
    id: "micro-tool-embed",
    title: "Sematkan minimal 1 widget/kalkulator interaktif pada artikel pilar",
    category: "Retensi & Anti-AI",
    impact: "AI Overview tidak bisa menggantikan kalkulator interaktif—pengunjung wajib klik dan kembali.",
  },
  {
    id: "internal-hub",
    title: "Kelompokkan artikel multi-niche ke dalam Silo / Hub lintas-topik",
    category: "Arsitektur SEO",
    impact: "Menghilangkan kesan blog gado-gado dan memusatkan otoritas ke artikel ber-RPM tinggi.",
  },
];
