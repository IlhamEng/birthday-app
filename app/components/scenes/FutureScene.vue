<script setup lang="ts">
import { ArrowRight, ChevronDown } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'
import GlassCard from '~/components/ui/GlassCard.vue'
import { futureWishes } from '~/data/future'
import type { FutureWish } from '~/types/content'

const { goToScene, setDuskWarmth, duskWarmth } = useJourney()

const activeWishId = ref<string | null>(futureWishes[0]?.id ?? null)
const exploredIds = ref<string[]>(futureWishes[0] ? [futureWishes[0].id] : [])

onMounted(() => {
  setDuskWarmth(0.2)
})

function selectWish(wish: FutureWish) {
  if (activeWishId.value === wish.id) {
    activeWishId.value = null
    return
  }

  activeWishId.value = wish.id
  if (!exploredIds.value.includes(wish.id)) {
    exploredIds.value = [...exploredIds.value, wish.id]
  }
  setDuskWarmth(wish.skyWarmthStep)
}

const warmthLabel = computed(() => {
  if (duskWarmth.value >= 0.9) return 'The horizon is warm'
  if (exploredIds.value.length > 1) return 'The dusk sky warms as each chapter opens'
  return 'Tap any window to open a quiet wish'
})
</script>

<template>
  <section
    aria-label="Chapters We Haven't Written"
    class="mx-auto w-full max-w-4xl py-6 sm:py-12"
  >
    <!-- Header -->
    <header class="max-w-2xl space-y-3">
      <p class="micro-label text-[var(--color-gold-candle)]">
        06 · Chapters We Haven't Written
      </p>
      <h1 class="font-editorial text-4xl font-light tracking-tight text-[var(--color-midnight-ink)] sm:text-5xl">
        Little windows into what comes next
      </h1>
      <p class="text-sm leading-relaxed text-[var(--color-midnight-ink)]/75 sm:text-base">
        Nothing grand or rehearsed—just ordinary moments I hope we get to share.
      </p>
    </header>

    <!-- Staggered Arched Dusk Window Panes -->
    <div class="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-8">
      <div
        v-for="(wish, idx) in futureWishes"
        :key="wish.id"
        :class="idx % 2 === 1 ? 'md:mt-10' : ''"
      >
        <GlassCard
          as="button"
          variant="optical"
          :interactive="true"
          :aria-expanded="activeWishId === wish.id"
          class="w-full rounded-t-[2rem] rounded-b-2xl text-left transition-all duration-500"
          :class="
            activeWishId === wish.id
              ? 'border-[var(--color-gold-candle)]/45 shadow-[0_22px_54px_rgba(246,210,155,0.14)]'
              : 'hover:border-white/30'
          "
          @click="selectWish(wish)"
        >
          <div class="flex items-start justify-between gap-4">
            <span class="micro-label text-[var(--color-gold-candle)]">
              {{ wish.category }}
            </span>
            <ChevronDown
              class="h-4 w-4 shrink-0 text-[var(--color-midnight-ink)]/65 transition-transform duration-400"
              :class="activeWishId === wish.id ? 'rotate-180 text-[var(--color-gold-candle)]' : ''"
              :stroke-width="1.6"
            />
          </div>

          <h2 class="font-editorial mt-3 text-2xl font-light leading-snug text-[var(--color-midnight-ink)] sm:text-3xl">
            {{ wish.title }}
          </h2>

          <p class="mt-2 text-xs tracking-wide text-[var(--color-blush)]/90">
            {{ wish.teaser }}
          </p>

          <div
            v-if="activeWishId === wish.id"
            class="mt-5 border-t border-white/12 pt-4"
          >
            <p class="text-sm leading-[1.85] text-[var(--color-midnight-ink)]/88 sm:text-base">
              {{ wish.explanation }}
            </p>
          </div>
        </GlassCard>
      </div>
    </div>

    <!-- Dusk Footer & Continuation -->
    <div class="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
      <p class="font-editorial text-lg italic text-[var(--color-midnight-ink)]/80">
        {{ warmthLabel }}
      </p>

      <button
        type="button"
        class="group inline-flex cursor-pointer items-center gap-3 self-end rounded-full bg-[var(--color-paper)] px-6 py-2.5 text-xs font-medium tracking-wider text-[var(--color-espresso)] shadow-md transition-all hover:opacity-90 sm:self-auto"
        @click="goToScene('letter')"
      >
        <span>One last thing</span>
        <ArrowRight
          class="h-4 w-4 transition-transform duration-400 group-hover:translate-x-1"
          :stroke-width="1.6"
        />
      </button>
    </div>
  </section>
</template>
