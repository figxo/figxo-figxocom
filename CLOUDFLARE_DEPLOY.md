# Panduan Menghubungkan GitHub Repo → Cloudflare Workers (`figxo.com`)

Repository ini sudah dikonfigurasi untuk **Cloudflare Workers with Static Assets** (`npx wrangler deploy`):
- `wrangler.toml` — entrypoint `worker/index.ts`, static assets `./dist`, SPA fallback (`not_found_handling = "single-page-application"`), dan `run_worker_first = ["/api/*"]`
- `worker/index.ts` — melayani aset statis dari `./dist` dan meneruskan `/api/*` secara aman ke backend Node.js (`server.ts`) melalui variabel **`API_ORIGIN`**
- `public/_headers` — header keamanan & cache aset statis
- `public/robots.txt` & `public/sitemap.xml` — mengarah ke `https://figxo.com`
- `functions/api/[[path]].ts` — tetap tersedia jika suatu saat memakai Cloudflare Pages klasik (`npx wrangler pages deploy dist`)

> **Catatan Firestore:** Anda **tidak perlu** memindahkan data Firestore ke Cloudflare D1. Firebase Auth & Firestore dipanggil langsung dari browser ke server Google.

---

## 1. Tambahkan `figxo.com` ke Firebase Authorized Domains *(Wajib)*

1. Buka langsung:  
   `https://console.firebase.google.com/project/loyal-voyager-5skhn/authentication/settings`
2. Pilih tab **Settings** → gulir ke **Authorized domains** → klik **Add domain**.
3. Masukkan **`figxo.com`** (plus **`www.figxo.com`** dan subdomain `*.workers.dev` jika perlu mengetes login sebelum DNS berpindah).

---

## 2. Pengaturan Build & Deploy di Cloudflare Workers (GitHub Integration)

1. Push seluruh perubahan repo ini ke GitHub.
2. Di **Cloudflare Dashboard → Workers & Pages → figxo → Settings → Build**:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` *(default — sekarang sudah cocok dengan `wrangler.toml`!)*
3. Di **Settings → Variables and Secrets**, tambahkan:
   - `APP_URL` = `https://figxo.com`
   - `API_ORIGIN` = URL `https://...` backend Node.js Anda yang menjalankan `server.ts` *(tanpa garis miring di akhir)*
4. Klik **Retry deployment** (atau `git push` commit baru).

*(Jika Anda justru ingin memakai Cloudflare Pages klasik, cukup ganti Deploy command menjadi `npx wrangler pages deploy dist`.)*

---

## 3. Sambungkan Domain `figxo.com`

1. Pastikan nameserver `figxo.com` di registrar (**CV. Rumahweb Indonesia**) sudah diarahkan ke Cloudflare (status **Active**).
2. Di proyek Cloudflare → **Settings → Domains & Routes → Add → Custom Domain** → masukkan **`figxo.com`**.

---

## 4. Aktifkan Endpoint `/api/*` (`API_ORIGIN`)

Karena `server.ts` memakai modul Node.js (`express`, `node:dns/promises`, `node:tls`, `node:net`), jalankan `server.ts` di host Node.js (Cloud Run, Railway, Fly.io, atau VPS Singapura) dengan `npm run build && npm start` dan env vars `NODE_ENV=production`, `GEMINI_API_KEY`, `APP_URL=https://figxo.com`. Lalu isi URL HTTPS-nya ke variabel **`API_ORIGIN`** di Cloudflare.

---

## 5. Checklist Verifikasi

- [ ] `https://figxo.com` memuat aplikasi tanpa error
- [ ] Refresh langsung di `https://figxo.com/domain-stock` tidak 404
- [ ] `https://figxo.com/robots.txt` dan `https://figxo.com/sitemap.xml` tampil normal
- [ ] `https://figxo.com/api/health` mengembalikan `{"ok":true,...}`
- [ ] Login Google & simpan catatan di **Domain AI Vault** berhasil
