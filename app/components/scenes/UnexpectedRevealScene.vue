<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import ConstellationReveal from '~/components/ui/ConstellationReveal.vue'
import GlassCard from '~/components/ui/GlassCard.vue'
import ManifestImage from '~/components/ui/ManifestImage.vue'
import { birthdayConfig } from '~/data/birthday'
import { surpriseReveal } from '~/data/surprise'

const { goToScene } = useJourney()
const { fadeTo } = useAudio()
const { prefersReducedMotion } = useReducedMotion()
const { isAvailable: hasSecretPhoto } = useAssetAvailability(
  surpriseReveal.secretPhotoAssetId
)

const phase = ref<'epilogue' | 'star-lit' | 'constellation' | 'spark-transition'>('epilogue')
const wasIntercepted = ref(false)

let epilogueTimer: ReturnType<typeof setTimeout> | null = null
let sparkTimer: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  const delay = prefersReducedMotion.value ? 1200 : 3500
  epilogueTimer = setTimeout(() => {
    if (phase.value === 'epilogue') {
      phase.value = 'star-lit'
    }
  }, delay)
})

function interceptReturnToStart() {
  if (epilogueTimer) {
    clearTimeout(epilogueTimer)
    epilogueTimer = null
  }
  wasIntercepted.value = true
  phase.value = 'star-lit'
}

function openConstellation() {
  phase.value = 'constellation'
}

function continueToBirthday() {
  fadeTo(birthdayConfig.audio.finaleVolume, 1800)

  if (prefersReducedMotion.value) {
    goToScene('birthday-finale')
    return
  }

  phase.value = 'spark-transition'
  sparkTimer = setTimeout(() => {
    goToScene('birthday-finale')
  }, 850)
}

onBeforeUnmount(() => {
  if (epilogueTimer) {
    clearTimeout(epilogueTimer)
    epilogueTimer = null
  }
  if (sparkTimer) {
    clearTimeout(sparkTimer)
    sparkTimer = null
  }
})
</script>

<template>
  <section
    aria-label="The Unexpected Chapter"
    class="relative flex min-h-[calc(100dvh-6rem)] flex-col items-center justify-center px-4 text-center"
  >
    <!-- Phases 1 & 2: Believable False Ending → Lone Pulsing Star -->
    <div
      v-if="phase === 'epilogue' || phase === 'star-lit'"
      class="mx-auto flex w-full max-w-lg flex-col items-center space-y-10"
    >
      <!-- Lone Star Ignites Gently Above End Card -->
      <div
        class="flex flex-col items-center gap-4 transition-all duration-1000 ease-[var(--ease-cinematic)]"
        :class="
          phase === 'star-lit'
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        "
      >
        <p
          v-if="wasIntercepted"
          class="font-editorial text-lg italic text-[var(--color-blush)]"
        >
          {{ surpriseReveal.interceptWhisper }}
        </p>

        <button
          type="button"
          :aria-label="surpriseReveal.starCue"
          class="group relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2"
          @click="openConstellation"
        >
          <!-- Concentric Halo -->
          <span
            aria-hidden="true"
            class="absolute inset-1 rounded-full bg-[var(--color-lavender)]/25 blur-md"
            :class="!prefersReducedMotion ? 'animate-orb-halo' : ''"
          />
          <span
            aria-hidden="true"
            class="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF0F8] shadow-[0_0_24px_rgba(185,174,255,0.95)] transition-transform duration-500 group-hover:scale-125"
            :class="!prefersReducedMotion ? 'animate-star-pulse' : ''"
          />
        </button>

        <div class="space-y-1.5">
          <p class="font-editorial text-xl italic text-[var(--color-midnight-ink)] sm:text-2xl">
            {{ surpriseReveal.starCue }}
          </p>
          <button
            type="button"
            class="micro-label cursor-pointer text-[var(--color-lavender)]/85 transition-opacity hover:opacity-75"
            @click="openConstellation"
          >
            Touch the star
          </button>
        </div>
      </div>

      <!-- Serene Epilogue End Card (Dims quietly when star ignites) -->
      <div
        class="flex flex-col items-center space-y-5 transition-opacity duration-1000"
        :class="phase === 'star-lit' ? 'opacity-30' : 'opacity-100'"
      >
        <h1 class="font-editorial text-2xl font-light tracking-wide text-[var(--color-midnight-ink)] sm:text-3xl">
          {{ surpriseReveal.epilogueTitle }}
        </h1>
        <span aria-hidden="true" class="block h-px w-16 bg-white/20" />
        <button
          type="button"
          class="cursor-pointer text-xs tracking-widest uppercase text-[var(--color-midnight-muted)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[var(--color-midnight-ink)]"
          @click="interceptReturnToStart"
        >
          {{ surpriseReveal.epilogueReturnLabel }}
        </button>
      </div>
    </div>

    <!-- Phases 3 & 4: 7-Star Constellation Bloom & Secret Keepsake -->
    <div
      v-else
      class="mx-auto flex w-full max-w-3xl flex-col items-center space-y-8"
    >
      <ConstellationReveal
        :active="true"
        :collapsing-to-spark="phase === 'spark-transition'"
      />

      <div
        class="w-full space-y-8 transition-all duration-700"
        :class="phase === 'spark-transition' ? 'scale-95 opacity-0' : 'opacity-100'"
      >
        <p class="font-editorial text-2xl font-light italic text-[var(--color-lavender)] sm:text-3xl">
          {{ surpriseReveal.transitionLine }}
        </p>

        <!-- With Owner-Provided Secret Photo -->
        <div
          v-if="hasSecretPhoto"
          class="mx-auto grid max-w-3xl grid-cols-1 items-center gap-8 text-left md:grid-cols-12"
        >
          <div class="md:col-span-6">
            <ManifestImage
              :asset-id="surpriseReveal.secretPhotoAssetId"
              :eager="true"
              rounded-class="rounded-xl shadow-[0_24px_60px_rgba(4,7,16,0.6)]"
            />
            <p
              v-if="surpriseReveal.secretPhotoCaption"
              class="font-editorial mt-3 text-center text-base italic text-[var(--color-midnight-muted)]"
            >
              {{ surpriseReveal.secretPhotoCaption }}
            </p>
          </div>

          <GlassCard variant="optical" class="md:col-span-6">
            <span class="micro-label text-[var(--color-lavender)]">
              Saved Just For You
            </span>
            <div class="mt-4 space-y-4">
              <p
                v-for="(line, idx) in surpriseReveal.privateMessage"
                :key="idx"
                class="text-sm leading-[1.85] text-[var(--color-midnight-ink)]/90 sm:text-base"
              >
                {{ line }}
              </p>
            </div>
          </GlassCard>
        </div>

        <!-- Designed Fallback Keepsake Card (No photo supplied yet) -->
        <GlassCard
          v-else
          variant="optical"
          class="mx-auto max-w-xl text-left"
        >
          <span class="micro-label text-[var(--color-lavender)]">
            Saved Just For You
          </span>
          <div class="mt-5 space-y-4">
            <p
              v-for="(line, idx) in surpriseReveal.privateMessage"
              :key="idx"
              class="font-editorial text-xl leading-relaxed text-[var(--color-midnight-ink)] sm:text-2xl"
            >
              {{ line }}
            </p>
          </div>
        </GlassCard>

        <div class="flex justify-center pt-2">
          <GlassCard
            as="button"
            variant="pill"
            :interactive="true"
            :padded="false"
            class="group px-6 py-3 text-xs tracking-wider text-[var(--color-midnight-ink)]"
            @click="continueToBirthday"
          >
            <span class="inline-flex items-center gap-2.5">
              <span>{{ surpriseReveal.continueLabel }}</span>
              <ArrowRight
                class="h-4 w-4 text-[var(--color-gold-candle)] transition-transform duration-400 group-hover:translate-x-1"
                :stroke-width="1.6"
              />
            </span>
          </GlassCard>
        </div>
      </div>
    </div>
  </section>
</template>
