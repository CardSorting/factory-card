# PlayMoreTCG - Card Creator Headless API

A dedicated, lightweight Headless API service for generating, saving, updating, and animating custom trading cards (Pokémon and Yu-Gi-Oh formats).

## Features

- 🎴 **Card Creation & Management**: Create, read, update, and delete cards (`/api/cards`, `/api/cards/[id]`).
- 🎨 **AI Artwork Generation**: Generate custom card artwork with Replicate, Fal AI, or Google GenAI (`/api/generate-images`).
- 🪄 **AI Prompt Assistant**: Auto-generate prompts for card illustrations (`/api/generate-image-prompt`).
- 🤖 **AI Card Generator**: Generate complete card stats, moves, abilities, types, and HP (`/api/generate-simple-card`).
- 📛 **Card Naming Services**: Generate unique card names (`/api/generate-unique-names`, `/api/pokemon-names`).
- 📤 **Asset Uploads**: Upload and store card artwork in S3 storage (`/api/upload`).
- 🎬 **Card Animation Pipeline**: Generate animated card variations (`/api/animate-card`, `/api/animation-jobs`).
- 🃏 **Yu-Gi-Oh Card Support**: Yu-Gi-Oh style card creation & management (`/api/yugioh-cards`).

## Getting Started

### Environment Variables
Copy `.env.example` to `.env.local` and set required environment keys:
- `DATABASE_URL` (Neon PostgreSQL Drizzle DB)
- `REPLICATE_API_TOKEN` / `FAL_KEY` / `GEMINI_API_KEY`
- `AWS_S3_BUCKET` / `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY`

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```
