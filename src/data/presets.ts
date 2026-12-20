import type { BlogArticle, SurvivalConfig } from "../types/blogger";

export interface NicheRpmPreset {
  id: string;
  label: string;
  labelEn?: string;
  market: "ID" | "Global";
  avgRpmIdr: number;
  note: string;
}

export const NICHE_RPM_PRESETS: NicheRpmPreset[] = [
  {
    id: "id-lifestyle",
    label: "Gaya Hidup & Tutorial Umum (ID)",
    labelEn: "Lifestyle & General Tutorials (Local)",
    market: "ID",
    avgRpmIdr: 8500,
    note: "RPM rata-rata Indonesia Rp 6.000–11.000 per 1.000 tayangan.",
  },
  {
    id: "id-tech",
    label: "Teknologi, Gadget & Coding (ID)",
    labelEn: "Tech, Gadgets & Coding (Local)",
    market: "ID",
    avgRpmIdr: 16500,
    note: "RPM lebih baik karena pengiklan SaaS, cloud, dan gadget.",
  },
  {
    id: "id-finance",
    label: "Keuangan, Pajak & Investasi (ID)",
    labelEn: "Personal Finance, Tax & Investing (Local)",
    market: "ID",
    avgRpmIdr: 28000,
    note: "Salah satu niche lokal dengan CPC pengiklan tertinggi.",
  },
  {
    id: "global-tech",
    label: "Tech, AI Tools & Dev (Global EN)",
    labelEn: "Tech, AI Tools & Dev (Global EN)",
    market: "Global",
    avgRpmIdr: 145000,
    note: "Traffic Tier-1 berbahasa Inggris ($7–$14 RPM).",
  },
  {
    id: "global-saas",
    label: "B2B Software & Fintech (Global EN)",
    labelEn: "B2B Software & Fintech (Global EN)",
    market: "Global",
    avgRpmIdr: 240000,
    note: "Niche premium pengiklan global ($12–$22 RPM).",
  },
  {
    id: "global-travel",
    label: "Tour, Travel & Island Tourism (Global EN Tier-1)",
    labelEn: "Tour, Travel & Island Tourism (Global EN Tier-1)",
    market: "Global",
    avgRpmIdr: 185000,
    note: "Tier-1 AS/AU/Eropa: AdSense awal ~$8–$14 RPM, naik 3–5× di Journey/Mediavine/Raptive + komisi afiliasi $15–$50/booking.",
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

export const STARTER_ARTICLES_EN: BlogArticle[] = [
  {
    id: "art-1",
    title: "How to Build a Simple HTML Website for Beginners",
    url: "https://exampleblog.com/how-to-build-simple-html-website",
    niche: "Coding & Tutorials",
    language: "en",
    monthlyViews: 10,
    currentRpmIdr: 11000,
    wordCount: 850,
    publishedYear: 2023,
    status: "zombie",
  },
  {
    id: "art-2",
    title: "7 Free Daily Expense Tracker Apps Worth Trying",
    url: "https://exampleblog.com/free-expense-tracker-apps",
    niche: "Finance & Business",
    language: "en",
    monthlyViews: 14,
    currentRpmIdr: 24000,
    wordCount: 1100,
    publishedYear: 2024,
    status: "zombie",
  },
  {
    id: "art-3",
    title: "What Is Cloud Computing and Its Benefits for Small Businesses",
    url: "https://exampleblog.com/what-is-cloud-computing",
    niche: "Tech & AI",
    language: "en",
    monthlyViews: 9,
    currentRpmIdr: 15000,
    wordCount: 720,
    publishedYear: 2022,
    status: "zombie",
  },
  {
    id: "art-4",
    title: "Freelance Developer Tax Calculator & Deduction Checklist (2025)",
    url: "https://exampleblog.com/freelance-dev-tax-calculator",
    niche: "Finance & Business",
    language: "en",
    monthlyViews: 420,
    currentRpmIdr: 31000,
    wordCount: 2100,
    publishedYear: 2025,
    status: "recovering",
  },
  {
    id: "art-5",
    title: "Self-Hosted n8n vs Make.com Cost Calculator for Small Agencies",
    url: "https://exampleblog.com/n8n-vs-make-cost-calculator",
    niche: "Tech & AI",
    language: "en",
    monthlyViews: 890,
    currentRpmIdr: 155000,
    wordCount: 2450,
    publishedYear: 2026,
    status: "evergreen",
  },
];

const NICHE_EN_MAP: Record<string, string> = {
  "Teknologi & AI": "Tech & AI",
  "Teknologi & Coding": "Tech & Coding",
  "Coding & Tutorial": "Coding & Tutorials",
  "Keuangan & Bisnis": "Finance & Business",
  "Keuangan Pribadi": "Personal Finance",
  "Gaya Hidup": "Lifestyle",
  Umum: "General",
};

export function localizeNicheLabel(niche: string, isEn: boolean): string {
  if (!isEn) return niche;
  return NICHE_EN_MAP[niche] ?? niche;
}

export function getStarterArticles(isEn: boolean): BlogArticle[] {
  return isEn ? STARTER_ARTICLES_EN : STARTER_ARTICLES;
}

export function localizeStarterArticle(
  article: BlogArticle,
  isEn: boolean
): BlogArticle {
  if (!isEn) return article;
  const starterEn = STARTER_ARTICLES_EN.find((s) => s.id === article.id);
  const starterId = STARTER_ARTICLES.find((s) => s.id === article.id);
  if (starterEn && starterId && article.title === starterId.title) {
    return {
      ...article,
      title: starterEn.title,
      url: starterEn.url,
      niche: starterEn.niche,
      language: "en",
    };
  }
  return {
    ...article,
    niche: localizeNicheLabel(article.niche, true),
  };
}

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
  {
    id: "original-visuals-proof",
    title: "Gunakan foto/bukti visual orisinal di lapangan & detail hiper-lokal (bukan foto stok gratis)",
    category: "Anti-AI E-E-A-T",
    impact: "Sinyal kuat bagi Google & pembaca bahwa situs dikelola manusia nyata (mis. nama loket, biaya tunai, patokan dermaga, kontak resmi).",
  },
  {
    id: "local-expert-bio",
    title: "Tampilkan Author Bio jelas sebagai praktisi/pakar lokal nyata",
    category: "Kepercayaan & E-E-A-T",
    impact: "Mengungguli blog generik & AI karena pembaca Tier-1 mempercayai sudut pandang orang yang tinggal langsung di lokasi.",
  },
  {
    id: "traffic-diversification",
    title: "Aktifkan distribusi non-Google: Pinterest, Reddit/forum, Discover & Shorts/TikTok 15–30 detik",
    category: "Diversifikasi Trafik",
    impact: "Melindungi traffic dari AI Overview & update algoritma (mis. pin infografis rute/itinerary atau jawaban tulus di r/bali & r/solotravel).",
  },
  {
    id: "layered-monetization",
    title: "Pasang monetisasi berlapis: afiliasi bernilai tinggi + tangga iklan premium + produk digital $7–$19",
    category: "Monetisasi High-Yield",
    impact: "1 booking afiliasi ($15–$50) atau produk PDF/spreadsheet mandiri setara ratusan klik AdSense; siapkan jalur naik ke Mediavine/Raptive.",
  },
  {
    id: "email-lead-magnet",
    title: "Sediakan lead magnet gratis (PDF jadwal/checklist/template) untuk menangkap Email List",
    category: "Owned Audience",
    impact: "Aset audiens milik sendiri yang tahan update algoritma untuk mengirim rekomendasi & promo afiliasi langsung ke inbox.",
  },
  {
    id: "sg-cdn-speed",
    title: "Gunakan server Singapura/Global + Cloudflare CDN (target muat < 1,5 detik)",
    category: "Kecepatan Teknis Global",
    impact: "Menjaga pembaca Tier-1 (AS, Eropa, Australia) tidak menutup halaman sebelum konten, tabel & widget terbuka.",
  },
  {
    id: "one-url-tool-guide",
    title: "Satukan micro-tool & panduan ringkas dalam 1 URL (tool above the fold)",
    category: "Micro-Tool SEO (Anti-Kanibalisasi)",
    impact: "Mencegah thin content & keyword cannibalization: H1 → intro 80–120 kata → tool langsung pakai → panduan Information Gain di bawah.",
  },
  {
    id: "single-source-of-truth",
    title: "Pre-render nilai default di HTML & simpan konstanta di atribut data-* / <table>",
    category: "Micro-Tool SEO (SSOT & SSR)",
    impact: "Googlebot langsung membaca angka default tanpa menunggu JS, dan tidak ada duplikasi harga/rumus antara HTML dan file JS eksternal (defer).",
  },
  {
    id: "semantic-a11y-tool",
    title: "Gunakan semantik HTML asli (<label for>, <output aria-live='polite'>, <table>) & min-height",
    category: "Micro-Tool SEO (Semantik & A11y)",
    impact: "Menjaga CLS tetap stabil, ramah pembaca layar & mobile, serta memastikan tabel referensi tidak berupa gambar/<canvas>.",
  },
  {
    id: "canonical-params-jsonld",
    title: "Kunci <link rel='canonical'> ke URL bersih, pasang JSON-LD WebApplication & perbarui lastmod sitemap",
    category: "Micro-Tool SEO (Indeksasi & Schema)",
    impact: "Mengizinkan fitur share parameter (?input=100) tanpa duplikasi indeks; catatan: rich result FAQPage dibatasi sejak akhir 2023 (pemerintah/kesehatan).",
  },
];
