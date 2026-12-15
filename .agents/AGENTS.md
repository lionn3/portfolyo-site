# Project rules: arhanboraegemen.com

Portfolio site of Arhan Bora Egemen (composer and sound designer). Built with Astro, deployed on Vercel.The owner writes in Turkish: explain things to him in Turkish, but keep code, commands, file names and technical terms in English. Keep site copy in the language the file already uses.

## Structure

- `src/data/projects.js`: all project and release data (titles, roles, tracks, cues). Single source of truth. Add new projects and releases here.
- `src/data/site.js`: contact email, social links, tools list.
- `src/pages/index.astro`: home page (hero, works list, releases, about).
- `src/pages/works/[id].astro`: one page per project, generated from `projects.js`.
- `src/components/`: `CueRow` (track row with waveform), `Player` (persistent bottom player), `Wave`, `Cover`, `Pads`, `T` (bilingual text).
- `src/scripts/player.js`: audio player logic. Loaded once; the player persists across page navigation.
- `src/styles/global.css`: all styles and design tokens (`:root` variables). Keep the existing palette and fonts unless asked.
- `public/<folder>/`: mp3 files and original covers. `public/covers/`: generated cover sizes.

## Rules

1. **Bilingual site (EN and FR).** Every visible string needs both languages, via `<T en="" fr="" />` or `{ en, fr }` objects in data files. Never add English-only text.
2. **Never edit by hand:** `src/data/audio-meta.json`, `src/data/covers.json`, anything in `public/covers/`. They are generated.
3. **After adding or renaming an mp3** run `node scripts/make-peaks.mjs`. **After adding a cover** add it to `COVERS` in `scripts/make-covers.mjs` (id must match the project `id` in `projects.js`) and run `node scripts/make-covers.mjs`. A missing entry makes the build fail with "ses verisi yok".
4. Do not add npm dependencies, frameworks or external scripts without asking first.
5. Do not touch `public/**/cover.jpg` originals or the mp3 files.
6. Keep changes small and focused. Do not redesign unrelated parts of the site.
7. Before finishing a task, run `npm run build` and report whether it passed.
8. Never run `git push`, `git commit` or any deployment command without asking the owner first.

## Commands (Windows, run from the project root)

- `npm run dev`: local site at http://localhost:4321
- `npm run build`: production build (use to check for errors)
- `node scripts/make-peaks.mjs` and `node scripts/make-covers.mjs`: regenerate audio and cover data
