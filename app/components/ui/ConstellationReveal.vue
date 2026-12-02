<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  active: boolean
  collapsingToSpark?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  collapsingToSpark: false,
})

const { prefersReducedMotion } = useReducedMotion()

const stars = [
  { id: 1, x: 90, y: 158, r: 2.5, delay: '0ms' },
  { id: 2, x: 168, y: 92, r: 3, delay: '120ms' },
  { id: 3, x: 245, y: 144, r: 2.5, delay: '220ms' },
  { id: 4, x: 300, y: 74, r: 3.8, delay: '320ms' },
  { id: 5, x: 378, y: 128, r: 2.8, delay: '420ms' },
  { id: 6, x: 452, y: 84, r: 3.2, delay: '520ms' },
  { id: 7, x: 518, y: 152, r: 2.6, delay: '620ms' },
]

const polylinePoints = computed(() => {
  if (props.collapsingToSpark) {
    return stars.map(() => '300,130').join(' ')
  }
  return stars.map((s) => `${s.x},${s.y}`).join(' ')
})
</script>

<template>
  <div class="relative mx-auto w-full max-w-2xl select-none" aria-hidden="true">
    <svg
      viewBox="0 0 600 220"
      class="h-36 w-full overflow-visible sm:h-48"
      fill="none"
    >
      <defs>
        <radialGradient id="constellation-spark" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF5DE" />
          <stop offset="45%" stop-color="#F6D29B" />
          <stop offset="100%" stop-color="rgba(246, 210, 155, 0)" />
        </radialGradient>
      </defs>

      <!-- Connecting Constellation Filaments -->
      <polyline
        :points="polylinePoints"
        :stroke="collapsingToSpark ? '#F6D29B' : 'rgba(185, 174, 255, 0.55)'"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-dasharray="720"
        :stroke-dashoffset="active ? 0 : 720"
        class="transition-all ease-[var(--ease-cinematic)]"
        :style="{
          transitionDuration: prefersReducedMotion ? '250ms' : collapsingToSpark ? '750ms' : '1400ms',
          opacity: collapsingToSpark ? 0.2 : active ? 1 : 0,
        }"
      />

      <!-- 7 Chapter Stars -->
      <g
        v-for="star in stars"
        :key="star.id"
        class="transition-all ease-[var(--ease-cinematic)]"
        :style="{
          transform: collapsingToSpark
            ? `translate(${300 - star.x}px, ${130 - star.y}px) scale(0.85)`
            : 'translate(0px, 0px) scale(1)',
          transformOrigin: `${star.x}px ${star.y}px`,
          transitionDuration: prefersReducedMotion ? '250ms' : '750ms',
          transitionDelay: collapsingToSpark || prefersReducedMotion ? '0ms' : star.delay,
          opacity: active ? 1 : 0,
        }"
      >
        <circle
          :cx="star.x"
          :cy="star.y"
          :r="star.r * 3.4"
          :fill="collapsingToSpark ? 'rgba(246, 210, 155, 0.35)' : 'rgba(185, 174, 255, 0.2)'"
        />
        <circle
          :cx="star.x"
          :cy="star.y"
          :r="star.r"
          :fill="collapsingToSpark ? '#F6D29B' : '#EEF0F8'"
        />
      </g>

      <!-- Central Golden Spark during Finale Transition -->
      <circle
        cx="300"
        cy="130"
        :r="collapsingToSpark ? 26 : 0"
        fill="url(#constellation-spark)"
        class="transition-all duration-700 ease-[var(--ease-cinematic)]"
        :style="{ opacity: collapsingToSpark ? 1 : 0 }"
      />
    </svg>
  </div>
</template>
