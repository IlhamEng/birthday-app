<script setup lang="ts">
import { ArrowLeft, ChevronDown } from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { SceneId } from '~/types/content'

const {
  scenes,
  currentScene,
  currentSceneId,
  currentWorld,
  visitedSceneIds,
  prevScene,
  goToScene,
} = useJourney()

const isMenuOpen = ref(false)
const navRootRef = ref<HTMLElement | null>(null)

const isHidden = computed(
  () => currentSceneId.value === 'signal' || currentSceneId.value === 'unexpected-reveal'
)

const isWarm = computed(() => currentWorld.value === 'warm')

const visitedScenesList = computed(() =>
  scenes.filter((scene) => visitedSceneIds.value.includes(scene.id))
)

const formattedChapterBadge = computed(() => {
  const num = currentScene.value.chapterNumber ?? currentScene.value.index + 1
  return `${String(num).padStart(2, '0')} · ${currentScene.value.shortLabel}`
})

function selectScene(id: SceneId) {
  isMenuOpen.value = false
  goToScene(id)
}

function handleDocumentClick(event: MouseEvent) {
  if (!isMenuOpen.value || !navRootRef.value) return
  if (!navRootRef.value.contains(event.target as Node)) {
    isMenuOpen.value = false
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    isMenuOpen.value = false
  }
}

onMounted(() => {
  if (typeof document === 'undefined') return
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (typeof document === 'undefined') return
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    v-if="!isHidden"
    ref="navRootRef"
    class="fixed top-4 left-4 z-40 sm:top-6 sm:left-6"
  >
    <div
      class="inline-flex items-center rounded-full transition-colors duration-700"
      :class="
        isWarm
          ? 'glass-vellum text-[var(--color-espresso)]'
          : 'glass-pill text-[var(--color-midnight-ink)]'
      "
    >
      <button
        type="button"
        aria-label="Previous chapter"
        class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-l-full transition-opacity hover:opacity-75"
        @click="prevScene()"
      >
        <ArrowLeft class="h-3.5 w-3.5" :stroke-width="1.6" />
      </button>

      <span
        aria-hidden="true"
        class="h-4 w-px"
        :class="isWarm ? 'bg-[var(--color-warm-brown)]/20' : 'bg-white/15'"
      />

      <button
        type="button"
        :aria-expanded="isMenuOpen"
        aria-haspopup="menu"
        class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-r-full pr-3.5 pl-3 text-xs tracking-wider transition-opacity hover:opacity-80"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="font-medium">{{ formattedChapterBadge }}</span>
        <ChevronDown
          class="h-3.5 w-3.5 transition-transform duration-300"
          :class="isMenuOpen ? 'rotate-180' : ''"
          :stroke-width="1.6"
        />
      </button>
    </div>

    <!-- Visited chapters menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1.5 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-1.5 scale-95"
    >
      <div
        v-if="isMenuOpen"
        role="menu"
        aria-label="Visited chapters"
        class="mt-2 w-60 overflow-hidden rounded-2xl p-1.5"
        :class="
          isWarm
            ? 'glass-vellum text-[var(--color-espresso)]'
            : 'glass-optical text-[var(--color-midnight-ink)]'
        "
      >
        <button
          v-for="scene in visitedScenesList"
          :key="scene.id"
          type="button"
          role="menuitem"
          class="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors"
          :class="[
            scene.id === currentSceneId
              ? isWarm
                ? 'bg-[var(--color-warm-brown)]/12 font-medium'
                : 'bg-white/12 font-medium text-[var(--color-lavender)]'
              : isWarm
                ? 'hover:bg-[var(--color-warm-brown)]/8'
                : 'hover:bg-white/8',
          ]"
          @click="selectScene(scene.id)"
        >
          <span class="truncate">{{ scene.title }}</span>
          <span
            class="ml-2 text-[10px] tracking-widest opacity-60 tabular-nums"
          >
            {{ String(scene.chapterNumber ?? scene.index + 1).padStart(2, '0') }}
          </span>
        </button>
      </div>
    </Transition>
  </div>
</template>
