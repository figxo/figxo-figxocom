export type DomainNicheCluster =
  | "Micro-Tools & Utilitas"
  | "AI & Karier Kerja"
  | "Keuangan & Asuransi"
  | "Kesehatan & Medis"
  | "Pendidikan & Tryout"
  | "Teknologi, Hosting & Web"
  | "Gaya Hidup, Bisnis & Umum";

export type DomainStockStatus =
  | "available"
  | "priority"
  | "in-use"
  | "risk-skip";

export type RiskLevel = "Rendah" | "Sedang" | "Tinggi";

export type AiResilienceLevel =
  | "Kebal / Tinggi"
  | "Sedang (Perlu Pivot)"
  | "Rentan / Tergerus AI";

export interface DomainAiResilience {
  level: AiResilienceLevel;
  score: number; // 1-10 daya tahan terhadap AI Answer & perpindahan ke AI Chat
  headlineAlert: string; // Ringkasan peringatan 1 baris untuk tabel
  aiAnswerThreat: string; // Risiko kanibalisasi AI Overviews / Zero-Click Search
  aiChatShiftThreat: string; // Risiko user berpindah bertanya ke AI Chat (ChatGPT/Gemini/Perplexity)
  survivalPlaybook: string; // Langkah wajib agar domain tetap diklik & menghasilkan traffic
}

export interface DomainRiskAssessment {
  demonetization: { level: RiskLevel; reason: string };
  deindex: { level: RiskLevel; reason: string };
  legal: { level: RiskLevel; reason: string };
}

export interface DomainScores {
  buildSpeed: number; // Kecepatan pembuatan konten/tools (1-10)
  buildEase: number; // Kemudahan pembuatan konten/tools (1-10)
  adsenseApproval: number; // Kemudahan persetujuan AdSense (1-10)
  adsenseRevenueGrowth: number; // Kemudahan pertumbuhan pendapatan AdSense (1-10)
}

export interface DomainStockItem {
  id: string;
  domain: string;
  domainStatus: string; // e.g., "ok"
  extension: ".web.id" | ".my.id" | ".biz.id" | ".com" | "other";
  registered: string;
  ageDays: number;
  ageYears: number;
  expires: string;
  daysToExpiry: number;
  registrar: string;
  ianaId: string;
  firstArchived: string;
  archivedBeforeRegistration: "yes" | "no" | "";
  niche: DomainNicheCluster;
  strategyType:
    | "Micro-Tool Magnet"
    | "High-CPC Komersial"
    | "Evergreen Edukasi"
    | "Brandable / Portal"
    | "Waspada Merek / Kebijakan";
  status: DomainStockStatus;
  suggestedConcept: string;
  scores: DomainScores;
  risks: DomainRiskAssessment;
  aiResilience: DomainAiResilience;
}

export interface RawCsvMeta {
  domainStatus?: string;
  registered?: string;
  ageDays?: number;
  ageYears?: number;
  expires?: string;
  daysToExpiry?: number;
  registrar?: string;
  ianaId?: string;
  firstArchived?: string;
  archivedBeforeRegistration?: "yes" | "no" | "";
}

export const STARTER_DOMAIN_CSV = `domain,status,registered,age_days,age_years,expires,days_to_expiry,registrar,iana_id,first_archived,archived_before_registration
aesthetic.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-15,no
aging.my.id,ok,2026-09-22,87,0,2027-09-22,279,PT Digital Registra Indonesia,1,,
aih.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2024-12-23,no
aijob.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-13,no
aijobs.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-12,no
aijobs.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-15,no
ait.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2023-09-24,yes
ait.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2025-02-21,no
aiwork.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-14,no
ajari.my.id,ok,2026-10-20,59,0,2027-10-20,307,PT Cloud Hosting Indonesia,1,2023-01-26,yes
ajari.web.id,ok,2026-10-20,59,0,2027-10-20,307,PT Cloud Hosting Indonesia,1,2025-02-27,no
allergy.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-14,no
allergy.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-15,no
anonim.my.id,ok,2025-09-21,453,1,2027-09-21,278,PT Digital Registra Indonesia,1,2021-11-25,yes
apa.web.id,ok,2024-09-02,837,2,2027-09-02,259,PT Digital Registra Indonesia,1,2002-01-17,yes
asuransimobil.my.id,ok,2026-10-29,50,0,2027-10-29,316,PT Cloud Hosting Indonesia,1,2014-05-08,yes
berat.my.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,2024-11-14,yes
biz.web.id,ok,2026-11-12,36,0,2027-11-12,330,PT Cloud Hosting Indonesia,1,2009-08-28,yes
booking.biz.id,ok,2026-03-26,267,0,2027-03-26,99,PT Digital Registra Indonesia,1,,
bra.web.id,ok,2026-10-19,60,0,2027-10-19,306,PT Cloud Hosting Indonesia,1,2024-11-19,no
buku.biz.id,ok,2025-05-15,582,1,2027-05-15,149,PT Digital Registra Indonesia,1,2026-03-28,no
buletin.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2021-11-27,yes
bulletin.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2021-08-09,yes
bulletin.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2025-07-16,yes
caddy.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
calculate.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2026-12-10,no
calculate.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2026-12-10,no
calculator.my.id,ok,2025-01-27,690,1,2027-01-27,41,PT Digital Registra Indonesia,1,2023-01-27,yes
cardio.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
cardio.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
cekwa.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
converts.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,,
converts.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,,
couple.my.id,ok,2026-08-17,123,0,2027-08-17,243,PT Digital Registra Indonesia,1,,
daddy.my.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
daddy.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
daycare.web.id,ok,2026-09-02,107,0,2027-09-02,259,PT Digital Registra Indonesia,1,,
digest.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
din.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
domainname.my.id,ok,2026-11-16,32,0,2027-11-16,334,PT Cloud Hosting Indonesia,1,,
domainname.web.id,ok,2026-11-16,32,0,2027-11-16,334,PT Cloud Hosting Indonesia,1,,
drama.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
drill.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
duh.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
eclipsera.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
eclipsera.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
edith.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
ereksi.my.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,,
ereksi.web.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,,
etalase.my.id,ok,2026-10-19,60,0,2027-10-19,306,PT Cloud Hosting Indonesia,1,,
eur.web.id,ok,2026-10-19,60,0,2027-10-19,306,PT Cloud Hosting Indonesia,1,2026-10-19,no
facial.my.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
facial.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
farmasi.biz.id,ok,2026-09-11,98,0,2027-09-11,268,PT Digital Registra Indonesia,1,2025-03-22,no
figxo.com,ok,2026-11-01,47,0,2027-11-01,319,CV. Rumahweb Indonesia,1675,,
figxo.site,ok,2026-11-01,47,0,2027-11-01,319,CV. Rumahweb Indonesia,1675,,
figxo.space,ok,2026-11-01,47,0,2027-11-01,319,CV. Rumahweb Indonesia,1675,,
flyer.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2024-06-21,yes
freetool.my.id,ok,2026-12-18,0,0,2027-12-18,366,PT Cloud Hosting Indonesia,1,,
freetool.web.id,ok,2026-12-18,0,0,2027-12-18,366,PT Cloud Hosting Indonesia,1,,
from.web.id,ok,2026-03-31,262,0,2027-03-31,104,PT Digital Registra Indonesia,1,2009-12-21,no
galeri.biz.id,ok,2026-09-20,89,0,2027-09-20,277,PT Digital Registra Indonesia,1,,
ginjal.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-13,no
ginjal.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2016-01-09,yes
gizi.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-12,no
gizi.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2023-10-23,yes
gnr.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
gold.web.id,ok,2024-05-11,951,2,2027-05-11,145,PT Digital Registra Indonesia,1,2002-10-17,yes
grafis.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2012-11-12,yes
guide.web.id,ok,2023-06-08,1289,3,2027-06-08,173,PT Digital Registra Indonesia,1,,
hargamotor.my.id,ok,2026-09-30,79,0,2027-09-30,287,PT Digital Registra Indonesia,1,,
help.web.id,ok,2026-11-11,37,0,2027-11-11,329,PT Cloud Hosting Indonesia,1,,
high.my.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
hipertensi.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
his.web.id,ok,2026-10-19,60,0,2027-10-19,306,PT Cloud Hosting Indonesia,1,,
hostings.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
how.web.id,ok,2023-07-02,1265,3,2027-07-02,197,PT Digital Registra Indonesia,1,,
ironmaiden.my.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
ironmaiden.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
islami.biz.id,ok,2026-09-11,98,0,2027-09-11,268,PT Digital Registra Indonesia,1,,
item.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
jantung.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
jasabikin.my.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,,
job.web.id,ok,2023-01-31,1417,3,2027-01-31,45,PT Digital Registra Indonesia,1,,
jual.web.id,ok,2020-05-11,2412,6,2027-05-11,145,PT Digital Registra Indonesia,1,,
kau.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
kemendikdasmen.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
kemo.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
kemo.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
kerjai.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
kerjai.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
kerjakan.web.id,ok,2026-10-20,59,0,2027-10-20,307,PT Cloud Hosting Indonesia,1,,
konsultasi.biz.id,ok,2026-09-11,98,0,2027-09-11,268,PT Digital Registra Indonesia,1,,
latihanonline.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
lease.my.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,,
leasing.web.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,,
lend.my.id,ok,2026-07-02,169,0,2027-07-02,197,PT Digital Registra Indonesia,1,,
les.web.id,ok,2026-05-22,210,0,2027-05-22,156,PT Digital Registra Indonesia,1,,
logs.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2021-12-06,yes
logs.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2012-04-20,no
lokerja.web.id,ok,2026-10-20,59,0,2027-10-20,307,PT Cloud Hosting Indonesia,1,2015-10-12,yes
machinery.web.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,2026-12-16,no
mam.my.id,ok,2023-06-11,1286,3,2027-06-11,176,PT Digital Registra Indonesia,1,2023-10-06,no
maristha.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2026-12-15,no
maristha.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2026-12-10,no
marriage.my.id,ok,2024-07-26,875,2,2027-07-26,221,PT Digital Registra Indonesia,1,2021-12-17,yes
megadeth.my.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
megadeth.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
memoir.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
metallica.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
metric.my.id,ok,2026-11-06,42,0,2027-11-06,324,PT Cloud Hosting Indonesia,1,2021-12-18,yes
microtool.my.id,ok,2026-12-18,0,0,2027-12-18,366,PT Cloud Hosting Indonesia,1,,
microtool.web.id,ok,2026-12-18,0,0,2027-12-18,366,PT Cloud Hosting Indonesia,1,,
minitool.web.id,ok,2026-12-18,0,0,2027-12-18,366,PT Cloud Hosting Indonesia,1,,
motors.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
news.biz.id,ok,2022-02-09,1773,4,2027-02-09,54,PT Digital Registra Indonesia,1,2022-07-12,no
nickel.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-14,no
nickel.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-14,no
nom.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
nomer.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2023-12-30,no
nowa.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-12,no
nowa.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-12,no
obral.my.id,ok,2026-09-07,102,0,2027-09-07,264,PT Digital Registra Indonesia,1,,
official.web.id,ok,2026-10-19,60,0,2027-10-19,306,PT Cloud Hosting Indonesia,1,2001-07-28,yes
oncology.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-15,no
oncology.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-17,no
opa.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
opa.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2026-12-17,no
ortho.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-15,no
out.web.id,ok,2026-02-21,300,0,2027-02-21,66,PT Digital Registra Indonesia,1,,
oyo.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,,
oyo.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2024-12-14,no
parent.my.id,ok,2025-08-24,481,1,2027-08-24,250,PT Digital Registra Indonesia,1,,
parenting.my.id,ok,2026-08-11,129,0,2027-08-11,237,PT Digital Registra Indonesia,1,2021-12-18,yes
paroki.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2001-04-19,yes
pediatric.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2023-09-05,yes
pediatric.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-14,no
pekerjaan.my.id,ok,2024-07-28,873,2,2027-07-28,223,PT Digital Registra Indonesia,1,2016-01-11,yes
perfume.my.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
perfume.web.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
pinjaman.web.id,ok,2023-05-23,1305,3,2027-05-23,157,PT Digital Registra Indonesia,1,,
plastic.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,,
polis.web.id,ok,2026-12-16,2,0,2027-12-16,364,PT Cloud Hosting Indonesia,1,,
poll.my.id,ok,2026-02-05,316,0,2027-02-05,50,PT Digital Registra Indonesia,1,,
privat.web.id,ok,2025-07-07,529,1,2027-07-07,202,PT Digital Registra Indonesia,1,,
psikiater.my.id,ok,2026-09-04,105,0,2027-09-04,261,PT Digital Registra Indonesia,1,,
psikiater.web.id,ok,2026-09-04,105,0,2027-09-04,261,PT Digital Registra Indonesia,1,,
psikolog.biz.id,ok,2026-09-11,98,0,2027-09-11,268,PT Digital Registra Indonesia,1,,
pusmendik.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2026-12-16,no
pusmendik.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2026-12-08,no
rehab.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2022-12-06,yes
rehab.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-13,no
rekrut.my.id,ok,2026-09-11,98,0,2027-09-11,268,PT Digital Registra Indonesia,1,2023-06-08,yes
rheumatology.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-13,no
rheumatology.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2026-12-13,no
ristha.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2026-12-09,no
ristha.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2026-12-09,no
rooms.web.id,ok,2026-10-19,60,0,2027-10-19,306,PT Cloud Hosting Indonesia,1,2026-10-26,no
roys.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-15,no
roys.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-14,no
sdn.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2023-11-10,yes
shoe.my.id,ok,2026-12-17,1,0,2027-12-17,365,PT Cloud Hosting Indonesia,1,,
sim.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2001-07-28,yes
simulasikredit.web.id,ok,2026-11-14,34,0,2027-11-14,332,PT Cloud Hosting Indonesia,1,2026-11-24,no
simulasiujian.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2026-12-08,no
sman.web.id,ok,2026-10-25,54,0,2027-10-25,312,PT Cloud Hosting Indonesia,1,2026-10-26,no
sma-sch.web.id,ok,2026-10-25,54,0,2027-10-25,312,PT Cloud Hosting Indonesia,1,2026-10-26,no
smkn.my.id,ok,2026-10-25,54,0,2027-10-25,312,PT Cloud Hosting Indonesia,1,,
smk-sch.web.id,ok,2026-10-25,54,0,2027-10-25,312,PT Cloud Hosting Indonesia,1,2026-10-26,no
smp.web.id,ok,2026-12-03,15,0,2027-12-03,351,PT Cloud Hosting Indonesia,1,2011-07-20,yes
smpn.web.id,ok,2026-10-25,54,0,2027-10-25,312,PT Cloud Hosting Indonesia,1,,
smp-sch.web.id,ok,2026-10-25,54,0,2027-10-25,312,PT Cloud Hosting Indonesia,1,,
soalujian.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
sport.web.id,ok,2023-06-11,1286,3,2027-06-11,176,PT Digital Registra Indonesia,1,,
stay.my.id,ok,2026-03-26,267,0,2027-03-26,99,PT Digital Registra Indonesia,1,,
stress.my.id,ok,2026-08-25,115,0,2027-08-25,251,PT Digital Registra Indonesia,1,,
struk.biz.id,ok,2026-09-29,80,0,2027-09-29,286,PT Digital Registra Indonesia,1,,
struk.my.id,ok,2026-09-29,80,0,2027-09-29,286,PT Digital Registra Indonesia,1,,
talk.my.id,ok,2024-07-26,875,2,2027-07-26,221,PT Digital Registra Indonesia,1,,
teacher.web.id,ok,2026-10-28,51,0,2027-10-28,315,PT Cloud Hosting Indonesia,1,,
teller.biz.id,ok,2026-09-29,80,0,2027-09-29,286,PT Digital Registra Indonesia,1,,
teller.my.id,ok,2026-09-29,80,0,2027-09-29,286,PT Digital Registra Indonesia,1,,
terbaik.biz.id,ok,2026-09-18,91,0,2027-09-18,275,PT Digital Registra Indonesia,1,,
testes.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
testes.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
ticket.my.id,ok,2026-03-26,267,0,2027-03-26,99,PT Digital Registra Indonesia,1,,
ticket.web.id,ok,2026-03-26,267,0,2027-03-26,99,PT Digital Registra Indonesia,1,,
tkad.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
tkad.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
travels.web.id,ok,2026-09-20,89,0,2027-09-20,277,PT Digital Registra Indonesia,1,,
treadmill.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
treadmill.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
try-out.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
tryoutonline.my.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
tryoutonline.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,,
tumor.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
tumor.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2012-09-28,yes
tur.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2026-12-12,no
uji.web.id,ok,2026-10-05,74,0,2027-10-05,292,PT Cloud Hosting Indonesia,1,2014-05-17,yes
umat.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2026-12-10,no
units.my.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-16,no
units.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2026-12-16,no
university.my.id,ok,2024-06-22,909,2,2027-06-22,187,PT Digital Registra Indonesia,1,,
wano.my.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,2025-03-19,no
webdevelop.web.id,ok,2026-10-06,73,0,2027-10-06,293,PT Cloud Hosting Indonesia,1,2026-10-06,no
webdeveloper.web.id,ok,2026-10-04,75,0,2027-10-04,291,PT Cloud Hosting Indonesia,1,2024-01-17,yes
webtoon.my.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2021-12-20,no
webtoon.web.id,ok,2026-12-09,9,0,2027-12-09,357,PT Cloud Hosting Indonesia,1,2026-12-11,no
webwork.web.id,ok,2026-10-04,75,0,2027-10-04,291,PT Cloud Hosting Indonesia,1,2026-10-11,no
webworks.my.id,ok,2026-10-04,75,0,2027-10-04,291,PT Cloud Hosting Indonesia,1,2026-10-04,no
webworks.web.id,ok,2026-10-04,75,0,2027-10-04,291,PT Cloud Hosting Indonesia,1,2026-10-10,no
weight.my.id,ok,2025-08-20,485,1,2027-08-20,246,PT Digital Registra Indonesia,1,,
wikan.web.id,ok,2026-12-08,10,0,2027-12-08,356,PT Cloud Hosting Indonesia,1,2026-12-08,no
workai.web.id,ok,2026-12-12,6,0,2027-12-12,360,PT Cloud Hosting Indonesia,1,,
writing.web.id,ok,2026-12-18,0,0,2027-12-18,366,PT Cloud Hosting Indonesia,1,,
xls.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,2014-12-18,yes
xlsx.web.id,ok,2026-12-14,4,0,2027-12-14,362,PT Cloud Hosting Indonesia,1,,`;

const TRADEMARK_BAND_OR_PLATFORM = [
  "ironmaiden",
  "metallica",
  "megadeth",
  "gnr",
  "oyo",
  "webtoon",
  "minitool",
];

const GOV_OR_SCHOOL_OFFICIAL = [
  "kemendikdasmen",
  "pusmendik",
  "sdn",
  "sman",
  "smpn",
  "smkn",
  "sma-sch",
  "smp-sch",
  "smk-sch",
];

const ADULT_OR_RESTRICTED_HEALTH = ["ereksi", "bra"];

const FINANCE_REGULATED = [
  "pinjaman",
  "lend",
  "asuransimobil",
  "polis",
  "lease",
  "leasing",
  "simulasikredit",
  "teller",
  "gold",
  "eur",
];

const HEAVY_YMYL_MEDICAL = [
  "oncology",
  "kemo",
  "tumor",
  "cardio",
  "jantung",
  "ginjal",
  "hipertensi",
  "rheumatology",
  "ortho",
  "pediatric",
  "rehab",
  "farmasi",
  "psikiater",
  "psikolog",
];

function clampScore(num: number): number {
  return Math.max(1, Math.min(10, Math.round(num)));
}

export function isValidDomainString(raw: string): boolean {
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned || cleaned.includes(" ")) return false;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(cleaned);
}

export function computeLiveDaysToExpiry(
  expires: string,
  fallbackDays: number
): number {
  if (!expires || !/^\d{4}-\d{2}-\d{2}$/.test(expires)) {
    return fallbackDays;
  }
  const expTime = Date.parse(`${expires}T00:00:00Z`);
  if (Number.isNaN(expTime)) return fallbackDays;
  const now = new Date();
  const todayUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );
  return Math.ceil((expTime - todayUtc) / 86400000);
}

export function classifyDomainEntry(
  rawDomain: string,
  meta: RawCsvMeta = {},
  lang: "id" | "en" = "id"
): DomainStockItem {
  const isEn = lang === "en";
  const t = (idText: string, enText: string) => (isEn ? enText : idText);
  const domain = rawDomain.trim().toLowerCase();
  const sld = domain.split(".")[0] || "";

  const extension: DomainStockItem["extension"] = domain.endsWith(".web.id")
    ? ".web.id"
    : domain.endsWith(".my.id")
    ? ".my.id"
    : domain.endsWith(".biz.id")
    ? ".biz.id"
    : domain.endsWith(".com")
    ? ".com"
    : "other";

  const ageDays = meta.ageDays ?? 0;
  const ageYears = meta.ageYears ?? 0;
  const expires = meta.expires ?? "";
  const daysToExpiry =
    meta.daysToExpiry !== undefined
      ? computeLiveDaysToExpiry(expires, meta.daysToExpiry)
      : 365;
  const archivedBefore = meta.archivedBeforeRegistration ?? "";
  const firstArchived = meta.firstArchived ?? "";

  const ageBonus = ageDays >= 365 ? 2 : ageDays >= 90 ? 1 : 0;
  const expiredDropPenalty = archivedBefore === "yes" ? 1 : 0;

  // Helper for base deindex risk factoring Wayback pre-registration drops
  const buildDropDeindexNote = (
    baseReason: string,
    enReason: string,
    forcedLevel?: RiskLevel
  ): { level: RiskLevel; reason: string } => {
    const inferredLevel: RiskLevel =
      forcedLevel ??
      (baseReason.includes("Tinggi")
        ? "Tinggi"
        : baseReason.includes("Sedang")
        ? "Sedang"
        : "Rendah");
    if (archivedBefore === "yes") {
      return {
        level: inferredLevel === "Tinggi" ? "Tinggi" : "Sedang",
        reason: isEn
          ? `${enReason} Also archived since ${firstArchived || "prior to registration"} (dropped domain) — check historical spam/deindex issues before deploying.`
          : `${baseReason} Selain itu domain terarsip sejak ${firstArchived || "sebelum registrasi"} (dropped domain) — wajib cek riwayat spam/deindex lama sebelum dipakai.`,
      };
    }
    return {
      level: inferredLevel,
      reason: isEn ? enReason : baseReason,
    };
  };

  // 1. TRADEMARK / PLATFORM / BAND
  if (TRADEMARK_BAND_OR_PLATFORM.some((kw) => sld.includes(kw))) {
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "Gaya Hidup, Bisnis & Umum",
      strategyType: "Waspada Merek / Kebijakan",
      status: "risk-skip",
      suggestedConcept: t(
        "Mengandung nama merek dagang/band/aplikasi terdaftar. Disarankan skip atau jangan dijadikan aset utama AdSense.",
        "Contains a registered trademark, band, or platform name. Skip or avoid using as a primary AdSense asset."
      ),
      scores: {
        buildSpeed: 5,
        buildEase: 5,
        adsenseApproval: clampScore(2 + ageBonus),
        adsenseRevenueGrowth: 2,
      },
      risks: {
        demonetization: {
          level: "Tinggi",
          reason: t(
            "Rawan ditolak atau di-suspend karena kebijakan Hak Cipta / Impersonasi Merek di Google AdSense.",
            "Prone to rejection or suspension under Google AdSense Copyright / Brand Impersonation policies."
          ),
        },
        deindex: buildDropDeindexNote(
          "Risiko Sedang-Tinggi terkena penghapusan DMCA / keluhan pemilik merek.",
          "Medium-High risk of DMCA takedowns or trademark owner complaints.",
          "Tinggi"
        ),
        legal: {
          level: "Tinggi",
          reason: t(
            "Pelanggaran merek dagang terdaftar (risiko sengketa UDRP/PPND PANDI dan somasi pemilik merek).",
            "Registered trademark infringement risk (UDRP/PPND PANDI dispute or cease-and-desist exposure)."
          ),
        },
      },
      aiResilience: {
        level: "Rentan / Tergerus AI",
        score: 2,
        headlineAlert: t(
          "Tergerus merek resmi & AI Chat langsung rujuk sumber asli.",
          "Overshadowed by official brands; AI Chat links straight to official sources."
        ),
        aiAnswerThreat: t(
          "AI Answer selalu memprioritaskan entitas merek/band resmi sehingga domain pihak ketiga nyaris tidak mendapat klik.",
          "AI Answers always prioritize official brand/band entities, leaving third-party domains with near-zero clicks."
        ),
        aiChatShiftThreat: t(
          "Pengguna yang menanyakan info band, aplikasi, atau layanan langsung dijawab AI Chat beserta tautan resminya.",
          "Users asking about bands, apps, or platforms get direct AI Chat answers with official links."
        ),
        survivalPlaybook: t(
          "Tidak disarankan dikembangkan untuk mengejar trafik organik; risiko merek dan penyaringan AI terlalu tinggi.",
          "Not recommended for organic search growth; trademark and AI-filtering risks are too high."
        ),
      },
    };
  }

  // 2. INSTANSI PEMERINTAH / SEKOLAH NEGERI
  if (GOV_OR_SCHOOL_OFFICIAL.some((kw) => sld === kw || sld.startsWith(kw))) {
    const isCentralGov = sld.includes("kemendikdasmen") || sld.includes("pusmendik");
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "Pendidikan & Tryout",
      strategyType: "Waspada Merek / Kebijakan",
      status: "risk-skip",
      suggestedConcept: isCentralGov
        ? t(
            "Nama mirip kementerian/pusat asesmen resmi; sangat berisiko dianggap meniru lembaga negara.",
            "Resembles an official ministry/assessment body; very high risk of government impersonation flags."
          )
        : t(
            "Portal informasi umum sekolah/alumni (wajib disclaimer tegas bukan situs resmi instansi pemerintah).",
            "General school/alumni information portal (must carry a clear non-official disclaimer)."
          ),
      scores: {
        buildSpeed: 6,
        buildEase: 6,
        adsenseApproval: clampScore(isCentralGov ? 2 : 4 + ageBonus),
        adsenseRevenueGrowth: 3,
      },
      risks: {
        demonetization: {
          level: isCentralGov ? "Tinggi" : "Sedang",
          reason: t(
            "Kebijakan AdSense 'Misrepresentation / Impersonation' menolak situs yang menyerupai situs resmi pemerintah.",
            "AdSense 'Misrepresentation / Impersonation' policy rejects sites resembling official government portals."
          ),
        },
        deindex: buildDropDeindexNote(
          isCentralGov
            ? "Risiko Tinggi deindex manual jika laporan publik menganggap situs meniru portal kementerian."
            : "Risiko Sedang jika konten hanya menyalin pengumuman PPDB/info resmi tanpa nilai tambah.",
          isCentralGov
            ? "High risk of manual deindexing if public reports flag ministry portal impersonation."
            : "Medium risk if content only republishes official school announcements without added value.",
          isCentralGov ? "Tinggi" : "Sedang"
        ),
        legal: {
          level: "Tinggi",
          reason: t(
            "Potensi pelanggaran tata kelola domain instansi pemerintahan (.go.id/.sch.id) & penyalahgunaan identitas publik.",
            "Potential violation of official government/school domain governance (.go.id/.sch.id) and public identity rules."
          ),
        },
      },
      aiResilience: {
        level: "Rentan / Tergerus AI",
        score: 3,
        headlineAlert: t(
          "Info resmi sekolah/instansi langsung diringkas AI Answer.",
          "Official school/agency details are summarized directly by AI Answers."
        ),
        aiAnswerThreat: t(
          "Jadwal, syarat PPDB, dan info kementerian langsung ditampilkan di AI Overviews dari portal resmi .go.id/.sch.id.",
          "Admission schedules, requirements, and agency policies appear right inside AI Overviews citing official .go.id/.sch.id portals."
        ),
        aiChatShiftThreat: t(
          "Masyarakat semakin sering bertanya prosedur administrasi publik langsung ke AI Chat ketimbang membuka blog pihak ketiga.",
          "Users increasingly ask AI Chat about public administrative procedures instead of browsing third-party blogs."
        ),
        survivalPlaybook: t(
          "Hindari domain mirip instansi pusat; bila tetap memakai domain alumni, fokus pada kalkulator skor zonasi/rapor + disclaimer tegas.",
          "Avoid ministry lookalike domains; if using an alumni domain, focus on score/grade calculators with a prominent disclaimer."
        ),
      },
    };
  }

  // 3. KONTEN SENSITIF / DEWASA
  if (ADULT_OR_RESTRICTED_HEALTH.some((kw) => sld === kw)) {
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "Kesehatan & Medis",
      strategyType: "Waspada Merek / Kebijakan",
      status: "risk-skip",
      suggestedConcept: t(
        "Kata kunci sangat sensitif bagi sistem filter iklan otomatis AdSense (risiko pembatasan tayangan).",
        "Highly sensitive keyword for automated AdSense ad filters (high risk of ad-serving limits)."
      ),
      scores: {
        buildSpeed: 5,
        buildEase: 4,
        adsenseApproval: 2,
        adsenseRevenueGrowth: 2,
      },
      risks: {
        demonetization: {
          level: "Tinggi",
          reason: t(
            "Filter otomatis AdSense sangat sering memberi label 'Adult / Sexual Content' atau membatasi iklan sepenuhnya.",
            "Automated AdSense filters frequently flag this as 'Adult / Sexual Content' or severely restrict ad serving."
          ),
        },
        deindex: buildDropDeindexNote(
          "Risiko Sedang (YMYL medis ketat + potensi SafeSearch filtering bila topik dianggap dewasa).",
          "Medium risk (strict medical YMYL scrutiny plus potential SafeSearch filtering for adult-adjacent topics).",
          "Sedang"
        ),
        legal: {
          level: "Sedang",
          reason: t(
            "Wajib disclaimer medis ketat dan larangan keras mempromosikan obat kuat ilegal tanpa izin BPOM.",
            "Requires a strict medical disclaimer and prohibits promoting unapproved/unlicensed medications."
          ),
        },
      },
      aiResilience: {
        level: "Rentan / Tergerus AI",
        score: 2,
        headlineAlert: t(
          "Topik privat sensitif kini jauh lebih sering ditanya ke AI Chat.",
          "Private/sensitive topics are increasingly asked privately inside AI Chat."
        ),
        aiAnswerThreat: t(
          "Penjelasan medis dasar di SERP disaring ketat dan dijawab ringkas oleh panel informasi kesehatan resmi.",
          "Basic medical explanations in SERPs are heavily filtered and summarized by official health knowledge panels."
        ),
        aiChatShiftThreat: t(
          "Pengguna lebih nyaman berkonsultasi pertanyaan privat/sensitif secara anonim di AI Chat daripada menelusuri blog.",
          "Users prefer asking sensitive personal questions anonymously in AI Chat rather than browsing public blogs."
        ),
        survivalPlaybook: t(
          "Bukan prioritas untuk model AdSense berbasis trafik pencarian di era AI.",
          "Not a priority for search-traffic AdSense monetization in the AI era."
        ),
      },
    };
  }

  // 4. MICRO-TOOLS & UTILITAS INTERAKTIF
  if (
    [
      "calculate",
      "calculator",
      "converts",
      "freetool",
      "microtool",
      "metric",
      "units",
      "xls",
      "xlsx",
      "cekwa",
      "nowa",
      "berat",
      "weight",
      "struk",
      "poll",
      "simulasikredit",
      "teller",
    ].some((kw) => sld.includes(kw))
  ) {
    const isFinanceTool =
      sld.includes("simulasikredit") ||
      sld.includes("struk") ||
      sld.includes("teller");
    const isWaOrExcelTool =
      sld.includes("cekwa") ||
      sld.includes("nowa") ||
      sld.includes("xls");

    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: isFinanceTool ? "Keuangan & Asuransi" : "Micro-Tools & Utilitas",
      strategyType: "Micro-Tool Magnet",
      status: "priority",
      suggestedConcept: sld.includes("simulasikredit")
        ? t(
            "Kalkulator Simulasi Cicilan KPR, Leasing Mobil & Kredit Produktif + perbandingan bunga bank",
            "Mortgage, Auto Lease & Business Loan Payment Calculator + bank interest rate comparison"
          )
        : sld.includes("struk") || sld.includes("teller")
        ? t(
            "Generator Struk Transaksi UMKM, Kalkulator Kasir & Template Pembukuan Bisnis",
            "Small-Business Receipt Generator, POS Change Calculator & Bookkeeping Templates"
          )
        : sld.includes("xls")
        ? t(
            "Generator Rumus Excel/Sheets, Template Keuangan UMKM & Konverter Tabel",
            "Excel/Sheets Formula Generator, Finance Templates & Table Converters"
          )
        : sld.includes("cekwa") || sld.includes("nowa")
        ? t(
            "Generator Link WhatsApp Bisnis, Pembuat Template Follow-up & Validator Format Nomor",
            "WhatsApp Business Link Generator, Follow-Up Message Templates & Number Format Validator"
          )
        : sld.includes("poll")
        ? t(
            "Pembuat Polling Online Instan & Survei Cepat (repeat session tinggi)",
            "Instant Online Poll Maker & Quick Survey Tool (high repeat sessions)"
          )
        : t(
            "Portal Kalkulator & Konverter Interaktif Instan (tahan ringkasan AI Overview, tinggi bookmark)",
            "Instant Interactive Calculator & Converter Hub (AI Overview-resilient, high bookmark rate)"
          ),
      scores: {
        buildSpeed: 9,
        buildEase: isFinanceTool ? 7 : 9,
        adsenseApproval: clampScore(6 + ageBonus - expiredDropPenalty),
        adsenseRevenueGrowth: isFinanceTool ? 9 : 8,
      },
      risks: {
        demonetization: {
          level: isFinanceTool ? "Sedang" : "Rendah",
          reason: isFinanceTool
            ? t(
                "Aman asalkan tidak mempromosikan pinjaman ilegal dan tidak menempel iklan terlalu dekat tombol 'Hitung'.",
                "Safe as long as it avoids unlicensed loan promotions and keeps ads well spaced from the 'Calculate' button."
              )
            : t(
                "Konten utilitas sangat aman; jaga jarak tombol kalkulator agar tidak memicu klik iklan tidak sengaja (CLS/accidental click).",
                "Utility content is very safe; keep ample spacing around interactive buttons to prevent accidental ad clicks (CLS)."
              ),
        },
        deindex: buildDropDeindexNote(
          "Risiko Sedang bila halaman hanya berisi kalkulator tanpa teks panduan; wajib tambah 400–800 kata penjelasan rumus & FAQ.",
          "Medium risk if the page only embeds a bare tool with no text; add 400–800 words explaining formulas, assumptions & FAQs.",
          "Sedang"
        ),
        legal: {
          level: isWaOrExcelTool ? "Sedang" : "Rendah",
          reason: sld.includes("xls")
            ? t(
                "Tambahkan disclaimer independen (tidak berafiliasi dengan Microsoft Corporation).",
                "Include an independent disclaimer (not affiliated with Microsoft Corporation)."
              )
            : sld.includes("cekwa") || sld.includes("nowa")
            ? t(
                "Jangan mengaku layanan resmi WhatsApp/Meta LLC dan patuhi privasi data (proses lokal di browser).",
                "Do not claim affiliation with WhatsApp/Meta LLC and process inputs locally in the browser for privacy."
              )
            : isFinanceTool
            ? t(
                "Sertakan disclaimer bahwa angka hanya simulasi matematis, bukan penawaran kredit resmi/jasa keuangan berizin OJK.",
                "Include a disclaimer stating outputs are mathematical estimates only, not regulated financial advice or loan offers."
              )
            : t(
                "Nama generik fungsional, bebas risiko merek dagang.",
                "Generic functional name with minimal trademark risk."
              ),
        },
      },
      aiResilience: {
        level: "Kebal / Tinggi",
        score: sld.includes("xls") ? 8 : 9,
        headlineAlert: sld.includes("xls")
          ? t(
              "Tahan AI jika berisi template & konverter siap unduh (bukan rumus teks).",
              "AI-resilient when offering downloadable templates & converters (not plain formula text)."
            )
          : t(
              "Sangat tahan AI Answer & AI Chat karena butuh UI hitung/alat 1-klik.",
              "Highly resilient to AI Answers & AI Chat because users need a 1-click interactive tool UI."
            ),
        aiAnswerThreat: t(
          "AI Overview hanya memberi teks penjelasan atau rumus statis; user tetap harus mengklik halaman web untuk memakai kalkulator/konverter interaktif.",
          "AI Overviews only return static text or formulas; users still must click through to use an interactive calculator or converter."
        ),
        aiChatShiftThreat: sld.includes("xls")
          ? t(
              "AI Chat bisa menulis rumus Excel, sehingga artikel rumus saja akan turun — namun template .xlsx siap pakai & konverter web tetap dicari.",
              "AI Chat can write Excel formulas, reducing traffic to formula-only posts — but ready-made .xlsx templates and web converters stay in demand."
            )
          : t(
              "Menghitung berulang atau membuat link WA/struk/polling jauh lebih cepat lewat antarmuka web instan daripada mengetik prompt berulang di AI Chat.",
              "Running repeated calculations or creating polls/receipts/links is far faster in a 1-click web UI than prompting AI Chat every time."
            ),
        survivalPlaybook: t(
          "Utamakan UI interaktif di atas lipatan (above the fold), tombol salin/ekspor hasil instan, dan simpan riwayat lokal agar pengunjung mem-bookmark situs.",
          "Place the interactive tool above the fold, include 1-click copy/export actions, and save local history to drive repeat bookmarks."
        ),
      },
    };
  }

  // 5. KEUANGAN, ASURANSI, PROPERTI & BISNIS KOMERSIAL
  if (
    [
      "asuransimobil",
      "polis",
      "lease",
      "leasing",
      "pinjaman",
      "lend",
      "gold",
      "eur",
      "biz",
      "jual",
      "obral",
      "booking",
      "ticket",
      "hargamotor",
    ].some((kw) => sld.includes(kw) || sld === kw)
  ) {
    const isRegulatedFinance = FINANCE_REGULATED.some(
      (kw) => sld.includes(kw) || sld === kw
    );
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "Keuangan & Asuransi",
      strategyType: "High-CPC Komersial",
      status: "priority",
      suggestedConcept: sld.includes("asuransi") || sld.includes("polis")
        ? t(
            "Kalkulator Estimasi Premi Asuransi & Panduan Klaim (CPC Pengiklan Sangat Tinggi)",
            "Insurance Premium Estimator & Claims Guide (Very High Advertiser CPC)"
          )
        : sld.includes("pinjaman") || sld.includes("lend") || sld.includes("leas")
        ? t(
            "Komparasi Bunga Leasing/Kredit Resmi & Kalkulator Rasio Utang Sehat",
            "Loan/Lease Interest Comparison & Debt-to-Income Calculator"
          )
        : sld.includes("gold") || sld.includes("eur")
        ? t(
            "Simulasi Nilai Tukar & Investasi Aset Riil + Kalkulator Break-Even",
            "Exchange Rate & Real-Asset Investment Simulator + Break-Even Calculator"
          )
        : t(
            "Portal Komparasi Harga, Simulasi Biaya & Panduan Transaksi Aman",
            "Price Comparison Hub, Cost Estimator & Safe Transaction Guide"
          ),
      scores: {
        buildSpeed: 6,
        buildEase: 5,
        adsenseApproval: clampScore(6 + ageBonus - expiredDropPenalty),
        adsenseRevenueGrowth: 10,
      },
      risks: {
        demonetization: {
          level: isRegulatedFinance ? "Sedang" : "Rendah",
          reason: isRegulatedFinance
            ? t(
                "Produk finansial diawasi ketat kebijakan AdSense (hindari janji kredit cepat cair atau afiliasi pinjol ilegal).",
                "Financial products face strict AdSense scrutiny (avoid guaranteed-approval claims or predatory lenders)."
              )
            : t(
                "Aman untuk konten komparasi produk komersial yang jujur.",
                "Safe for honest commercial product comparison content."
              ),
        },
        deindex: buildDropDeindexNote(
          "Niche YMYL Keuangan: tanpa penulis jelas, tabel perhitungan akurat & sitasi otoritatif, artikel review generik sulit menembus halaman 1.",
          "Finance YMYL niche: without clear author credentials, accurate calculation tables & authoritative citations, generic reviews struggle to rank.",
          "Rendah"
        ),
        legal: {
          level: isRegulatedFinance ? "Sedang" : "Rendah",
          reason: isRegulatedFinance
            ? t(
                "Wajib disclaimer edukatif & transparansi bunga (jangan beroperasi seperti lembaga keuangan/pinjaman tanpa izin OJK).",
                "Requires an educational disclaimer and rate transparency (do not pose as a licensed lender/insurer)."
              )
            : t(
                "Aman; cantumkan sumber referensi harga/kurs resmi.",
                "Low risk; cite official price or FX rate references."
              ),
        },
      },
      aiResilience: {
        level: "Sedang (Perlu Pivot)",
        score: isRegulatedFinance ? 7 : 6,
        headlineAlert: t(
          "Definisi produk dimakan AI; wajib alat simulasi & tabel kurs/biaya lokal.",
          "Basic definitions are eaten by AI; requires live rate tables & interactive calculators."
        ),
        aiAnswerThreat: t(
          "Artikel definisi ('apa itu polis asuransi', 'cara kerja leasing') 100% langsung dirangkum oleh AI Overviews tanpa perlu diklik.",
          "Basic explainer posts ('what is auto insurance', 'how leasing works') are fully summarized by AI Overviews with zero clicks."
        ),
        aiChatShiftThreat: t(
          "User sering meminta AI Chat menjelaskan klausul atau membandingkan teori investasi, tetapi AI Chat tidak memiliki kalkulator simulasi visual & data tarif lokal terbaru.",
          "Users ask AI Chat to explain clauses or compare theories, but AI Chat lacks visual simulators and up-to-date local rate tables."
        ),
        survivalPlaybook: t(
          "Hapus artikel teori dasar; fokus pada kalkulator premi/angsuran interaktif, tabel perbandingan bunga bank/dealer Indonesia terkini, dan simulasi skenario biaya.",
          "Cut generic definition posts; focus on interactive premium/payment calculators, live rate comparison tables, and cost scenario modeling."
        ),
      },
    };
  }

  // 6. AI & KARIER KERJA
  if (
    [
      "aijob",
      "aijobs",
      "aiwork",
      "workai",
      "kerjai",
      "kerjakan",
      "lokerja",
      "pekerjaan",
      "rekrut",
      "job",
      "ait",
      "aih",
    ].some((kw) => sld === kw || sld.includes("aijob") || sld.includes("kerjai"))
  ) {
    const isJobBoard =
      sld.includes("job") ||
      sld.includes("loker") ||
      sld.includes("pekerjaan") ||
      sld.includes("rekrut");
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "AI & Karier Kerja",
      strategyType: "High-CPC Komersial",
      status: "priority",
      suggestedConcept: isJobBoard
        ? t(
            "Generator CV ATS, Kalkulator Take-Home Pay & Panduan Karier/Lowongan Terkurasi (Jangan sekadar copas lowongan)",
            "ATS Resume Builder, Take-Home Pay Calculator & Curated Career/Job Guides (Do not copy-paste job listings)"
          )
        : t(
            "Portal Workflow Otomasi AI Kerja, Benchmark Tools SaaS & Studi Kasus Produktivitas",
            "AI Work Automation Workflows, SaaS Tool Benchmarks & Productivity Case Studies"
          ),
      scores: {
        buildSpeed: 8,
        buildEase: 8,
        adsenseApproval: clampScore(7 + ageBonus - expiredDropPenalty),
        adsenseRevenueGrowth: 9,
      },
      risks: {
        demonetization: {
          level: isJobBoard ? "Sedang" : "Rendah",
          reason: isJobBoard
            ? t(
                "Situs lowongan kerja mudah ditolak AdSense jika isinya hanya menyalin daftar loker singkat (Low Value Content).",
                "Job boards are frequently rejected by AdSense as Low Value Content if they only repost thin job listings."
              )
            : t(
                "Topik workflow AI & B2B SaaS sangat disukai pengiklan teknologi.",
                "AI workflow and B2B SaaS content attracts high-value tech advertisers."
              ),
        },
        deindex: buildDropDeindexNote(
          isJobBoard
            ? "Hindari scraping lowongan otomatis; kombinasikan dengan kalkulator gaji, review wawancara & generator surat lamaran."
            : "Topik AI generik ('Apa itu AI') rentan Zero-Click; fokuskan pada studi kasus, prompt teruji & perbandingan biaya.",
          isJobBoard
            ? "Avoid automated job scraping; pair curated roles with salary calculators, interview guides & cover-letter tools."
            : "Generic AI explainers ('What is AI') lose to Zero-Click answers; focus on case studies, tested prompts & cost comparisons.",
          "Rendah"
        ),
        legal: {
          level: isJobBoard ? "Sedang" : "Rendah",
          reason: isJobBoard
            ? t(
                "Waspadai penipuan lowongan kerja palsu; jangan cantumkan kontak perekrut ilegal atau logo perusahaan tanpa izin.",
                "Watch for fake job scams; never publish unverified recruiter contacts or unauthorized company logos."
              )
            : t(
                "Aman secara hukum dengan sitasi sumber resmi tools terkait.",
                "Low legal risk when citing official product documentation."
              ),
        },
      },
      aiResilience: {
        level: "Sedang (Perlu Pivot)",
        score: isJobBoard ? 7 : 5,
        headlineAlert: isJobBoard
          ? t(
              "Tips CV umum dimakan AI Chat; loker terkurasi & kalkulator gaji tetap dicari.",
              "Generic resume tips are eaten by AI Chat; curated jobs & salary calculators keep demand."
            )
          : t(
              "Tutorial AI dasar ditelan AI Chat sendiri; wajib direktori/template ROI nyata.",
              "Basic AI tutorials are absorbed by AI Chat; requires real ROI calculators & directories."
            ),
        aiAnswerThreat: isJobBoard
          ? t(
              "Pertanyaan standar ('contoh surat lamaran kerja') langsung dijawab penuh oleh AI Answer dan generator teks.",
              "Standard queries ('cover letter example') are answered completely by AI Answers and text generators."
            )
          : t(
              "Artikel pengenalan AI ('apa itu AI untuk kerja') hampir 0 klik karena langsung dirangkum di puncak hasil pencarian.",
              "Introductory AI posts ('what is AI at work') get near-zero clicks because they are summarized directly at the top of SERPs."
            ),
        aiChatShiftThreat: isJobBoard
          ? t(
              "Pencari kerja memakai AI Chat untuk menulis ulang CV, tetapi tetap membutuhkan portal lowongan aktif, kalkulator Take-Home Pay PPh 21, dan builder CV ATS siap unduh.",
              "Job seekers use AI Chat to rewrite bullets, yet still need active curated roles, net take-home pay calculators, and downloadable ATS resume builders."
            )
          : t(
              "Risiko kanibalisasi tertinggi: user yang ingin belajar prompt atau otomasi kerja langsung mempraktikkannya di dalam ChatGPT/Gemini daripada membaca blog.",
              "Highest cannibalization risk: users testing prompts or automations go straight to ChatGPT/Gemini instead of reading blog posts."
            ),
        survivalPlaybook: isJobBoard
          ? t(
              "Sediakan generator CV ATS ekspor PDF, kalkulator gaji bersih PPh 21 TER, dan kurasi lowongan terverifikasi.",
              "Offer a PDF-export ATS resume builder, net-salary tax calculator, and verified curated job openings."
            )
          : t(
              "Jangan tulis tutorial pengantar AI; bangun direktori perbandingan harga SaaS AI, kalkulator hemat biaya tim, dan template workflow yang bisa langsung diunduh.",
              "Skip intro AI tutorials; build AI SaaS pricing comparison directories, team-savings calculators, and downloadable workflow templates."
            ),
      },
    };
  }

  // 7. KESEHATAN, MEDIS & PSIKOLOGI
  if (
    [
      "allergy",
      "aging",
      "cardio",
      "ginjal",
      "gizi",
      "hipertensi",
      "jantung",
      "kemo",
      "oncology",
      "ortho",
      "pediatric",
      "rehab",
      "rheumatology",
      "testes",
      "tumor",
      "treadmill",
      "farmasi",
      "psikiater",
      "psikolog",
      "stress",
    ].some((kw) => sld.includes(kw))
  ) {
    const isHeavyYmyl = HEAVY_YMYL_MEDICAL.some((kw) => sld.includes(kw));
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "Kesehatan & Medis",
      strategyType: "Evergreen Edukasi",
      status: "available",
      suggestedConcept: sld.includes("treadmill") || sld.includes("gizi")
        ? t(
            "Kalkulator Kalori/BMI/Detak Jantung Olahraga + Panduan Nutrisi Praktis",
            "Calorie / BMI / Target Heart-Rate Calculator + Practical Nutrition Guides"
          )
        : t(
            "Direktori Edukasi Kesehatan Berbasis Jurnal Medis + Alat Screening Gejala Awal (Non-Diagnostik)",
            "Evidence-Based Health Education Hub + Non-Diagnostic Symptom Screening Checklists"
          ),
      scores: {
        buildSpeed: 4,
        buildEase: isHeavyYmyl ? 3 : 6,
        adsenseApproval: clampScore((isHeavyYmyl ? 5 : 7) + ageBonus - expiredDropPenalty),
        adsenseRevenueGrowth: 7,
      },
      risks: {
        demonetization: {
          level: isHeavyYmyl || sld.includes("testes") ? "Sedang" : "Rendah",
          reason: t(
            "AdSense melarang keras klaim 'sembuh instan/obat ajaib' serta topik kesehatan sensitif tanpa konteks edukasi klinis.",
            "AdSense strictly prohibits 'miracle cure' claims and sensitive health topics lacking clinical educational framing."
          ),
        },
        deindex: buildDropDeindexNote(
          isHeavyYmyl
            ? "Risiko Tinggi YMYL Medis: Google memprioritaskan situs rumah sakit/dokter terverifikasi; artikel AI mentah hampir pasti gagal naik."
            : "Gunakan referensi jurnal medis (PubMed/WHO/Kemenkes) dan tambahkan profil penulis yang jelas.",
          isHeavyYmyl
            ? "High Medical YMYL risk: Google prioritizes verified hospitals/physicians; raw AI articles rarely rank."
            : "Cite peer-reviewed medical sources (PubMed/WHO/CDC) and display clear author/reviewer credentials.",
          isHeavyYmyl ? "Tinggi" : "Rendah"
        ),
        legal: {
          level: isHeavyYmyl ? "Sedang" : "Rendah",
          reason: t(
            "Wajib disclaimer medis tegas ('bukan pengganti konsultasi dokter') dan hindari promosi obat keras/suplemen tanpa izin edar BPOM.",
            "Requires a clear medical disclaimer ('not a substitute for professional medical advice') and prohibits promoting unapproved drugs."
          ),
        },
      },
      aiResilience: {
        level:
          sld.includes("treadmill") || sld.includes("gizi")
            ? "Sedang (Perlu Pivot)"
            : "Rentan / Tergerus AI",
        score: sld.includes("treadmill") || sld.includes("gizi") ? 6 : 4,
        headlineAlert:
          sld.includes("treadmill") || sld.includes("gizi")
            ? t(
                "Info diet dimakan AI; kalkulator kalori/detak jantung tetap bertahan.",
                "Diet basics are eaten by AI; calorie & heart-rate calculators hold strong."
              )
            : t(
                "Info gejala penyakit sangat rentan diserap AI Answer & konsultasi AI Chat.",
                "Symptom explainers are heavily absorbed by AI Answers & private AI Chat queries."
              ),
        aiAnswerThreat: t(
          "Pertanyaan gejala, definisi penyakit, dan pantangan makanan langsung dirangkum oleh AI Overviews yang mengutip situs rumah sakit raksasa.",
          "Symptom definitions, condition overviews, and food lists are summarized directly in AI Overviews citing major hospital sites."
        ),
        aiChatShiftThreat: t(
          "Pengguna semakin terbiasa menanyakan keluhan kesehatan atau hasil lab secara personal ke AI Chat sehingga trafik artikel medis informasional turun tajam.",
          "Users increasingly ask AI Chat personal health questions or lab interpretations, cutting traffic to informational medical articles."
        ),
        survivalPlaybook:
          sld.includes("treadmill") || sld.includes("gizi")
            ? t(
                "Tonjolkan kalkulator kalori lari, zona detak jantung, dan perencana menu harian interaktif.",
                "Lead with interactive running calorie burners, heart-rate zone calculators, and daily meal planners."
              )
            : t(
                "Hindari artikel gejala generik; bangun alat screening gaya hidup non-diagnostik, tracker pemantauan harian, dan pengalaman nyata pasien terkurasi.",
                "Avoid generic symptom posts; build non-diagnostic lifestyle screeners, daily tracking logs, and curated patient stories."
              ),
      },
    };
  }

  // 8. PENDIDIKAN, TRYOUT & PARENTING
  if (
    [
      "ajari",
      "drill",
      "latihanonline",
      "simulasiujian",
      "soalujian",
      "teacher",
      "tkad",
      "try-out",
      "tryoutonline",
      "uji",
      "les",
      "privat",
      "buku",
      "university",
      "parent",
      "parenting",
      "daycare",
      "smp",
    ].some((kw) => sld === kw || sld.includes("ujian") || sld.includes("tryout"))
  ) {
    const isInteractiveTryout =
      sld.includes("tryout") ||
      sld.includes("try-out") ||
      sld.includes("simulasi") ||
      sld.includes("soal") ||
      sld.includes("latihan") ||
      sld.includes("drill") ||
      sld.includes("uji");
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "Pendidikan & Tryout",
      strategyType: isInteractiveTryout ? "Micro-Tool Magnet" : "Evergreen Edukasi",
      status: isInteractiveTryout ? "priority" : "available",
      suggestedConcept: isInteractiveTryout
        ? t(
            "Aplikasi Kuis Tryout SNBT/CPNS/Sekolah dengan Timer & Pembahasan Interaktif (Pageviews/Sesi Sangat Tinggi)",
            "Timed Practice-Exam & Quiz App with Step-by-Step Explanations (Very High Pageviews/Session)"
          )
        : t(
            "Portal Perangkat Ajar, Direktori Belajar & Panduan Parenting Praktis",
            "Printable Teaching Kits, Study Directory & Practical Parenting Guides"
          ),
      scores: {
        buildSpeed: isInteractiveTryout ? 7 : 8,
        buildEase: 8,
        adsenseApproval: clampScore(7 + ageBonus - expiredDropPenalty),
        adsenseRevenueGrowth: isInteractiveTryout ? 8 : 6,
      },
      risks: {
        demonetization: {
          level: "Rendah",
          reason: t(
            "Konten pendidikan aman dan disukai pengiklan edtech; pastikan iklan vignette tidak mengganggu pengerjaan soal anak-anak (COPPA compliance jika target anak).",
            "Education content is brand-safe and attracts edtech advertisers; keep vignette ads from disrupting exams (COPPA compliance if targeting kids)."
          ),
        },
        deindex: buildDropDeindexNote(
          isInteractiveTryout
            ? "Jangan menyalin soal dan kunci jawaban persis dari situs lain (duplicate content); tulis pembahasan langkah demi langkah orisinal."
            : "Tambahkan studi kasus nyata agar materi ajar tidak tergeser oleh rangkuman AI.",
          isInteractiveTryout
            ? "Avoid copying exact questions and answer keys from other sites (duplicate content); write original step-by-step explanations."
            : "Include real classroom examples so teaching guides aren't displaced by AI summaries.",
          "Rendah"
        ),
        legal: {
          level: "Rendah",
          reason: t(
            "Hindari menyebarluaskan soal ujian berhak cipta/rahasia negara yang masih berlangsung atau PDF buku berhak cipta tanpa izin.",
            "Avoid republishing copyrighted exam papers, live restricted tests, or unlicensed textbook PDFs."
          ),
        },
      },
      aiResilience: {
        level: isInteractiveTryout
          ? "Kebal / Tinggi"
          : "Rentan / Tergerus AI",
        score: isInteractiveTryout ? 8 : 4,
        headlineAlert: isInteractiveTryout
          ? t(
              "Tahan AI: siswa butuh simulasi CAT ber-timer & skor, bukan chat teks.",
              "AI-resilient: students need timed exam simulators & scoring, not plain chat."
            )
          : t(
              "Ringkasan materi ajar & tips belajar mudah digantikan AI Chat.",
              "Lesson summaries & general study tips are easily replaced by AI Chat."
            ),
        aiAnswerThreat: isInteractiveTryout
          ? t(
              "Pembahasan 1 soal statis mudah dijawab AI, tetapi paket tryout multi-soal dengan timer dan skor akhir tidak bisa digantikan SERP.",
              "Single static answers are easy for AI, but full multi-question timed mock exams with live scoring cannot be replaced in SERPs."
            )
          : t(
              "Definisi materi sekolah dan panduan belajar umum langsung dijawab tuntas oleh AI Answer di halaman pencarian.",
              "School definitions and general study guides are fully answered inside AI Overviews."
            ),
        aiChatShiftThreat: isInteractiveTryout
          ? t(
              "Siswa memakai AI Chat untuk tanya jawab PR, namun saat latihan ujian tetap mencari simulator layar penuh dengan pembatasan waktu & riwayat nilai.",
              "Students use AI Chat for homework help, but still seek full-screen timed exam simulators with score history for test prep."
            )
          : t(
              "Pelajar dan orang tua kini meminta AI Chat merangkum bab pelajaran atau membuatkan rencana belajar secara langsung.",
              "Students and parents now ask AI Chat directly to summarize chapters or build custom study plans."
            ),
        survivalPlaybook: isInteractiveTryout
          ? t(
              "Fokus pada pengalaman simulasi CAT ber-timer, skor passing grade real-time, dan bank soal terstruktur multi-halaman.",
              "Focus on timed exam simulations, real-time passing-score feedback, and structured multi-page question banks."
            )
          : t(
              "Pivot dari artikel teks ke repository perangkat ajar siap cetak (Word/PDF), kuis interaktif, atau direktori biaya/jadwal pendaftaran lokal.",
              "Pivot from text posts to printable lesson kits (Word/PDF), interactive quizzes, or local tuition/admission directories."
            ),
      },
    };
  }

  // 9. TEKNOLOGI, HOSTING & WEB DEV
  if (
    [
      "caddy",
      "domainname",
      "hostings",
      "logs",
      "webdevelop",
      "webdeveloper",
      "webwork",
      "webworks",
      "jasabikin",
      "writing",
      "grafis",
      "anonim",
      "machinery",
    ].some((kw) => sld.includes(kw) || sld === kw)
  ) {
    const isCaddy = sld === "caddy";
    return {
      id: `dom-${domain}`,
      domain,
      domainStatus: meta.domainStatus || "ok",
      extension,
      registered: meta.registered || "",
      ageDays,
      ageYears,
      expires,
      daysToExpiry,
      registrar: meta.registrar || "",
      ianaId: meta.ianaId || "",
      firstArchived,
      archivedBeforeRegistration: archivedBefore,
      niche: "Teknologi, Hosting & Web",
      strategyType: "High-CPC Komersial",
      status: "priority",
      suggestedConcept: sld.includes("caddy")
        ? t(
            "Panduan Konfigurasi Web Server Caddyfile, HTTPS Otomatis & Benchmark Reverse Proxy",
            "Caddyfile Web Server Config Guides, Auto-HTTPS & Reverse Proxy Benchmarks"
          )
        : sld.includes("hosting") || sld.includes("domain")
        ? t(
            "Benchmark Kecepatan Cloud/VPS Hosting, WHOIS Check Utility & Komparasi Harga Domain",
            "Cloud/VPS Hosting Speed Benchmarks, Live WHOIS Checker & Domain Price Comparisons"
          )
        : t(
            "Portal Tutorial Arsitektur Web, Generator Konfigurasi & Micro-Tools Developer",
            "Web Architecture Guides, Config Generators & Developer Micro-Tools"
          ),
      scores: {
        buildSpeed: 8,
        buildEase: 7,
        adsenseApproval: clampScore(7 + ageBonus - expiredDropPenalty),
        adsenseRevenueGrowth: 9,
      },
      risks: {
        demonetization: {
          level: "Rendah",
          reason: t(
            "Niche B2B & developer punya CPC iklan cloud/SaaS tinggi dan kebijakan sangat bersih.",
            "B2B & developer niches attract high cloud/SaaS CPCs with very clean ad policies."
          ),
        },
        deindex: buildDropDeindexNote(
          "Tutorial sintaks dasar sudah disedot AI Overview; wajib isi dengan benchmark angka nyata, error log asli & generator konfigurasi.",
          "Basic syntax tutorials are absorbed by AI Overviews; differentiate with real benchmarks, raw error logs & config generators.",
          "Rendah"
        ),
        legal: {
          level: isCaddy ? "Sedang" : "Rendah",
          reason: isCaddy
            ? t(
                "Jika membahas Caddy Server, tambahkan disclaimer sebagai panduan komunitas independen (bukan situs resmi Caddy Web Server).",
                "When covering Caddy Server, include an independent community disclaimer (not the official Caddy project site)."
              )
            : t(
                "Aman secara hukum selama kode contoh tidak melanggar lisensi pihak ketiga.",
                "Low legal risk as long as code snippets respect third-party licenses."
              ),
        },
      },
      aiResilience: {
        level:
          sld.includes("hosting") ||
          sld.includes("domain") ||
          sld.includes("logs")
            ? "Sedang (Perlu Pivot)"
            : "Rentan / Tergerus AI",
        score:
          sld.includes("hosting") ||
          sld.includes("domain") ||
          sld.includes("logs")
            ? 7
            : 4,
        headlineAlert:
          sld.includes("hosting") ||
          sld.includes("domain") ||
          sld.includes("logs")
            ? t(
                "Cek domain/WHOIS & benchmark server live tetap kebal; artikel teori turun.",
                "Live domain/WHOIS checkers & server benchmarks stay strong; theory posts decline."
              )
            : t(
                "Tutorial koding & config server paling cepat ditinggalkan user ke AI Chat.",
                "Basic coding & server-config tutorials lose traffic fastest to AI Chat."
              ),
        aiAnswerThreat: t(
          "Sintaks dasar, penjelasan error umum, dan cara setup awal hampir seluruhnya sudah dijawab langsung oleh AI Overviews.",
          "Basic syntax, common error messages, and starter setups are almost entirely answered inside AI Overviews."
        ),
        aiChatShiftThreat: t(
          "Developer dan kreator konten adalah kelompok tercepat yang beralih menanyakan debugging, skrip, dan draf tulisan langsung ke AI Chat.",
          "Developers and writers are the fastest group shifting debugging, scripting, and drafting directly to AI Chat."
        ),
        survivalPlaybook:
          sld.includes("hosting") ||
          sld.includes("domain") ||
          sld.includes("logs")
            ? t(
                "Bangun utilitas cek WHOIS/DNS/SSL live, log parser di browser, dan tabel benchmark latensi server nyata.",
                "Build live WHOIS/DNS/SSL lookup tools, browser-based log parsers, and real server latency benchmark tables."
              )
            : t(
                "Berhenti menulis tutorial sintaks dasar; ubah menjadi generator konfigurasi visual (mis. Caddyfile/JSON generator) atau laporan benchmark eksperimen nyata.",
                "Skip basic syntax tutorials; build visual config generators (e.g., Caddyfile/JSON) or publish reproducible benchmark experiments."
              ),
      },
    };
  }

  // 10. GAYA HIDUP, BERITA, BRANDABLE & UMUM
  const isNewsOrPortal =
    sld === "news" ||
    sld.includes("buletin") ||
    sld.includes("bulletin") ||
    sld.includes("digest");
  const isShortGeneric = ["apa", "how", "guide", "help", "from", "out", "terbaik"].includes(sld);

  return {
    id: `dom-${domain}`,
    domain,
    domainStatus: meta.domainStatus || "ok",
    extension,
    registered: meta.registered || "",
    ageDays,
    ageYears,
    expires,
    daysToExpiry,
    registrar: meta.registrar || "",
    ianaId: meta.ianaId || "",
    firstArchived,
    archivedBeforeRegistration: archivedBefore,
    niche: "Gaya Hidup, Bisnis & Umum",
    strategyType: isShortGeneric ? "Evergreen Edukasi" : "Brandable / Portal",
    status: "available",
    suggestedConcept: isNewsOrPortal
      ? t(
          "Buletin Kurasi Tren Niche Spesifik (Fokuskan pada 1 kluster agar tidak kalah dari portal berita besar)",
          "Niche-Curated Trends Bulletin (Focus on 1 tight cluster instead of competing with major news outlets)"
        )
      : isShortGeneric
      ? t(
          "Domain pendek berotoritas untuk Hub Panduan / Ensiklopedia Interaktif ('How-To' berbasis tools)",
          "Short authoritative domain for an interactive how-to guide or tool-backed encyclopedia hub"
        )
      : t(
          "Domain brandable pendek untuk blog tematik, kurasi produk, atau media jaringan multi-blog",
          "Short brandable domain for a focused niche site, curated directory, or portfolio hub"
        ),
    scores: {
      buildSpeed: 8,
      buildEase: 8,
      adsenseApproval: clampScore(6 + ageBonus - expiredDropPenalty),
      adsenseRevenueGrowth: isNewsOrPortal ? 5 : 6,
    },
    risks: {
      demonetization: {
        level: isNewsOrPortal ? "Sedang" : "Rendah",
        reason: isNewsOrPortal
          ? t(
              "Portal berita/buletin rentan terkena aturan 'Low Value Content' atau klik-umpan jika menulis ulang berita viral yang sudah diulas media raksasa.",
              "News/digest sites risk 'Low Value Content' flags if they rewrite viral stories already covered by major media."
            )
          : t(
              "Aman bila memiliki topik terfokus serta halaman About, Contact, dan Privacy Policy lengkap.",
              "Safe when focused on a clear topic with complete About, Contact, and Privacy Policy pages."
            ),
      },
      deindex: buildDropDeindexNote(
        isShortGeneric
          ? "Topik tanya-jawab pendek ('apa itu...') sangat mudah terkanibal Zero-Click AI Overview jika hanya berisi teori umum."
          : "Jaga konsistensi kluster topik agar Google tetap mengenali Topical Authority blog Anda.",
        isShortGeneric
          ? "Short Q&A queries ('what is...') are easily cannibalized by Zero-Click AI Overviews when filled with generic theory."
          : "Maintain tight topical clusters so Google clearly recognizes your site's Topical Authority.",
        "Rendah"
      ),
      legal: {
        level: "Rendah",
        reason: t(
          "Kata/nama generik atau personal brand; tetap pastikan gambar dan konten bebas pelanggaran hak cipta.",
          "Generic word or personal brand; ensure all images and copy remain copyright-compliant."
        ),
      },
    },
    aiResilience: {
      level:
        isNewsOrPortal || isShortGeneric
          ? "Rentan / Tergerus AI"
          : "Sedang (Perlu Pivot)",
      score: isNewsOrPortal || isShortGeneric ? 3 : 5,
      headlineAlert: isNewsOrPortal
        ? t(
            "Berita ulang & digest ringkas sangat mudah dirangkum AI Answer/AI Chat.",
            "Rewritten news & short digests are easily summarized by AI Answers/Chat."
          )
        : isShortGeneric
        ? t(
            "Query 'Apa itu/How-to' adalah korban #1 Zero-Click AI Answer.",
            "'What is / How-to' queries are the #1 victim of Zero-Click AI Answers."
          )
        : t(
            "Blog umum tergerus AI; aman bila dipivot ke direktori/tool niche spesifik.",
            "General blogs lose to AI; viable when pivoted into a specific directory or micro-tool."
          ),
      aiAnswerThreat: isNewsOrPortal
        ? t(
            "AI Overview dan feed berita langsung merangkum poin utama berita sehingga pengguna tidak lagi mengklik portal agregator.",
            "AI Overviews and news feeds summarize top headlines immediately so users skip aggregator sites."
          )
        : isShortGeneric
        ? t(
            "Pertanyaan definisi pendek ('apa...', 'cara...') langsung terjawab tuntas di kotak AI Answer paling atas.",
            "Short definition queries ('what...', 'how to...') are answered completely in the top AI Answer box."
          )
        : t(
            "Artikel gaya hidup atau opini umum tanpa sudut pandang unik sulit bersaing melawan ringkasan instan AI di halaman hasil pencarian.",
            "Generic lifestyle or opinion posts without original angles struggle against instant AI summaries in SERPs."
          ),
      aiChatShiftThreat: isNewsOrPortal
        ? t(
            "Banyak pembaca kini meminta AI Chat merangkum isu harian atau topik tertentu dalam satu ringkasan bebas iklan.",
            "Many readers now ask AI Chat for an ad-free daily briefing on specific topics."
          )
        : t(
            "Pengguna lebih sering bertanya rekomendasi awal dan ide umum langsung ke AI Chat daripada membuka beberapa tab blog.",
            "Users increasingly ask AI Chat for initial recommendations and ideas rather than opening multiple blog tabs."
          ),
      survivalPlaybook: isNewsOrPortal
        ? t(
            "Fokus pada kurasi data lokal eksklusif, wawancara/opini asli, dan newsletter komunitas yang punya pembaca langsung.",
            "Focus on exclusive local data curation, original interviews/commentary, and direct-reader newsletters."
          )
        : isShortGeneric
        ? t(
            "Ubah konsep dari blog tanya-jawab teks menjadi direktori interaktif, checklist siap pakai, atau kalkulator cepat.",
            "Pivot from text Q&A posts into an interactive directory, actionable checklists, or quick calculators."
          )
        : t(
            "Manfaatkan sifat brandable domain untuk membangun micro-tool spesifik, direktori kurasi visual, atau traffic dari Pinterest/komunitas.",
            "Use the brandable name for a focused micro-tool, visual directory, or Pinterest/community-driven traffic."
          ),
    },
  };
}

export function localizeDomainStockItem(
  item: DomainStockItem,
  isEn: boolean
): DomainStockItem {
  if (!isEn) return item;
  const meta: RawCsvMeta = {
    domainStatus: item.domainStatus,
    registered: item.registered,
    ageDays: item.ageDays,
    ageYears: item.ageYears,
    expires: item.expires,
    daysToExpiry: item.daysToExpiry,
    registrar: item.registrar,
    ianaId: item.ianaId,
    firstArchived: item.firstArchived,
    archivedBeforeRegistration: item.archivedBeforeRegistration,
  };
  const baseId = classifyDomainEntry(item.domain, meta, "id");
  const baseEn = classifyDomainEntry(item.domain, meta, "en");

  return {
    ...item,
    suggestedConcept:
      item.suggestedConcept === baseId.suggestedConcept
        ? baseEn.suggestedConcept
        : item.suggestedConcept,
    risks: {
      demonetization: {
        level: item.risks.demonetization.level,
        reason:
          item.risks.demonetization.reason === baseId.risks.demonetization.reason
            ? baseEn.risks.demonetization.reason
            : item.risks.demonetization.reason,
      },
      deindex: {
        level: item.risks.deindex.level,
        reason:
          item.risks.deindex.reason === baseId.risks.deindex.reason
            ? baseEn.risks.deindex.reason
            : item.risks.deindex.reason,
      },
      legal: {
        level: item.risks.legal.level,
        reason:
          item.risks.legal.reason === baseId.risks.legal.reason
            ? baseEn.risks.legal.reason
            : item.risks.legal.reason,
      },
    },
    aiResilience: {
      ...item.aiResilience,
      headlineAlert:
        item.aiResilience.headlineAlert === baseId.aiResilience.headlineAlert
          ? baseEn.aiResilience.headlineAlert
          : item.aiResilience.headlineAlert,
      aiAnswerThreat:
        item.aiResilience.aiAnswerThreat === baseId.aiResilience.aiAnswerThreat
          ? baseEn.aiResilience.aiAnswerThreat
          : item.aiResilience.aiAnswerThreat,
      aiChatShiftThreat:
        item.aiResilience.aiChatShiftThreat ===
        baseId.aiResilience.aiChatShiftThreat
          ? baseEn.aiResilience.aiChatShiftThreat
          : item.aiResilience.aiChatShiftThreat,
      survivalPlaybook:
        item.aiResilience.survivalPlaybook ===
        baseId.aiResilience.survivalPlaybook
          ? baseEn.aiResilience.survivalPlaybook
          : item.aiResilience.survivalPlaybook,
    },
  };
}

export function parseDomainStockInput(rawText: string): {
  items: DomainStockItem[];
  ignoredCount: number;
} {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const items: DomainStockItem[] = [];
  let ignoredCount = 0;

  for (const line of lines) {
    // Skip CSV header row
    if (line.toLowerCase().startsWith("domain,status,")) {
      continue;
    }

    // Check if line looks like CSV row (contains comma with domain first)
    if (line.includes(",")) {
      const cols = line.split(",").map((c) => c.trim());
      const domainCandidate = (cols[0] || "").toLowerCase();
      if (!isValidDomainString(domainCandidate)) {
        ignoredCount += 1;
        continue;
      }
      const meta: RawCsvMeta = {
        domainStatus: cols[1] || "ok",
        registered: cols[2] || "",
        ageDays: cols[3] ? Number(cols[3]) || 0 : 0,
        ageYears: cols[4] ? Number(cols[4]) || 0 : 0,
        expires: cols[5] || "",
        daysToExpiry: cols[6] ? Number(cols[6]) || 365 : 365,
        registrar: cols[7] || "",
        ianaId: cols[8] || "",
        firstArchived: cols[9] || "",
        archivedBeforeRegistration:
          cols[10] === "yes" || cols[10] === "no" ? cols[10] : "",
      };
      items.push(classifyDomainEntry(domainCandidate, meta));
      continue;
    }

    // Fallback: plain space/comma-free domain tokens per line
    const tokens = line.split(/\s+/);
    for (const token of tokens) {
      const cleaned = token.trim().toLowerCase();
      if (isValidDomainString(cleaned)) {
        items.push(classifyDomainEntry(cleaned));
      } else if (cleaned) {
        ignoredCount += 1;
      }
    }
  }

  return { items, ignoredCount };
}

export const INITIAL_DOMAIN_STOCK: DomainStockItem[] =
  parseDomainStockInput(STARTER_DOMAIN_CSV).items;
