import type {
  BlueprintMarketMode,
  DomainFutureBlueprint,
} from "../types/domainBlueprint";

export interface DomainTldMeta {
  cleanDomain: string;
  tld: string;
  isCcTldId: boolean;
  label: string;
  hint: string;
}

const ID_CCTLDS = [
  ".web.id",
  ".my.id",
  ".biz.id",
  ".co.id",
  ".or.id",
  ".ac.id",
  ".sch.id",
  ".go.id",
  ".net.id",
  ".ponpes.id",
  ".id",
];

export function sanitizeDomainInput(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0]
    .split("?")[0]
    .split("#")[0]
    .trim();
}

export function detectDomainTldMeta(rawDomain: string, isEn = false): DomainTldMeta {
  const cleanDomain = sanitizeDomainInput(rawDomain);
  if (!cleanDomain || !cleanDomain.includes(".")) {
    return {
      cleanDomain,
      tld: "",
      isCcTldId: false,
      label: isEn ? "Waiting for domain" : "Menunggu domain",
      hint: isEn
        ? "Enter a full domain name such as yoursite.com or example.org."
        : "Masukkan nama domain lengkap seperti islands.web.id atau example.com.",
    };
  }

  const matchedId = ID_CCTLDS.find((ext) => cleanDomain.endsWith(ext));
  if (matchedId) {
    return {
      cleanDomain,
      tld: matchedId,
      isCcTldId: true,
      label: isEn ? `Country-code ccTLD (${matchedId})` : `ccTLD Indonesia (${matchedId})`,
      hint: isEn
        ? `The ${matchedId} extension carries a strong regional geographic signal. Best for local audiences or region-specific English guides (expats, travelers, or niche tools).`
        : `Ekstensi ${matchedId} memberi sinyal geografis kuat ke Indonesia. Bisa dipakai untuk pasar lokal (ID) atau niche Indonesia berbahasa Inggris (ekspatriat/turis) bila kata kunci domain relevan global.`,
    };
  }

  const parts = cleanDomain.split(".");
  const tld = `.${parts[parts.length - 1]}`;
  return {
    cleanDomain,
    tld,
    isCcTldId: false,
    label: `gTLD / Global (${tld})`,
    hint: isEn
      ? `The ${tld} extension is geographically neutral — flexible for targeting global English markets (Tier-1 RPM) or any regional audience.`
      : `Ekstensi ${tld} bersifat netral secara geografis — fleksibel membidik pasar global berbahasa Inggris (RPM Tier-1) maupun pasar lokal Indonesia.`,
  };
}

export function buildDomainFuturePrompt(
  rawDomain: string,
  marketOverride: BlueprintMarketMode = "auto",
  nicheHint = "",
  extraContext = ""
): string {
  const domain = sanitizeDomainInput(rawDomain) || "[NAMA DOMAIN]";
  const marketNote =
    marketOverride === "id"
      ? "Pasar Lokal Indonesia (Bahasa Indonesia)"
      : marketOverride === "en"
      ? "Pasar Global / Internasional (Bahasa Inggris Tier-1)"
      : "Otomatis tentukan yang paling realistis berdasarkan ccTLD vs gTLD dan relevansi kata kunci domain";

  return `Anda adalah seorang Senior SEO Strategist, Niche Site Architect, dan Spesialis Monetisasi Media Digital (Google AdSense & Affiliate Marketing) di era Google AI Overview (2026-2027).

Tugas utama Anda adalah menganalisis domain "${domain}" (Target pasar: ${marketNote}${nicheHint.trim() ? ` | Niche/konsep awal: ${nicheHint.trim()}` : ""}${extraContext.trim() ? ` | Catatan tambahan: ${extraContext.trim()}` : ""}), menentukan target pasar yang paling realistis (apakah pasar lokal Indonesia atau pasar global berbahasa Inggris berdasarkan ekstensi ccTLD seperti .web.id/.my.id vs gTLD seperti .com/.xyz, serta relevansi geografis kata kunci domain tersebut), lalu menyusun cetak biru (blueprint) strategi konten dan monetisasi yang "Kebal terhadap Google AI Overview".

Wajib gunakan kerangka 6 bagian berikut secara tajam, praktis (no fluff), dan 100% spesifik untuk domain ${domain}:

### 1. Analisis Cepat Potensi Domain & Geotargeting
- **Evaluasi Nama & Ekstensi:** Kecocokan kata kunci dengan ekstensi domainnya (termasuk dampak ccTLD jika memakai .web.id/.my.id).
- **Target Audiens & Bahasa Terbaik:** Bahasa Indonesia (pasar lokal) atau Bahasa Inggris (pasar global/ekspatriat/turis) agar menang di algoritma Google.
- **Pilar Otoritas Topikal (Topical Authority):** 3–4 kategori utama (Content Pillars) agar situs dianggap ahli oleh Google.

### 2. Yang SUDAH Dimakan AI Overview (Wajib Dihindari)
- Daftar contoh topik/kata kunci spesifik di niche ${domain} yang sudah dikuasai ringkasan instan AI Google (definisi dasar, fakta statis, listicle umum).
- Alasan singkat mengapa topik tersebut zero-click search.

### 3. Yang BELUM Bisa Digantikan AI Overview (Tambang Klik & Afiliasi)
Berikan 12–15 ide judul artikel High Intent tahan banting terhadap AI Overview, dibagi ke 3 klaster beserta alasan mengapa AI gagal menggantikannya:
- **A. Pencarian Berbasis Transaksi, Jadwal & Aksi (Action-Oriented):** (4–5 judul)
- **B. Pengalaman Lapangan & Peringatan Risiko (First-Hand Experience / E-E-A-T):** (4–5 judul)
- **C. Kalkulasi Biaya Kompleks & Panduan Modular:** (4–5 judul)

### 4. Cara Menulis di ${domain} Agar "Kebal" AI Overview (Strategi 2026)
- **Sematkan "Bukti Lokal" yang Tidak Dimiliki AI**
- **Penempatan Widget / Konversi di Atas Lipatan (Above the Fold)**
- **Sudut Pandang "Orang Dalam" (Local Insider / Practitioner POV)** + contoh kalimat pembuka

### 5. Strategi Monetisasi Ganda (AdSense + Afiliasi)
- **Rekomendasi Program Afiliasi Spesifik:** 3–5 platform (lokal/global) relevan & mudah disetujui + penempatan link di artikel.
- **Strategi Produk Digital Mandiri (Opsional):** 1–2 ide produk digital murah ($5–$19 atau Rp 25.000–Rp 99.000).

### 6. Checklist Standar Kualitas & Persiapan Lolos Google AdSense
- **Standar Bahasa & Format Visual** (direct, helpful, no fluff, tabel harga/angka + konversi mata uang bila global, Callout Box).
- **Halaman Wajib AdSense** (About Us berposisi praktisi/warga lokal, Contact Us, Privacy Policy, Affiliate Disclosure).
- **Target Tayang Awal** minimal 20–25 artikel mendalam (1.000–1.500 kata/artikel) + internal linking rapi sebelum mendaftar AdSense agar lolos "Low Value Content".

Aturan Bahasa Output:
- Gunakan bahasa Indonesia yang profesional, strategis, dan langsung ke inti.
- Jika target domain adalah pasar internasional, tuliskan ide judul artikel, contoh kalimat pembuka, dan rekomendasi kategori dalam Bahasa Inggris yang natural, sementara penjelasan strateginya tetap dalam Bahasa Indonesia.
- Hindari saran klise; setiap contoh harus konkret sesuai domain ${domain}.`;
}

export function formatBlueprintAsMarkdown(bp: DomainFutureBlueprint): string {
  const lines: string[] = [];
  lines.push(`# Cetak Biru Masa Depan Domain: ${bp.domain}`);
  lines.push(
    `> Target Pasar: **${bp.recommendedMarket}** | Bahasa Konten: **${bp.recommendedLanguage === "en" ? "English" : "Bahasa Indonesia"}** | Ekstensi: **${bp.tldType}** | Verdict: **${bp.futureOutlookVerdict}**`
  );
  lines.push(`> Niche: ${bp.nicheDetected} | Dibuat: ${bp.generatedAt.slice(0, 16).replace("T", " ")}`);
  lines.push("");
  lines.push(bp.futureOutlookSummary);
  lines.push("");

  lines.push(`## 1. Analisis Cepat Potensi Domain & Geotargeting`);
  lines.push(`- **Evaluasi Nama & Ekstensi:** ${bp.section1Geotargeting.nameAndExtensionEvaluation}`);
  lines.push(`- **Target Audiens & Bahasa Terbaik:** ${bp.section1Geotargeting.targetAudienceAndLanguage}`);
  lines.push(`- **Pilar Otoritas Topikal:**`);
  for (const pillar of bp.section1Geotargeting.topicalPillars) {
    lines.push(
      `  - **${pillar.name}:** ${pillar.focus} *(Contoh: ${pillar.exampleAngles.join(", ")})*`
    );
  }
  lines.push("");

  lines.push(`## 2. Yang SUDAH Dimakan AI Overview (Wajib Dihindari)`);
  for (const item of bp.section2EatenByAi) {
    lines.push(`- **${item.topicOrKeyword}** *(${item.category})* — ${item.whyZeroClick}`);
  }
  lines.push("");

  lines.push(`## 3. Yang BELUM Bisa Digantikan AI Overview (Tambang Klik & Afiliasi)`);
  lines.push(`### A. Transaksi, Jadwal & Aksi (Action-Oriented)`);
  for (const item of bp.section3SafeOpportunities.clusterATransactional) {
    lines.push(`- **${item.title}** *(KW: ${item.targetKeyword} | ${item.intentType})* — *Mengapa AI gagal:* ${item.whyAiFails}`);
  }
  lines.push("");
  lines.push(`### B. Pengalaman Lapangan & Peringatan Risiko (First-Hand / E-E-A-T)`);
  for (const item of bp.section3SafeOpportunities.clusterBFieldExperience) {
    lines.push(`- **${item.title}** *(KW: ${item.targetKeyword} | ${item.intentType})* — *Mengapa AI gagal:* ${item.whyAiFails}`);
  }
  lines.push("");
  lines.push(`### C. Kalkulasi Biaya Kompleks & Panduan Modular`);
  for (const item of bp.section3SafeOpportunities.clusterCCostAndModular) {
    lines.push(`- **${item.title}** *(KW: ${item.targetKeyword} | ${item.intentType})* — *Mengapa AI gagal:* ${item.whyAiFails}`);
  }
  lines.push("");

  lines.push(`## 4. Cara Menulis di ${bp.domain} Agar "Kebal" AI Overview (Strategi 2026)`);
  lines.push(`- **Bukti Lokal Wajib:**`);
  for (const p of bp.section4AntiAiWriting2026.localProofDetails) {
    lines.push(`  - ${p}`);
  }
  lines.push(`- **Widget / Konversi Above the Fold:**`);
  for (const w of bp.section4AntiAiWriting2026.aboveTheFoldWidgets) {
    lines.push(`  - ${w}`);
  }
  lines.push(`- **Contoh Kalimat Pembuka (Insider POV):**`);
  lines.push(`  > "${bp.section4AntiAiWriting2026.insiderOpeningExample}"`);
  lines.push(`- **Catatan Gaya Bahasa:** ${bp.section4AntiAiWriting2026.insiderStyleNotes}`);
  lines.push("");

  lines.push(`## 5. Strategi Monetisasi Ganda (AdSense + Afiliasi)`);
  lines.push(`### Program Afiliasi Spesifik`);
  for (const aff of bp.section5DualMonetization.affiliates) {
    lines.push(
      `- **${aff.platform}** (${aff.scope} | ${aff.commissionNote}) — ${aff.whyRelevant} *Penempatan:* ${aff.articlePlacement}`
    );
  }
  lines.push("");
  lines.push(`### Ide Produk Digital Mandiri`);
  for (const prod of bp.section5DualMonetization.digitalProducts) {
    lines.push(
      `- **${prod.name}** (${prod.priceRange} | ${prod.format}) — ${prod.buyerTrigger}`
    );
  }
  lines.push("");

  lines.push(`## 6. Checklist Standar Kualitas & Persiapan Lolos Google AdSense`);
  lines.push(`- **Halaman Wajib:** ${bp.section6AdSenseReadiness.mandatoryPagesNote}`);
  lines.push(`- **Target Tayang Awal:** ${bp.section6AdSenseReadiness.initialArticleTargetNote}`);
  for (const grp of bp.section6AdSenseReadiness.checklistGroups) {
    lines.push(`### ${grp.groupTitle}`);
    for (const check of grp.items) {
      lines.push(`- [ ] ${check}`);
    }
  }

  return lines.join("\n");
}
