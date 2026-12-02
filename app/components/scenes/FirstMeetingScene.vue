<script setup lang="ts">
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import ManifestImage from '~/components/ui/ManifestImage.vue'
import { meetingFrames } from '~/data/meeting'
import type { StoryFrame } from '~/types/content'

const { goToScene } = useJourney()
const { prefersReducedMotion } = useReducedMotion()

const activeIndex = ref(0)
const lightLeakPulse = ref(false)

let touchStartX = 0
let touchStartY = 0
let leakTimer: ReturnType<typeof setTimeout> | null = null

const activeFrame = computed<StoryFrame>(() => {
  return meetingFrames[activeIndex.value] ?? meetingFrames[0]!
})

const isFirstFrame = computed(() => activeIndex.value === 0)
const isLastFrame = computed(() => activeIndex.value === meetingFrames.length - 1)

function triggerLightLeak() {
  if (prefersReducedMotion.value) return
  lightLeakPulse.value = false
  if (leakTimer) clearTimeout(leakTimer)
  requestAnimationFrame(() => {
    lightLeakPulse.value = true
    leakTimer = setTimeout(() => {
      lightLeakPulse.value = false
    }, 460)
  })
}

function selectFrame(index: number) {
  if (index < 0 || index >= meetingFrames.length || index === activeIndex.value) return
  activeIndex.value = index
  triggerLightLeak()
}

function prevFrame() {
  if (!isFirstFrame.value) {
    selectFrame(activeIndex.value - 1)
  }
}

function nextFrameOrScene() {
  if (!isLastFrame.value) {
    selectFrame(activeIndex.value + 1)
  } else {
    goToScene('memory-gallery')
  }
}

function handleTouchStart(event: TouchEvent) {
  const touch = event.touches[0]
  if (!touch) return
  touchStartX = touch.clientX
  touchStartY = touch.clientY
}

function handleTouchEnd(event: TouchEvent) {
  const touch = event.changedTouches[0]
  if (!touch) return
  const dx = touch.clientX - touchStartX
  const dy = touch.clientY - touchStartY
  if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    if (dx < 0 && !isLastFrame.value) {
      selectFrame(activeIndex.value + 1)
    } else if (dx > 0 && !isFirstFrame.value) {
      selectFrame(activeIndex.value - 1)
    }
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.metaKey || event.ctrlKey || event.altKey) return
  const tag = (event.target as HTMLElement | null)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA') return

  if (event.key === 'ArrowRight' && !isLastFrame.value) {
    selectFrame(activeIndex.value + 1)
  } else if (event.key === 'ArrowLeft' && !isFirstFrame.value) {
    selectFrame(activeIndex.value - 1)
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
  if (leakTimer) {
    clearTimeout(leakTimer)
    leakTimer = null
  }
})
</script>

<template>
  <section
    aria-label="The Day Our Paths Crossed"
    class="mx-auto w-full max-w-4xl py-6 sm:py-10"
  >
    <!-- Header + Analog Frame Counter -->
    <header class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="micro-label text-[var(--color-warm-brown)]">
          03 · The Day Our Paths Crossed
        </p>
        <h1 class="font-editorial mt-2 text-3xl font-light tracking-tight text-[var(--color-espresso)] sm:text-5xl">
          Memory Film Reel
        </h1>
      </div>

      <p class="micro-label text-[var(--color-warm-brown)] tabular-nums">
        35MM · FRAME {{ activeFrame.frameCode }} / 05A
      </p>
    </header>

    <!-- 35mm Optical Projection Gate -->
    <div
      class="mt-8 rounded-xl bg-[#181413] p-3 shadow-[0_26px_64px_rgba(45,36,33,0.16)] sm:p-5"
      @touchstart.passive="handleTouchStart"
      @touchend.passive="handleTouchEnd"
    >
      <!-- Top & bottom subtle sprocket film details -->
      <div
        aria-hidden="true"
        class="mb-2.5 flex items-center justify-between px-2 opacity-30"
      >
        <span
          v-for="n in 10"
          :key="`top-${n}`"
          class="h-1.5 w-3 rounded-[2px] bg-[#F2EADF]/70"
        />
      </div>

      <div class="relative overflow-hidden rounded-md bg-[#FAF6EF]">
        <!-- Subtle hairline corner registration marks -->
        <span
          aria-hidden="true"
          class="pointer-events-none absolute top-3 left-3 z-20 h-3 w-3 border-t border-l border-[var(--color-warm-brown)]/35"
        />
        <span
          aria-hidden="true"
          class="pointer-events-none absolute top-3 right-3 z-20 h-3 w-3 border-t border-r border-[var(--color-warm-brown)]/35"
        />
        <span
          aria-hidden="true"
          class="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-[var(--color-warm-brown)]/35"
        />
        <span
          aria-hidden="true"
          class="pointer-events-none absolute right-3 bottom-3 z-20 h-3 w-3 border-r border-b border-[var(--color-warm-brown)]/35"
        />

        <!-- Subtle analog grain wash -->
        <div class="paper-grain-overlay absolute inset-0 z-10" />

        <!-- Subtle warm amber/blush light leak on frame advance -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
          :class="lightLeakPulse ? 'opacity-100' : 'opacity-0'"
          style="
            background: linear-gradient(
              115deg,
              rgba(246, 210, 155, 0.34) 0%,
              rgba(233, 202, 213, 0.2) 38%,
              transparent 72%
            );
          "
        />

        <!-- Frame Gate Content -->
        <ManifestImage
          v-if="activeFrame.imageAssetId"
          :key="activeFrame.id"
          :asset-id="activeFrame.imageAssetId"
          aspect-ratio="3:2"
          rounded-class="rounded-md"
          :eager="true"
        >
          <template #fallback>
            <div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FAF6EF] via-[#F2EADF] to-[#E9CAD5]/35 px-8 py-10 text-center">
              <span class="micro-label text-[var(--color-warm-brown)]/75">
                Frame {{ activeFrame.frameCode }} · {{ activeFrame.dateOrPeriod }}
              </span>
              <h2 class="font-editorial mt-3 text-3xl font-light text-[var(--color-espresso)] sm:text-4xl">
                {{ activeFrame.chapterTitle }}
              </h2>
              <p class="font-editorial mt-3 max-w-md text-lg italic text-[var(--color-warm-brown)]">
                “{{ activeFrame.caption }}”
              </p>
            </div>
          </template>
        </ManifestImage>

        <!-- Direct editorial paper plate for typographic frames (02A, 05A) -->
        <div
          v-else
          class="flex aspect-[3/2] w-full flex-col items-center justify-center bg-gradient-to-br from-[#FAF6EF] via-[#F2EADF] to-[#B9AEFF]/18 px-8 py-10 text-center"
        >
          <span class="micro-label text-[var(--color-warm-brown)]/75">
            Frame {{ activeFrame.frameCode }} · {{ activeFrame.dateOrPeriod }}
          </span>
          <h2 class="font-editorial mt-3 text-3xl font-light text-[var(--color-espresso)] sm:text-4xl">
            {{ activeFrame.chapterTitle }}
          </h2>
          <p class="font-editorial mt-3 max-w-md text-lg italic text-[var(--color-warm-brown)]">
            “{{ activeFrame.caption }}”
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        class="mt-2.5 flex items-center justify-between px-2 opacity-30"
      >
        <span
          v-for="n in 10"
          :key="`bot-${n}`"
          class="h-1.5 w-3 rounded-[2px] bg-[#F2EADF]/70"
        />
      </div>
    </div>

    <!-- Story Panel beneath Gate -->
    <div class="mt-8 grid grid-cols-1 gap-6 border-b border-[var(--color-warm-brown)]/18 pb-8 md:grid-cols-12 md:items-start">
      <div class="space-y-2 md:col-span-4">
        <p class="micro-label text-[var(--color-warm-brown)]">
          {{ activeFrame.dateOrPeriod }}
        </p>
        <p
          v-if="activeFrame.location"
          class="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-warm-brown)]/20 bg-[var(--color-paper)]/65 px-3 py-1 text-xs text-[var(--color-warm-brown)]"
        >
          <MapPin class="h-3 w-3 shrink-0" :stroke-width="1.6" />
          <span>{{ activeFrame.location }}</span>
        </p>
      </div>

      <div class="space-y-3 md:col-span-8">
        <h2 class="font-editorial text-2xl font-normal text-[var(--color-espresso)] sm:text-3xl">
          {{ activeFrame.chapterTitle }}
        </h2>
        <p class="text-sm leading-[1.8] text-[var(--color-espresso)]/85 sm:text-base">
          {{ activeFrame.narrative }}
        </p>
        <p class="font-editorial text-base italic text-[var(--color-warm-brown)]">
          {{ activeFrame.caption }}
        </p>
      </div>
    </div>

    <!-- Film-Advance Scrubber & Controls -->
    <div class="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <!-- Analog Frame Rail -->
      <div
        role="tablist"
        aria-label="Film frames"
        class="flex items-center gap-2"
      >
        <button
          v-for="(frame, idx) in meetingFrames"
          :key="frame.id"
          type="button"
          role="tab"
          :aria-selected="idx === activeIndex"
          :aria-label="`Frame ${frame.frameCode}: ${frame.chapterTitle}`"
          class="group flex cursor-pointer flex-col items-center gap-1.5 px-1.5 py-1"
          @click="selectFrame(idx)"
        >
          <span
            class="h-1 rounded-full transition-all duration-300"
            :class="
              idx === activeIndex
                ? 'w-7 bg-[var(--color-espresso)]'
                : idx < activeIndex
                  ? 'w-4 bg-[var(--color-warm-brown)]/55'
                  : 'w-4 bg-[var(--color-warm-brown)]/22 group-hover:bg-[var(--color-warm-brown)]/45'
            "
          />
          <span
            class="text-[10px] tracking-widest tabular-nums"
            :class="
              idx === activeIndex
                ? 'font-medium text-[var(--color-espresso)]'
                : 'text-[var(--color-warm-brown)]/65'
            "
          >
            {{ frame.frameCode }}
          </span>
        </button>
      </div>

      <!-- Tactile Prev / Next Controls -->
      <div class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          :disabled="isFirstFrame"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--color-warm-brown)]/25 px-4 py-2 text-xs tracking-wider text-[var(--color-espresso)] transition-all hover:bg-[var(--color-warm-brown)]/8 disabled:cursor-default disabled:opacity-35"
          @click="prevFrame"
        >
          <ArrowLeft class="h-3.5 w-3.5" :stroke-width="1.6" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          class="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[var(--color-espresso)] px-5 py-2.5 text-xs tracking-wider text-[var(--color-paper)] transition-all hover:opacity-90"
          @click="nextFrameOrScene"
        >
          <span>{{ isLastFrame ? 'Little things I keep' : 'Next Frame' }}</span>
          <ArrowRight
            class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            :stroke-width="1.6"
          />
        </button>
      </div>
    </div>

    <!-- Always-accessible skip/continue link -->
    <div v-if="!isLastFrame" class="mt-5 flex justify-end">
      <button
        type="button"
        class="cursor-pointer text-xs tracking-wide text-[var(--color-warm-brown)]/80 underline decoration-current/30 underline-offset-4 transition-colors hover:text-[var(--color-espresso)]"
        @click="goToScene('memory-gallery')"
      >
        Continue to keepsakes →
      </button>
    </div>
  </section>
</template>
