export interface HeuristicRiskFlag {
  level: "Tinggi" | "Sedang" | "Rendah";
  reason: string;
}

const HIGH_RISK_PATTERNS: Array<{ regex: RegExp; reason: string }> = [
  {
    regex: /\b(pengertian|apa itu|definisi|arti dari|what is)\b/i,
    reason: "Pola definisi umum: langsung dijawab tuntas oleh AI Search dalam 1 paragraf.",
  },
  {
    regex: /\b(manfaat|fungsi|tujuan|kelebihan dan kekurangan|ciri-ciri)\b/i,
    reason: "Pola daftar teoritis: sangat mudah dirangkum AI menjadi poin-poin tanpa klik.",
  },
  {
    regex: /\b(sederhana|untuk pemula|dasar|step by step dasar|basic)\b/i,
    reason: "Tutorial dasar standar: AI chatbot sudah menghasilkan langkah serupa secara instan.",
  },
  {
    regex: /^\d+\s+(rekomendasi|tips|cara|aplikasi|alat)\b/i,
    reason: "Listicle generik tanpa uji langsung: rentan tergeser ringkasan AI & situs besar.",
  },
];

const SAFE_SIGNAL_PATTERNS = [
  /\b(simulasi|kalkulator|calculator|studi kasus|eksperimen|benchmark|uji coba|perbandingan biaya|pajak|error|troubleshoot|jadwal terbaru|jadwal kapal|tarif terbaru|retribusi|harga tiket|booking|rute|ferry|feri|ulasan jujur|pengalaman langsung|scam|checklist|timetable|itinerary|budget spreadsheet|peta interaktif|interactive map|cheat sheet|loket|biaya parkir)\b/i,
];

export function detectAiSummaryRiskHeuristic(title: string): HeuristicRiskFlag {
  const trimmed = title.trim();
  if (!trimmed) {
    return { level: "Rendah", reason: "Masukkan judul untuk deteksi awal." };
  }

  const hasSafeSignal = SAFE_SIGNAL_PATTERNS.some((rx) => rx.test(trimmed));
  const matchedHigh = HIGH_RISK_PATTERNS.find((p) => p.regex.test(trimmed));

  if (matchedHigh && !hasSafeSignal) {
    return { level: "Tinggi", reason: matchedHigh.reason };
  }
  if (matchedHigh && hasSafeSignal) {
    return {
      level: "Sedang",
      reason: "Mengandung pola umum, tetapi ada elemen teknis/studi kasus yang bisa dipertahankan.",
    };
  }
  if (hasSafeSignal) {
    return {
      level: "Rendah",
      reason: "Berbasis alat interaktif, studi kasus, atau masalah spesifik yang sulit digantikan ringkasan AI.",
    };
  }
  return {
    level: "Sedang",
    reason: "Perlu validasi SERP & aset unik agar tidak kalah oleh ringkasan AI Search.",
  };
}
