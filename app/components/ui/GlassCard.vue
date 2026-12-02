<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  variant?: 'optical' | 'vellum' | 'pill'
  as?: 'div' | 'section' | 'article' | 'button'
  interactive?: boolean
  padded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'optical',
  as: 'div',
  interactive: false,
  padded: true,
})

const { prefersReducedMotion } = useReducedMotion()

const glowX = ref(35)
const glowY = ref(25)
const isHovering = ref(false)

const variantClass = computed(() => {
  if (props.variant === 'vellum') return 'glass-vellum'
  if (props.variant === 'pill') return 'glass-pill'
  return 'glass-optical'
})

const paddingClass = computed(() => {
  if (!props.padded) return ''
  return props.variant === 'pill' ? 'px-4 py-2' : 'p-6 sm:p-8'
})

const causticStyle = computed(() => ({
  '--glow-x': `${glowX.value}%`,
  '--glow-y': `${glowY.value}%`,
  '--caustic-color':
    props.variant === 'vellum'
      ? 'rgba(255, 255, 255, 0.45)'
      : 'rgba(255, 255, 255, 0.14)',
}))

function onPointerMove(event: PointerEvent) {
  if (!props.interactive || prefersReducedMotion.value) return
  if (event.pointerType !== 'mouse') return

  const target = event.currentTarget as HTMLElement | null
  if (!target) return
  const rect = target.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return

  glowX.value = Math.round(((event.clientX - rect.left) / rect.width) * 100)
  glowY.value = Math.round(((event.clientY - rect.top) / rect.height) * 100)
  isHovering.value = true
}

function onPointerLeave() {
  isHovering.value = false
  glowX.value = 35
  glowY.value = 25
}
</script>

<template>
  <component
    :is="as"
    :type="as === 'button' ? 'button' : undefined"
    class="relative overflow-hidden transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-cinematic)]"
    :class="[
      variantClass,
      paddingClass,
      variant === 'pill' ? 'rounded-full' : 'rounded-2xl',
      interactive ? 'cursor-pointer' : '',
    ]"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <!-- Top inner specular highlight hairline -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
    />

    <!-- Directional pointer caustic -->
    <span
      v-if="interactive"
      aria-hidden="true"
      class="glass-caustic pointer-events-none absolute inset-0 transition-opacity duration-500"
      :class="isHovering && !prefersReducedMotion ? 'opacity-100' : 'opacity-35'"
      :style="causticStyle"
    />

    <div class="relative z-10">
      <slot />
    </div>
  </component>
</template>
