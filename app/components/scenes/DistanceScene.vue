<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import GlassCard from '~/components/ui/GlassCard.vue'
import LightOrb from '~/components/ui/LightOrb.vue'
import { distanceStory } from '~/data/distance'
import type { DistanceVignette } from '~/types/content'

const { goToScene } = useJourney()
const { prefersReducedMotion } = useReducedMotion()

const closeness = ref(0)
const activeVignetteId = ref<string>(distanceStory.vignettes[0]?.id ?? '')
const draggingSide = ref<'left' | 'right' | null>(null)
const stageRef = ref<HTMLElement | null>(null)

const isConverged = computed(() => closeness.value >= 0.85)

const activeVignette = computed<DistanceVignette>(() => {
  return (
    distanceStory.vignettes.find((v) => v.id === activeVignetteId.value) ??
    distanceStory.vignettes[0]!
  )
})

// Percent positions along stage width (0 -> 14%/86%, 1 -> 43%/57%)
const leftPercent = computed(() => 14 + closeness.value * 29)
const rightPercent = computed(() => 86 - closeness.value * 29)

// SVG coordinate mapping inside 600x220 viewBox
const leftSvgX = computed(() => (leftPercent.value / 100) * 600)
const rightSvgX = computed(() => (rightPercent.value / 100) * 600)
const anchorSvgY = 126
const controlSvgY = computed(() => anchorSvgY - (56 - closeness.value * 34))

const arcPathD = computed(() => {
  return `M ${leftSvgX.value.toFixed(1)} ${anchorSvgY} Q 300 ${controlSvgY.value.toFixed(1)} ${rightSvgX.value.toFixed(1)} ${anchorSvgY}`
})

// Position waypoint star buttons directly along the quadratic Bezier curve
function waypointStyle(t: number) {
  const oneMinusT = 1 - t
  const x =
    oneMinusT * oneMinusT * leftSvgX.value +
    2 * oneMinusT * t * 300 +
    t * t * rightSvgX.value
  const y =
    oneMinusT * oneMinusT * anchorSvgY +
    2 * oneMinusT * t * controlSvgY.value +
    t * t * anchorSvgY

  return {
    left: `${(x / 600) * 100}%`,
    top: `${(y / 220) * 100}%`,
  }
}

function startDrag(side: 'left' | 'right', event: PointerEvent) {
  draggingSide.value = side
  const el = event.currentTarget as HTMLElement | null
  el?.setPointerCapture?.(event.pointerId)
}

function handleDragMove(event: PointerEvent) {
  if (!draggingSide.value || !stageRef.value) return
  const rect = stageRef.value.getBoundingClientRect()
  if (rect.width <= 0) return

  const relX = (event.clientX - rect.left) / rect.width
  const clampedRelX = Math.min(0.86, Math.max(0.14, relX))

  const nextCloseness =
    draggingSide.value === 'left'
      ? (clampedRelX - 0.14) / 0.29
      : (0.86 - clampedRelX) / 0.29

  closeness.value = Math.min(1, Math.max(0, nextCloseness))
}

function stopDrag() {
  if (!draggingSide.value) return
  if (closeness.value > 0.78) {
    closeness.value = 1
  }
  draggingSide.value = null
}

function cycleCloseness() {
  if (closeness.value >= 0.85) {
    closeness.value = 0
  } else if (closeness.value < 0.3) {
    closeness.value = 0.35
  } else if (closeness.value < 0.65) {
    closeness.value = 0.7
  } else {
    closeness.value = 1
  }
}

const tapActionLabel = computed(() => {
  if (isConverged.value) return 'Let the distance breathe'
  if (closeness.value === 0) return distanceStory.tapHintMobile
  return 'Bring our lights a little closer'
})
</script>

<template>
  <section
    aria-label="Across The Distance"
    class="mx-auto flex w-full max-w-4xl flex-col items-center py-4 sm:py-8"
  >
    <!-- Header -->
    <header class="max-w-2xl space-y-4 text-center">
      <p class="micro-label text-[var(--color-lavender)]">
        05 · Across The Distance
      </p>
      <h1 class="font-editorial text-3xl font-light leading-snug text-[var(--color-midnight-ink)] sm:text-5xl">
        {{ distanceStory.headline }}
      </h1>
      <p class="mx-auto max-w-lg text-sm leading-relaxed text-[var(--color-midnight-muted)] sm:text-base">
        {{ distanceStory.subheadline }}
      </p>
    </header>

    <!-- Living Star-Arc Geodesic Stage -->
    <div
      ref="stageRef"
      class="relative mt-8 h-[250px] w-full max-w-3xl select-none touch-none sm:mt-10 sm:h-[300px]"
      @pointermove="handleDragMove"
      @pointerup="stopDrag"
      @pointercancel="stopDrag"
    >
      <!-- Abstract distant night horizon luminescence -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-6 bottom-4 h-24 rounded-full blur-2xl transition-opacity duration-700"
        :style="{
          opacity: 0.25 + closeness * 0.45,
          background:
            'radial-gradient(ellipse at 50% 85%, rgba(185, 174, 255, 0.28) 0%, rgba(233, 202, 213, 0.14) 55%, transparent 80%)',
        }"
      />

      <!-- Connecting Geodesic SVG Arc & Traveling Light Motes -->
      <svg
        viewBox="0 0 600 220"
        preserveAspectRatio="none"
        class="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="distance-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#B9AEFF" />
            <stop offset="50%" stop-color="#F6D29B" />
            <stop offset="100%" stop-color="#E9CAD5" />
          </linearGradient>
        </defs>

        <!-- Soft outer glow path -->
        <path
          :d="arcPathD"
          fill="none"
          stroke="url(#distance-arc-grad)"
          :stroke-width="2 + closeness * 3"
          :stroke-opacity="0.16 + closeness * 0.35"
          stroke-linecap="round"
        />

        <!-- Crisp inner luminous filament -->
        <path
          id="distance-arc-filament"
          :d="arcPathD"
          fill="none"
          stroke="url(#distance-arc-grad)"
          :stroke-width="1 + closeness * 1.2"
          :stroke-opacity="0.45 + closeness * 0.5"
          stroke-dasharray="4 5"
          stroke-linecap="round"
        />

        <!-- Traveling light motes along filament -->
        <template v-if="!prefersReducedMotion">
          <circle r="2.6" fill="#EEF0F8" opacity="0.85">
            <animateMotion
              :dur="`${5.5 - closeness * 2.8}s`"
              repeatCount="indefinite"
              :path="arcPathD"
            />
          </circle>
          <circle r="2" fill="#B9AEFF" opacity="0.75">
            <animateMotion
              :dur="`${6.8 - closeness * 3.1}s`"
              begin="-2.2s"
              repeatCount="indefinite"
              :path="arcPathD"
            />
          </circle>
        </template>
      </svg>

      <!-- Waypoint Stars Seated Directly Along the Arc -->
      <button
        v-for="vignette in distanceStory.vignettes"
        :key="vignette.id"
        type="button"
        :aria-pressed="activeVignetteId === vignette.id"
        :aria-label="`Read memory along the line: ${vignette.label}`"
        class="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1.5 p-2"
        :style="waypointStyle(vignette.arcPosition)"
        @click="activeVignetteId = vignette.id"
      >
        <span
          class="rounded-full transition-all duration-400"
          :class="
            activeVignetteId === vignette.id
              ? 'h-3.5 w-3.5 bg-[var(--color-gold-candle)] shadow-[0_0_16px_rgba(246,210,155,0.95)] ring-4 ring-[var(--color-gold-candle)]/20'
              : 'h-2.5 w-2.5 bg-[#EEF0F8]/75 shadow-[0_0_10px_rgba(185,174,255,0.75)] group-hover:scale-125 group-hover:bg-[var(--color-lavender)]'
          "
        />
        <span
          class="hidden text-[10px] tracking-[0.14em] uppercase transition-opacity sm:block"
          :class="
            activeVignetteId === vignette.id
              ? 'text-[var(--color-gold-candle)] opacity-100'
              : 'text-[var(--color-midnight-muted)] opacity-60 group-hover:opacity-100'
          "
        >
          {{ vignette.label }}
        </span>
      </button>

      <!-- Left Luminous Orb (Draggable on desktop) -->
      <div
        role="slider"
        tabindex="0"
        :aria-label="`${distanceStory.leftOrbLabel} orb — move closer`"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="Math.round(closeness * 100)"
        class="absolute top-[57%] z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-grab flex-col items-center gap-2.5 active:cursor-grabbing"
        :style="{ left: `${leftPercent}%` }"
        @pointerdown="startDrag('left', $event)"
        @keydown.right.prevent="closeness = Math.min(1, closeness + 0.25)"
        @keydown.left.prevent="closeness = Math.max(0, closeness - 0.25)"
      >
        <LightOrb size="sm" tone="lavender" :interactive="false" :pulsing="true" />
        <span class="micro-label text-[10px] text-[var(--color-lavender)]">
          {{ distanceStory.leftOrbLabel }}
        </span>
      </div>

      <!-- Right Luminous Orb (Draggable on desktop) -->
      <div
        role="slider"
        tabindex="0"
        :aria-label="`${distanceStory.rightOrbLabel} orb — move closer`"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuenow="Math.round(closeness * 100)"
        class="absolute top-[57%] z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-grab flex-col items-center gap-2.5 active:cursor-grabbing"
        :style="{ left: `${rightPercent}%` }"
        @pointerdown="startDrag('right', $event)"
        @keydown.left.prevent="closeness = Math.min(1, closeness + 0.25)"
        @keydown.right.prevent="closeness = Math.max(0, closeness - 0.25)"
      >
        <LightOrb size="sm" tone="blush" :interactive="false" :pulsing="true" />
        <span class="micro-label text-[10px] text-[var(--color-blush)]">
          {{ distanceStory.rightOrbLabel }}
        </span>
      </div>
    </div>

    <!-- Accessible Tap-to-Converge Control + Hints -->
    <div class="mt-2 flex flex-col items-center gap-2.5 text-center">
      <GlassCard
        as="button"
        variant="pill"
        :interactive="true"
        :padded="false"
        class="px-5 py-2 text-xs tracking-wider text-[var(--color-midnight-ink)]"
        @click="cycleCloseness"
      >
        {{ tapActionLabel }}
      </GlassCard>

      <p class="hidden text-xs text-[var(--color-midnight-muted)]/75 sm:block">
        {{ distanceStory.dragHintDesktop }}
      </p>
    </div>

    <!-- Mobile Quick Star Selector -->
    <div class="mt-5 flex flex-wrap justify-center gap-2 sm:hidden">
      <button
        v-for="vignette in distanceStory.vignettes"
        :key="`mob-${vignette.id}`"
        type="button"
        class="cursor-pointer rounded-full px-3 py-1 text-[11px] tracking-wider transition-colors"
        :class="
          activeVignetteId === vignette.id
            ? 'bg-[var(--color-gold-candle)]/20 text-[var(--color-gold-candle)] border border-[var(--color-gold-candle)]/40'
            : 'border border-white/15 text-[var(--color-midnight-muted)]'
        "
        @click="activeVignetteId = vignette.id"
      >
        {{ vignette.label }}
      </button>
    </div>

    <!-- Active Vignette Story (Unboxed Open Midnight Typography) -->
    <div class="mt-8 w-full max-w-xl border-t border-white/10 pt-7 text-center">
      <span class="micro-label text-[var(--color-lavender)]">
        {{ activeVignette.label }}
      </span>
      <h2 class="font-editorial mt-2 text-2xl font-light text-[var(--color-midnight-ink)] sm:text-3xl">
        {{ activeVignette.title }}
      </h2>
      <p class="mt-3 text-sm leading-[1.85] text-[var(--color-midnight-muted)] sm:text-base">
        {{ activeVignette.story }}
      </p>
    </div>

    <!-- Convergence Optical Glass Message -->
    <Transition
      enter-active-class="transition-all duration-700 ease-[var(--ease-cinematic)]"
      enter-from-class="opacity-0 translate-y-3 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <GlassCard
        v-if="isConverged"
        variant="optical"
        class="mt-8 w-full max-w-xl text-center"
      >
        <p class="font-editorial text-2xl italic leading-snug text-[var(--color-midnight-ink)] sm:text-3xl">
          “{{ distanceStory.convergenceMessage }}”
        </p>
        <p class="mt-3 text-xs leading-relaxed text-[var(--color-midnight-muted)] sm:text-sm">
          {{ distanceStory.convergenceSubtext }}
        </p>
      </GlassCard>
    </Transition>

    <!-- Continuation -->
    <div class="mt-12 flex justify-center">
      <button
        type="button"
        class="group inline-flex cursor-pointer items-center gap-3 border-b border-white/25 pb-1.5 text-sm tracking-wide text-[var(--color-midnight-ink)] transition-colors hover:border-[var(--color-lavender)]"
        @click="goToScene('future')"
      >
        <span>Chapters we haven't written</span>
        <ArrowRight
          class="h-4 w-4 text-[var(--color-lavender)] transition-transform duration-400 group-hover:translate-x-1"
          :stroke-width="1.6"
        />
      </button>
    </div>
  </section>
</template>
