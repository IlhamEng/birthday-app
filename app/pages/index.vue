<script setup lang="ts">
import { computed, watch } from 'vue'
import AmbientAudio from '~/components/layout/AmbientAudio.vue'
import JourneyProgress from '~/components/layout/JourneyProgress.vue'
import LiquidBackground from '~/components/layout/LiquidBackground.vue'
import MinimalNavigation from '~/components/layout/MinimalNavigation.vue'
import BirthdayFinaleScene from '~/components/scenes/BirthdayFinaleScene.vue'
import DistanceScene from '~/components/scenes/DistanceScene.vue'
import FirstMeetingScene from '~/components/scenes/FirstMeetingScene.vue'
import FutureScene from '~/components/scenes/FutureScene.vue'
import HerUniverseScene from '~/components/scenes/HerUniverseScene.vue'
import LoveLetterScene from '~/components/scenes/LoveLetterScene.vue'
import MemoryGalleryScene from '~/components/scenes/MemoryGalleryScene.vue'
import SignalScene from '~/components/scenes/SignalScene.vue'
import UnexpectedRevealScene from '~/components/scenes/UnexpectedRevealScene.vue'
import SectionTransition from '~/components/ui/SectionTransition.vue'
import { birthdayConfig } from '~/data/birthday'

const {
  currentScene,
  currentSceneId,
  currentWorld,
  transitionDirection,
} = useJourney()

const { isPlaying, fadeTo } = useAudio()
const { prefersReducedMotion } = useReducedMotion()

const isWarm = computed(() => currentWorld.value === 'warm')

const transitionMode = computed<'fade' | 'iris' | 'shutter' | 'dusk' | 'stillness' | 'spark'>(() => {
  if (currentSceneId.value === 'her-universe') return 'iris'
  if (currentSceneId.value === 'first-meeting') return 'shutter'
  if (currentSceneId.value === 'distance' || currentSceneId.value === 'future') return 'dusk'
  if (currentSceneId.value === 'unexpected-reveal') return 'stillness'
  if (currentSceneId.value === 'birthday-finale') return 'spark'
  return 'fade'
})

watch(currentSceneId, (nextId, prevId) => {
  if (typeof window !== 'undefined') {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
    })
  }

  if (prevId === 'unexpected-reveal' && nextId !== 'birthday-finale' && isPlaying.value) {
    fadeTo(birthdayConfig.audio.defaultVolume, 1200)
  }
})
</script>

<template>
  <div
    class="relative min-h-dvh w-full transition-colors duration-1000"
    :data-world="currentWorld"
    :class="isWarm ? 'text-[var(--color-espresso)]' : 'text-[var(--color-midnight-ink)]'"
  >
    <LiquidBackground />
    <MinimalNavigation />
    <AmbientAudio />
    <JourneyProgress />

    <!-- Accessible scene change announcement -->
    <div class="sr-only" aria-live="polite" aria-atomic="true">
      {{ currentScene.title }}
    </div>

    <main
      class="mx-auto w-full max-w-6xl px-5 sm:px-10 lg:pl-20"
      :class="
        currentSceneId === 'signal' || currentSceneId === 'unexpected-reveal'
          ? 'pt-12 pb-20 sm:py-12'
          : 'pt-20 pb-24 sm:py-20'
      "
    >
      <SectionTransition
        :transition-key="currentSceneId"
        :mode="transitionMode"
        :direction="transitionDirection"
      >
        <SignalScene v-if="currentSceneId === 'signal'" />
        <HerUniverseScene v-else-if="currentSceneId === 'her-universe'" />
        <FirstMeetingScene v-else-if="currentSceneId === 'first-meeting'" />
        <MemoryGalleryScene v-else-if="currentSceneId === 'memory-gallery'" />
        <DistanceScene v-else-if="currentSceneId === 'distance'" />
        <FutureScene v-else-if="currentSceneId === 'future'" />
        <LoveLetterScene v-else-if="currentSceneId === 'letter'" />
        <UnexpectedRevealScene v-else-if="currentSceneId === 'unexpected-reveal'" />
        <BirthdayFinaleScene v-else-if="currentSceneId === 'birthday-finale'" />
      </SectionTransition>
    </main>
  </div>
</template>
