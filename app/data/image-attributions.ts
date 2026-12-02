export interface ImageAttribution {
  assetId: string
  sourceUrl: string
  creator: string
  license: string
  retrievedAt: string
}

/**
 * Decorative backgrounds and ambient lighting in this project use pure CSS and SVG.
 * Record source URL, creator, license, and retrieval date here if any web-sourced
 * decorative texture is added later.
 */
export const imageAttributions: ImageAttribution[] = []
