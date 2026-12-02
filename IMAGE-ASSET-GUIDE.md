# Image Asset Guide — A Little Universe, Made of You

This guide is the source of truth for all image assets in the birthday website. The matching TypeScript manifest is `image-manifest.ts`.

## 1. Non-negotiable asset rules

1. **Personal photos must be supplied by the project owner.** This includes the girlfriend's portraits, first-meeting photos, relationship memories, and the secret reveal photo.
2. Never search for a random woman online to represent the girlfriend.
3. Never use stock photos, AI-generated people, or unrelated images as if they document a real memory.
4. Never infer dates, locations, names, events, relationship milestones, captions, or the meaning of a photograph from its appearance or EXIF data.
5. Decorative imagery may be sourced or generated only when its manifest entry explicitly permits it. Decorative images must remain abstract and must not imply a real shared location or event.
6. When a personal image is missing, omit the slot or use the exact fallback specified in the manifest. Do not silently substitute another image.
7. Keep filenames and asset IDs stable. Components should reference manifest IDs, not invent paths.
8. Alt text must describe what is visibly present in the actual image. Replace bracketed alt-text placeholders only after the real image is supplied and inspected.
9. Do not put text, names, dates, captions, or UI buttons inside image files. Render those as HTML so they remain responsive and accessible.
10. Prefer CSS/SVG for interactive orbs, the constellation, envelope opening, and the birthday candle. Raster imagery is decorative, not a replacement for interaction.

## 2. Folder layout

```text
public/
  images/
    decorative/
      midnight-atmosphere.webp
      pressed-flower-detail.webp
      distance-night-horizon.webp
      future-dreamy-dusk.webp
      surprise-constellation-texture.webp
    textures/
      warm-paper-texture.webp
      analog-film-grain.webp
    illustrations/
      birthday-cake-illustration.webp
    her/
      her-portrait-primary.webp
      her-portrait-secondary-01.webp
    meeting/
      meeting-frame-01.webp
      meeting-frame-02.webp
      meeting-frame-03.webp
    memories/
      memory-photo-01.webp
      memory-photo-02.webp
      memory-photo-03.webp
      memory-photo-04.webp
      memory-photo-05.webp
      memory-photo-06.webp
      memory-photo-07.webp
      memory-photo-08.webp
    special/
      surprise-memory-photo.webp
```

The folder tree is a naming convention, not a command to create fake files. Only create a file when the corresponding asset actually exists. Missing optional images should be omitted cleanly.

## 3. Image content map

| Asset ID | Filename | Scene | Source rule | Ratio |
|---|---|---|---|---|
| `global-midnight-atmosphere` | `midnight-atmosphere.webp` | Global | Abstract decorative source/generation | 16:9 |
| `global-warm-paper-texture` | `warm-paper-texture.webp` | Global | Texture source/generation | 1:1 |
| `global-analog-film-grain` | `analog-film-grain.webp` | Global | Texture source/generation | 1:1 |
| `global-pressed-flower-detail` | `pressed-flower-detail.webp` | Global | Optional decorative source/generation | 4:5 |
| `signal-orb-reference` | `signal-orb-reference.webp` | Intro | CSS/SVG preferred; image optional | 1:1 |
| `her-portrait-primary` | `her-portrait-primary.webp` | Her profile | Owner-provided only | 4:5 |
| `her-portrait-secondary-01` | `her-portrait-secondary-01.webp` | Her profile | Owner-provided only | 3:4 |
| `meeting-frame-01` | `meeting-frame-01.webp` | First meeting | Owner-provided only | 3:2 |
| `meeting-frame-02` | `meeting-frame-02.webp` | First meeting | Owner-provided only | 3:2 |
| `meeting-frame-03` | `meeting-frame-03.webp` | First meeting | Owner-provided only | 3:2 |
| `memory-photo-01` to `memory-photo-08` | `memory-photo-01.webp` … `memory-photo-08.webp` | Scrapbook | Owner-provided only | Original ratio |
| `distance-night-horizon` | `distance-night-horizon.webp` | LDR | Abstract decorative source/generation | 16:9 |
| `future-dreamy-dusk` | `future-dreamy-dusk.webp` | Future wishes | Abstract decorative source/generation | 16:9 |
| `letter-envelope-detail` | `letter-envelope-detail.webp` | Letter | Decorative illustration; CSS/SVG preferred | 4:3 |
| `surprise-memory-photo` | `surprise-memory-photo.webp` | Secret reveal | Owner-provided only | Original ratio or 4:5 |
| `surprise-constellation-texture` | `surprise-constellation-texture.webp` | Secret reveal | Abstract texture source/generation | 16:9 |
| `birthday-cake-illustration` | `birthday-cake-illustration.webp` | Birthday finale | Decorative illustration; CSS/SVG preferred | 1:1 |

## 4. Recommended image treatment

### Personal photographs
- Preserve the original image and aspect ratio.
- Create optimized WebP/AVIF derivatives; do not overwrite originals.
- Use `object-fit: cover` only when the crop is safe.
- Adjust `object-position` manually if a face or meaningful object is near an edge.
- Avoid beauty filters, face alteration, artificial background replacement, or fabricated context.
- Apply only subtle color consistency: restrained warmth in the scrapbook and natural contrast in the midnight sections.

### Decorative images
- Keep the palette aligned with midnight navy, lavender, warm cream, and soft blush.
- Avoid obvious generic galaxy wallpapers, neon cyberpunk art, cartoon hearts, busy star fields, or overdecorated stock imagery.
- Prefer backgrounds with negative space for readable content.
- Use gradients and CSS effects before adding another raster image.

## 5. Suggested image search / generation policy

The `searchQuery` and `generationPrompt` values in the TypeScript manifest are starting points for decorative assets only.

If sourcing online:
- Verify that the source permits the intended use.
- Save the source URL, creator, license, and retrieval date in a separate asset attribution file.
- Download and optimize the chosen file into `public/images/`; avoid fragile hotlinked URLs.
- Do not use a result if its visual content contradicts the manifest.

If generating:
- Generate only the decorative/texture/illustration assets listed as permitted.
- Do not generate a person to stand in for the girlfriend or couple.
- Do not create fake documentary photos of the first meeting or relationship memories.

## 6. Final asset QA checklist

- [ ] Every used image has a manifest ID.
- [ ] Every `owner-provided` image is actually supplied by the owner.
- [ ] No stock/generated image is presented as a personal memory.
- [ ] No missing optional asset produces a broken image icon.
- [ ] Alt text describes the real visible content.
- [ ] Crops are checked at 375px, 390px, 768px, 1024px, and 1440px.
- [ ] Images are optimized and lazy-loaded where appropriate.
- [ ] Original images are preserved separately.
- [ ] Decorative source/license attribution is recorded when applicable.
