<script setup lang="ts">
import { computed } from 'vue'
import type { SceneId } from '~/types/content'

const {
  visibleScenes,
  currentSceneId,
  currentScene,
  currentWorld,
  visitedSceneIds,
  goToScene,
} = useJourney()

const isHidden = computed(() => currentSceneId.value === 'unexpected-reveal')
const isSignal = computed(() => currentSceneId.value === 'signal')
const isWarm = computed(() => currentWorld.value === 'warm')

const activePosition = computed(() => {
  const idx = visibleScenes.value.findIndex((s) => s.id === currentSceneId.value)
  return idx >= 0 ? idx + 1 : 1
})

function isVisited(sceneId: SceneId): boolean {
  return visitedSceneIds.value.includes(sceneId)
}

function formatTwo(num: number): string {
  return String(num).padStart(2, '0')
}
</script>

<template>
  <template v-if="!isHidden">
    <!-- Desktop: Vertical constellation rail on left edge -->
    <nav
      aria-label="Story chapters"
      class="fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 flex-col items-center transition-opacity duration-700 lg:flex"
      :class="isSignal ? 'opacity-60 hover:opacity-100' : 'opacity-100'"
    >
      <div class="relative flex flex-col items-start gap-5 py-2">
        <!-- Hairline vertical thread -->
        <span
          aria-hidden="true"
          class="pointer-events-none absolute top-3 bottom-3 left-[6px] w-px transition-colors duration-700"
          :class="isWarm ? 'bg-[var(--color-warm-brown)]/20' : 'bg-white/15'"
        />

        <button
          v-for="(scene, idx) in visibleScenes"
          :key="scene.id"
          type="button"
          :disabled="!isVisited(scene.id)"
          :aria-disabled="!isVisited(scene.id)"
          :aria-current="scene.id === currentSceneId ? 'step' : undefined"
          :aria-label="`Chapter ${idx + 1}: ${scene.title}`"
          class="group relative flex items-center gap-3 py-0.5 text-left disabled:cursor-default"
          :class="isVisited(scene.id) ? 'cursor-pointer' : 'cursor-default'"
          @click="isVisited(scene.id) && goToScene(scene.id)"
        >
          <!-- Star dot -->
          <span
            class="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full transition-all duration-500"
          >
            <span
              class="rounded-full transition-all duration-500"
              :class="[
                scene.id === currentSceneId
                  ? isWarm
                    ? 'h-2.5 w-2.5 bg-[var(--color-espresso)] shadow-[0_0_12px_rgba(117,100,94,0.45)]'
                    : 'h-2.5 w-2.5 bg-[var(--color-lavender)] shadow-[0_0_14px_rgba(185,174,255,0.9)]'
                  : isVisited(scene.id)
                    ? isWarm
                      ? 'h-1.5 w-1.5 bg-[var(--color-warm-brown)]/65 group-hover:scale-125'
                      : 'h-1.5 w-1.5 bg-white/60 group-hover:scale-125 group-hover:bg-[var(--color-lavender)]'
                    : isWarm
                      ? 'h-1.5 w-1.5 bg-[var(--color-warm-brown)]/20'
                      : 'h-1.5 w-1.5 bg-white/20',
              ]"
            />
          </span>

          <!-- Hover / Focus chapter label tooltip -->
          <span
            class="pointer-events-none translate-x-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] tracking-wider opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            :class="
              isWarm
                ? 'glass-vellum text-[var(--color-espresso)]'
                : 'glass-pill text-[var(--color-midnight-ink)]'
            "
          >
            {{ formatTwo(idx + 1) }} · {{ scene.shortLabel }}
          </span>
        </button>
      </div>
    </nav>

    <!-- Mobile: Compact floating glass pill anchored at bottom center -->
    <nav
      aria-label="Story progress"
      class="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center transition-opacity duration-700 lg:hidden"
      :class="isSignal ? 'opacity-65' : 'opacity-100'"
    >
      <div
        class="flex items-center gap-2 rounded-full px-3.5 py-2 transition-colors duration-700"
        :class="
          isWarm
            ? 'glass-vellum text-[var(--color-espresso)]'
            : 'glass-pill text-[var(--color-midnight-ink)]'
        "
      >
        <div class="flex items-center gap-1.5">
          <button
            v-for="(scene, idx) in visibleScenes"
            :key="scene.id"
            type="button"
            :disabled="!isVisited(scene.id)"
            :aria-disabled="!isVisited(scene.id)"
            :aria-current="scene.id === currentSceneId ? 'step' : undefined"
            :aria-label="`Go to ${scene.shortLabel}`"
            class="flex h-4 w-3 items-center justify-center"
            @click="isVisited(scene.id) && goToScene(scene.id)"
          >
            <span
              class="rounded-full transition-all duration-400"
              :class="[
                scene.id === currentSceneId
                  ? isWarm
                    ? 'h-2 w-2 bg-[var(--color-espresso)]'
                    : 'h-2 w-2 bg-[var(--color-lavender)] shadow-[0_0_8px_rgba(185,174,255,0.85)]'
                  : isVisited(scene.id)
                    ? isWarm
                      ? 'h-1.5 w-1.5 bg-[var(--color-warm-brown)]/55'
                      : 'h-1.5 w-1.5 bg-white/55'
                    : isWarm
                      ? 'h-1 w-1 bg-[var(--color-warm-brown)]/20'
                      : 'h-1 w-1 bg-white/20',
              ]"
            />
          </button>
        </div>

        <span
          class="ml-1 border-l pl-2 text-[10px] tracking-[0.16em] tabular-nums"
          :class="
            isWarm
              ? 'border-[var(--color-warm-brown)]/20 text-[var(--color-warm-brown)]'
              : 'border-white/15 text-[var(--color-midnight-muted)]'
          "
        >
          {{ formatTwo(activePosition) }} / {{ formatTwo(visibleScenes.length) }}
        </span>
      </div>
    </nav>
  </template>
</template>
