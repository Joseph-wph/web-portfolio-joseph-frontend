# Portfolio Frontend Developer (Next.js)

Dibuat dari Figma "Portfolio 1 - REP (Copy)". Responsif desktop / tablet / mobile, termasuk menu mobile dan popup sukses/gagal kirim pesan.

## Jalankan
```bash
npm install
FIGMA_TOKEN=figd_xxxxx npm run assets   # unduh foto & logo dari Figma ke public/figma/
npm run dev                              # http://localhost:3000
```
Token: Figma > Settings > Security > Personal access tokens (izin: File content - read).
Di Windows PowerShell: `$env:FIGMA_TOKEN="figd_xxx"; npm run assets`

Kalau ada gambar yang gagal diunduh, taruh manual di `public/figma/` dengan nama yang sama
(hero-bg.png, hero-portrait.png, tech-*.png, project-1..3.png, contact-1..3.png, contact-character.png, avatar-sarah.png, logo-*.svg, standout-portrait.png).
Ganti `hero-portrait.png` dengan foto kamu (PNG tanpa background, 610x735).

## Ubah teks
Semua ada di `lib/content.ts` (nama, statistik, FAQ, pengalaman, dll).

## Form kontak
Default: membuka email (mailto) ke `site.email`. Untuk kirim langsung, buat `.env.local`:
`NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxx`
