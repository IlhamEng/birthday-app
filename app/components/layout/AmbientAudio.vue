<script setup lang="ts">
import { Volume2, VolumeX } from 'lucide-vue-next'
import { computed } from 'vue'

const { isPlaying, isAvailable, toggle } = useAudio()
const { currentSceneId, currentWorld } = useJourney()
const { prefersReducedMotion } = useReducedMotion()

const isQuietScene = computed(() => currentSceneId.value === 'unexpected-reveal')
const isWarm = computed(() => currentWorld.value === 'warm')

const buttonAriaLabel = computed(() => {
  if (!isAvailable.value) return 'Ambient audio unavailable'
  return isPlaying.value ? 'Mute ambient music' : 'Play ambient music'
})
</script>

<template>
  <div
    class="fixed top-4 right-4 z-40 transition-opacity duration-700 sm:top-6 sm:right-6"
    :class="isQuietScene ? 'opacity-45 hover:opacity-100' : 'opacity-100'"
  >
    <button
      type="button"
      :aria-label="buttonAriaLabel"
      :aria-pressed="isPlaying && isAvailable"
      class="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-3 text-xs tracking-wider transition-all duration-500 hover:opacity-85 sm:px-3.5"
      :class="
        isWarm
          ? 'glass-vellum text-[var(--color-espresso)]'
          : 'glass-pill text-[var(--color-midnight-ink)]'
      "
      @click="toggle()"
    >
      <Volume2
        v-if="isPlaying && isAvailable"
        class="h-3.5 w-3.5 shrink-0"
        :class="isWarm ? 'text-[var(--color-warm-brown)]' : 'text-[var(--color-lavender)]'"
        :stroke-width="1.6"
      />
      <VolumeX
        v-else
        class="h-3.5 w-3.5 shrink-0 opacity-75"
        :stroke-width="1.6"
      />

      <!-- Subtle 3-bar pulse when playing -->
      <span
        v-if="isPlaying && isAvailable && !prefersReducedMotion"
        aria-hidden="true"
        class="flex h-3 items-end gap-[2px]"
      >
        <span
          class="animate-audio-bar h-2 w-[2px] rounded-full"
          :class="isWarm ? 'bg-[var(--color-warm-brown)]' : 'bg-[var(--color-lavender)]'"
          style="animation-delay: 0s"
        />
        <span
          class="animate-audio-bar h-3 w-[2px] rounded-full"
          :class="isWarm ? 'bg-[var(--color-warm-brown)]' : 'bg-[var(--color-lavender)]'"
          style="animation-delay: 0.25s"
        />
        <span
          class="animate-audio-bar h-1.5 w-[2px] rounded-full"
          :class="isWarm ? 'bg-[var(--color-warm-brown)]' : 'bg-[var(--color-lavender)]'"
          style="animation-delay: 0.5s"
        />
      </span>

      <span class="hidden text-[11px] tracking-[0.14em] uppercase min-[390px]:inline">
        {{ !isAvailable ? 'Sound Off' : isPlaying ? 'Sound On' : 'Sound Off' }}
      </span>
    </button>
  </div>
</template>
