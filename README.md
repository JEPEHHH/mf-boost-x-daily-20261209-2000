# boost-x-daily-20261209-2000

Entry untuk make.fun bounty "Boost make.fun's newest posts on X".

Program ini (`main.ts`) hanya menyalin `POSTS.json` dari root repo ke `/output/POSTS.json`.
Yang dinilai adalah post itu sendiri di X, bukan keluaran program.

## Jalankan

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Persyaratan

- Node.js 22.18+ (dev: `node main.ts`)
- Akun X publik (bukan @makefunai), post & like make.fun post
- POSTS.json di root berisi up to 4 URL post sendiri

## Struktur

    main.ts        — entrypoint (Node 22 stdlib only)
    POSTS.json     — daftar URL post (1–4)
    LICENSE        — MIT 2026 jepehhh
    README.md      — ini
