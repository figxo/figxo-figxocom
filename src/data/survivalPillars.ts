export interface SurvivalPillarItem {
  id: number;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  travelExampleId: string;
  travelExampleEn: string;
}

export const SURVIVAL_PILLARS: readonly SurvivalPillarItem[] = [
  {
    id: 1,
    titleId: "Niche & Sudut Pandang Kebal AI Overview",
    titleEn: "AI-Overview-Resistant Niche & Angle",
    summaryId:
      "Hindari informasi umum yang langsung dijawab AI. Fokus pada: (a) data dinamis & logistik lokal yang sering berubah (tarif, jadwal, aturan terbaru di mana AI rawan halusinasi), (b) pengalaman langsung/uji lapangan jujur termasuk peringatan jebakan/scam, dan (c) niat komersial/transaksional (pembaca siap membeli/booking).",
    summaryEn:
      "Avoid generic facts already answered by AI. Focus on: (a) fast-changing dynamic/local data (live schedules, latest fees/rules where AI hallucinates), (b) honest first-hand field reviews including scam/trap warnings, and (c) commercial/transactional intent from ready-to-buy/book readers.",
    travelExampleId:
      "Jadwal feri real-time, tarif retribusi dermaga terbaru, perbandingan operator (mabuk laut/delay), dan keyword siap booking tiket/tur/hotel.",
    travelExampleEn:
      "Live ferry timetables, latest harbor fees, operator reviews (seasickness/delays), and booking-ready ticket/tour/hotel queries.",
  },
  {
    id: 2,
    titleId: "Penulisan & Struktur Konten Anti-AI (E-E-A-T)",
    titleEn: "Anti-AI Writing & Interactive E-E-A-T Structure",
    summaryId:
      "Sertakan bukti fisik & hiper-lokal (nama loket, patokan lokasi, biaya tunai, kontak resmi), aset visual orisinal (foto/screenshot asli, bukan stok gratis), serta format interaktif terstruktur (tabel perbandingan harga, checklist yang bisa dicentang, dan widget/kalkulator atau booking engine di atas lipatan).",
    summaryEn:
      "Include hyper-local physical proof (exact counter names, landmarks, cash fees, official contacts), original visual assets (own photos/screenshots, not free stock), and interactive structured formats (price comparison tables, checkable lists, above-the-fold widgets/booking tools).",
    travelExampleId:
      "Foto asli dermaga, biaya parkir tunai, nama loket resmi, tabel tarif feri, checklist barang, dan widget booking langsung.",
    travelExampleEn:
      "Original harbor photos, cash parking fees, official ticket booths, ferry fare tables, packing checklists, and inline booking widgets.",
  },
  {
    id: 3,
    titleId: "Diversifikasi Sumber Trafik (Anti-100% Google)",
    titleEn: "Traffic Diversification (Zero Single-Point Google Risk)",
    summaryId:
      "Jangan bergantung penuh pada Google Search: optimalkan Pinterest (infografis/peta rute/cheat-sheet untuk audiens visual Tier-1 AS/UK/AU), komunitas Reddit/forum/grup Facebook dengan jawaban tulus yang menautkan panduan lengkap, serta Google Discover & video pendek 15–30 detik (YouTube Shorts/TikTok).",
    summaryEn:
      "Never rely 100% on Google Search: leverage Pinterest (route infographics/cheat-sheets for Tier-1 US/UK/AU planners), genuine helpful answers on Reddit/niche forums/Facebook communities linking to full guides, plus Google Discover and 15–30s proof clips (YouTube Shorts/TikTok).",
    travelExampleId:
      "Infografis rute Bali–Komodo–Raja Ampat di Pinterest, jawaban jujur di r/bali, r/indonesia, r/solotravel, dan Shorts 15–30 detik kondisi ombak/dermaga.",
    travelExampleEn:
      "Bali–Komodo–Raja Ampat route infographics on Pinterest, helpful posts in r/bali, r/indonesia, r/solotravel, and 15–30s harbor/wave Shorts.",
  },
  {
    id: 4,
    titleId: "Model Monetisasi Berlapis (High-Yield)",
    titleEn: "Layered High-Yield Monetization",
    summaryId:
      "Jangan bertumpu pada AdSense saja. Gabungkan: (a) afiliasi komersial bernilai tinggi sebagai tulang punggung ($15–$50/booking), (b) tangga iklan display (mulai AdSense → pindah ke Journey by Mediavine/Raptive 3×–5× lebih tinggi setelah trafik Tier-1 stabil), dan (c) produk digital mandiri $7–$19 (Gumroad/Lemon Squeezy).",
    summaryEn:
      "Do not rely solely on AdSense. Stack: (a) high-ticket commercial affiliates as the backbone ($15–$50/conversion), (b) display ad scaling (AdSense → Journey by Mediavine / Raptive 3×–5× RPM once Tier-1 traffic grows), and (c) $7–$19 own digital products (Gumroad / Lemon Squeezy).",
    travelExampleId:
      "Afiliasi 12Go Asia, Klook/GetYourGuide, Booking.com/Agoda, SafetyWing; produk PDF/spreadsheet seperti Interactive Google Maps Pins, DIY Budget Spreadsheet, atau Island-Hopping Cheat Sheet.",
    travelExampleEn:
      "12Go Asia, Klook/GetYourGuide, Booking.com/Agoda, SafetyWing affiliates; $7–$19 products like Interactive Google Maps Pins, DIY Budget Spreadsheets, or Island-Hopping Cheat Sheets.",
  },
  {
    id: 5,
    titleId: "Aset Audiens Milik Sendiri (Owned Audience)",
    titleEn: "Owned Audience (Email List & Lead Magnet)",
    summaryId:
      "Bangun daftar email/newsletter dengan lead magnet praktis yang bisa diunduh gratis (PDF jadwal, template, atau checklist) agar Anda tetap bisa mengirim rekomendasi, promo afiliasi, dan panduan terbaru tanpa panik saat algoritma Google berubah.",
    summaryEn:
      "Build an email newsletter using a genuinely useful free lead magnet (printable PDF timetable, template, or checklist) so you can send recommendations, affiliate deals, and fresh guides regardless of algorithm shifts.",
    travelExampleId:
      "Unduhan gratis \"Free Printable Bali & Gili Ferry Timetable PDF\" sebagai penukar email calon turis.",
    travelExampleEn:
      "Free lead magnet like \"Free Printable Bali & Gili Ferry Timetable PDF\" in exchange for traveler emails.",
  },
  {
    id: 6,
    titleId: "Kecepatan Teknis & Kepercayaan (Technical Trust)",
    titleEn: "Technical Speed & Local Expert Trust",
    summaryId:
      "Gunakan hosting berlokasi strategis (Singapura/Global) + Cloudflare CDN agar akses dari pembaca Tier-1 (AS/Eropa/AU) terbuka < 1,5 detik, serta tampilkan profil penulis (Author Bio) yang menegaskan status Anda sebagai praktisi/ahli lokal nyata yang berada langsung di lapangan.",
    summaryEn:
      "Host close to global hubs (Singapore/Global origin) with Cloudflare CDN targeting < 1.5s load for Tier-1 readers (US/EU/AU), and display a clear Author Bio proving first-hand local expertise that generic AI sites and one-time visitors cannot match.",
    travelExampleId:
      "Domain .web.id dengan VPS Singapura + Cloudflare CDN dan Author Bio \"Local Indonesian Expert\" untuk pasar turis asing.",
    travelExampleEn:
      "Singapore origin + Cloudflare CDN for international readers and a clear \"Local Indonesian Expert\" Author Bio.",
  },
];

export function buildCoreSixPillarPromptBlock(
  isEn: boolean,
  contextHint = ""
): string {
  const isTravelContext =
    /\b(tour|travel|tourism|wisata|destinasi|destination|island|bali|komodo|raja ampat|gili|ferry|feri|hotel|trip|itinerary)\b/i.test(
      contextHint
    );

  if (isEn) {
    const travelNote = isTravelContext
      ? " (Travel/tourism context: apply to live ferry schedules/fees, r/bali & Pinterest route pins, 12Go/Klook/Booking/SafetyWing, printable timetable PDFs, and Local Expert bio.)"
      : "";
    return `
---
MANDATORY 6-PILLAR SURVIVAL LENS (ANTI-AI OVERVIEW & ZERO-CLICK SHIFT)${travelNote}:
1. AI-Resistant Angle: Prioritize dynamic/local changing data (where AI hallucinates), honest first-hand field experience & scam/trap warnings, and commercial/transactional intent.
2. Anti-AI E-E-A-T Structure: Include hyper-local physical proof, original photos/screenshots (not stock), comparison tables, interactive checklists, and above-the-fold widgets/booking tools.
3. Traffic Diversification: Do NOT rely 100% on Google Search — specify Pinterest visual pins/infographics, genuine Reddit/forum/community links, Google Discover, and 15–30s Shorts/TikTok hooks.
4. Layered High-Yield Monetization: Stack high-ticket commercial affiliates + AdSense-to-Mediavine/Raptive upgrade path + $7–$19 own digital products (maps/spreadsheets/cheat-sheet PDFs).
5. Owned Audience: Propose a practical email lead magnet (free printable PDF/template/checklist) to survive algorithm updates.
6. Technical Trust: Factor in Singapore/Global fast hosting + Cloudflare CDN (<1.5s for Tier-1 US/EU/AU readers) and a clear Local Expert Author Bio.`;
  }

  const travelNote = isTravelContext
    ? " (Konteks tour/travel/destinasi: terapkan pada jadwal/tarif feri terbaru, infografis rute Pinterest, r/bali & r/indonesia, afiliasi 12Go/Klook/Booking/SafetyWing, PDF jadwal feri gratis, serta Author Bio Local Indonesian Expert.)"
    : "";

  return `
---
LENSA WAJIB 6 PILAR SURVIVAL (ANTI-AI OVERVIEW & ZERO-CLICK SHIFT)${travelNote}:
1. Sudut Kebal AI Overview: Fokus pada data dinamis & logistik lokal yang sering berubah (AI rawan halusinasi), pengalaman langsung di lapangan + peringatan jebakan/scam, dan niat komersial/booking siap beli.
2. Konten Anti-AI (E-E-A-T): Sertakan bukti fisik hiper-lokal (nama loket/patokan/biaya tunai/kontak resmi), aset visual orisinal (bukan stok gratis), tabel perbandingan harga, checklist interaktif, dan widget/kalkulator/booking di atas lipatan.
3. Diversifikasi Trafik (Jangan 100% Google): Sertakan strategi Pinterest (infografis/peta rute untuk audiens Tier-1 AS/UK/AU), jawaban tulus di Reddit/forum/grup Facebook, serta Google Discover & video pendek 15–30 detik (Shorts/TikTok).
4. Monetisasi Berlapis (High-Yield): Gabungkan afiliasi komersial bernilai tinggi ($15–$50/konversi) + tangga iklan (AdSense → Journey by Mediavine/Raptive 3×–5× saat trafik Tier-1 tumbuh) + produk digital mandiri $7–$19 (Gumroad/Lemon Squeezy).
5. Aset Audiens Sendiri: Rancang lead magnet email/newsletter (PDF jadwal/checklist/template gratis) agar bisnis aman saat algoritma Google berubah.
6. Kecepatan & Kepercayaan Teknis: Perhitungkan server Singapura/Global + Cloudflare CDN (<1,5 detik untuk pengunjung Tier-1) dan profil penulis (Author Bio) sebagai pakar lokal nyata.`;
}
