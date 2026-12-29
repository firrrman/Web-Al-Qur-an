# Al-Qur'an Digital

Aplikasi web Al-Qur'an digital yang menampilkan 114 surah beserta terjemahan dan audio.

## Fitur

- Daftar 114 surah dengan pencarian nama (fuzzy search) dan nomor surah.
- Detail surah: informasi surah, audio murattal, daftar ayat, dan pencarian ayat.
- Navigasi ke surah sebelumnya dan selanjutnya.
- Dapat dipasang sebagai PWA.

## Menjalankan

```bash
pnpm install
pnpm dev
```

Perintah lain:

```bash
pnpm build    # build produksi
pnpm preview  # pratinjau hasil build
pnpm lint     # cek ESLint
```

## Struktur

```text
src/
  api/         # akses API equran.id
  components/  # komponen UI
  lib/         # helper fuzzy search
  pages/       # halaman Home dan DetailSurah
  types/       # tipe data TypeScript
  App.tsx      # routing
  main.tsx     # entry point
```

## Sumber Data

Data surah dan ayat berasal dari [equran.id](https://equran.id).
