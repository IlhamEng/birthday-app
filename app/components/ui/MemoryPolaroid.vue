<script setup lang="ts">
import { computed } from 'vue'
import ManifestImage from '~/components/ui/ManifestImage.vue'
import type { MemoryItem } from '~/types/content'

interface Props {
  item: MemoryItem
  index: number
  eager?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  eager: false,
})

const emit = defineEmits<{
  select: [item: MemoryItem]
}>()

const { prefersReducedMotion } = useReducedMotion()

const aspectRatio = computed(() => {
  if (props.item.displayVariant === 'gallery-print') return '4:5'
  if (props.item.displayVariant === 'film-duo') return '3:2'
  if (props.item.displayVariant === 'date-slip') return props.index % 2 === 0 ? '4:5' : '1:1'
  return props.index % 3 === 0 ? '4:5' : '1:1'
})

const tiltStyle = computed(() => {
  if (prefersReducedMotion.value) return undefined
  const deg = props.item.tiltDeg ?? 0
  return { '--card-tilt': `${deg}deg` } as Record<string, string>
})

const frameIndexLabel = computed(() => `NO. ${String(props.index + 1).padStart(2, '0')}`)
</script>

<template>
  <button
    type="button"
    :aria-label="`Open keepsake: ${item.caption}`"
    class="group relative block w-full cursor-pointer text-left transition-transform duration-500 ease-[var(--ease-cinematic)] md:[transform:rotate(var(--card-tilt,0deg))] md:hover:[transform:rotate(0deg)_translateY(-3px)] md:focus-visible:[transform:rotate(0deg)]"
    :style="tiltStyle"
    @click="emit('select', item)"
  >
    <!-- Variant 1: Borderless Archival Gallery Print -->
    <div v-if="item.displayVariant === 'gallery-print'" class="space-y-3">
      <div class="overflow-hidden rounded-sm shadow-[0_18px_40px_rgba(45,36,33,0.12)] transition-shadow duration-500 group-hover:shadow-[0_24px_54px_rgba(45,36,33,0.18)]">
        <ManifestImage
          :asset-id="item.assetId"
          :aspect-ratio="aspectRatio"
          :eager="eager"
          rounded-class="rounded-sm"
        >
          <template #fallback>
            <div class="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#FAF6EF] via-[#F2EADF] to-[#E9CAD5]/30 p-6">
              <span class="micro-label text-[var(--color-warm-brown)]/75">
                {{ item.dateOrPeriod }}
              </span>
              <div class="my-auto py-4">
                <p class="font-editorial text-2xl font-light italic leading-snug text-[var(--color-espresso)]">
                  {{ item.caption }}
                </p>
              </div>
              <span class="micro-label text-[var(--color-warm-brown)]/55">
                Archival Print · {{ frameIndexLabel }}
              </span>
            </div>
          </template>
        </ManifestImage>
      </div>
      <div class="flex items-baseline justify-between gap-3 px-0.5">
        <p class="font-editorial text-lg leading-snug text-[var(--color-espresso)]">
          {{ item.caption }}
        </p>
        <span class="micro-label shrink-0 text-[var(--color-warm-brown)]/80">
          {{ item.dateOrPeriod }}
        </span>
      </div>
    </div>

    <!-- Variant 2: Classic Warm-Paper Polaroid Matte -->
    <div
      v-else-if="item.displayVariant === 'polaroid'"
      class="rounded-[3px] border border-[var(--color-warm-brown)]/12 bg-[var(--color-paper)] p-3 pb-7 shadow-[0_18px_42px_rgba(45,36,33,0.11)] transition-shadow duration-500 group-hover:shadow-[0_24px_54px_rgba(45,36,33,0.17)] sm:p-3.5 sm:pb-9"
    >
      <ManifestImage
        :asset-id="item.assetId"
        :aspect-ratio="aspectRatio"
        :eager="eager"
        rounded-class="rounded-[2px]"
      >
        <template #fallback>
          <div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#F2EADF] to-[#E9CAD5]/28 p-6 text-center">
            <span class="mb-2 h-1.5 w-1.5 rounded-full bg-[var(--color-warm-brown)]/40" />
            <p class="font-editorial text-xl italic leading-snug text-[var(--color-espresso)]">
              {{ item.caption }}
            </p>
          </div>
        </template>
      </ManifestImage>

      <div class="mt-4 flex items-baseline justify-between gap-2 px-1">
        <p class="font-editorial text-base leading-snug text-[var(--color-espresso)]">
          {{ item.caption }}
        </p>
        <span
          v-if="item.handwrittenNote"
          class="font-handwritten shrink-0 text-lg text-[var(--color-warm-brown)]"
        >
          {{ item.handwrittenNote }}
        </span>
      </div>
      <p class="mt-1 px-1 text-[11px] tracking-widest uppercase text-[var(--color-warm-brown)]/75">
        {{ item.dateOrPeriod }}
      </p>
    </div>

    <!-- Variant 3: Dark-Espresso Contact Print -->
    <div
      v-else-if="item.displayVariant === 'film-duo'"
      class="rounded-[3px] bg-[#221D1B] p-2.5 pb-4 text-[#FAF6EF] shadow-[0_20px_48px_rgba(45,36,33,0.18)] transition-shadow duration-500 group-hover:shadow-[0_26px_58px_rgba(45,36,33,0.24)]"
    >
      <ManifestImage
        :asset-id="item.assetId"
        :aspect-ratio="aspectRatio"
        :eager="eager"
        rounded-class="rounded-[2px]"
      >
        <template #fallback>
          <div class="flex h-full w-full flex-col items-center justify-center bg-[#2C2522] p-6 text-center text-[#FAF6EF]">
            <span class="micro-label text-[#E9CAD5]/75">{{ frameIndexLabel }}</span>
            <p class="font-editorial mt-2 text-xl italic leading-snug">
              {{ item.caption }}
            </p>
          </div>
        </template>
      </ManifestImage>

      <div class="mt-3 flex items-center justify-between gap-2 px-1">
        <span class="font-editorial text-base text-[#FAF6EF]/90">{{ item.caption }}</span>
        <span class="text-[10px] tracking-[0.2em] uppercase text-[#FAF6EF]/60 tabular-nums">
          {{ frameIndexLabel }} · {{ item.dateOrPeriod }}
        </span>
      </div>
    </div>

    <!-- Variant 4: Matte Photograph with Tucked Warm-Paper Date Slip -->
    <div v-else class="relative pt-3 pr-2">
      <span
        class="absolute top-0 right-0 z-20 rotate-2 rounded-[2px] border border-[var(--color-warm-brown)]/20 bg-[var(--color-paper)] px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase text-[var(--color-warm-brown)] shadow-sm"
      >
        {{ item.dateOrPeriod }}
      </span>
      <div class="overflow-hidden rounded-lg border border-[var(--color-warm-brown)]/15 bg-[var(--color-paper)] p-2.5 shadow-[0_18px_40px_rgba(45,36,33,0.12)] transition-shadow duration-500 group-hover:shadow-[0_24px_52px_rgba(45,36,33,0.18)]">
        <ManifestImage
          :asset-id="item.assetId"
          :aspect-ratio="aspectRatio"
          :eager="eager"
          rounded-class="rounded-md"
        >
          <template #fallback>
            <div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FAF6EF] via-[#F2EADF] to-[#B9AEFF]/20 p-6 text-center">
              <p class="font-editorial text-xl italic leading-snug text-[var(--color-espresso)]">
                {{ item.caption }}
              </p>
            </div>
          </template>
        </ManifestImage>
        <p class="font-editorial mt-3 px-1 pb-1 text-base text-[var(--color-espresso)]">
          {{ item.caption }}
        </p>
      </div>
    </div>
  </button>
</template>
