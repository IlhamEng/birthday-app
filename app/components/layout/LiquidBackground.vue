<script setup lang="ts">
import { computed } from 'vue'

const { currentWorld, duskWarmth } = useJourney()
const { prefersReducedMotion } = useReducedMotion()

interface Mote {
  id: number
  left: string
  top: string
  size: number
  delay: string
  duration: string
  desktopOnly: boolean
}

const motes: Mote[] = [
  { id: 1, left: '8%', top: '14%', size: 2, delay: '0s', duration: '8.5s', desktopOnly: false },
  { id: 2, left: '19%', top: '72%', size: 3, delay: '-2.1s', duration: '10s', desktopOnly: false },
  { id: 3, left: '27%', top: '31%', size: 2, delay: '-4.4s', duration: '9.2s', desktopOnly: false },
  { id: 4, left: '36%', top: '84%', size: 2.5, delay: '-1.3s', duration: '11s', desktopOnly: false },
  { id: 5, left: '48%', top: '18%', size: 2, delay: '-5.6s', duration: '8.8s', desktopOnly: false },
  { id: 6, left: '58%', top: '64%', size: 3, delay: '-3.2s', duration: '9.8s', desktopOnly: false },
  { id: 7, left: '69%', top: '26%', size: 2, delay: '-6.0s', duration: '10.4s', desktopOnly: false },
  { id: 8, left: '77%', top: '79%', size: 2.5, delay: '-0.9s', duration: '8.2s', desktopOnly: false },
  { id: 9, left: '86%', top: '41%', size: 2, delay: '-3.8s', duration: '9.6s', desktopOnly: false },
  { id: 10, left: '92%', top: '15%', size: 3, delay: '-7.1s', duration: '11.5s', desktopOnly: false },
  { id: 11, left: '14%', top: '48%', size: 2, delay: '-2.8s', duration: '9.0s', desktopOnly: false },
  { id: 12, left: '63%', top: '88%', size: 2, delay: '-4.9s', duration: '10.2s', desktopOnly: false },
  { id: 13, left: '11%', top: '91%', size: 2.5, delay: '-1.7s', duration: '9.4s', desktopOnly: true },
  { id: 14, left: '31%', top: '11%', size: 2, delay: '-5.2s', duration: '10.8s', desktopOnly: true },
  { id: 15, left: '44%', top: '53%', size: 2, delay: '-3.5s', duration: '8.7s', desktopOnly: true },
  { id: 16, left: '53%', top: '38%', size: 2.5, delay: '-6.4s', duration: '11.2s', desktopOnly: true },
  { id: 17, left: '73%', top: '56%', size: 2, delay: '-0.6s', duration: '9.3s', desktopOnly: true },
  { id: 18, left: '82%', top: '21%', size: 2.5, delay: '-4.1s', duration: '10.1s', desktopOnly: true },
  { id: 19, left: '94%', top: '67%', size: 2, delay: '-2.3s', duration: '8.9s', desktopOnly: true },
  { id: 20, left: '23%', top: '59%', size: 2, delay: '-5.9s', duration: '9.7s', desktopOnly: true },
]

const duskHorizonStyle = computed(() => {
  const warmth = duskWarmth.value
  const glowOpacity = 0.25 + warmth * 0.6
  const heightPercent = 42 + warmth * 34
  return {
    opacity: glowOpacity,
    height: `${heightPercent}%`,
    background:
      'radial-gradient(ellipse 85% 95% at 50% 100%, rgba(246, 210, 155, 0.56) 0%, rgba(233, 202, 213, 0.34) 44%, transparent 78%)',
  }
})

const isWarm = computed(() => currentWorld.value === 'warm')
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  >
    <!-- World A: Midnight Universe -->
    <div
      class="surface-midnight absolute inset-0 transition-opacity duration-1000 ease-[var(--ease-cinematic)]"
      :class="currentWorld === 'midnight' ? 'opacity-100' : 'opacity-0'"
    >
      <div
        class="absolute -top-36 left-1/4 h-[34rem] w-[34rem] rounded-full bg-[var(--color-lavender)]/[0.06] blur-3xl"
      />
      <div
        class="absolute -bottom-44 right-1/5 h-[36rem] w-[36rem] rounded-full bg-[var(--color-deep-blue)]/80 blur-3xl"
      />
    </div>

    <!-- World B: Warm Memory World -->
    <div
      class="surface-warm-paper absolute inset-0 transition-opacity duration-1000 ease-[var(--ease-cinematic)]"
      :class="currentWorld === 'warm' ? 'opacity-100' : 'opacity-0'"
    >
      <div class="paper-grain-overlay absolute inset-0" />
    </div>

    <!-- Bridge: Dreamy Dusk with reactive warmth -->
    <div
      class="surface-dusk absolute inset-0 transition-opacity duration-1000 ease-[var(--ease-cinematic)]"
      :class="currentWorld === 'dusk' ? 'opacity-100' : 'opacity-0'"
    >
      <div
        class="absolute inset-x-0 bottom-0 transition-all duration-1000 ease-[var(--ease-cinematic)]"
        :style="duskHorizonStyle"
      />
    </div>

    <!-- Shared Continuity Motes (stars in dark/dusk, sunlit dust in warm) -->
    <div class="absolute inset-0">
      <span
        v-for="mote in motes"
        :key="mote.id"
        class="absolute rounded-full transition-colors duration-1000"
        :class="[
          mote.desktopOnly ? 'hidden sm:block' : 'block',
          !prefersReducedMotion ? 'animate-mote-drift' : '',
          isWarm
            ? 'bg-[var(--color-warm-brown)]/25 shadow-[0_0_8px_rgba(246,210,155,0.45)]'
            : 'bg-[#EEF0F8]/75 shadow-[0_0_10px_rgba(185,174,255,0.6)]',
        ]"
        :style="{
          left: mote.left,
          top: mote.top,
          width: `${mote.size}px`,
          height: `${mote.size}px`,
          animationDelay: mote.delay,
          animationDuration: mote.duration,
        }"
      />
    </div>
  </div>
</template>
