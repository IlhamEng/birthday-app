# HANDOFF CONTEXT — A Little Universe, Made of You

Use this document to resume work on another device in a fresh AI coding session without re-explaining the creative direction, architecture, asset rules, or completed phases.

---

## 1. Project Summary & Current Progress

**Project:** *A Little Universe, Made of You* — an intimate, interactive 9-scene cinematic birthday experience built with Nuxt 4 for a long-distance girlfriend.
**Tagline:** *"Somewhere between two places, there is a little universe that exists only because I met you."*

| Phase | Status | Notes & Verification |
|---|---|---|
| **Phase 1 — Creative Specification (v2)** | **Done** | Approved by project owner (`1.yes 2.yes`). |
| **Phase 2 — Project Foundation** | **Done** | Nuxt 4 (`4.7.1`), Tailwind v4 (`@tailwindcss/vite`), GSAP, `lucide-vue-next`, strict TS interfaces, editable placeholder data modules, global CSS tokens. |
| **Phase 3 — Shared Visual System** | **Done** | `LiquidBackground`, `GlassCard` (3-layer optical recipe), `ManifestImage`, `LightOrb`, `SectionTransition`, `JourneyProgress`, `MinimalNavigation`, `AmbientAudio`. |
| **Phase 4 — All 9 Scenes (01–09)** | **Done** | All 9 distinct scene components + `MemoryPolaroid`, `MemoryLightbox`, `ConstellationReveal`, `BirthdayCandle` built. |
| **Phase 5 — Story Integration** | **Done** | Wired in `app/pages/index.vue` with world-matched GSAP transitions, top-of-scene scroll reset, audio volume progression, and full `replay()` reset. Verified with `npx nuxt typecheck` (0 errors), `npm run generate` (clean static build in `.output/public`), and HTTP `200` SSR check on Scene 01 (confirming zero birthday spoiler on load). |
| **Phase 6 — Personalization** | **Next** | Replace bracketed placeholders in `app/data/*.ts`, add real owner-provided WebP photos in `public/images/`, update factual `alt` text in `image-manifest.ts`, and optionally add `public/audio/ambient-universe.mp3`. |
| **Phase 7 — Final Polish & Live QA** | **Next** | Interactive visual & touch QA in a real browser across `375px`, `390px`, `768px`, `1024px`, `1440px` (Chrome remote debugging was not active on the previous machine), photo crop/focal-point tuning, reduced-motion check, accessibility check, and final `npm run generate`. |

---

## 2. Locked Creative Direction (v2 Specification)

- **Visual Worlds (Cinematic Hybrid):**
  - **World A — Midnight Universe** (Scenes 01, 05, 08, 09): Midnight `#080D1B`, Deep Blue `#151E36`, Midnight Ink `#EEF0F8`, Lavender `#B9AEFF`, Candlelight Gold `#F6D29B`.
  - **World B — Warm Memory World** (Scenes 02, 03, 04, 07): Warm Cream `#F2EADF`, Paper White `#FAF6EF`, Warm Brown `#75645E`, Espresso `#2D2421` (high-contrast readable body ink), Soft Blush `#E9CAD5`.
  - **Bridge — Dreamy Dusk** (Scene 06): Twilight-to-blush-to-cream gradient whose warmth (`duskWarmth` `0..1`) increases as future wish windows open.
- **Typography:** `Cormorant Garamond` (editorial headings & emotional copy), `Inter` (body & micro-labels), `Caveat` (selective handwritten accents only).
- **Decorative Visuals Decision:** Confirmed **100% pure CSS/SVG** for orbs, stars, motes, paper grain, geodesic arc, envelope, constellation, and birthday cake/candle. Do not add bloated decorative stock images unless explicitly requested.
- **Navigation & UX Psychology:**
  - Guided Scene Stage (single page switching scenes via `useJourney`) so Scene 01 and Scene 08 are never spoiled by scrolling.
  - `JourneyProgress.vue` displays **7 chapters** (`01`–`07`) and conceals Scenes 08–09 until `secretUnlocked` becomes `true` after closing the letter in Scene 07.
  - `MinimalNavigation.vue` only allows jumping to already-visited scenes and hides cleanly on Scene 01 and Scene 08.
- **Optical Liquid Glass (`GlassCard.vue`):** 15% scarcity rule (never wrap long paragraphs or whole galleries in glass); 3-layer recipe (`optical`, `vellum`, `pill`) with directional top specular hairline and desktop pointer caustic.
- **Audio (`useAudio.ts` + `AmbientAudio.vue`):** Ambient instrumental only (no voice-over). Never autoplays before user interaction; starts softly on Scene 01 orb tap if `/audio/ambient-universe.mp3` exists, dims to `quietVolume` (`0.06`) entering Scene 08, swells to `finaleVolume` (`0.34`) entering Scene 09, and handles missing audio files gracefully.
- **Distinct Spatial Archetypes Across All 9 Scenes:**
  1. `SignalScene.vue` — Single breathing refractive glass orb in void → radial particles → warm-cream iris bloom transition.
  2. `HerUniverseScene.vue` — Asymmetric editorial monograph spread with floating vellum marginalia pins (`01`, `03`) + hairline-divided expandable notes (zero boxed cards).
  3. `FirstMeetingScene.vue` — 35mm optical projection gate (`01A`–`05A`), light-leak pulse, keyboard/touch-swipe advance, and warm-paper typographic plates for frames without photos.
  4. `MemoryGalleryScene.vue` — Asymmetric tabletop keepsake spread mixing archival prints, polaroids, contact prints, and date slips (`MemoryPolaroid.vue`), category pills, `MemoryLightbox.vue`, and an optional tucked `"kept between the pages"` hidden memory modal.
  5. `DistanceScene.vue` — Two draggable orbs (`pointerdown`/`pointermove`/`pointerup`) + mobile progressive tap cycle + SVG geodesic arc with 4 interactive waypoint stars + optical convergence message.
  6. `FutureScene.vue` — Staggered arched translucent dusk window panes that progressively warm `LiquidBackground`'s dusk sky.
  7. `LoveLetterScene.vue` — Interactive CSS/SVG ivory envelope with lavender wax seal → unornamented linen stationery sheet with 6 calmly revealed sections → `"Close this little letter"` triggers Scene 08.
  8. `UnexpectedRevealScene.vue` — Believable midnight Epilogue End Card (`3.5s` stillness) + unbreakable `"Return to the beginning"` safety intercept (`"Before you go back…"`) → pulsing lone star → 7-star `ConstellationReveal.vue` → `surprise-memory-photo` or luminous serif fallback → collapses into golden spark into Scene 09.
  9. `BirthdayFinaleScene.vue` — Handcrafted ivory cake with single flickering candle (`BirthdayCandle.vue`) → tap extinguishes with smoke wisp and restrained starlight burst → `"Happy Birthday, [HER_NAME]."` + `"Replay our little story"`.

---

## 3. Strict Asset & Content Integrity Rules

Always obey `IMAGE-ASSET-GUIDE.md`, `image-manifest.ts`, and `GEMINI-ASSET-INSTRUCTIONS.txt`:
1. **Personal photos (`kind: 'personal'`, `status: 'owner-provided'`) must ONLY be supplied by the project owner.** Never search online, generate AI people, or use stock photos as personal memories.
2. **Never invent personal information** (names, dates, locations, conversations, captions, or photo meaning from EXIF/pixels). Missing personal data stays in bracketed placeholders (`[HER_NAME]`, `[PERSONAL_LETTER]`, etc.) until provided.
3. **Always reference images by manifest ID** via `ManifestImage.vue` and `useAssetAvailability(assetId)` — never hardcode guessed file paths.
4. **Never create fake placeholder files in `public/images/`**. Missing optional slots must omit cleanly or use the exact fallback in `image-manifest.ts`.

---

## 4. Tech Stack & Current File Structure

- **Framework:** Nuxt 4 (`4.7.1`) with `app/` source directory, `compatibilityDate: '2025-07-15'`, `nitro: { preset: 'static', prerender: { routes: ['/'] } }`
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/vite`), GSAP (client transition hooks only), pure CSS keyframes
- **Icons:** `lucide-vue-next`

```text
birthday-app/
├── GEMINI-ASSET-INSTRUCTIONS.txt   # Root asset rule instructions (untouched)
├── IMAGE-ASSET-GUIDE.md            # Root asset guide (untouched)
├── image-manifest.ts               # Root image metadata manifest (source of truth)
├── nuxt.config.ts                  # Nuxt 4 + @tailwindcss/vite + Google Fonts + static preset
├── package.json
├── tsconfig.json
└── app/
    ├── app.vue                     # Runs runDevAssetAudit() in dev
    ├── assets/css/
    │   ├── main.css                # Tailwind v4 @theme tokens, optical glass, surfaces, paper grain
    │   └── animations.css          # Ambient keyframes + prefers-reduced-motion rules
    ├── types/content.ts            # Strict TS interfaces for all content modules
    ├── data/
    │   ├── image-manifest.ts       # Re-exports root ../../image-manifest
    │   ├── image-attributions.ts
    │   ├── birthday.ts             # Project identity, scenes, audio config, signal & finale copy
    │   ├── her.ts                  # PersonProfile + appreciation notes
    │   ├── meeting.ts              # 5 StoryFrames (01A–05A)
    │   ├── memories.ts             # 8 MemoryItems + categories + hiddenMemory
    │   ├── distance.ts             # DistanceStory + 4 arc vignettes
    │   ├── future.ts               # 4 FutureWish items with skyWarmthStep
    │   ├── letter.ts               # 6-section BirthdayLetter
    │   └── surprise.ts             # SurpriseReveal copy & secretPhotoAssetId
    ├── composables/
    │   ├── useJourney.ts           # 9-scene navigation state, duskWarmth, secretUnlocked, replay()
    │   ├── useAudio.ts             # Non-autoplaying singleton audio + smooth RAF volume fades
    │   ├── useImageAsset.ts        # Manifest lookup, HEAD availability check, dev audit
    │   └── useReducedMotion.ts
    ├── components/
    │   ├── layout/
    │   │   ├── LiquidBackground.vue
    │   │   ├── JourneyProgress.vue
    │   │   ├── MinimalNavigation.vue
    │   │   └── AmbientAudio.vue
    │   ├── ui/
    │   │   ├── GlassCard.vue
    │   │   ├── ManifestImage.vue
    │   │   ├── LightOrb.vue
    │   │   ├── SectionTransition.vue
    │   │   ├── MemoryPolaroid.vue
    │   │   ├── MemoryLightbox.vue
    │   │   ├── ConstellationReveal.vue
    │   │   └── BirthdayCandle.vue
    │   └── scenes/
    │       ├── SignalScene.vue
    │       ├── HerUniverseScene.vue
    │       ├── FirstMeetingScene.vue
    │       ├── MemoryGalleryScene.vue
    │       ├── DistanceScene.vue
    │       ├── FutureScene.vue
    │       ├── LoveLetterScene.vue
    │       ├── UnexpectedRevealScene.vue
    │       └── BirthdayFinaleScene.vue
    └── pages/index.vue             # Connected 9-scene cinematic stage
```

---

## 5. Remaining Work Checklist (Phase 6 & Phase 7)

### Phase 6 — Personalization
1. Place real WebP photos in `public/images/` matching `image-manifest.ts`:
   - Required: `public/images/her/her-portrait-primary.webp` (4:5)
   - Optional: `public/images/her/her-portrait-secondary-01.webp` (3:4), `public/images/meeting/meeting-frame-01..03.webp` (3:2), `public/images/memories/memory-photo-01..08.webp` (preserve original aspect ratios), `public/images/special/surprise-memory-photo.webp`
2. Inspect each real photo and update its `alt` description (and `focalPoint` / `objectPosition` if a face is off-center) in `image-manifest.ts`.
3. Optional: add soft instrumental piano/ambient audio at `public/audio/ambient-universe.mp3`.
4. Replace all bracketed placeholders (`[HER_NAME]`, `[PERSONAL_LETTER_*]`, etc.) across `app/data/*.ts`:
   - `birthday.ts`, `her.ts`, `meeting.ts`, `memories.ts`, `distance.ts`, `future.ts`, `letter.ts`, `surprise.ts`.

### Phase 7 — Final Polish & Verification
1. Run `NUXT_TELEMETRY_DISABLED=1 npm run dev` and inspect all 9 scenes interactively in a real browser at `375px`, `390px`, `768px`, `1024px`, and `1440px`.
2. Verify:
   - Scene 01 → 02 iris bloom; zero birthday greeting leaked early.
   - Scene 02 portrait crop (`focalPoint: face`), marginalia pins, note expansion.
   - Scene 03 film reel Prev/Next, keyboard arrows, mobile swipe.
   - Scene 04 category filters, `MemoryLightbox` swipe/keyboard/Escape, hidden `"kept between the pages"` note, and clean omission of any unsupplied optional photos.
   - Scene 05 desktop orb dragging + mobile tap-to-converge + arc waypoint stars.
   - Scene 06 dusk warmth progression across all wish panes.
   - Scene 07 envelope open + comfortable letter reading + close transition.
   - Scene 08 3.5s false ending + `"Return to the beginning"` intercept + pulsing star + 7-star constellation + secret reveal + golden spark transition.
   - Scene 09 candle tap + smoke/particles + `"Replay our little story"` full reset.
   - `AmbientAudio` toggle, Scene 08 fade-down, Scene 09 swell, zero autoplay.
   - `prefers-reduced-motion` behavior and zero console/hydration errors.
3. Run final `NUXT_TELEMETRY_DISABLED=1 npx nuxt typecheck` and `NUXT_TELEMETRY_DISABLED=1 npm run generate`, then deploy `.output/public` to static hosting.

---

## 6. Commands on a New Device

```bash
npm install
NUXT_TELEMETRY_DISABLED=1 npm run dev
NUXT_TELEMETRY_DISABLED=1 npx nuxt typecheck
NUXT_TELEMETRY_DISABLED=1 npm run generate
```

---

## 7. Ready-to-Paste Prompt for Another Device

> Copy and paste this prompt into your AI assistant on the new device:

```text
Continue the project "A Little Universe, Made of You" from Phase 6 (Personalization) and Phase 7 (Final Polish).
First read @HANDOFF-CONTEXT.md, @IMAGE-ASSET-GUIDE.md, @image-manifest.ts, and @GEMINI-ASSET-INSTRUCTIONS.txt before making any edits.
Phases 1–5 are already complete (Nuxt 4, Tailwind v4, GSAP, all 9 scenes wired in app/pages/index.vue).
Strict rules: never invent personal memories/dates/locations/captions, never replace personal photos with stock or AI images, and keep all images bound by manifest ID.
Start by inspecting what personal photos/audio/text I have added (or ask me for Phase 6 content if not yet added), verify the app in dev mode, and walk through Phase 7 polish and static build (`npm run generate`).
```
