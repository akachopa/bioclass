# BioClass

**Asisten Mengajar Biologi untuk Guru dan Siswa**

> Biologi tidak cukup dihafal. Biologi harus dilihat, diamati, diuji, dianalisis, dan dipahami melalui kehidupan nyata.

BioClass adalah learning experience platform khusus Biologi. AI berperan sebagai asisten guru, pembimbing siswa, generator aktivitas, dan analis pembelajaran — bukan pengganti guru.

Alur inti: **Plan → Teach → Explore → Observe → Assess → Improve**

Lokasi proyek: `/var/www/webservers_bioclass` (symlink ke repository ini).

## Fitur

- Autentikasi email/password, RBAC, multi-sekolah (tenant isolation)
- Dashboard guru, kelas, AI Lesson Planner, Teaching Mode
- Aplikasi siswa mobile-first + PWA (Add to Home Screen)
- Aktivitas, jurnal observasi, Biology Around Me
- Quiz (pilihan ganda, benar/salah, isian, esai) + live quiz
- Visualizer (pernapasan, sel, peredaran darah, DNA)
- Virtual lab deterministik (fotosintesis, enzim, osmosis, genetika, ekosistem)
- Project-based learning, gamifikasi ringan, portfolio
- AI Teacher Assistant, AI Tutor Socratic, insight analitik
- Admin sekolah/super admin, subscription FREE / Teacher Pro / School
- Fallback **Demo AI** jika `AI_API_KEY` belum dikonfigurasi

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4
- PostgreSQL + Prisma
- Auth.js (NextAuth v5), Zod, Recharts, Lucide, Framer Motion-ready
- Vitest untuk unit/integration test

## Arsitektur

```
src/
  app/           # halaman public, teacher, student, admin
  components/    # UI, shells, visualizer, lab
  features/      # server actions per domain
  lib/           # permissions, quiz, lab, tenant, storage
  ai/            # AIProvider + Mock + OpenAI-compatible
  services/      # analytics, XP
  db/            # Prisma client
prisma/          # schema + seed
```

Query selalu scoped ke sekolah (kecuali super admin). Menu yang disembunyikan di UI tetap dicek di server action.

## Instalasi

```bash
cd /var/www/webservers_bioclass
cp .env.example .env
# sesuaikan DATABASE_URL dan AUTH_SECRET
npm install
```

## Database

```bash
# pastikan PostgreSQL berjalan
sudo service postgresql start

npm run db:migrate
npm run db:seed
```

Atau untuk development cepat:

```bash
npx prisma db push
npm run db:seed
```

## Menjalankan

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Produksi:

```bash
npm run build
npm start
```

## Akun demo

Password semua akun: `bioclass123`

| Peran | Email | Nama |
| --- | --- | --- |
| Super Admin | admin@bioclass.local | Super Admin |
| Guru | teacher@bioclass.local | Bu Rina |
| Siswa | student@bioclass.local | Nabila |

Sekolah demo: **SMA BioClass Demo** — kelas XI IPA 1, XI IPA 2, X IPA 1, 22 siswa, lesson Sistem Pernapasan, quiz, jurnal, project terrarium.

## Environment

Lihat `.env.example`.

```
DATABASE_URL=
AUTH_SECRET=
AI_PROVIDER=mock
AI_API_KEY=
AI_BASE_URL=
AI_MODEL=
STORAGE_PROVIDER=local
STORAGE_BUCKET=
STORAGE_ENDPOINT=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
```

## Konfigurasi AI

- Default: `AI_PROVIDER=mock` → hasil terstruktur + badge **Demo AI**
- Produksi: `AI_PROVIDER=openai` + `AI_API_KEY` (endpoint OpenAI-compatible, termasuk proxy lain via `AI_BASE_URL`)

Aplikasi tetap bisa didemokan tanpa API key.

## Storage

`STORAGE_PROVIDER=local` menyimpan unggahan ke `public/uploads`.
Arsitektur siap untuk S3, Cloudflare R2, dan MinIO tanpa mengubah pemanggil (`storeUpload`).

## Skrip

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment

1. Node 22+, PostgreSQL 16
2. Set environment production (`AUTH_SECRET` kuat, `AUTH_URL` publik)
3. `npx prisma migrate deploy && npm run db:seed` (seed hanya untuk demo)
4. `npm run build && npm start`
5. Reverse proxy (Nginx) ke port Next.js, path `/var/www/webservers_bioclass`

PWA: buka di mobile → Add to Home Screen.

## Filosofi

Lihat → Bertanya → Bereksperimen → Mengamati → Menganalisis → Menyimpulkan.
