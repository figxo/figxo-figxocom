export type GlossaryCategory = "adsense" | "traffic" | "content";

export interface GlossaryEntry {
  id: string;
  term: string;
  fullName: string;
  category: GlossaryCategory;
  isMisconceptionProne: boolean;
  simpleDefinition: string;
  formulaOrMetric?: string;
  commonMyth: string;
  realityFact: string;
  practicalExample: string;
  relatedModule?: {
    id:
      | "dashboard"
      | "aiguard"
      | "rescue"
      | "gtrends"
      | "trends"
      | "adsense"
      | "brief"
      | "links";
    label: string;
  };
}

export interface GlossaryEntryLocalized {
  fullName: string;
  simpleDefinition: string;
  formulaOrMetric?: string;
  commonMyth: string;
  realityFact: string;
  practicalExample: string;
  relatedLabel?: string;
}

const EN_GLOSSARY_MAP: Record<string, GlossaryEntryLocalized> = {
  "rpm-page-rpm": {
    fullName: "Revenue Per Mille (Estimated Revenue per 1,000 Pageviews)",
    simpleDefinition:
      "Average estimated net revenue you earn for every 1,000 times an article page is viewed.",
    formulaOrMetric: "Page RPM = (Estimated Earnings / Pageviews) × 1,000",
    commonMyth:
      "Many beginners assume a site MUST hit 1,000 views before earning a cent, or that 250 views pay zero.",
    realityFact:
      "1,000 views is only a rate unit (just like 'mph' or 'km/h'). If your page gets 200 views and earns $0.25, that money goes straight into your AdSense balance—never forfeited.",
    practicalExample:
      "A finance article with 400 views/month can out-earn a viral entertainment post with 4,000 views when advertisers bid higher.",
    relatedLabel: "Simulate in Content Advisors",
  },
  "cpm-vs-ecpm": {
    fullName: "Cost Per Mille (Advertiser Cost per 1,000 Ad Impressions)",
    simpleDefinition:
      "Price paid per 1,000 ad unit displays. In publisher reports, eCPM measures revenue per 1,000 ad impressions (not pageviews).",
    formulaOrMetric:
      "Impression RPM / eCPM = (Earnings / Ad Unit Impressions) × 1,000",
    commonMyth:
      "Often confused with Page RPM. One article page with 3 ad slots produces up to 3× more ad impressions than pageviews.",
    realityFact:
      "Modern AdSense largely pays on per-impression (CPM) real-time bidding. Viewable ads earn proportional revenue even without clicks.",
    practicalExample:
      "If 1,000 visitors see 3 viewable ads on a page (3,000 ad impressions) at $1.00 eCPM each, Page RPM is $3.00.",
    relatedLabel: "Check AdSense Lab Strategy",
  },
  cpc: {
    fullName: "Cost Per Click (Auction Price When an Ad Is Clicked)",
    simpleDefinition:
      "Advertising bid value added when a visitor clicks a displayed ad unit.",
    formulaOrMetric: "CPC = Total Click Revenue / Total Valid Clicks",
    commonMyth:
      "Assuming every click pays the same or that publishers earn only from clicks while impressions earn nothing.",
    realityFact:
      "Click value depends heavily on visitor geography, purchasing intent, and niche (B2B SaaS, insurance, finance far exceed general news). Accidental clicks are filtered.",
    practicalExample:
      "One commercial cloud-hosting click from a high-intent buyer can equal thousands of low-intent display impressions.",
    relatedLabel: "Find High-CPC Keywords",
  },
  "active-view-viewable": {
    fullName: "Share of Ad Impressions Actually Visible on Screen",
    simpleDefinition:
      "Google's viewability standard: at least 50% of an ad unit visible on screen for at least 1 continuous second.",
    formulaOrMetric: "Healthy target: Active View Viewable >= 65% – 75%",
    commonMyth:
      "Stuffing extra ad units in the deep footer or empty sidebar assuming more ads automatically mean higher pay.",
    realityFact:
      "Below-the-fold footer ads rarely get scrolled to and score near 0% viewability, lowering advertiser bids across your entire domain.",
    practicalExample:
      "Two clean in-article placements after the opening section outperform six unread footer/sidebar banners.",
  },
  "ctr-page-vs-ad": {
    fullName: "Click-Through Rate (Clicks Divided by Impressions)",
    simpleDefinition:
      "In AdSense: percentage of pageviews generating an ad click. In SEO: percentage of searchers clicking your listing in Google.",
    formulaOrMetric: "CTR (%) = (Clicks / Impressions) × 100%",
    commonMyth:
      "Thinking a 15% AdSense Page CTR is great, or mixing up Google Search Console CTR with AdSense ad CTR.",
    realityFact:
      "Healthy AdSense Page CTR is ~0.5%–2.5%. Spikes above 8% often signal accidental clicks or invalid traffic. Conversely, high GSC Search CTR is healthy.",
    practicalExample:
      "15 valid ad clicks across 1,000 pageviews equals a normal 1.5% AdSense Page CTR.",
    relatedLabel: "Fix Search CTR in Traffic Rescue",
  },
  "ivt-invalid-traffic": {
    fullName: "Invalid Traffic & AdSense Ad Serving Limit",
    simpleDefinition:
      "Non-organic visits or clicks (bots, repeated self-clicks, click-exchange groups) that trigger balance deductions or ad limits.",
    commonMyth:
      "Thinking it is harmless to repeatedly open your own live site or ask group chats to visit to raise RPM.",
    realityFact:
      "Repeated IP visits and artificial traffic waves trigger Google's IVT filters, leading to multi-week Ad Serving Limits.",
    practicalExample:
      "Always inspect your own monetized pages with an ad blocker enabled or in CMS preview mode.",
  },
  "adsense-threshold-pin": {
    fullName: "Payout Threshold ($100 / IDR 1.3M) & Address PIN Verification",
    simpleDefinition:
      "Minimum accumulated balance required before payout transfer, plus physical address PIN verification.",
    commonMyth:
      "Worrying that small monthly earnings expire or reset to zero at month end if below the payout minimum.",
    realityFact:
      "Balances never expire. Unpaid monthly earnings roll over automatically until your balance clears the threshold.",
    practicalExample:
      "Earning $30 in month 1 and $75 in month 2 pays out $105 in month 2's cycle.",
  },
  "ads-txt": {
    fullName: "Authorized Digital Sellers Declaration File",
    simpleDefinition:
      "Plain-text file at your root domain (site.com/ads.txt) confirming your AdSense Publisher ID is authorized to sell ad inventory.",
    commonMyth:
      "Assuming ads.txt is optional even when AdSense shows a red warning banner.",
    realityFact:
      "Many programmatic buyers skip bidding on inventory without a valid ads.txt, causing noticeable RPM drops.",
    practicalExample:
      "Standard line: google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0",
    relatedLabel: "Check AdSense Technical Checklist",
  },
  "cls-cwv": {
    fullName: "Cumulative Layout Shift & Core Web Vitals",
    simpleDefinition:
      "Measures how much page content unexpectedly jumps down when late-loading elements like ads render.",
    commonMyth:
      "Believing speed/CLS only relates to web hosting and has nothing to do with ad container styling.",
    realityFact:
      "Unreserved ad containers push text down right as users tap, causing poor UX and invalid accidental clicks.",
    practicalExample:
      "Wrap in-content ad slots with min-height: 280px CSS to reserve space before the script renders.",
    relatedLabel: "Open Technical Checklist",
  },
  "pageview-vs-session-vs-user": {
    fullName: "Pageviews vs Visits (Sessions) vs Unique Users",
    simpleDefinition:
      "User = person, Session = single visit, Pageview = total pages opened during that visit.",
    formulaOrMetric:
      "1 person reading 3 articles in one visit = 1 User, 1 Session, 3 Pageviews.",
    commonMyth:
      "Wondering why Google Analytics Users, Search Console Clicks, and AdSense Pageviews never match identically.",
    realityFact:
      "GSC counts Google Search clicks only; AdSense counts unblocked ad-tag pageviews; GA4 tracks sessions.",
    practicalExample:
      "Improving internal links raises Pages/Session from 1.1 to 2.2—doubling ad impressions without extra search traffic.",
    relatedLabel: "Plan Internal Links",
  },
  "organic-vs-discover": {
    fullName: "Google Organic Search vs Google Discover Feed",
    simpleDefinition:
      "Organic Search comes from active keyword queries; Discover pushes trending cards in mobile Chrome/Google feeds.",
    commonMyth:
      "Assuming huge Discover spikes are permanent like evergreen Search rankings.",
    realityFact:
      "Discover surges can bring 20k visits in 48 hours and drop near zero on day 4. Use Discover traffic to funnel readers into evergreen pillars.",
    practicalExample:
      "Target ~75% evergreen Search assets and ~25% timely/Discover topics linking back to your pillars.",
    relatedLabel: "Test Spike vs Evergreen Ratio",
  },
  "bounce-rate-vs-engagement": {
    fullName: "Bounce Rate & Reader Dwell Time",
    simpleDefinition:
      "High bounce in GA4 happens when visitors leave within <10 seconds without scrolling or interacting.",
    commonMyth:
      "Assuming someone reading a guide for 8 minutes then closing the tab hurts your bounce metrics.",
    realityFact:
      "GA4 treats sessions >10s or with scroll/click events as Engaged Sessions. Real danger is pogo-sticking back to Google within 5 seconds.",
    practicalExample:
      "Skip generic filler intros; give the core answer or interactive calculator within the first 100 words.",
    relatedLabel: "Build Anti-Bounce Hook",
  },
  "crawled-not-indexed": {
    fullName: "Crawled - Currently Not Indexed in Google Search Console",
    simpleDefinition:
      "Googlebot read the page but decided it does not add enough unique value to enter the search index yet.",
    commonMyth:
      "Repeatedly clicking Request Indexing assuming it is purely a sitemap bug.",
    realityFact:
      "In the AI era this is usually a content uniqueness issue—too thin or duplicating answers already covered by top results / AI Overviews.",
    practicalExample:
      "Add real test numbers, comparison tables, or merge thin posts into one comprehensive guide.",
    relatedLabel: "Audit Low-Traffic Posts",
  },
  "silo-hub-spoke": {
    fullName: "Topical Cluster Architecture (Pillar Hub + Supporting Spokes)",
    simpleDefinition:
      "Organizing 1 in-depth anchor guide (Hub) surrounded by specific subtopic posts (Spokes) interlinked contextually.",
    commonMyth:
      "Leaving posts isolated or relying solely on random sidebar 'Related Posts' widgets.",
    realityFact:
      "Contextual in-body links from Spokes back to the Hub clearly signal topical depth and authority to Google.",
    practicalExample:
      "Even multi-niche sites rank well when each vertical stays inside clean Silo clusters.",
    relatedLabel: "Design Silos in Link Architect",
  },
  "orphan-page": {
    fullName: "Article With Zero Incoming Internal Links",
    simpleDefinition:
      "A published URL that no other article on your site links to.",
    commonMyth:
      "Thinking an appearance on archive page 5 is enough for Google to treat it as important.",
    realityFact:
      "Once pushed off the homepage, orphan pages receive almost no internal authority and fade to zombie status.",
    practicalExample:
      "Every time you publish a post, add links to it from 2–3 relevant older articles.",
    relatedLabel: "Detect in Link Architect",
  },
  "canonical-url": {
    fullName: "Authoritative URL Tag (Anti-Duplicate)",
    simpleDefinition:
      "<link rel='canonical'> in <head> telling search engines which clean URL represents duplicate ?m=1 or UTM variants.",
    commonMyth:
      "Not realizing mobile parameters (?m=1) or tracking parameters split crawling across multiple duplicate URLs.",
    realityFact:
      "Clean canonicals and robots.txt parameter rules preserve crawl budget and concentrate ranking signals.",
    practicalExample:
      "Ensure mobile URLs with ?m=1 point canonical tags cleanly to the root permalink.",
    relatedLabel: "Generate robots.txt & Checklist",
  },
  "rel-ugc-sponsored-nofollow": {
    fullName: "HTML Attributes Classifying Outbound Links",
    simpleDefinition:
      "Attributes on <a> tags marking comments (ugc), paid placements/partnerships (sponsored), or unendorsed links (nofollow).",
    commonMyth:
      "Trading dofollow links en masse in guest posts or sponsored placements without rel tags.",
    realityFact:
      "Unlabeled paid or swapped links violate Google Link Spam policies and risk penalizing both sites.",
    practicalExample:
      "Tag paid placements with rel='sponsored' and user comments with rel='ugc nofollow'.",
    relatedLabel: "Check Safe Outreach Rules",
  },
  "pbn-footprint": {
    fullName: "Private Blog Network Footprints & Link Schemes",
    simpleDefinition:
      "Technical or linking patterns suggesting multiple sites are owned together to artificially inflate rankings.",
    commonMyth:
      "Thinking sitewide footer/sidebar blogroll links across your own blogs are harmless.",
    realityFact:
      "Sitewide cross-links create obvious spam footprints. Only link between owned sites editorially inside relevant articles.",
    practicalExample:
      "Link contextually once inside a freelance tutorial to your tax calculator—never in the global footer.",
    relatedLabel: "Design Safe Multi-Site Links",
  },
  "ai-overview-zero-click": {
    fullName: "Google AI Summaries Satisfying Queries Without Clicks",
    simpleDefinition:
      "AI-generated answers placed at the top of search results so users read the gist without clicking any blog link.",
    commonMyth:
      "Thinking a post gets 10 views/month only because it isn't 3,000 words long.",
    realityFact:
      "Generic 'What is...' definitions lose 70–90% of clicks to AI Overviews. Move into first-hand tests, local numbers, or interactive tools.",
    practicalExample:
      "Instead of 'What Is Cloud VPS', publish 'Shared Hosting vs VPS Migration Cost Breakdown + Sizing Calculator'.",
    relatedLabel: "Test Title in AI Risk Detector",
  },
  "information-gain": {
    fullName: "Net-New Information Not Already Found in AI Summaries",
    simpleDefinition:
      "Original test results, actual invoices, local edge cases, screenshots, or tools that differentiate your page from generic summaries.",
    commonMyth:
      "Rewriting the top 5 ranking articles (old Skyscraper style) still guarantees top rankings.",
    realityFact:
      "AI effortlessly summarizes consensus points. Google rewards pages adding verified new facts.",
    practicalExample:
      "Include a 'Real Costs & Field Notes' section with verified benchmarks you ran yourself.",
    relatedLabel: "Inject Value in Traffic Rescue",
  },
  eeat: {
    fullName: "Experience, Expertise, Authoritativeness, Trustworthiness",
    simpleDefinition:
      "Google quality signals assessing hands-on experience, domain expertise, external reputation, and site trust.",
    commonMyth:
      "Assuming E-E-A-T is satisfied simply by pasting a generic AI author bio box.",
    realityFact:
      "Google added 'Experience' specifically to reward first-hand human testing backed by real author pages, About/Contact/Privacy pages, and Schema Person markup.",
    practicalExample:
      "Write from tested experience ('When deploying this on a 1 GB RAM droplet...') tied to a real author profile.",
    relatedLabel: "Generate Author Box & JSON-LD",
  },
  "topical-authority-niche-bridging": {
    fullName: "Domain Topical Depth & Multi-Niche Bridging Strategy",
    simpleDefinition:
      "Establishing broad trust in one core theme, or tying disconnected multi-niche categories together under one unifying angle.",
    commonMyth:
      "Assuming you must delete every side category or start 10 separate domains immediately.",
    realityFact:
      "Adjacent niches can be connected cleanly (e.g., Tech + Finance + Work under 'Digital Productivity & Cost Optimization').",
    practicalExample:
      "End tech setup guides with a contextual link to your hosting ROI / budget calculator.",
    relatedLabel: "Run Niche Bridging Audit",
  },
  "evergreen-vs-spike": {
    fullName: "Year-Round Stable Content vs Short-Term Trend Spikes",
    simpleDefinition:
      "Evergreen assets attract steady monthly search demand all year; Spike posts surge for 1–7 days on breaking trends.",
    commonMyth:
      "Chasing daily Google Trends exclusively without linking visitors to durable evergreen calculators or pillars.",
    realityFact:
      "Daily spikes attract fresh eyes; evergreen pages pay the monthly bills. Bridge every spike post into an evergreen Hub.",
    practicalExample:
      "Link breaking tax-rule news straight to your evergreen 'Annual Freelance Tax Calculator'.",
    relatedLabel: "Balance in Trends Validator",
  },
  "commercial-vs-informational-intent": {
    fullName: "Searcher Goal Behind a Query & Advertiser Bid Value",
    simpleDefinition:
      "Whether a reader seeks quick definitions (Informational) or compares tools/costs before acting (Commercial).",
    commonMyth:
      "Assuming 1,000 views on trivia/definitions earn as much as 1,000 views on B2B software comparisons.",
    realityFact:
      "Advertisers bid substantially more on commercial comparison and calculator keywords.",
    practicalExample:
      "Shift from 'What is X' toward 'X vs Y Real Cost Comparison + ROI Calculator'.",
    relatedLabel: "Plan High-Intent Briefs",
  },
  "thin-content-zombie": {
    fullName: "Low-Value Archive/Tag Pages & Dead Articles (<50 PV/mo)",
    simpleDefinition:
      "Pages offering too little substance—empty tag archives, boilerplate blurbs, or outdated zero-click posts.",
    commonMyth:
      "Thinking hundreds of 5-view/month zombie pages sit harmlessly without affecting overall site quality.",
    realityFact:
      "Too many thin pages dilute sitewide Helpful Content evaluation and hold back your best guides.",
    practicalExample:
      "Noindex thin tag pages and either merge/301-redirect dead posts or rebuild them with original data.",
    relatedLabel: "Filter Critical Posts",
  },
  "content-cannibalization": {
    fullName: "Multiple Posts on Your Site Competing for the Same Intent",
    simpleDefinition:
      "Publishing 2+ articles targeting the same query so Google splits authority and ranks neither cleanly.",
    commonMyth:
      "Publishing 5 near-duplicate posts for slight keyword variations thinking it gives 5× chances to rank #1.",
    realityFact:
      "Links and authority split five ways, trapping all 5 pages on page 2 with ~10 views each.",
    practicalExample:
      "Consolidate overlapping posts into 1 definitive Pillar guide with 301 redirects.",
    relatedLabel: "Check Overlaps in Link Architect",
  },
  "micro-tool-utility": {
    fullName: "Lightweight Interactive Calculators Embedded Inside Pages",
    simpleDefinition:
      "Fast HTML/JS utilities (loan calculators, unit converters, estimators) embedded directly inside your site.",
    commonMyth:
      "Believing only big SaaS companies can ship interactive tools while blogs must stick to walls of text.",
    realityFact:
      "AI search summaries cannot run custom personal calculations as smoothly as dedicated tools—earning bookmarks, longer dwell time, and higher AdSense RPM.",
    practicalExample:
      "One clean electricity-cost calculator attracts repeat daily visits without weekly rewrites.",
    relatedLabel: "Build in Micro-Tool Generator",
  },
};

export function localizeGlossaryEntry(
  entry: GlossaryEntry,
  isEn: boolean
): GlossaryEntry {
  if (!isEn) return entry;
  const trEn = EN_GLOSSARY_MAP[entry.id];
  if (!trEn) return entry;
  return {
    ...entry,
    fullName: trEn.fullName,
    simpleDefinition: trEn.simpleDefinition,
    formulaOrMetric: trEn.formulaOrMetric ?? entry.formulaOrMetric,
    commonMyth: trEn.commonMyth,
    realityFact: trEn.realityFact,
    practicalExample: trEn.practicalExample,
    relatedModule: entry.relatedModule
      ? {
          id: entry.relatedModule.id,
          label: trEn.relatedLabel || entry.relatedModule.label,
        }
      : undefined,
  };
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  // =========================================================================
  // 1. ADSENSE & MONETISASI
  // =========================================================================
  {
    id: "rpm-page-rpm",
    term: "RPM / Page RPM",
    fullName: "Revenue Per Mille (Pendapatan per 1.000 Tayangan Halaman)",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Rata-rata taksiran penghasilan bersih yang Anda terima untuk setiap 1.000 kali halaman artikel Anda dibuka (pageview).",
    formulaOrMetric:
      "Page RPM = (Estimasi Pendapatan / Jumlah Pageview) × 1.000",
    commonMyth:
      "Banyak pemula mengira blog WAJIB mencapai 1.000 views dulu baru dibayar, atau jika views baru 250 maka sistem tidak menghitung pendapatan sama sekali.",
    realityFact:
      "1.000 views hanyalah satuan ukur laju (seperti 'km per jam'). Jika halaman Anda baru dibuka 200 kali dan sudah menghasilkan Rp 4.000, uang Rp 4.000 itu TETAP masuk ke saldo AdSense Anda, dan Page RPM-nya tercatat Rp 20.000.",
    practicalExample:
      "Artikel keuangan dengan 400 views/bulan bisa menghasilkan Rp 20.000 (RPM Rp 50.000). Sebaliknya, artikel berita ringan dengan 4.000 views mungkin hanya menghasilkan Rp 16.000 (RPM Rp 4.000).",
    relatedModule: { id: "dashboard", label: "Simulasikan di Content Advisors" },
  },
  {
    id: "cpm-vs-ecpm",
    term: "CPM / eCPM",
    fullName: "Cost Per Mille (Biaya Pengiklan per 1.000 Tayangan Iklan)",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Harga yang dibayar pengiklan untuk 1.000 kali unit iklannya tampil. Di laporan penerbit, eCPM (Effective CPM) mengukur pendapatan per 1.000 tayangan iklan (bukan halaman).",
    formulaOrMetric:
      "Impression RPM / eCPM = (Pendapatan / Jumlah Tayangan Unit Iklan) × 1.000",
    commonMyth:
      "Sering disamakan dengan Page RPM. Padahal 1 halaman artikel bisa memuat 3 unit iklan, sehingga tayangan iklan (ad impressions) bisa 3× lebih banyak daripada pageview, dan nilai CPM per unit iklan terlihat lebih kecil dari Page RPM.",
    realityFact:
      "Sejak pembaruan sistem AdSense 2024, pembagian hasil penerbit bergeser dominan ke model berbasis tayangan (per-impression / CPM) mengikuti standar industri real-time bidding. Artinya, tayangan iklan yang benar-benar terlihat di layar pembaca (viewable) tetap menghasilkan uang meski tanpa klik.",
    practicalExample:
      "Jika 1 halaman punya 3 unit iklan yang sama-sama terlihat oleh 1.000 pengunjung, ada 3.000 tayangan iklan. Bila eCPM tiap iklan Rp 5.000, maka Page RPM halaman tersebut menjadi Rp 15.000.",
    relatedModule: { id: "adsense", label: "Cek Strategi di Lab AdSense" },
  },
  {
    id: "cpc",
    term: "CPC",
    fullName: "Cost Per Click (Biaya per Klik Iklan)",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Nilai lelang iklan yang dihitung ketika pengunjung mengklik iklan yang tampil di blog Anda.",
    formulaOrMetric: "CPC = Total Pendapatan dari Klik / Jumlah Klik Iklan",
    commonMyth:
      "Mengira semua klik bernilai sama, atau menyangka iklan hanya dibayar jika diklik padahal sekarang ada komponen impresi (CPM). Juga ada salah kaprah bahwa menaikkan jumlah klik secara agresif dengan menyembunyikan konten pasti aman.",
    realityFact:
      "Nilai klik sangat ditentukan oleh daya beli pengunjung, negara pembaca, dan niat komersial topik (misal: software B2B, cloud, asuransi jauh lebih mahal daripada lirik lagu atau berita umum). Selain itu, klik yang memicu pengiklan boncos karena klik tidak sengaja justru didiskon oleh sistem Google.",
    practicalExample:
      "1 klik dari pembaca Amerika Serikat di artikel perbandingan software cloud bisa bernilai Rp 8.000–Rp 35.000, setara dengan ribuan tayangan iklan di artikel hiburan lokal.",
    relatedModule: { id: "adsense", label: "Cari Keyword CPC Tinggi" },
  },
  {
    id: "active-view-viewable",
    term: "Active View Viewable",
    fullName: "Persentase Tayangan Iklan yang Benar-Benar Terlihat di Layar",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Standar Google untuk menilai apakah iklan benar-benar terlihat oleh mata pembaca (minimal 50% luas iklan tampak di layar selama minimal 1 detik).",
    formulaOrMetric: "Standar sehat publisher: Active View Viewable ≥ 65% – 75%",
    commonMyth:
      "Blogger memasang banyak slot iklan di bagian footer paling bawah atau sidebar kosong dengan harapan makin banyak iklan makin besar penghasilan.",
    realityFact:
      "Di era AdSense berbasis impresi/CPM, iklan yang dimuat di bawah tetapi tidak pernah di-scroll pembaca dianggap 0% viewable oleh pengiklan. Slot dengan viewability rendah menurunkan skor lelang domain Anda di mata pengiklan.",
    practicalExample:
      "Menaruh 2 iklan di dalam artikel setelah paragraf pembuka dan sebelum subheading utama jauh lebih menghasilkan daripada 6 iklan di footer dan sidebar bawah.",
  },
  {
    id: "ctr-page-vs-ad",
    term: "CTR",
    fullName: "Click-Through Rate (Rasio Klik terhadap Tayangan)",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Dalam AdSense, rasio berapa persen pengunjung yang mengklik iklan. Dalam SEO, rasio berapa persen pencari Google yang mengklik link artikel Anda di hasil pencarian.",
    formulaOrMetric: "CTR (%) = (Jumlah Klik / Jumlah Tayangan) × 100%",
    commonMyth:
      "Mengira Page CTR AdSense 10%–20% selalu bagus, atau bingung membedakan CTR iklan AdSense dengan CTR hasil pencarian Google Search Console.",
    realityFact:
      "CTR iklan AdSense yang normal berkisar 0,5%–2,5%. Jika tiba-tiba melonjak drastis tidak wajar (misal >8%), sistem justru mencurigai klik tidak sengaja (accidental clicks) atau invalid traffic. Sebaliknya, CTR pencarian Google (GSC) di posisi #1 seharusnya tinggi; jika rendah, berarti judul kalah menarik atau kalah oleh AI Overview.",
    practicalExample:
      "Jika 1.000 halaman dibuka dan ada 15 klik iklan, AdSense Page CTR Anda adalah 1,5%.",
    relatedModule: { id: "rescue", label: "Perbaiki CTR di Bedah Traffic" },
  },
  {
    id: "ivt-invalid-traffic",
    term: "IVT & Ad Limit",
    fullName: "Invalid Traffic & Pembatasan Penayangan Iklan AdSense",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Aktivitas klik atau kunjungan yang dinilai tidak alami (bot, klik berulang dari IP sama, ajakan klik, atau lonjakan traffic media sosial mencurigakan) yang memicu Ad Limit.",
    commonMyth:
      "Mengira aman membuka blog sendiri berulang kali setiap hari tanpa adblocker, atau menyuruh teman/grup WA mengunjungi blog agar RPM cepat naik.",
    realityFact:
      "Traffic dari grup saling kunjung atau klik sendiri memicu filter Invalid Traffic. Google akan memotong saldo di akhir bulan atau mengenakan Ad Serving Limit selama berminggu-minggu bahkan membanned akun.",
    practicalExample:
      "Saat mengecek tampilan blog Anda sendiri yang sudah terpasang AdSense, selalu gunakan mode pratinjau atau ekstensi pemblokir iklan agar kunjungan pribadi tidak tercatat sebagai impresi komersial.",
  },
  {
    id: "adsense-threshold-pin",
    term: "Threshold & Verifikasi PIN",
    fullName: "Ambang Batas Pencairan (Rp 1.300.000 / $100) & PIN Alamat",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Batas minimal saldo terkumpul sebelum Google mentransfer uang ke rekening bank, serta verifikasi alamat fisik melalui surat kode PIN.",
    commonMyth:
      "Mengira jika bulan ini hanya terkumpul Rp 60.000 maka uang tersebut hangus di akhir bulan.",
    realityFact:
      "Saldo yang belum mencapai ambang batas TIDAK hangus. Pendapatan terakumulasi dan digulung ke bulan-bulan berikutnya sampai menembus Rp 1.300.000 (akun IDR) atau $100 (akun USD), asalkan tidak terpotong Invalid Traffic.",
    practicalExample:
      "Jika bulan ke-1 dapat Rp 300.000 dan bulan ke-2 dapat Rp 1.050.000, total Rp 1.350.000 cair pada jadwal pembayaran bulan berikutnya.",
  },
  {
    id: "ads-txt",
    term: "ads.txt",
    fullName: "Authorized Digital Sellers (Daftar Penjual Sah Ruang Iklan)",
    category: "adsense",
    isMisconceptionProne: false,
    simpleDefinition:
      "File teks kecil di root domain (namablog.com/ads.txt) yang menyatakan secara resmi bahwa ID Publisher AdSense Anda sah menjual ruang iklan di domain tersebut.",
    commonMyth:
      "Mengira file ini opsional atau boleh diabaikan meski muncul peringatan merah di dasbor AdSense.",
    realityFact:
      "Banyak pengiklan premium (terutama di jaringan programmatic) menolak menawar ruang iklan pada situs tanpa ads.txt yang valid, sehingga RPM bisa turun tajam.",
    practicalExample:
      "Isi standar satu baris: google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0 (sesuai ID akun Anda).",
    relatedModule: { id: "adsense", label: "Cek di Checklist Teknis AdSense" },
  },
  {
    id: "cls-cwv",
    term: "CLS / Core Web Vitals",
    fullName: "Cumulative Layout Shift & Metrik Pengalaman Halaman Google",
    category: "adsense",
    isMisconceptionProne: true,
    simpleDefinition:
      "Ukuran seberapa sering elemen halaman (biasanya slot iklan AdSense) meloncat turun/bergeser mendadak saat pembaca mulai membaca.",
    commonMyth:
      "Mengira performa kecepatan hanya urusan hosting mahal dan tidak ada hubungannya dengan penempatan slot iklan.",
    realityFact:
      "Slot iklan responsif tanpa tinggi minimum (min-height CSS) membuat teks bergeser saat iklan terlambat muncul. Selain menurunkan peringkat SEO Google, pembaca sering tidak sengaja mengklik iklan karena layar bergeser, yang justru memicu penalti invalid clicks.",
    practicalExample:
      "Bungkus container iklan di atas artikel dengan min-height: 280px agar ruang sudah dipesan sebelum skrip iklan selesai dimuat.",
    relatedModule: { id: "adsense", label: "Buka Checklist Teknis" },
  },

  // =========================================================================
  // 2. TRAFFIC, ANALITIK & TEKNIS SEO
  // =========================================================================
  {
    id: "pageview-vs-session-vs-user",
    term: "Pageview vs Session vs User",
    fullName: "Tayangan Halaman vs Sesi Kunjungan vs Pengunjung Unik",
    category: "traffic",
    isMisconceptionProne: true,
    simpleDefinition:
      "User adalah orangnya, Session adalah satu kali kedatangan, dan Pageview (PV) adalah jumlah halaman yang dibuka selama kedatangan tersebut.",
    formulaOrMetric:
      "Jika 1 orang datang lalu membaca 3 artikel dalam sekali kunjungan = 1 User, 1 Session, 3 Pageviews.",
    commonMyth:
      "Sering bingung mengapa angka pembaca di Google Analytics (Users), Google Search Console (Clicks), dan AdSense (Pageviews) tidak pernah sama persis.",
    realityFact:
      "GSC hanya menghitung klik dari hasil pencarian Google (tidak termasuk traffic langsung, Discover, atau media sosial). Sementara AdSense hanya menghitung pageview pada halaman yang berhasil memuat kode iklan tanpa diblokir AdBlocker.",
    practicalExample:
      "Meningkatkan internal link membuat rata-rata Pageviews per Session naik dari 1,1 menjadi 2,2. Artinya tanpa mencari pengunjung baru sekalipun, tayangan iklan AdSense Anda otomatis berlipat ganda.",
    relatedModule: { id: "links", label: "Rancang Internal Link" },
  },
  {
    id: "organic-vs-discover",
    term: "Organic Search vs Google Discover",
    fullName: "Traffic Pencarian Aktif vs Umpan Berita/Artikel HP",
    category: "traffic",
    isMisconceptionProne: true,
    simpleDefinition:
      "Organic Search datang ketika orang mengetik kata kunci di Google. Discover datang dari rekomendasi feed Google di aplikasi HP/Chrome tanpa orang mengetik kata kunci.",
    commonMyth:
      "Mengira lonjakan traffic besar dari Google Discover bersifat permanen dan bisa diandalkan seperti SEO Search.",
    realityFact:
      "Traffic Discover sering sangat besar (puluhan ribu dalam 2 hari) lalu turun hampir ke nol di hari ke-4. Jangan mengganti seluruh jadwal penulisan menjadi umpan klik Discover; gunakan artikel Discover hanya sebagai penopang atau pengumpan link ke halaman evergreen.",
    practicalExample:
      "Kombinasi sehat: 75% artikel mengincar Organic Search evergreen yang stabil bertahun-tahun, 25% menangkap tren hangat yang berpotensi masuk Discover.",
    relatedModule: { id: "gtrends", label: "Uji di Penyeimbang Spike vs Evergreen" },
  },
  {
    id: "bounce-rate-vs-engagement",
    term: "Bounce Rate & Dwell Time",
    fullName: "Rasio Pantulan vs Lama Waktu Pembaca Bertahan di Halaman",
    category: "traffic",
    isMisconceptionProne: true,
    simpleDefinition:
      "Bounce rate tinggi di GA4 terjadi jika pengunjung keluar cepat dalam <10 detik tanpa membaca/klik apapun. Dwell time adalah durasi nyata mereka membaca sebelum kembali ke Google.",
    commonMyth:
      "Di Analytics versi lama, seseorang yang membaca artikel 10 menit penuh lalu menutup tab tetap dihitung Bounce 100%, sehingga banyak blogger panik.",
    realityFact:
      "Di Google Analytics 4 (GA4), kunjungan yang berlangsung >10 detik atau menggulir/berinteraksi sudah dianggap 'Engaged Session'. Yang berbahaya adalah Pogo-sticking: pembaca klik blog Anda, bingung karena pembuka bertele-tele, lalu langsung klik tombol Back dalam 5 detik ke hasil pencarian lain.",
    practicalExample:
      "Hindari paragraf pembuka klise ('Di era digital saat ini...'). Berikan intisari jawaban atau kalkulator interaktif dalam 100 kata pertama agar pembaca betah.",
    relatedModule: { id: "brief", label: "Susun Hook Anti-Bounce" },
  },
  {
    id: "crawled-not-indexed",
    term: "Crawled - Not Indexed",
    fullName: "Sudah Dirayapi Google tetapi Tidak Masuk Indeks Pencarian",
    category: "traffic",
    isMisconceptionProne: true,
    simpleDefinition:
      "Status di Google Search Console ketika robot Google sudah membaca artikel Anda, namun memutuskan artikel tersebut belum cukup unik/bermanfaat untuk ditampilkan di hasil pencarian.",
    commonMyth:
      "Mengira masalah ini hanya urusan teknis sitemap.xml atau server lambat lalu terus memencet tombol 'Request Indexing' berulang kali.",
    realityFact:
      "Di era AI, hampir selalu penyebabnya adalah kualitas & keunikan konten: artikel terlalu pendek, mengulang informasi yang sudah ada di ribuan blog lain, atau topiknya sudah bisa dijawab penuh oleh ringkasan Google sendiri.",
    practicalExample:
      "Alih-alih memaksa request indexing, perbarui isi artikel dengan data nyata/tabel komparasi atau gabungkan beberapa artikel tipis menjadi satu panduan lengkap.",
    relatedModule: { id: "rescue", label: "Audit Artikel Sepi" },
  },
  {
    id: "silo-hub-spoke",
    term: "Silo / Hub & Spoke",
    fullName: "Arsitektur Kluster Topik (Artikel Pilar + Artikel Penopang)",
    category: "traffic",
    isMisconceptionProne: false,
    simpleDefinition:
      "Cara menyusun artikel agar 1 artikel induk yang lengkap (Hub/Pilar) dikelilingi dan ditautkan oleh beberapa artikel turunan spesifik (Spoke).",
    commonMyth:
      "Mengira semua artikel di blog boleh berdiri sendiri tanpa saling terhubung, atau cukup mengandalkan widget 'Related Posts' acak di bawah.",
    realityFact:
      "Internal link kontekstual di dalam paragraf dari artikel Spoke menuju artikel Hub memberi sinyal kuat ke Google bahwa halaman Hub adalah referensi utama yang layak naik ke peringkat atas.",
    practicalExample:
      "Blog multi-niche tetap bisa berperingkat tinggi bila setiap topik dikelompokkan dalam kluster Silo yang rapi dan tidak mencampur link acak antar-topik tak relevan.",
    relatedModule: { id: "links", label: "Susun Peta Link di Arsitek Link" },
  },
  {
    id: "orphan-page",
    term: "Orphan Page",
    fullName: "Halaman Yatim Piatu (Artikel Tanpa Internal Link Masuk)",
    category: "traffic",
    isMisconceptionProne: false,
    simpleDefinition:
      "Artikel yang sudah dipublikasikan di blog Anda tetapi tidak pernah ditautkan (diberi link) oleh satu pun artikel lain di blog Anda sendiri.",
    commonMyth:
      "Mengira selama link artikel ada di halaman Home atau arsip halaman 5, Google pasti mudah menemukannya dan menganggapnya penting.",
    realityFact:
      "Setelah tenggelam ke halaman arsip lama, orphan page nyaris tidak menerima aliran PageRank internal dan sering turun menjadi artikel 'zombie' bertraffic <10 views/bulan.",
    practicalExample:
      "Setiap kali menerbitkan artikel baru, buka 2–3 artikel lama yang paling ramai lalu sisipkan tautan menuju artikel baru tersebut.",
    relatedModule: { id: "links", label: "Deteksi di Arsitek Link" },
  },
  {
    id: "canonical-url",
    term: "Canonical URL",
    fullName: "Tag HTML Penentu Alamat URL Asli (Anti-Duplikasi)",
    category: "traffic",
    isMisconceptionProne: false,
    simpleDefinition:
      "Kode <link rel='canonical'> di bagian <head> yang memberi tahu Google URL mana yang merupakan versi induk jika halaman yang sama bisa dibuka lewat beberapa parameter URL.",
    commonMyth:
      "Tidak menyadari bahwa di Blogger (?m=1) atau WordPress (?replytocom=12 / UTM media sosial), satu artikel bisa terbaca sebagai 2–4 URL berbeda.",
    realityFact:
      "Tanpa canonical yang benar dan pemblokiran parameter di robots.txt, kekuatan SEO artikel terpecah dan crawl budget terbuang pada URL duplikat.",
    practicalExample:
      "Blogspot secara bawaan menambahkan ?m=1 di HP; pastikan template tetap menaruh URL tanpa ?m=1 di tag canonical.",
    relatedModule: { id: "links", label: "Buat robots.txt & Cek Kelengkapan" },
  },
  {
    id: "rel-ugc-sponsored-nofollow",
    term: "rel nofollow / ugc / sponsored",
    fullName: "Atribut HTML Penanda Sifat Tautan Keluar (Outbound Links)",
    category: "traffic",
    isMisconceptionProne: true,
    simpleDefinition:
      "Label pada tag <a> yang menjelaskan kepada Google apakah tautan tersebut berasal dari komentar pembaca (ugc), kerja sama berbayar (sponsored), atau tidak dijamin otoritasnya (nofollow).",
    commonMyth:
      "Dalam kerjasama blog atau guest post, masih banyak yang meminta atau memberi link berbayar/barter dengan rel=dofollow polos secara massal.",
    realityFact:
      "Memberi link berbayar atau pertukaran link masif tanpa atribut rel='sponsored' melanggar Google Link Spam Policy dan berisiko menurunkan ranking kedua blog secara bersamaan.",
    practicalExample:
      "Semua tautan di kolom komentar wajib memakai rel='ugc nofollow', sedangkan artikel penempatan berbayar memakai rel='sponsored'.",
    relatedModule: { id: "links", label: "Pelajari di Strategi Kerjasama" },
  },
  {
    id: "pbn-footprint",
    term: "Jejak PBN & Skema Link",
    fullName: "Private Blog Network Footprint (Jaringan Blog Buatan yang Terdeteksi)",
    category: "traffic",
    isMisconceptionProne: true,
    simpleDefinition:
      "Sinyal teknis atau pola tautan yang membuat Google menduga beberapa blog dimiliki oleh satu orang semata-mata untuk saling mendongkrak ranking secara tidak alami.",
    commonMyth:
      "Blogger yang punya 3 blog berbeda mengira aman memasang tautan timbal balik di sidebar/footer ('Blogroll') dari seluruh artikel Blog A ke Blog B.",
    realityFact:
      "Sitewide link (tautan di footer/sidebar yang muncul di ratusan halaman sekaligus) antar-blog milik sendiri sangat mudah ditandai sebagai skema link. Penghubungan antar-blog sendiri harus bersifat editorial di dalam isi artikel yang relevan untuk pembaca, bukan penanaman backlink massal.",
    practicalExample:
      "Jika Blog A membahas Tutorial Coding dan Blog B membahas Pajak Freelancer, cukup sisipkan 1 tautan relevan pada artikel proyek IT menuju kalkulator pajak di Blog B.",
    relatedModule: { id: "links", label: "Rancang Jaringan Multi-Blog Aman" },
  },

  // =========================================================================
  // 3. KONTEN & ERA AI SEARCH
  // =========================================================================
  {
    id: "ai-overview-zero-click",
    term: "AI Overview & Zero-Click Search",
    fullName: "Ringkasan AI di Hasil Pencarian Google yang Menjawab Tanpa Klik",
    category: "content",
    isMisconceptionProne: true,
    simpleDefinition:
      "Kotak jawaban AI yang muncul paling atas di hasil pencarian Google sehingga pencari langsung puas membaca rangkuman tanpa mengklik satu pun link blog di bawahnya.",
    commonMyth:
      "Mengira artikel sepi (misal 10 views/bulan) disebabkan karena tulisan kurang panjang (misal perlu ditambah jadi 3.000 kata), padahal ranking halaman 1 sekalipun bisa tetap sepi.",
    realityFact:
      "Untuk pertanyaan definisi ('Apa itu...', 'Manfaat...', 'Pengertian...') atau langkah standar ('Cara membuat HTML sederhana'), Google AI Overview mengambil 70%–90% klik. Solusinya bukan memperpanjang teori umum, melainkan memindahkan topik ke hal yang membutuhkan pengalaman nyata, data unik, atau kalkulator interaktif.",
    practicalExample:
      "Alih-alih menulis 'Apa Itu Cloud Computing', tulis 'Simulasi Biaya Migrasi Aplikasi UMKM dari Shared Hosting ke Cloud VPS + Kalkulator Biaya'.",
    relatedModule: { id: "aiguard", label: "Uji Judul di Detektor Risiko AI" },
  },
  {
    id: "information-gain",
    term: "Information Gain",
    fullName: "Tambahan Informasi Baru yang Belum Ada di Artikel/AI Lain",
    category: "content",
    isMisconceptionProne: false,
    simpleDefinition:
      "Nilai informasi orisinal dalam artikel Anda (hasil tes langsung, angka biaya nyata, screenshot masalah spesifik, perbandingan lokal, atau sudut pandang ahli) yang membedakannya dari rangkuman AI.",
    commonMyth:
      "Menyusun artikel dengan cara merangkum 5 artikel teratas di Google (Teknik Skyscraper lama) sudah cukup untuk menang ranking.",
    realityFact:
      "AI Search sangat ahli merangkum hal yang sudah diulang di 5 situs teratas. Google memprioritaskan halaman yang membawa informasi baru yang belum pernah dikatakan halaman sebelumnya.",
    practicalExample:
      "Tambahkan 1 bagian 'Catatan Pengujian Pribadi & Biaya Tersembunyi' berisi angka aktual dan foto/screenshot Anda sendiri.",
    relatedModule: { id: "rescue", label: "Suntikkan di Bedah Traffic" },
  },
  {
    id: "eeat",
    term: "E-E-A-T",
    fullName: "Experience, Expertise, Authoritativeness, Trustworthiness",
    category: "content",
    isMisconceptionProne: true,
    simpleDefinition:
      "Pedoman penilaian kualitas Google: apakah penulis punya pengalaman nyata (Experience), keahlian (Expertise), diakui sumber lain (Authority), dan dapat dipercaya (Trust).",
    commonMyth:
      "Mengira EEAT adalah metrik angka rahasia Google atau cukup dipenuhi dengan memalsukan kotak bio penulis AI di akhir artikel.",
    realityFact:
      "Huruf 'E' pertama (Experience) ditambahkan Google khusus untuk menandai konten buatan manusia yang benar-benar mengalami atau menguji topiknya. Kelengkapan profil penulis nyata, halaman About/Contact/Privacy Policy, dan Schema Person membantu mengonfirmasi identitas Anda.",
    practicalExample:
      "Gunakan kalimat sudut pandang pertama ketika melaporkan hasil uji ('Saat saya mencoba konfigurasi ini di server 1 GB RAM...') beserta nama penulis asli.",
    relatedModule: { id: "links", label: "Buat Author Box & JSON-LD" },
  },
  {
    id: "topical-authority-niche-bridging",
    term: "Topical Authority & Niche Bridging",
    fullName: "Otoritas Topik & Teknik Menjembatani Blog Multi-Niche",
    category: "content",
    isMisconceptionProne: true,
    simpleDefinition:
      "Kepercayaan Google bahwa blog Anda benar-benar menguasai suatu bidang secara menyeluruh. Niche Bridging adalah cara mengikat topik blog gado-gado lewat satu tema payung.",
    commonMyth:
      "Blogger multi-niche mengira harus menghapus seluruh kategori lain atau membuat 10 blog baru agar mendapat ranking.",
    realityFact:
      "Anda bisa membangun jembatan antar-niche yang berdekatan. Misalnya, niche Teknologi + Keuangan + Gaya Hidup dijembatani oleh tema 'Produktivitas Kerja & Efisiensi Biaya Digital untuk Pekerja Lepas'.",
    practicalExample:
      "Setiap artikel tutorial teknologi diakhiri rekomendasi kalkulator anggaran/penghematan di kategori keuangan blog yang sama.",
    relatedModule: { id: "adsense", label: "Audit Niche Bridging" },
  },
  {
    id: "evergreen-vs-spike",
    term: "Evergreen vs Spike Content",
    fullName: "Konten Abadi Stabil vs Konten Lonjakan Tren Harian",
    category: "content",
    isMisconceptionProne: true,
    simpleDefinition:
      "Konten Evergreen dicari terus sepanjang tahun (misal: kalkulator pajak, panduan setup server). Konten Spike meledak 1–7 hari lalu anjlok (misal: berita rilis atau isu viral).",
    commonMyth:
      "Mengejar keyword Google Trends harian tanpa tahu cara menjembatani pembaca ke artikel evergreen, sehingga saat tren selesai blog kembali sepi total.",
    realityFact:
      "Lonjakan harian bagus untuk menarik pembaca baru dan sinyal keaktifan blog, sementara evergreen adalah fondasi pendapatan AdSense bulanan yang stabil. Keduanya wajib dijembatani dengan tautan Hub & Spoke.",
    practicalExample:
      "Saat topik aturan pajak baru ramai 3 hari, tulis artikel cepatnya lalu beri kotak tautan menonjol ke artikel pilar 'Kalkulator & Panduan Lapor Pajak Tahunan'.",
    relatedModule: { id: "gtrends", label: "Seimbangkan dengan Google Trends" },
  },
  {
    id: "commercial-vs-informational-intent",
    term: "Search Intent (Informational vs Commercial)",
    fullName: "Niat Pencarian Pembaca & Kaitannya dengan Nilai Iklan",
    category: "content",
    isMisconceptionProne: false,
    simpleDefinition:
      "Tujuan tersembunyi orang mengetik di Google: hanya mencari tahu definisi cepat (Informational), membandingkan sebelum membeli/memakai layanan (Commercial), atau siap bertindak (Transactional).",
    commonMyth:
      "Mengira 1.000 views dari artikel 'Sejarah Komputer' memiliki nilai pendapatan yang sama dengan 1.000 views dari artikel 'Perbandingan VPS Murah untuk Bisnis'.",
    realityFact:
      "Pengiklan menawar sangat mahal pada kata kunci ber-intent komersial ('perbandingan', 'review biaya', 'alternatif', 'kalkulator simulasi') karena pembacanya lebih siap membeli produk/jasa pengiklan.",
    practicalExample:
      "Ubah fokus konten dari 'Apa itu...' menjadi 'Perbandingan Biaya & Kelebihan X vs Y untuk Skenario Z'.",
    relatedModule: { id: "brief", label: "Rancang Brief Ber-Intent Tinggi" },
  },
  {
    id: "thin-content-zombie",
    term: "Thin Content & Artikel Zombie",
    fullName: "Konten Tipis / Halaman Arsip Kosong & Artikel Sepi (<50 PV/bln)",
    category: "content",
    isMisconceptionProne: true,
    simpleDefinition:
      "Halaman blog yang tidak memberi nilai cukup (terlalu singkat, arsip tag yang cuma punya 1 artikel, atau artikel usang yang tidak diklik siapa pun).",
    commonMyth:
      "Mengira membiarkan ribuan artikel sepi dan ratusan halaman tag di blog tidak berdampak apa-apa ('kan lumayan kalau sesekali ada 5 views').",
    realityFact:
      "Dalam evaluasi kualitas situs Google (Helpful Content system), rasio halaman berkualitas rendah yang terlalu banyak dapat menyeret turun otoritas keseluruhan domain, sehingga artikel bagus Anda ikut sulit bersaing.",
    practicalExample:
      "Pasang noindex pada halaman arsip tag tipis, dan lakukan teknik Pruning (gabung ke artikel relevan dengan 301 redirect, tulis ulang dengan data baru, atau hapus halaman mati yang nol trafik).",
    relatedModule: { id: "dashboard", label: "Filter Artikel Kritis" },
  },
  {
    id: "content-cannibalization",
    term: "Keyword Cannibalization",
    fullName: "Kanibalisasi Kata Kunci Antar-Artikel di Blog Sendiri",
    category: "content",
    isMisconceptionProne: false,
    simpleDefinition:
      "Kondisi ketika Anda menulis 2 atau lebih artikel di blog yang sama dengan topik dan intent pencarian yang hampir identik, sehingga Google bingung memilih mana yang harus diberi peringkat.",
    commonMyth:
      "Mengira menulis 5 artikel terpisah dengan kata kunci yang sedikit berbeda-beda membuat peluang masuk halaman 1 menjadi 5× lebih besar.",
    realityFact:
      "Akibatnya sering justru sebaliknya: kekuatan backlink dan internal link terpecah, sehingga kelima artikel sama-sama terjebak di halaman 2 atau 3 dan masing-masing hanya mendapat 10 views/bulan.",
    practicalExample:
      "Gabungkan 3 artikel tutorial mirip menjadi 1 panduan komprehensif (Pillar), lalu arahkan URL lama ke URL utama menggunakan redirect 301.",
    relatedModule: { id: "links", label: "Cek Konflik di Arsitek Link" },
  },
  {
    id: "micro-tool-utility",
    term: "Micro-Tool / Interactive Utility",
    fullName: "Alat Bantu Kalkulator Mini Tertanam di Dalam Artikel",
    category: "content",
    isMisconceptionProne: false,
    simpleDefinition:
      "Widget HTML/JavaScript ringan (kalkulator cicilan, konverter ukuran, generator konfigurasi, cek kelayakan) yang ditempel langsung di halaman artikel blog.",
    commonMyth:
      "Mengira hanya situs aplikasi besar yang bisa membuat tools, dan mengira blog harus berisi teks artikel panjang saja.",
    realityFact:
      "AI Search tidak dapat meniru alat interaktif di tempat secara penuh saat pengguna ingin menghitung angka pribadi mereka sendiri. Halaman berisi micro-tool memiliki dwell time tinggi, di-bookmark pembaca, dan mendorong pageview berulang untuk AdSense.",
    practicalExample:
      "Satu halaman 'Kalkulator Biaya Listrik Harian & Bulanan' bisa menarik ratusan pengguna berulang setiap hari tanpa perlu update artikel setiap minggu.",
    relatedModule: { id: "adsense", label: "Buat di Generator Micro-Tool" },
  },
];
