---
name: add-release
description: Adds a new standalone release (single or EP, with an mp3 and a cover image) to the Releases section of the portfolio site. Use when the owner asks to add, publish or list a new release, single or track under Releases.
---

# Add a release to the site

Releases live in the exported `releases` array in `src/data/projects.js`. They are different from works/projects: they have no project page, just a row with cover, title, waveform and player.

## Information you need

Ask the owner for anything missing before changing files:

1. Title of the release.
2. Path of the mp3 (it should already be in `public/`, for example `public/new_song.mp3`).
3. Path of the cover image (also in `public/`, for example `public/new_song.jpg`). A square image is expected.
4. A short description in English and French (for example "Single, instrumental" / "Single, instrumental"). If the owner gives only one language, write the other one and show it to him.

## Steps

1. Pick an `id`: lowercase, words separated by hyphens (for example `new-song`).
2. In `scripts/make-covers.mjs`, add a line to the `COVERS` array: `['new-song', 'new_song.jpg'],` (id first, then the file path relative to `public/`).
3. In `src/data/projects.js`, add an object at the end of the `releases` array:

```js
{
  id: 'new-song',
  title: 'New Song',
  src: '/new_song.mp3',
  cue: { en: 'Single, instrumental', fr: 'Single, instrumental' },
},
```

   The `id` must be exactly the same as in `COVERS`. `src` starts with `/` and is relative to `public/`.
4. Run both generators from the project root:
   - `node scripts/make-peaks.mjs`
   - `node scripts/make-covers.mjs`
5. Run `npm run build` and confirm it passes. If it fails with a message saying audio data is missing, step 4 was skipped or the `src` path is wrong.
6. Tell the owner what you changed, and remind him to look at the Releases section in `npm run dev` before publishing.

## Do not

- Do not edit `src/data/audio-meta.json` or `src/data/covers.json` by hand. The scripts generate them.
- Do not touch the other releases or projects.
- Do not run `git commit` or `git push`. The owner does that himself.
