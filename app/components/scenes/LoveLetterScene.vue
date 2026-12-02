<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { birthdayConfig } from '~/data/birthday'
import { birthdayLetter } from '~/data/letter'

const { goToScene, unlockSecret } = useJourney()
const { fadeTo } = useAudio()
const { prefersReducedMotion } = useReducedMotion()

const envelopeState = ref<'closed' | 'opening' | 'open'>('closed')
let openTimer: ReturnType<typeof setTimeout> | null = null

const isLetterOpen = computed(() => envelopeState.value === 'open')

function openEnvelope() {
  if (envelopeState.value !== 'closed') return
  if (prefersReducedMotion.value) {
    envelopeState.value = 'open'
    return
  }

  envelopeState.value = 'opening'
  openTimer = setTimeout(() => {
    envelopeState.value = 'open'
  }, 420)
}

function closeLetterAndContinue() {
  fadeTo(birthdayConfig.audio.quietVolume, 2000)
  unlockSecret()
  goToScene('unexpected-reveal')
}

onBeforeUnmount(() => {
  if (openTimer) {
    clearTimeout(openTimer)
    openTimer = null
  }
})
</script>

<template>
  <section
    aria-label="One Last Thing"
    class="mx-auto w-full max-w-3xl py-4 sm:py-10"
  >
    <!-- Closed / Opening Envelope State -->
    <div
      v-if="!isLetterOpen"
      class="flex min-h-[calc(100dvh-10rem)] flex-col items-center justify-center text-center"
    >
      <p class="micro-label text-[var(--color-warm-brown)]">
        07 · One Last Thing
      </p>

      <h1 class="font-editorial mt-4 max-w-lg text-2xl font-light italic leading-snug text-[var(--color-espresso)] sm:text-4xl">
        “{{ birthdayLetter.envelopePrompt }}”
      </h1>

      <!-- Interactive Ivory Stationery Envelope (CSS + SVG) -->
      <button
        type="button"
        :aria-label="birthdayLetter.envelopeActionLabel"
        class="group relative mt-10 aspect-[4/3] w-full max-w-[340px] cursor-pointer rounded-md border border-[var(--color-warm-brown)]/20 bg-[var(--color-paper)] shadow-[0_24px_60px_rgba(45,36,33,0.14)] transition-transform duration-500 ease-[var(--ease-cinematic)] hover:-translate-y-1 focus-visible:outline-2"
        @click="openEnvelope"
      >
        <!-- Crisp inner diagonal fold SVG lines -->
        <svg
          viewBox="0 0 340 255"
          class="pointer-events-none absolute inset-0 h-full w-full rounded-md"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 255 L170 128 L340 255"
            stroke="rgba(117,100,94,0.18)"
            stroke-width="1.2"
          />
          <path
            d="M0 0 L135 122 M340 0 L205 122"
            stroke="rgba(117,100,94,0.15)"
            stroke-width="1.1"
          />
        </svg>

        <!-- Animated Top Flap -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-x-0 top-0 h-[54%] origin-top transition-transform duration-500 ease-[var(--ease-cinematic)]"
          :class="envelopeState === 'opening' ? '-translate-y-1 scale-y-0 opacity-0' : 'scale-y-100'"
        >
          <svg viewBox="0 0 340 138" class="h-full w-full" preserveAspectRatio="none">
            <path
              d="M0 0 L340 0 L170 132 Z"
              fill="#F5EFE4"
              stroke="rgba(117,100,94,0.22)"
              stroke-width="1.2"
            />
          </svg>
        </div>

        <!-- Muted Lavender Wax Seal -->
        <span
          aria-hidden="true"
          class="absolute top-[51%] left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-gradient-to-br from-[#C8BFFF] to-[#9E91E6] shadow-[0_6px_18px_rgba(117,100,94,0.24)] transition-all duration-500 group-hover:scale-105"
          :class="envelopeState === 'opening' ? 'scale-110 opacity-0' : 'opacity-100'"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4 text-white/90" fill="currentColor">
            <path d="M12 2.5 L14.1 9.4 L21 11.5 L14.1 13.6 L12 20.5 L9.9 13.6 L3 11.5 L9.9 9.4 Z" />
          </svg>
        </span>
      </button>

      <button
        type="button"
        class="mt-8 cursor-pointer rounded-full border border-[var(--color-warm-brown)]/25 bg-[var(--color-paper)]/80 px-6 py-2.5 text-xs tracking-wider text-[var(--color-espresso)] transition-all hover:bg-[var(--color-paper)]"
        @click="openEnvelope"
      >
        {{ birthdayLetter.envelopeActionLabel }}
      </button>
    </div>

    <!-- Open Pure Linen Stationery Letter -->
    <article
      v-else
      class="mx-auto max-w-[650px] rounded-sm border border-[var(--color-warm-brown)]/15 bg-[var(--color-paper)] px-6 py-10 text-[var(--color-espresso)] shadow-[0_24px_70px_rgba(45,36,33,0.1)] sm:px-14 sm:py-16"
    >
      <header class="space-y-4 border-b border-[var(--color-warm-brown)]/15 pb-8">
        <p class="micro-label text-[var(--color-warm-brown)]">
          {{ birthdayLetter.dateLine }}
        </p>
        <h1 class="font-editorial text-3xl font-normal text-[var(--color-espresso)] sm:text-4xl">
          {{ birthdayLetter.salutation }}
        </h1>
      </header>

      <!-- Six Structured Letter Sections (Calm Paragraph Reveals) -->
      <div class="mt-8 space-y-6">
        <div
          v-for="(section, sIdx) in birthdayLetter.sections"
          :key="section.id"
          class="space-y-4"
        >
          <p
            v-for="(paragraph, pIdx) in section.paragraphs"
            :key="`${section.id}-${pIdx}`"
            class="text-sm leading-[1.9] text-[var(--color-espresso)]/90 sm:text-base"
            :class="!prefersReducedMotion ? 'animate-fade-rise' : ''"
            :style="
              !prefersReducedMotion
                ? { animationDelay: `${(sIdx + pIdx) * 110}ms` }
                : undefined
            "
          >
            {{ paragraph }}
          </p>
        </div>
      </div>

      <!-- Signature & Optional Postscript -->
      <footer class="mt-10 space-y-4">
        <p class="font-editorial whitespace-pre-line text-xl italic leading-relaxed text-[var(--color-espresso)]">
          {{ birthdayLetter.signature }}
        </p>

        <p
          v-if="birthdayLetter.postscript"
          class="font-handwritten text-xl text-[var(--color-warm-brown)]"
        >
          P.S. {{ birthdayLetter.postscript }}
        </p>

        <!-- Completion Beat -->
        <div class="mt-12 flex flex-col items-center gap-4 border-t border-[var(--color-warm-brown)]/15 pt-8 text-center">
          <p class="font-editorial text-xl italic text-[var(--color-warm-brown)]">
            {{ birthdayLetter.completionLine }}
          </p>
          <button
            type="button"
            class="cursor-pointer rounded-full border border-[var(--color-warm-brown)]/30 bg-[var(--color-cream)]/60 px-6 py-2.5 text-xs tracking-wider text-[var(--color-espresso)] transition-all hover:bg-[var(--color-espresso)] hover:text-[var(--color-paper)]"
            @click="closeLetterAndContinue"
          >
            {{ birthdayLetter.closeActionLabel }}
          </button>
        </div>
      </footer>
    </article>
  </section>
</template>
