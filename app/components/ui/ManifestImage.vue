<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  assetId: string
  aspectRatio?: string
  objectPosition?: string
  eager?: boolean
  hideWhenMissing?: boolean
  roundedClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  aspectRatio: undefined,
  objectPosition: undefined,
  eager: false,
  hideWhenMissing: false,
  roundedClass: 'rounded-2xl',
})

const { asset, isAvailable } = useAssetAvailability(props.assetId)
const { currentWorld } = useJourney()

const hasLoadError = ref(false)
const isLoaded = ref(false)

const showImage = computed(() => isAvailable.value && !hasLoadError.value)
const shouldRender = computed(() => showImage.value || !props.hideWhenMissing)

const cssAspectRatio = computed(() => {
  const raw = props.aspectRatio ?? asset.aspectRatio
  const ratioMap: Record<string, string> = {
    '4:5': '4 / 5',
    '3:4': '3 / 4',
    '3:2': '3 / 2',
    '1:1': '1 / 1',
    '16:9': '16 / 9',
    '4:3': '4 / 3',
  }
  return ratioMap[raw] ?? '4 / 5'
})

const resolvedObjectPosition = computed(() => {
  if (props.objectPosition) return props.objectPosition
  if (asset.focalPoint === 'face') return '50% 22%'
  return 'center'
})

const isPrimaryPortrait = computed(() => asset.id === 'her-portrait-primary')

const isWarmWorld = computed(() => currentWorld.value === 'warm')

function handleLoad() {
  isLoaded.value = true
}

function handleError() {
  hasLoadError.value = true
}
</script>

<template>
  <div
    v-if="shouldRender"
    class="relative w-full overflow-hidden"
    :class="roundedClass"
    :style="{ aspectRatio: cssAspectRatio }"
  >
    <img
      v-if="showImage"
      :src="asset.publicPath"
      :alt="asset.alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="h-full w-full transition-opacity duration-700 ease-[var(--ease-cinematic)]"
      :class="[
        asset.fit === 'contain' ? 'object-contain' : 'object-cover',
        isLoaded ? 'opacity-100' : 'opacity-0',
      ]"
      :style="{ objectPosition: resolvedObjectPosition }"
      @load="handleLoad"
      @error="handleError"
    />

    <template v-else>
      <slot name="fallback" :asset="asset">
        <!-- Designed manifest fallback for primary portrait -->
        <div
          v-if="isPrimaryPortrait"
          class="relative flex h-full w-full flex-col items-center justify-center overflow-hidden border border-[var(--color-warm-brown)]/20 bg-gradient-to-br from-[var(--color-paper)] via-[var(--color-cream)] to-[var(--color-lavender)]/25 p-8 text-center"
        >
          <span
            aria-hidden="true"
            class="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-[var(--color-lavender)]/20 blur-2xl"
          />
          <span
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[var(--color-blush)]/35 blur-2xl"
          />
          <span
            aria-hidden="true"
            class="mb-4 h-2.5 w-2.5 rounded-full bg-[var(--color-lavender)] shadow-[0_0_16px_rgba(185,174,255,0.85)]"
          />
          <p class="font-editorial relative z-10 text-2xl italic leading-snug text-[var(--color-espresso)] sm:text-3xl">
            A portrait saved for you
          </p>
          <span class="micro-label relative z-10 mt-3 text-[var(--color-warm-brown)]/80">
            Owner Portrait Frame
          </span>
        </div>

        <!-- Designed fallback for other personal assets -->
        <div
          v-else
          class="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center"
          :class="
            isWarmWorld
              ? 'border border-[var(--color-warm-brown)]/18 bg-gradient-to-b from-[var(--color-paper)] to-[var(--color-cream)] text-[var(--color-espresso)]'
              : 'border border-white/14 bg-gradient-to-b from-white/[0.06] to-[var(--color-deep-blue)]/65 text-[var(--color-midnight-ink)]'
          "
        >
          <span
            aria-hidden="true"
            class="mb-3 h-2 w-2 rounded-full"
            :class="
              isWarmWorld
                ? 'bg-[var(--color-warm-brown)]/45'
                : 'bg-[var(--color-lavender)]/80 shadow-[0_0_12px_rgba(185,174,255,0.7)]'
            "
          />
          <p
            v-if="asset.caption"
            class="font-editorial text-lg italic leading-relaxed sm:text-xl"
          >
            {{ asset.caption }}
          </p>
          <p
            class="mt-2 max-w-[26ch] text-xs leading-relaxed"
            :class="isWarmWorld ? 'text-[var(--color-warm-brown)]' : 'text-[var(--color-midnight-muted)]'"
          >
            {{ asset.fallback }}
          </p>
        </div>
      </slot>
    </template>
  </div>
</template>
