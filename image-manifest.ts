/**
 * A LITTLE UNIVERSE, MADE OF YOU
 * Central image metadata manifest.
 *
 * IMPORTANT CONTENT RULES:
 * - Assets marked `personal` must come from the project owner.
 * - Never replace missing personal photos with stock or AI-generated people.
 * - Decorative assets may be sourced or generated, but must not imply real events,
 *   real locations, or real memories from the couple's relationship.
 * - Keep the filenames stable. Components should reference asset IDs, not hardcode URLs.
 */

export type ImageScene =
  | 'global'
  | 'signal'
  | 'her-universe'
  | 'first-meeting'
  | 'memory-gallery'
  | 'distance'
  | 'future'
  | 'letter'
  | 'unexpected-reveal'
  | 'birthday-finale';

export type ImageKind = 'personal' | 'decorative' | 'texture' | 'illustration';
export type ImageStatus = 'owner-provided' | 'source-or-generate' | 'optional-css-only';
export type ImageFit = 'cover' | 'contain';

export interface ImageAssetMetadata {
  id: string;
  fileName: string;
  publicPath: string;
  scene: ImageScene;
  kind: ImageKind;
  status: ImageStatus;
  required: boolean;
  subject: string;
  visualBrief: string;
  searchQuery?: string;
  generationPrompt?: string;
  aspectRatio: string;
  recommendedExport: string;
  fit: ImageFit;
  focalPoint: string;
  alt: string;
  caption?: string;
  usageNotes: string[];
  fallback: string;
}

export const imageManifest: ImageAssetMetadata[] = [
  // ---------------------------------------------------------------------------
  // GLOBAL / SHARED DECORATIVE ASSETS
  // ---------------------------------------------------------------------------
  {
    id: 'global-midnight-atmosphere',
    fileName: 'midnight-atmosphere.webp',
    publicPath: '/images/decorative/midnight-atmosphere.webp',
    scene: 'global',
    kind: 'texture',
    status: 'source-or-generate',
    required: false,
    subject: 'Abstract midnight-blue atmospheric texture with extremely subtle stars and lavender haze; no people, lettering, planets, or recognizable places.',
    visualBrief: 'Near-black navy (#080D1B), sparse tiny stars, faint lavender nebula haze, soft film-like grain, low contrast in the center so text remains readable. Premium, restrained, cinematic; not a busy galaxy wallpaper.',
    searchQuery: 'minimal dark midnight navy star field subtle lavender haze abstract texture no planets no text',
    generationPrompt: 'Create a seamless-feeling 16:9 abstract background texture for an elegant romantic cinematic website: near-black midnight navy, very sparse tiny stars, a faint lavender haze near the edges, subtle fine grain, generous dark negative space in the center, no people, no text, no planets, no visible galaxies, no logos.',
    aspectRatio: '16:9',
    recommendedExport: '2400x1350 WebP, quality 78-84',
    fit: 'cover',
    focalPoint: 'center',
    alt: 'Abstract midnight-blue background with faint lavender light and subtle stars',
    usageNotes: [
      'Use as a low-opacity background layer only; CSS gradients and particles remain the primary atmosphere.',
      'Add a dark overlay if required for text contrast.',
      'Do not use as a substitute for a real night-sky location connected to the couple.'
    ],
    fallback: 'Use CSS radial gradients and a lightweight CSS star field; do not leave a broken image.'
  },
  {
    id: 'global-warm-paper-texture',
    fileName: 'warm-paper-texture.webp',
    publicPath: '/images/textures/warm-paper-texture.webp',
    scene: 'global',
    kind: 'texture',
    status: 'source-or-generate',
    required: false,
    subject: 'Subtle warm ivory paper grain texture.',
    visualBrief: 'Warm ivory/cream paper, very fine natural fibers, nearly uniform lighting, no text, no folds, no stains, no shadows, no objects. Keep texture extremely subtle.',
    searchQuery: 'subtle ivory warm cream handmade paper grain texture seamless minimal no text',
    generationPrompt: 'A subtle seamless warm ivory paper grain texture for a premium digital letter and scrapbook interface. Fine natural fibers, soft even lighting, very low contrast, no text, no handwriting, no objects, no stains, no folds, no shadows.',
    aspectRatio: '1:1',
    recommendedExport: '1200x1200 WebP, quality 75-82',
    fit: 'cover',
    focalPoint: 'center',
    alt: 'Subtle warm ivory paper texture',
    usageNotes: [
      'Use behind letter and scrapbook surfaces at low visual intensity.',
      'Do not make the texture interfere with reading.'
    ],
    fallback: 'Use a solid #F2EADF background with a very subtle CSS noise overlay.'
  },
  {
    id: 'global-analog-film-grain',
    fileName: 'analog-film-grain.webp',
    publicPath: '/images/textures/analog-film-grain.webp',
    scene: 'global',
    kind: 'texture',
    status: 'source-or-generate',
    required: false,
    subject: 'Fine monochrome analog film grain overlay.',
    visualBrief: 'Very fine, monochrome, evenly distributed film grain with no scratches, dust blobs, borders, light leaks, or visible frame edges.',
    searchQuery: 'fine subtle 35mm analog film grain texture overlay monochrome seamless',
    generationPrompt: 'Create a very fine monochrome analog film grain texture overlay, evenly distributed, subtle and clean, no scratches, no dust blobs, no borders, no light leaks, no text.',
    aspectRatio: '1:1',
    recommendedExport: '1024x1024 WebP, quality 70-78',
    fit: 'cover',
    focalPoint: 'center',
    alt: 'Fine analog film grain texture',
    usageNotes: [
      'Use sparingly on the memory-film scene and selected photographs.',
      'Prefer CSS opacity below 0.12; avoid applying grain to every component.'
    ],
    fallback: 'Omit the overlay; subtle CSS noise is optional.'
  },
  {
    id: 'global-pressed-flower-detail',
    fileName: 'pressed-flower-detail.webp',
    publicPath: '/images/decorative/pressed-flower-detail.webp',
    scene: 'global',
    kind: 'decorative',
    status: 'source-or-generate',
    required: false,
    subject: 'One delicate pressed flower or small botanical detail on warm paper, isolated and understated.',
    visualBrief: 'Minimal still-life, one small pressed white or pale blush flower, warm cream paper, soft natural side light, plenty of empty space, editorial photography, no text, no bouquet, no hands.',
    searchQuery: 'single delicate pressed white flower on warm ivory paper minimal editorial still life soft light',
    generationPrompt: 'A restrained editorial still-life photograph of one delicate pressed pale blush or ivory flower on warm cream paper, soft natural side light, abundant negative space, subtle film grain, no hands, no vase, no text, no decorative clutter.',
    aspectRatio: '4:5',
    recommendedExport: '1200x1500 WebP, quality 80-84',
    fit: 'cover',
    focalPoint: 'center',
    alt: 'A delicate pressed flower on warm ivory paper',
    usageNotes: [
      'Optional accent in the scrapbook or letter scene.',
      'Do not use if the layout already feels crowded.'
    ],
    fallback: 'Omit the image and retain whitespace.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 01: SIGNAL FROM SOMEWHERE
  // ---------------------------------------------------------------------------
  {
    id: 'signal-orb-reference',
    fileName: 'signal-orb-reference.webp',
    publicPath: '/images/decorative/signal-orb-reference.webp',
    scene: 'signal',
    kind: 'illustration',
    status: 'optional-css-only',
    required: false,
    subject: 'A single translucent lavender-blue glass orb, isolated in darkness.',
    visualBrief: 'A luminous translucent glass sphere with soft lavender-blue refraction, subtle internal glow, dark navy environment, physically plausible reflections, no letters, no symbols, no extra objects. This is a visual reference only; prefer a CSS/SVG orb for the actual interactive element.',
    searchQuery: 'single translucent lavender blue glass orb dark navy background minimal 3D render',
    generationPrompt: 'A single elegant translucent liquid-glass sphere floating in a near-black midnight navy environment. Subtle lavender and icy-blue refraction, realistic soft reflections, faint internal glow, centered, no text, no symbols, no stars, no extra objects. Premium minimal 3D product render.',
    aspectRatio: '1:1',
    recommendedExport: '1200x1200 WebP or transparent WebP/PNG if available',
    fit: 'contain',
    focalPoint: 'center',
    alt: 'Translucent lavender-blue glass orb',
    usageNotes: [
      'Use only as a non-interactive visual fallback or art reference.',
      'The interactive orb should be implemented with CSS, SVG, or a lightweight 3D technique.',
      'Do not place text inside the raster image.'
    ],
    fallback: 'Build the orb with CSS radial gradients, borders, backdrop effects, and a soft glow.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 02: THE UNIVERSE IS YOU — PERSONAL PHOTOS
  // ---------------------------------------------------------------------------
  {
    id: 'her-portrait-primary',
    fileName: 'her-portrait-primary.webp',
    publicPath: '/images/her/her-portrait-primary.webp',
    scene: 'her-universe',
    kind: 'personal',
    status: 'owner-provided',
    required: true,
    subject: 'A real portrait photograph of the girlfriend, supplied by the project owner.',
    visualBrief: 'Choose a genuine photo she has shared or that the project owner is permitted to use. Prefer a natural expression, flattering but authentic light, uncluttered background, and a composition with some breathing room. Do not retouch facial identity or generate a substitute person.',
    aspectRatio: '4:5',
    recommendedExport: '1600x2000 WebP, quality 82-88; retain original separately',
    fit: 'cover',
    focalPoint: 'face',
    alt: '[Write a factual description of the person and visible scene after the actual photo is supplied]',
    usageNotes: [
      'This must be a real user-provided image; never search the web for a replacement.',
      'Do not invent name, identity, location, clothing details, or occasion in metadata.',
      'Set alt text after inspecting the actual supplied photograph.',
      'Use a responsive crop that keeps the face unobstructed.'
    ],
    fallback: 'Show a designed cream/lavender portrait placeholder with the text "A portrait saved for you"; never insert a stock person.'
  },
  {
    id: 'her-portrait-secondary-01',
    fileName: 'her-portrait-secondary-01.webp',
    publicPath: '/images/her/her-portrait-secondary-01.webp',
    scene: 'her-universe',
    kind: 'personal',
    status: 'owner-provided',
    required: false,
    subject: 'An optional second real portrait of the girlfriend.',
    visualBrief: 'A genuine candid or portrait image with a different composition from the primary portrait. Prefer a natural moment, not a near-duplicate.',
    aspectRatio: '3:4',
    recommendedExport: '1200x1600 WebP, quality 82-88',
    fit: 'cover',
    focalPoint: 'face',
    alt: '[Write factual alt text after the actual photo is supplied]',
    usageNotes: ['Optional. Use only if supplied.', 'Do not duplicate the primary portrait to fill the slot.'],
    fallback: 'Omit this slot and adjust the layout; do not show an empty broken-image frame.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 03: FIRST MEETING — PERSONAL PHOTOS
  // ---------------------------------------------------------------------------
  {
    id: 'meeting-frame-01',
    fileName: 'meeting-frame-01.webp',
    publicPath: '/images/meeting/meeting-frame-01.webp',
    scene: 'first-meeting',
    kind: 'personal',
    status: 'owner-provided',
    required: false,
    subject: 'A real photo related to the first meeting or the earliest chapter of the relationship.',
    visualBrief: 'Use an authentic photograph from the actual event or period. If no direct event photo exists, use a genuine object/screenshot/photo supplied by the owner and clearly label its context; never manufacture documentary evidence.',
    aspectRatio: '3:2',
    recommendedExport: '1800x1200 WebP, quality 82-88',
    fit: 'cover',
    focalPoint: 'center',
    alt: '[Describe only what is visibly present in the supplied photo]',
    caption: '[Owner-written caption: the beginning]',
    usageNotes: ['Optional photo for the first film frame.', 'The date and story must come from the owner, not image metadata inference.'],
    fallback: 'Use a typographic film-frame card with the confirmed date/story; no stock image.'
  },
  {
    id: 'meeting-frame-02',
    fileName: 'meeting-frame-02.webp',
    publicPath: '/images/meeting/meeting-frame-02.webp',
    scene: 'first-meeting',
    kind: 'personal',
    status: 'owner-provided',
    required: false,
    subject: 'A real photo associated with the first conversation or early acquaintance.',
    visualBrief: 'Authentic owner-provided photograph. Preserve the original context and do not imply that a generic café, street, or chat screenshot is the actual first-meeting location unless confirmed.',
    aspectRatio: '3:2',
    recommendedExport: '1800x1200 WebP, quality 82-88',
    fit: 'cover',
    focalPoint: 'center',
    alt: '[Describe actual visible content after supplied]',
    caption: '[Owner-written caption: the first conversation]',
    usageNotes: ['Optional film frame.', 'Use owner-confirmed story text only.'],
    fallback: 'Use a date-led text frame on warm paper.'
  },
  {
    id: 'meeting-frame-03',
    fileName: 'meeting-frame-03.webp',
    publicPath: '/images/meeting/meeting-frame-03.webp',
    scene: 'first-meeting',
    kind: 'personal',
    status: 'owner-provided',
    required: false,
    subject: 'A real photo representing a confirmed turning point or meaningful early memory.',
    visualBrief: 'Authentic owner-provided image. Avoid selecting a photo solely because it looks romantic; the caption must match the actual memory.',
    aspectRatio: '3:2',
    recommendedExport: '1800x1200 WebP, quality 82-88',
    fit: 'cover',
    focalPoint: 'center',
    alt: '[Describe actual visible content after supplied]',
    caption: '[Owner-written caption: the turning point]',
    usageNotes: ['Optional film frame.', 'Do not assume relationship status or milestone from the image.'],
    fallback: 'Use a minimal film-frame card without photography.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 04: MEMORY SCRAPBOOK — PERSONAL PHOTOS
  // ---------------------------------------------------------------------------
  ...Array.from({ length: 8 }, (_, index): ImageAssetMetadata => {
    const number = String(index + 1).padStart(2, '0');
    return {
      id: `memory-photo-${number}`,
      fileName: `memory-photo-${number}.webp`,
      publicPath: `/images/memories/memory-photo-${number}.webp`,
      scene: 'memory-gallery',
      kind: 'personal',
      status: 'owner-provided',
      required: false,
      subject: `Real personal memory photograph ${number}, supplied and selected by the project owner.`,
      visualBrief: 'Use a genuine photo from the owner. It may show her, the couple, an object, a place, a meal, or another real moment. The photo must be matched with an owner-confirmed caption and date/period. Never infer the relationship story from visual appearance.',
      aspectRatio: 'varied: 4:5, 3:2, or 1:1 according to the original photograph',
      recommendedExport: 'Long edge 1600px WebP, quality 82-88; preserve original aspect ratio',
      fit: 'cover',
      focalPoint: 'center; adjust manually if a face or important object is near an edge',
      alt: '[Write factual alt text after inspecting the actual supplied photo]',
      caption: '[Owner-written memory caption]',
      usageNotes: [
        'Optional slot; do not fill absent slots with stock images.',
        'Record owner-confirmed date/period and story in memories.ts, not in guessed EXIF metadata.',
        'Use varied layout sizes, but do not crop faces or meaningful objects.'
      ],
      fallback: 'Omit the slot and let the scrapbook layout reflow naturally.'
    };
  }),

  // ---------------------------------------------------------------------------
  // SCENE 05: ACROSS THE DISTANCE — DECORATIVE ONLY
  // ---------------------------------------------------------------------------
  {
    id: 'distance-night-horizon',
    fileName: 'distance-night-horizon.webp',
    publicPath: '/images/decorative/distance-night-horizon.webp',
    scene: 'distance',
    kind: 'decorative',
    status: 'source-or-generate',
    required: false,
    subject: 'An abstract cinematic night horizon with distant, indistinct city lights; not a real or named city.',
    visualBrief: 'Deep midnight-blue horizon, tiny warm lights far away, soft atmospheric haze, no recognizable skyline, no signs, no readable text, no people, no map markers. Keep the center dark and uncluttered for the two-orb interaction.',
    searchQuery: 'abstract cinematic night horizon distant warm city lights dark blue no recognizable skyline',
    generationPrompt: 'Create a cinematic abstract night horizon for a romantic long-distance story website: deep midnight navy, a few tiny warm distant lights, soft atmospheric haze, no recognizable skyline, no signs, no text, no people, no roads, broad dark negative space in the center for interactive glowing orbs.',
    aspectRatio: '16:9',
    recommendedExport: '2400x1350 WebP, quality 78-84',
    fit: 'cover',
    focalPoint: 'center',
    alt: 'Abstract midnight horizon with distant warm lights',
    usageNotes: [
      'Decorative atmosphere only; do not label it as either person\'s actual city.',
      'The two connected orbs should be real UI elements, not baked into the image.'
    ],
    fallback: 'Use a CSS midnight gradient and the two interactive orbs.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 06: FUTURE WISHES — NON-LITERAL DECORATIVE ASSET
  // ---------------------------------------------------------------------------
  {
    id: 'future-dreamy-dusk',
    fileName: 'future-dreamy-dusk.webp',
    publicPath: '/images/decorative/future-dreamy-dusk.webp',
    scene: 'future',
    kind: 'decorative',
    status: 'source-or-generate',
    required: false,
    subject: 'An abstract dreamy dusk landscape that symbolizes possibility, not a promised destination.',
    visualBrief: 'Soft lavender dusk fading into muted peach and warm cream, calm distant horizon, gentle glow, no people, no buildings, no landmark, no path suggesting a specific trip. Cinematic and open, with clear negative space for text.',
    searchQuery: 'minimal dreamy lavender peach dusk horizon abstract landscape soft cinematic no people no landmark',
    generationPrompt: 'An abstract cinematic dusk horizon in muted lavender, dusty rose, and warm cream, gentle atmospheric glow, calm open composition, no people, no buildings, no recognizable landmarks, no text, no sun disc, no strong fantasy elements. A metaphor for hopeful future possibilities.',
    aspectRatio: '16:9',
    recommendedExport: '2400x1350 WebP, quality 78-84',
    fit: 'cover',
    focalPoint: 'center',
    alt: 'A calm abstract lavender and peach dusk horizon',
    usageNotes: ['Use only as an abstract background for future-wish cards.', 'Do not describe it as a place the couple has visited or plans to visit.'],
    fallback: 'Use CSS dusk gradients with no image.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 07: LETTER — DECORATIVE DETAIL
  // ---------------------------------------------------------------------------
  {
    id: 'letter-envelope-detail',
    fileName: 'letter-envelope-detail.webp',
    publicPath: '/images/decorative/letter-envelope-detail.webp',
    scene: 'letter',
    kind: 'illustration',
    status: 'source-or-generate',
    required: false,
    subject: 'A minimal warm-ivory envelope with a subtle lavender seal, photographed or illustrated in editorial style.',
    visualBrief: 'Single closed ivory envelope on warm cream paper, tiny muted lavender wax seal with no initials or symbols, soft side lighting, top-down or slight three-quarter composition, no handwriting, no text, no hands, minimal negative space.',
    searchQuery: 'minimal ivory envelope lavender wax seal warm cream paper editorial still life no text',
    generationPrompt: 'A premium minimal still-life of one closed warm-ivory envelope on soft cream paper with a small muted lavender wax seal, gentle side lighting, delicate shadow, subtle film grain, no initials, no writing, no text, no hands, no extra objects.',
    aspectRatio: '4:3',
    recommendedExport: '1600x1200 WebP, quality 82-86',
    fit: 'contain',
    focalPoint: 'center',
    alt: 'A warm ivory envelope with a subtle lavender seal',
    usageNotes: ['Optional visual asset; interactive opening should be implemented in CSS/SVG.', 'Do not put the actual letter text inside the image.'],
    fallback: 'Build the envelope from HTML/CSS and a simple SVG seal.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 08: UNEXPECTED REVEAL — PERSONAL PHOTO + DECORATIVE CONSTELLATION
  // ---------------------------------------------------------------------------
  {
    id: 'surprise-memory-photo',
    fileName: 'surprise-memory-photo.webp',
    publicPath: '/images/special/surprise-memory-photo.webp',
    scene: 'unexpected-reveal',
    kind: 'personal',
    status: 'owner-provided',
    required: false,
    subject: 'One real, personally meaningful photo selected by the project owner for the secret reveal.',
    visualBrief: 'Choose a genuine image that has a clear personal meaning and has not already been overused in the main gallery. It does not need to be the most polished image; authenticity matters more. Do not create or source a substitute.',
    aspectRatio: '4:5 or original aspect ratio',
    recommendedExport: 'Long edge 1800px WebP, quality 84-88',
    fit: 'contain',
    focalPoint: 'center',
    alt: '[Write factual alt text after the actual photo is supplied]',
    caption: '[Owner-written secret-memory caption]',
    usageNotes: [
      'This is the designated special reveal asset.',
      'Must come from the project owner.',
      'Do not reveal its contents in scene previews or thumbnails.',
      'Do not infer why it is meaningful; the owner supplies the message.'
    ],
    fallback: 'If no special photo is supplied, reveal a beautifully typeset owner-written message on a glowing card; do not use stock photography.'
  },
  {
    id: 'surprise-constellation-texture',
    fileName: 'surprise-constellation-texture.webp',
    publicPath: '/images/decorative/surprise-constellation-texture.webp',
    scene: 'unexpected-reveal',
    kind: 'texture',
    status: 'source-or-generate',
    required: false,
    subject: 'A sparse abstract constellation of tiny lavender-white stars.',
    visualBrief: 'A few fine points of light connected by delicate faint lines, dark navy background, no recognizable zodiac pattern, no labels, no text, no planets, no horoscope symbols.',
    searchQuery: 'minimal abstract sparse constellation stars thin lines navy lavender no zodiac no text',
    generationPrompt: 'A minimal abstract constellation texture on deep midnight navy: a handful of tiny lavender-white stars joined by extremely delicate faint lines, elegant and sparse, no recognizable zodiac constellation, no horoscope symbols, no planets, no labels, no text.',
    aspectRatio: '16:9',
    recommendedExport: '2000x1125 WebP, quality 78-84',
    fit: 'cover',
    focalPoint: 'center',
    alt: 'A sparse abstract constellation of tiny lavender-white stars',
    usageNotes: ['Use as subtle atmosphere behind the reveal.', 'Animate star points/lines with CSS or SVG if needed; avoid a heavy canvas library.'],
    fallback: 'Draw a few decorative stars and connecting lines using inline SVG or CSS.'
  },

  // ---------------------------------------------------------------------------
  // SCENE 09: BIRTHDAY FINALE — ILLUSTRATION, NOT A REAL EVENT PHOTO
  // ---------------------------------------------------------------------------
  {
    id: 'birthday-cake-illustration',
    fileName: 'birthday-cake-illustration.webp',
    publicPath: '/images/illustrations/birthday-cake-illustration.webp',
    scene: 'birthday-finale',
    kind: 'illustration',
    status: 'source-or-generate',
    required: false,
    subject: 'An elegant minimal birthday cake with one candle, designed as a decorative illustration.',
    visualBrief: 'One small elegant ivory cake with restrained cream frosting, a single thin candle with a warm golden flame, soft lavender and warm gold ambient lighting, dark midnight background, premium editorial 3D illustration, no lettering, no number candles, no people, no balloons.',
    searchQuery: 'elegant minimal ivory birthday cake single candle dark navy lavender golden glow 3D illustration no text',
    generationPrompt: 'Create a premium elegant 3D illustration of one small ivory birthday cake with restrained smooth frosting and exactly one thin lit candle. Dark midnight navy setting, soft lavender reflections and a tiny warm golden flame, subtle cinematic lighting, centered composition, no text, no numbers, no people, no balloons, no confetti.',
    aspectRatio: '1:1',
    recommendedExport: '1400x1400 WebP, quality 84-88; transparent background preferred if possible',
    fit: 'contain',
    focalPoint: 'center',
    alt: 'An elegant ivory birthday cake with one glowing candle',
    usageNotes: [
      'The candle extinguishing animation must be a separate UI effect, not baked into the image.',
      'Do not add her name or birthday text inside the image.',
      'If the cake can be made convincingly with CSS/SVG, prefer the interactive CSS/SVG version.'
    ],
    fallback: 'Build a simple cake and candle with CSS/SVG so the flame can be interacted with.'
  }
];

export const imageManifestById = Object.fromEntries(
  imageManifest.map((asset) => [asset.id, asset])
) as Record<string, ImageAssetMetadata>;

/**
 * Runtime helper: resolve a known asset by ID.
 * Keep this simple and deterministic; unknown IDs should fail loudly in development.
 */
export function getImageAsset(id: string): ImageAssetMetadata {
  const asset = imageManifestById[id];
  if (!asset) {
    throw new Error(`[image-manifest] Unknown image asset ID: ${id}`);
  }
  return asset;
}

/**
 * Asset counts can be used by a content audit page or a build-time validation script.
 */
export const imageManifestSummary = {
  total: imageManifest.length,
  personal: imageManifest.filter((asset) => asset.kind === 'personal').length,
  decorative: imageManifest.filter((asset) => asset.kind === 'decorative').length,
  textures: imageManifest.filter((asset) => asset.kind === 'texture').length,
  illustrations: imageManifest.filter((asset) => asset.kind === 'illustration').length,
  requiredOwnerProvided: imageManifest.filter(
    (asset) => asset.required && asset.status === 'owner-provided'
  ).length
} as const;
