import { onMounted, ref } from 'vue'
import { getImageAsset, imageManifest } from '~/data/image-manifest'

const availabilityCache = new Map<string, boolean>()
let devAuditRan = false

export function useImageAsset(assetId: string) {
  return getImageAsset(assetId)
}

export function useAssetAvailability(assetId: string) {
  const asset = getImageAsset(assetId)
  const isAvailable = ref<boolean>(availabilityCache.get(assetId) ?? false)
  const isChecked = ref<boolean>(availabilityCache.has(assetId))

  const checkAvailability = async () => {
    if (typeof window === 'undefined') return
    if (availabilityCache.has(assetId)) {
      isAvailable.value = availabilityCache.get(assetId) ?? false
      isChecked.value = true
      return
    }

    try {
      const response = await fetch(asset.publicPath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') ?? ''
      const exists = response.ok && contentType.startsWith('image/')
      availabilityCache.set(assetId, exists)
      isAvailable.value = exists
    } catch {
      availabilityCache.set(assetId, false)
      isAvailable.value = false
    } finally {
      isChecked.value = true
    }
  }

  onMounted(() => {
    void checkAvailability()
  })

  return {
    asset,
    isAvailable,
    isChecked,
    checkAvailability,
  }
}

export async function runDevAssetAudit() {
  if (!import.meta.dev || typeof window === 'undefined' || devAuditRan) return
  devAuditRan = true

  const requiredAssets = imageManifest.filter(
    (asset) => asset.required && asset.status === 'owner-provided'
  )

  for (const asset of requiredAssets) {
    try {
      const response = await fetch(asset.publicPath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') ?? ''
      const exists = response.ok && contentType.startsWith('image/')
      availabilityCache.set(asset.id, exists)
      if (!exists) {
        console.info(
          `[image-manifest] Required owner-provided asset "${asset.id}" not found at ${asset.publicPath}. Showing designed fallback until supplied.`
        )
      }
    } catch {
      availabilityCache.set(asset.id, false)
      console.info(
        `[image-manifest] Required owner-provided asset "${asset.id}" could not be checked. Showing designed fallback.`
      )
    }
  }
}
