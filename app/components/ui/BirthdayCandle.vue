<script setup lang="ts">
interface Props {
  lit: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  extinguish: []
}>()

const { prefersReducedMotion } = useReducedMotion()

const wishMotes = [
  { id: 1, x: '-68px', y: '-84px', size: 4, color: '#F6D29B', delay: '0ms' },
  { id: 2, x: '72px', y: '-76px', size: 3.5, color: '#B9AEFF', delay: '60ms' },
  { id: 3, x: '-92px', y: '-22px', size: 3, color: '#E9CAD5', delay: '90ms' },
  { id: 4, x: '96px', y: '-18px', size: 4, color: '#F6D29B', delay: '30ms' },
  { id: 5, x: '-44px', y: '-118px', size: 3, color: '#EEF0F8', delay: '120ms' },
  { id: 6, x: '48px', y: '-114px', size: 3, color: '#F6D29B', delay: '80ms' },
  { id: 7, x: '0px', y: '-132px', size: 4, color: '#B9AEFF', delay: '45ms' },
  { id: 8, x: '-110px', y: '-62px', size: 2.5, color: '#F6D29B', delay: '140ms' },
  { id: 9, x: '112px', y: '-58px', size: 2.5, color: '#E9CAD5', delay: '110ms' },
  { id: 10, x: '-26px', y: '-52px', size: 3, color: '#B9AEFF', delay: '15ms' },
  { id: 11, x: '28px', y: '-48px', size: 3, color: '#EEF0F8', delay: '75ms' },
  { id: 12, x: '6px', y: '-88px', size: 3.5, color: '#F6D29B', delay: '100ms' },
]

function handleTap() {
  if (!props.lit) return
  emit('extinguish')
}
</script>

<template>
  <div class="relative flex flex-col items-center justify-center py-4 select-none">
    <!-- Warm Golden-Lavender Radial Aura Behind Cake -->
    <span
      aria-hidden="true"
      class="pointer-events-none absolute -top-6 h-72 w-72 rounded-full blur-3xl transition-all duration-1000 ease-[var(--ease-cinematic)]"
      :class="lit ? 'scale-100 opacity-100' : 'scale-125 opacity-60'"
      :style="{
        background: lit
          ? 'radial-gradient(circle, rgba(246, 210, 155, 0.32) 0%, rgba(185, 174, 255, 0.14) 50%, transparent 75%)'
          : 'radial-gradient(circle, rgba(185, 174, 255, 0.24) 0%, rgba(246, 210, 155, 0.14) 52%, transparent 75%)',
      }"
    />

    <!-- Restrained Wish Starlight Burst When Extinguished -->
    <div
      v-if="!lit && !prefersReducedMotion"
      aria-hidden="true"
      class="pointer-events-none absolute top-14 left-1/2 z-20"
    >
      <span
        v-for="m in wishMotes"
        :key="m.id"
        class="absolute rounded-full transition-all duration-1000 ease-[var(--ease-cinematic)]"
        :style="{
          width: `${m.size}px`,
          height: `${m.size}px`,
          backgroundColor: m.color,
          boxShadow: `0 0 10px ${m.color}`,
          transform: `translate3d(${m.x}, ${m.y}, 0)`,
          transitionDelay: m.delay,
          opacity: 0.78,
        }"
      />
    </div>

    <button
      type="button"
      :disabled="!lit"
      :aria-label="lit ? 'Tap the candle to make a wish' : 'Birthday candle wish made'"
      class="group relative z-10 flex flex-col items-center rounded-3xl p-4 focus-visible:outline-2 disabled:cursor-default"
      :class="lit ? 'cursor-pointer' : 'cursor-default'"
      @click="handleTap"
    >
      <!-- Handcrafted Minimal Ivory Cake & Single Candle (SVG) -->
      <svg
        viewBox="0 0 240 240"
        class="h-56 w-56 overflow-visible sm:h-64 sm:w-64"
        fill="none"
      >
        <defs>
          <linearGradient id="cake-body" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ECE3D5" />
            <stop offset="45%" stop-color="#FAF6EF" />
            <stop offset="100%" stop-color="#DFD3C3" />
          </linearGradient>
          <linearGradient id="cake-stand" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.12)" />
            <stop offset="50%" stop-color="rgba(185,174,255,0.28)" />
            <stop offset="100%" stop-color="rgba(255,255,255,0.1)" />
          </linearGradient>
          <radialGradient id="flame-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255, 244, 214, 0.85)" />
            <stop offset="50%" stop-color="rgba(246, 210, 155, 0.35)" />
            <stop offset="100%" stop-color="rgba(246, 210, 155, 0)" />
          </radialGradient>
        </defs>

        <!-- Smoke wisp after extinguish -->
        <path
          v-if="!lit"
          d="M120 74 C116 60, 127 48, 118 32 C113 22, 122 12, 120 4"
          stroke="rgba(185, 174, 255, 0.45)"
          stroke-width="1.6"
          stroke-linecap="round"
          class="transition-opacity duration-1000"
        />

        <!-- Candle Flame (Lit State) -->
        <g
          class="transition-all duration-500"
          :class="lit ? 'opacity-100' : 'scale-50 opacity-0'"
          style="transform-origin: 120px 76px"
        >
          <circle cx="120" cy="60" r="24" fill="url(#flame-glow)" />
          <g
            :class="lit && !prefersReducedMotion ? 'animate-candle-flicker' : ''"
            style="transform-origin: 120px 75px"
          >
            <path
              d="M120 43 C128 56, 129 68, 120 75 C111 68, 112 56, 120 43 Z"
              fill="#F6D29B"
            />
            <path
              d="M120 53 C124 60, 124 68, 120 73 C116 68, 116 60, 120 53 Z"
              fill="#FFF8E8"
            />
          </g>
        </g>

        <!-- Wick -->
        <line
          x1="120"
          y1="74"
          x2="120"
          y2="82"
          stroke="#4A3D39"
          stroke-width="1.6"
          stroke-linecap="round"
        />

        <!-- Single Slender Candle -->
        <rect
          x="116"
          y="82"
          width="8"
          height="40"
          rx="3"
          fill="#FAF6EF"
          stroke="rgba(185,174,255,0.35)"
          stroke-width="0.8"
        />
        <line
          x1="118.5"
          y1="85"
          x2="118.5"
          y2="119"
          stroke="rgba(246, 210, 155, 0.45)"
          stroke-width="1"
        />

        <!-- Ivory Cake Top & Soft Frosting Rim -->
        <ellipse cx="120" cy="126" rx="58" ry="12" fill="#FAF6EF" />
        <path
          d="M62 126 L62 174 C62 183, 178 183, 178 174 L178 126"
          fill="url(#cake-body)"
        />
        <!-- Restrained Frosting Scallop -->
        <path
          d="M62 126 C62 135, 78 140, 90 134 C102 128, 110 142, 122 136 C134 130, 144 140, 156 134 C166 129, 178 134, 178 126"
          fill="#FAF6EF"
          opacity="0.92"
        />

        <!-- Translucent Glass Pedestal -->
        <ellipse
          cx="120"
          cy="180"
          rx="78"
          ry="13"
          fill="url(#cake-stand)"
          stroke="rgba(255,255,255,0.28)"
          stroke-width="1"
        />
        <path
          d="M110 193 L104 214 C104 218, 136 218, 136 214 L130 193 Z"
          fill="url(#cake-stand)"
          stroke="rgba(255,255,255,0.2)"
          stroke-width="0.8"
        />
        <ellipse
          cx="120"
          cy="216"
          rx="38"
          ry="6"
          fill="url(#cake-stand)"
          stroke="rgba(255,255,255,0.22)"
          stroke-width="0.8"
        />
      </svg>
    </button>
  </div>
</template>
