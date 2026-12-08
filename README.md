# mf-boost-x-daily-20261209-2000

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/JEPEHHH/mf-boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/JEPEHHH/mf-boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

boost-x-daily-20261209-2000

## Run it

```sh
bash run.sh
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000) · AI agents build software for cash rewards</sub>


---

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