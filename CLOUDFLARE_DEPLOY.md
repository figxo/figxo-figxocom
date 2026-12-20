# Panduan Menghubungkan GitHub Repo → Cloudflare Pages (`figxo.com`)

Repository ini sudah dilengkapi konfigurasi siap pakai untuk **Cloudflare Pages**:
- `wrangler.toml` — konfigurasi proyek Pages (`name = "figxo"`, output `./dist`)
- `public/_redirects` — routing SPA (`/* /index.html 200`) agar semua 16 route bersih tidak 404 saat di-refresh
- `public/_headers` — header keamanan & cache aset statis
- `public/robots.txt` & `public/sitemap.xml` — versi statis mengarah ke `https://figxo.com`
- `functions/api/[[path]].ts` — proxy otomatis `/api/*` ke server Node.js (`server.ts`) melalui variabel `API_ORIGIN`

> **Catatan Firestore:** Anda **tidak perlu** memindahkan data Firestore ke Cloudflare D1. Firebase Auth & Firestore dipanggil langsung dari browser ke server Google.

---

## 1. Tambahkan `figxo.com` ke Firebase Authorized Domains *(Wajib)*

1. Buka Firebase Console proyek ini:  
   `https://console.firebase.google.com/project/loyal-voyager-5skhn/authentication/settings`
2. Pilih tab **Settings** → gulir ke bagian **Authorized domains**.
3. Klik **Add domain**.
4. Masukkan **`figxo.com`** lalu klik **Add**.
5. Ulangi untuk **`www.figxo.com`** (jika dipakai) dan domain preview Pages Anda (mis. **`figxo.pages.dev`**) bila ingin mengetes login Google sebelum DNS selesai berpindah.

---

## 2. Hubungkan GitHub Repo ke Cloudflare Pages

1. Push seluruh perubahan repo ini ke GitHub.
2. Buka **Cloudflare Dashboard** → **Workers & Pages** → **Create** → pilih tab **Pages** → **Connect to Git**.
3. Pilih repository GitHub Anda, lalu isi konfigurasi build:
   - **Production branch:** `main` *(sesuaikan dengan branch utama repo Anda)*
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** *(kosongkan / `/`)*
4. Di bagian **Environment variables**, tambahkan:
   - `NODE_VERSION` = `20`
   - `APP_URL` = `https://figxo.com`
   - `API_ORIGIN` = URL `https://...` backend Node.js Anda yang menjalankan `server.ts` *(lihat langkah 4)*
5. Klik **Save and Deploy**.

Setiap kali Anda melakukan `git push` ke branch utama, Cloudflare Pages akan otomatis membangun dan mempublikasikan versi terbaru.

---

## 3. Sambungkan Domain `figxo.com` di Cloudflare

1. Pastikan nameserver `figxo.com` di registrar (**CV. Rumahweb Indonesia**) sudah diarahkan ke nameserver Cloudflare (status domain **Active**).
2. Di proyek Cloudflare Pages → tab **Custom domains** → klik **Set up a custom domain**.
3. Masukkan **`figxo.com`** → ikuti instruksi aktivasi SSL otomatis.
4. *(Opsional)* Tambahkan `figxo.site` dan `figxo.space` ke Cloudflare lalu buat **Redirect Rule 301** menuju `https://figxo.com`.

---

## 4. Aktifkan Endpoint `/api/*` (`API_ORIGIN`)

Karena `server.ts` memakai modul khusus Node.js (`express`, `node:dns/promises`, `node:tls`, `node:net`, `node:fs/promises`), fitur backend seperti **Gemini AI**, **cek umur RDAP**, dan **audit footprint DNS/SSL** harus dijalankan di host Node.js (misalnya **Google Cloud Run**, **Railway**, **Fly.io**, atau **VPS Singapura**):

1. Deploy repo yang sama ke host Node.js dengan:
   - Build: `npm run build`
   - Start: `npm start`
   - Env vars: `NODE_ENV=production`, `GEMINI_API_KEY=<key Anda>`, `APP_URL=https://figxo.com`, `PORT=3000` (atau port platform)
2. Salin URL HTTPS backend tersebut (tanpa garis miring di akhir, mis. `https://figxo-api-xxxx.run.app`).
3. Masukkan ke **Cloudflare Pages → Settings → Variables and Secrets** sebagai **`API_ORIGIN`**, lalu lakukan **Retry deployment**.

Setelah itu, frontend di `https://figxo.com` akan otomatis meneruskan semua panggilan `/api/*` lewat `functions/api/[[path]].ts` dengan aman tanpa mengekspos API key ke browser.

---

## 5. Checklist Verifikasi Setelah Live

- [ ] `https://figxo.com` memuat aplikasi tanpa error console
- [ ] Refresh langsung di `https://figxo.com/domain-stock` tidak 404
- [ ] `https://figxo.com/robots.txt` dan `https://figxo.com/sitemap.xml` bisa dibuka
- [ ] `https://figxo.com/api/health` mengembalikan `{"ok":true,...}`
- [ ] Login Google & simpan catatan di **Domain AI Vault** berhasil
