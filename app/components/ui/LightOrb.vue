<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  size?: 'sm' | 'md' | 'lg'
  tone?: 'lavender' | 'warm' | 'blush'
  interactive?: boolean
  pulsing?: boolean
  label?: string
  ariaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'lg',
  tone: 'lavender',
  interactive: true,
  pulsing: true,
  label: undefined,
  ariaLabel: 'Luminous glass orb',
})

const emit = defineEmits<{
  activate: []
}>()

const { prefersReducedMotion } = useReducedMotion()
const rippleCounter = ref(0)

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-[76px] w-[76px]'
  if (props.size === 'md') return 'h-32 w-32'
  return 'h-[164px] w-[164px] sm:h-[216px] sm:w-[216px]'
})

const toneStyles = computed(() => {
  if (props.tone === 'warm') {
    return {
      aura: 'radial-gradient(circle, rgba(246, 210, 155, 0.42) 0%, rgba(233, 202, 213, 0.16) 52%, transparent 74%)',
      sphere:
        'radial-gradient(circle at 32% 28%, rgba(255, 250, 240, 0.92) 0%, rgba(246, 210, 155, 0.48) 38%, rgba(233, 202, 213, 0.24) 68%, rgba(21, 30, 54, 0.32) 100%)',
      rim: 'rgba(246, 210, 155, 0.5)',
      ripple: 'rgba(246, 210, 155, 0.58)',
    }
  }
  if (props.tone === 'blush') {
    return {
      aura: 'radial-gradient(circle, rgba(233, 202, 213, 0.4) 0%, rgba(185, 174, 255, 0.16) 54%, transparent 74%)',
      sphere:
        'radial-gradient(circle at 32% 28%, rgba(255, 246, 250, 0.9) 0%, rgba(233, 202, 213, 0.46) 38%, rgba(185, 174, 255, 0.22) 68%, rgba(21, 30, 54, 0.34) 100%)',
      rim: 'rgba(233, 202, 213, 0.48)',
      ripple: 'rgba(233, 202, 213, 0.55)',
    }
  }
  return {
    aura: 'radial-gradient(circle, rgba(185, 174, 255, 0.42) 0%, rgba(185, 174, 255, 0.12) 54%, transparent 74%)',
    sphere:
      'radial-gradient(circle at 32% 28%, rgba(246, 245, 255, 0.92) 0%, rgba(185, 174, 255, 0.45) 38%, rgba(114, 130, 214, 0.22) 68%, rgba(8, 13, 27, 0.42) 100%)',
    rim: 'rgba(185, 174, 255, 0.5)',
    ripple: 'rgba(185, 174, 255, 0.6)',
  }
})

function triggerActivate() {
  if (!props.interactive) return
  if (!prefersReducedMotion.value) {
    rippleCounter.value += 1
  }
  emit('activate')
}
</script>

<template>
  <component
    :is="interactive ? 'button' : 'div'"
    :type="interactive ? 'button' : undefined"
    :aria-label="interactive ? ariaLabel : undefined"
    class="group relative inline-flex items-center justify-center rounded-full select-none focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[var(--color-lavender)]"
    :class="[
      sizeClass,
      interactive ? 'cursor-pointer transition-transform duration-500 ease-[var(--ease-cinematic)] hover:scale-[1.03] active:scale-[0.97]' : '',
    ]"
    @click="triggerActivate"
  >
    <!-- Ambient outer halo -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute -inset-7 rounded-full blur-2xl"
      :class="pulsing && !prefersReducedMotion ? 'animate-orb-halo' : ''"
      :style="{ background: toneStyles.aura }"
    />

    <!-- Expanding liquid ripple on tap/activate -->
    <span
      v-if="rippleCounter > 0"
      :key="rippleCounter"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 rounded-full border"
      :style="{
        borderColor: toneStyles.ripple,
        animation: 'ripple-expand 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      }"
    />

    <!-- Refractive glass sphere body -->
    <span
      aria-hidden="true"
      class="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full backdrop-blur-md"
      :class="pulsing && !prefersReducedMotion ? 'animate-orb-breathe' : ''"
      :style="{
        background: toneStyles.sphere,
        border: `1px solid ${toneStyles.rim}`,
        boxShadow:
          'inset 0 2px 10px rgba(255, 255, 255, 0.55), inset 0 -10px 24px rgba(8, 13, 27, 0.45), 0 18px 46px rgba(8, 13, 27, 0.5)',
      }"
    >
      <!-- Specular reflection arc (SVG) -->
      <svg
        viewBox="0 0 100 100"
        class="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M 24 38 C 28 21, 44 15, 62 18"
          stroke="rgba(255,255,255,0.68)"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <circle cx="22" cy="46" r="1.6" fill="rgba(255,255,255,0.55)" />
        <path
          d="M 38 82 C 55 86, 74 78, 82 62"
          stroke="rgba(255,255,255,0.22)"
          stroke-width="1.4"
          stroke-linecap="round"
        />
      </svg>

      <span
        v-if="label"
        class="relative z-10 px-2 text-center font-editorial text-sm tracking-wide text-[var(--color-midnight)]/90 sm:text-base"
      >
        {{ label }}
      </span>
    </span>
  </component>
</template>
