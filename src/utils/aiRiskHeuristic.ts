export interface HeuristicRiskFlag {
  level: "Tinggi" | "Sedang" | "Rendah";
  label: string;
  reason: string;
}

const HIGH_RISK_PATTERNS: Array<{
  regex: RegExp;
  reasonId: string;
  reasonEn: string;
}> = [
  {
    regex: /\b(pengertian|apa itu|definisi|arti dari|what is|definition of)\b/i,
    reasonId:
      "Pola definisi umum: langsung dijawab tuntas oleh AI Search dalam 1 paragraf.",
    reasonEn:
      "Generic definition pattern: AI Search answers this fully in one paragraph without a click.",
  },
  {
    regex:
      /\b(manfaat|fungsi|tujuan|kelebihan dan kekurangan|ciri-ciri|benefits of|pros and cons)\b/i,
    reasonId:
      "Pola daftar teoritis: sangat mudah dirangkum AI menjadi poin-poin tanpa klik.",
    reasonEn:
      "Theoretical list pattern: easily summarized into AI bullet points with zero clicks.",
  },
  {
    regex:
      /\b(sederhana|untuk pemula|dasar|step by step dasar|basic|for beginners)\b/i,
    reasonId:
      "Tutorial dasar standar: AI chatbot sudah menghasilkan langkah serupa secara instan.",
    reasonEn:
      "Basic starter tutorial: AI chatbots already output these standard steps instantly.",
  },
  {
    regex:
      /^\d+\s+(rekomendasi|tips|cara|aplikasi|alat|ways|apps|tools|ideas)\b/i,
    reasonId:
      "Listicle generik tanpa uji langsung: rentan tergeser ringkasan AI & situs besar.",
    reasonEn:
      "Generic listicle without first-hand tests: easily displaced by AI summaries & big brands.",
  },
];

const SAFE_SIGNAL_PATTERNS = [
  /\b(simulasi|kalkulator|calculator|studi kasus|case study|eksperimen|benchmark|uji coba|perbandingan biaya|cost comparison|pajak|tax|error|troubleshoot|jadwal terbaru|jadwal kapal|tarif terbaru|retribusi|harga tiket|booking|rute|ferry|feri|ulasan jujur|pengalaman langsung|scam|checklist|timetable|itinerary|budget spreadsheet|peta interaktif|interactive map|cheat sheet|loket|biaya parkir)\b/i,
];

function getRiskLabel(
  level: "Tinggi" | "Sedang" | "Rendah",
  isEn: boolean
): string {
  if (!isEn) return level;
  if (level === "Tinggi") return "High";
  if (level === "Sedang") return "Medium";
  return "Low";
}

export function detectAiSummaryRiskHeuristic(
  title: string,
  isEn = false
): HeuristicRiskFlag {
  const trimmed = title.trim();
  if (!trimmed) {
    return {
      level: "Rendah",
      label: getRiskLabel("Rendah", isEn),
      reason: isEn
        ? "Enter a title for an instant risk check."
        : "Masukkan judul untuk deteksi awal.",
    };
  }

  const hasSafeSignal = SAFE_SIGNAL_PATTERNS.some((rx) => rx.test(trimmed));
  const matchedHigh = HIGH_RISK_PATTERNS.find((p) => p.regex.test(trimmed));

  if (matchedHigh && !hasSafeSignal) {
    return {
      level: "Tinggi",
      label: getRiskLabel("Tinggi", isEn),
      reason: isEn ? matchedHigh.reasonEn : matchedHigh.reasonId,
    };
  }
  if (matchedHigh && hasSafeSignal) {
    return {
      level: "Sedang",
      label: getRiskLabel("Sedang", isEn),
      reason: isEn
        ? "Contains a generic framing, but includes practical/tool signals worth keeping."
        : "Mengandung pola umum, tetapi ada elemen teknis/studi kasus yang bisa dipertahankan.",
    };
  }
  if (hasSafeSignal) {
    return {
      level: "Rendah",
      label: getRiskLabel("Rendah", isEn),
      reason: isEn
        ? "Tool-based, case-study, or specific problem-solving angle that resists AI summaries."
        : "Berbasis alat interaktif, studi kasus, atau masalah spesifik yang sulit digantikan ringkasan AI.",
    };
  }
  return {
    level: "Sedang",
    label: getRiskLabel("Sedang", isEn),
    reason: isEn
      ? "Needs live SERP validation and unique proof assets to avoid zero-click loss."
      : "Perlu validasi SERP & aset unik agar tidak kalah oleh ringkasan AI Search.",
  };
}
