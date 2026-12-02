<script setup lang="ts">
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import { computed, onBeforeUnmount, watch } from 'vue'
import ManifestImage from '~/components/ui/ManifestImage.vue'
import { memoryCategories } from '~/data/memories'
import type { MemoryItem } from '~/types/content'

interface Props {
  items: MemoryItem[]
  activeIndex: number | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  navigate: [nextIndex: number]
}>()

let touchStartX = 0
let touchStartY = 0

const isOpen = computed(() => props.activeIndex !== null && props.items.length > 0)

const activeItem = computed<MemoryItem | null>(() => {
  if (props.activeIndex === null) return null
  return props.items[props.activeIndex] ?? null
})

const categoryLabel = computed(() => {
  if (!activeItem.value) return ''
  return (
    memoryCategories.find((c) => c.id === activeItem.value?.category)?.label ??
    activeItem.value.category
  )
})

const hasMultiple = computed(() => props.items.length > 1)

function goPrev() {
  if (props.activeIndex === null || !hasMultiple.value) return
  const next = (props.activeIndex - 1 + props.items.length) % props.items.length
  emit('navigate', next)
}

function goNext() {
  if (props.activeIndex === null || !hasMultiple.value) return
  const next = (props.activeIndex + 1) % props.items.length
  emit('navigate', next)
}

function handleKeydown(event: KeyboardEvent) {
  if (!isOpen.value) return
  if (event.key === 'Escape') {
    emit('close')
  } else if (event.key === 'ArrowLeft') {
    goPrev()
  } else if (event.key === 'ArrowRight') {
    goNext()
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
    if (dx < 0) goNext()
    else goPrev()
  }
}

watch(
  isOpen,
  (open) => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return
    if (open) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeydown)
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeydown)
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen && activeItem"
        role="dialog"
        aria-modal="true"
        aria-label="Memory details"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#080D1B]/90 p-4 backdrop-blur-md sm:p-8"
        @click.self="emit('close')"
        @touchstart.passive="handleTouchStart"
        @touchend.passive="handleTouchEnd"
      >
        <div class="glass-optical relative w-full max-w-4xl overflow-hidden rounded-2xl p-4 text-[var(--color-midnight-ink)] sm:p-8">
          <!-- Close Button -->
          <button
            type="button"
            aria-label="Close memory viewer"
            class="glass-pill absolute top-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--color-midnight-ink)] transition-opacity hover:opacity-80"
            @click="emit('close')"
          >
            <X class="h-4 w-4" :stroke-width="1.6" />
          </button>

          <div class="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
            <!-- Photo Frame -->
            <div class="md:col-span-7">
              <ManifestImage
                :key="activeItem.id"
                :asset-id="activeItem.assetId"
                aspect-ratio="4:3"
                :eager="true"
                rounded-class="rounded-xl"
              >
                <template #fallback>
                  <div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#151E36] via-[#1B2542] to-[#080D1B] p-8 text-center">
                    <span class="micro-label text-[var(--color-lavender)]">
                      {{ activeItem.dateOrPeriod }}
                    </span>
                    <p class="font-editorial mt-3 text-2xl italic text-[var(--color-midnight-ink)] sm:text-3xl">
                      “{{ activeItem.caption }}”
                    </p>
                  </div>
                </template>
              </ManifestImage>
            </div>

            <!-- Story & Controls -->
            <div class="flex flex-col justify-between space-y-6 md:col-span-5 md:pr-6">
              <div class="space-y-3">
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <span class="micro-label text-[var(--color-lavender)]">
                    {{ categoryLabel }}
                  </span>
                  <span class="opacity-40">·</span>
                  <span class="text-[var(--color-midnight-muted)]">
                    {{ activeItem.dateOrPeriod }}
                  </span>
                </div>

                <h2 class="font-editorial text-2xl font-light leading-snug text-[var(--color-midnight-ink)] sm:text-3xl">
                  {{ activeItem.caption }}
                </h2>

                <p class="text-sm leading-[1.8] text-[var(--color-midnight-muted)] sm:text-base">
                  {{ activeItem.story }}
                </p>

                <p
                  v-if="activeItem.handwrittenNote"
                  class="font-handwritten pt-1 text-xl text-[var(--color-blush)]"
                >
                  {{ activeItem.handwrittenNote }}
                </p>
              </div>

              <!-- Prev / Next & Counter -->
              <div class="flex items-center justify-between border-t border-white/10 pt-4">
                <span class="micro-label text-[var(--color-midnight-muted)] tabular-nums">
                  {{ String((activeIndex ?? 0) + 1).padStart(2, '0') }} / {{ String(items.length).padStart(2, '0') }}
                </span>

                <div v-if="hasMultiple" class="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous memory"
                    class="glass-pill inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-80"
                    @click="goPrev"
                  >
                    <ChevronLeft class="h-4 w-4" :stroke-width="1.6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next memory"
                    class="glass-pill inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-80"
                    @click="goNext"
                  >
                    <ChevronRight class="h-4 w-4" :stroke-width="1.6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
