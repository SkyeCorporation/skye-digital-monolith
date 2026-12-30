# SkyeWeb — Skye Corporation

## Pasang di hosting
Upload **isi** folder `SkyeWeb/` ke root domain (`public_html`, atau set "output directory" = `SkyeWeb`
di Cloudflare Pages / Netlify / Vercel). Tidak perlu build dan tidak perlu server Node.

Gambar preview dan alamat canonical memakai `https://skyecorporation.my.id` (ubah di `src/lib/seo.ts`).

## Ubah website
```sh
npm i
npm run dev        # pratinjau lokal
npm run build:web  # buat ulang folder SkyeWeb/
```

## Android (WebView)
Sumber di `android/`. APK dibuat oleh GitHub: tab **Actions → Build APK**, unduh artifact `SkyeCorp-apk`.
APK membuka `https://skyecorporation.my.id`, jadi website harus sudah online.

## Lovable
This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ffb4ae36-5d92-43bc-b15f-b464a534060d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

