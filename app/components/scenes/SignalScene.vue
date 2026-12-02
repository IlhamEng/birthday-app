<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { computed, onBeforeUnmount, ref } from 'vue'
import GlassCard from '~/components/ui/GlassCard.vue'
import LightOrb from '~/components/ui/LightOrb.vue'
import { birthdayConfig } from '~/data/birthday'

const { goToScene } = useJourney()
const { startSoftly } = useAudio()
const { prefersReducedMotion } = useReducedMotion()

const stage = ref<'idle' | 'illuminated' | 'expanding'>('idle')
let expandTimer: ReturnType<typeof setTimeout> | null = null

const isIlluminated = computed(() => stage.value !== 'idle')
const isExpanding = computed(() => stage.value === 'expanding')

const burstParticles = [
  { id: 1, x: '-78px', y: '-54px', delay: '0ms', size: 4 },
  { id: 2, x: '84px', y: '-48px', delay: '45ms', size: 3 },
  { id: 3, x: '-96px', y: '20px', delay: '90ms', size: 3.5 },
  { id: 4, x: '98px', y: '28px', delay: '30ms', size: 4 },
  { id: 5, x: '-52px', y: '82px', delay: '70ms', size: 3 },
  { id: 6, x: '56px', y: '78px', delay: '110ms', size: 3.5 },
  { id: 7, x: '0px', y: '-96px', delay: '20ms', size: 3 },
  { id: 8, x: '-14px', y: '98px', delay: '85ms', size: 2.5 },
]

function handleOrbTap() {
  if (stage.value === 'idle') {
    stage.value = 'illuminated'
    void startSoftly()
  }
}

function handleEnterUniverse() {
  if (prefersReducedMotion.value) {
    goToScene('her-universe')
    return
  }

  stage.value = 'expanding'
  expandTimer = setTimeout(() => {
    goToScene('her-universe')
  }, 620)
}

onBeforeUnmount(() => {
  if (expandTimer) {
    clearTimeout(expandTimer)
    expandTimer = null
  }
})
</script>

<template>
  <section
    aria-label="A Signal From Somewhere"
    class="relative flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center px-4 text-center"
  >
    <p class="micro-label mb-10 text-[var(--color-lavender)] opacity-55">
      01 · A Signal From Somewhere
    </p>

    <!-- Centered Refractive Orb + Illumination Field -->
    <div class="relative flex items-center justify-center">
      <!-- Expanding warm ambient glow on tap -->
      <span
        aria-hidden="true"
        class="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl transition-all duration-1000 ease-[var(--ease-cinematic)]"
        :class="isIlluminated ? 'scale-125 opacity-100' : 'scale-75 opacity-0'"
        style="
          background: radial-gradient(
            circle,
            rgba(185, 174, 255, 0.34) 0%,
            rgba(233, 202, 213, 0.14) 48%,
            transparent 74%
          );
        "
      />

      <!-- Subtle radial particles emitted on illumination -->
      <div
        v-if="isIlluminated && !prefersReducedMotion"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span
          v-for="p in burstParticles"
          :key="p.id"
          class="absolute rounded-full bg-[var(--color-lavender)] shadow-[0_0_10px_rgba(185,174,255,0.9)] transition-all duration-1000 ease-[var(--ease-cinematic)]"
          :style="{
            width: `${p.size}px`,
            height: `${p.size}px`,
            transform: `translate3d(${p.x}, ${p.y}, 0)`,
            transitionDelay: p.delay,
            opacity: 0.75,
          }"
        />
      </div>

      <div
        class="relative z-10 transition-transform duration-1000 ease-[var(--ease-cinematic)]"
        :class="isIlluminated ? '-translate-y-2 scale-95' : 'translate-y-0 scale-100'"
      >
        <LightOrb
          size="lg"
          tone="lavender"
          :interactive="true"
          :pulsing="true"
          aria-label="Touch the luminous orb"
          @activate="handleOrbTap"
        />
      </div>
    </div>

    <!-- Copy & Reveal State -->
    <div class="mt-10 flex max-w-xl flex-col items-center">
      <h1 class="font-editorial text-2xl font-light italic leading-snug text-[var(--color-midnight-ink)] sm:text-4xl">
        {{ birthdayConfig.signal.initialCopy }}
      </h1>

      <Transition
        mode="out-in"
        enter-active-class="transition-all duration-700 ease-[var(--ease-cinematic)]"
        enter-from-class="opacity-0 translate-y-3"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-opacity duration-300"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div v-if="!isIlluminated" key="hint" class="mt-5">
          <button
            type="button"
            class="micro-label cursor-pointer text-[var(--color-midnight-muted)] transition-colors hover:text-[var(--color-lavender)]"
            @click="handleOrbTap"
          >
            {{ birthdayConfig.signal.orbHint }}
          </button>
        </div>

        <div v-else key="message" class="mt-6 flex flex-col items-center gap-7">
          <p class="max-w-md text-sm leading-relaxed text-[var(--color-midnight-muted)] sm:text-base">
            {{ birthdayConfig.signal.revealMessage }}
          </p>

          <GlassCard
            as="button"
            variant="pill"
            :interactive="true"
            :padded="false"
            class="group px-6 py-3 text-sm tracking-wide text-[var(--color-midnight-ink)] hover:border-[var(--color-lavender)]/45"
            @click="handleEnterUniverse"
          >
            <span class="inline-flex items-center gap-2.5">
              <span>{{ birthdayConfig.signal.ctaLabel }}</span>
              <ArrowRight
                class="h-4 w-4 text-[var(--color-lavender)] transition-transform duration-500 group-hover:translate-x-1"
                :stroke-width="1.6"
              />
            </span>
          </GlassCard>
        </div>
      </Transition>
    </div>

    <!-- Iris Aperture Bloom Overlay (Orb -> Warm Memory transition) -->
    <div
      v-if="isExpanding"
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      <span
        class="h-32 w-32 rounded-full transition-transform duration-[620ms] ease-[var(--ease-cinematic)]"
        style="
          transform: scale(26);
          background: radial-gradient(
            circle,
            rgba(250, 246, 239, 0.96) 0%,
            rgba(242, 234, 223, 0.92) 55%,
            rgba(185, 174, 255, 0.28) 100%
          );
        "
      />
    </div>
  </section>
</template>
