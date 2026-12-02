<script setup lang="ts">
import { RotateCcw } from 'lucide-vue-next'
import { ref } from 'vue'
import BirthdayCandle from '~/components/ui/BirthdayCandle.vue'
import GlassCard from '~/components/ui/GlassCard.vue'
import { birthdayConfig } from '~/data/birthday'

const { replay } = useJourney()
const { fadeTo, isPlaying } = useAudio()

const isLit = ref(true)

function handleExtinguish() {
  if (!isLit.value) return
  isLit.value = false
}

function handleReplay() {
  if (isPlaying.value) {
    fadeTo(birthdayConfig.audio.defaultVolume, 1200)
  }
  replay()
}
</script>

<template>
  <section
    aria-label="A Universe Made For Your Birthday"
    class="mx-auto flex min-h-[calc(100dvh-7rem)] w-full max-w-2xl flex-col items-center justify-center px-4 text-center"
  >
    <!-- Pre-Extinguish Prompt -->
    <Transition
      mode="out-in"
      enter-active-class="transition-all duration-700 ease-[var(--ease-cinematic)]"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-opacity duration-400"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <p
        v-if="isLit"
        key="wish-prompt"
        class="font-editorial max-w-lg text-2xl font-light italic leading-snug text-[var(--color-midnight-ink)] sm:text-4xl"
      >
        {{ birthdayConfig.finale.wishPrompt }}
      </p>

      <span
        v-else
        key="birthday-date"
        class="micro-label text-[var(--color-gold-candle)]"
      >
        {{ birthdayConfig.birthdayDate }}
      </span>
    </Transition>

    <!-- Single Candle Birthday Cake -->
    <div class="my-4 sm:my-6">
      <BirthdayCandle :lit="isLit" @extinguish="handleExtinguish" />
    </div>

    <!-- Bottom State: Candle Cue → Birthday Celebration -->
    <Transition
      mode="out-in"
      enter-active-class="transition-all duration-900 ease-[var(--ease-cinematic)]"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isLit" key="candle-cue">
        <button
          type="button"
          class="micro-label cursor-pointer text-[var(--color-gold-candle)]/90 transition-opacity hover:opacity-75"
          @click="handleExtinguish"
        >
          {{ birthdayConfig.finale.candleHint }}
        </button>
      </div>

      <div
        v-else
        key="birthday-greeting"
        class="flex max-w-xl flex-col items-center space-y-5"
      >
        <h1 class="font-editorial text-4xl font-light tracking-tight text-[var(--color-midnight-ink)] sm:text-6xl">
          {{ birthdayConfig.finale.greetingPrefix }}
          <span class="text-[var(--color-gold-candle)]">{{ birthdayConfig.recipientName }}</span>.
        </h1>

        <p class="max-w-md text-sm leading-relaxed text-[var(--color-midnight-ink)]/90 sm:text-base">
          {{ birthdayConfig.finale.supportingMessage }}
        </p>

        <p
          v-if="birthdayConfig.finale.finalPersonalMessage"
          class="font-handwritten max-w-md text-2xl text-[var(--color-blush)]"
        >
          {{ birthdayConfig.finale.finalPersonalMessage }}
        </p>

        <div class="pt-4">
          <GlassCard
            as="button"
            variant="pill"
            :interactive="true"
            :padded="false"
            class="group px-6 py-3 text-xs tracking-wider text-[var(--color-midnight-ink)]"
            @click="handleReplay"
          >
            <span class="inline-flex items-center gap-2.5">
              <RotateCcw
                class="h-3.5 w-3.5 text-[var(--color-lavender)] transition-transform duration-500 group-hover:-rotate-45"
                :stroke-width="1.6"
              />
              <span>{{ birthdayConfig.finale.replayLabel }}</span>
            </span>
          </GlassCard>
        </div>
      </div>
    </Transition>
  </section>
</template>
