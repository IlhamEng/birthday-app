<script setup lang="ts">
import { ArrowRight, Sparkles, X } from 'lucide-vue-next'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import MemoryLightbox from '~/components/ui/MemoryLightbox.vue'
import MemoryPolaroid from '~/components/ui/MemoryPolaroid.vue'
import { hiddenMemory, memoryCategories, memoryItems } from '~/data/memories'
import type { MemoryCategory, MemoryItem } from '~/types/content'

const { goToScene } = useJourney()

const activeCategory = ref<MemoryCategory>('all')
const lightboxIndex = ref<number | null>(null)
const isHiddenOpen = ref(false)

// Check availability of each optional memory slot; if any real photos exist, show only those.
// If none are supplied yet (placeholder phase), show all 8 curated editorial keepsake plates.
const availabilityEntries = memoryItems.map((item) => ({
  id: item.id,
  availability: useAssetAvailability(item.assetId),
}))

const hasAnySuppliedPhotos = computed(() =>
  availabilityEntries.some((entry) => entry.availability.isAvailable.value)
)

const availableMemories = computed<MemoryItem[]>(() => {
  if (!hasAnySuppliedPhotos.value) return memoryItems
  return memoryItems.filter((_, idx) => availabilityEntries[idx]?.availability.isAvailable.value)
})

const filteredMemories = computed<MemoryItem[]>(() => {
  if (activeCategory.value === 'all') return availableMemories.value
  return availableMemories.value.filter((item) => item.category === activeCategory.value)
})

// Asymmetric tabletop column rhythm (never a uniform equal-sized grid)
const tabletopSpans = [
  'md:col-span-7',
  'md:col-span-5 md:mt-14',
  'md:col-span-5',
  'md:col-span-7 md:-mt-4',
  'md:col-span-6 md:mt-6',
  'md:col-span-6',
  'md:col-span-7',
  'md:col-span-5 md:mt-10',
]

function spanClassFor(idx: number): string {
  return tabletopSpans[idx % tabletopSpans.length] ?? 'md:col-span-6'
}

function openMemory(item: MemoryItem) {
  const idx = filteredMemories.value.findIndex((m) => m.id === item.id)
  lightboxIndex.value = idx >= 0 ? idx : 0
}

function selectCategory(category: MemoryCategory) {
  activeCategory.value = category
  lightboxIndex.value = null
}

function handleHiddenKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isHiddenOpen.value) {
    isHiddenOpen.value = false
  }
}

watch(isHiddenOpen, (open) => {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  if (open) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleHiddenKeydown)
  } else {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', handleHiddenKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleHiddenKeydown)
  }
})
</script>

<template>
  <section
    aria-label="Little Things I Keep"
    class="mx-auto w-full max-w-5xl py-6 sm:py-12"
  >
    <!-- Header -->
    <header class="max-w-2xl space-y-3">
      <p class="micro-label text-[var(--color-warm-brown)]">
        04 · Little Things I Keep
      </p>
      <h1 class="font-editorial text-4xl font-light tracking-tight text-[var(--color-espresso)] sm:text-5xl">
        A quiet tabletop of our keepsakes
      </h1>
      <p class="text-sm leading-relaxed text-[var(--color-warm-brown)] sm:text-base">
        Tap any photograph to open the story kept behind it.
      </p>
    </header>

    <!-- Category Filter Pills -->
    <div
      role="tablist"
      aria-label="Memory categories"
      class="mt-8 flex flex-wrap items-center gap-2"
    >
      <button
        v-for="cat in memoryCategories"
        :key="cat.id"
        type="button"
        role="tab"
        :aria-selected="activeCategory === cat.id"
        class="cursor-pointer rounded-full px-4 py-1.5 text-xs tracking-wider transition-all duration-300"
        :class="
          activeCategory === cat.id
            ? 'bg-[var(--color-espresso)] text-[var(--color-paper)] shadow-sm'
            : 'glass-vellum text-[var(--color-warm-brown)] hover:text-[var(--color-espresso)]'
        "
        @click="selectCategory(cat.id)"
      >
        {{ cat.label }}
      </button>
    </div>

    <!-- Asymmetric Tabletop Editorial Spread -->
    <div
      v-if="filteredMemories.length > 0"
      class="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-x-10 md:gap-y-12"
    >
      <div
        v-for="(item, idx) in filteredMemories"
        :key="item.id"
        :class="spanClassFor(idx)"
      >
        <MemoryPolaroid
          :item="item"
          :index="idx"
          :eager="idx < 2"
          @select="openMemory"
        />
      </div>
    </div>

    <div
      v-else
      class="mt-12 rounded-2xl border border-[var(--color-warm-brown)]/15 bg-[var(--color-paper)]/60 p-10 text-center"
    >
      <p class="font-editorial text-2xl italic text-[var(--color-warm-brown)]">
        No keepsakes tucked into this shelf yet.
      </p>
    </div>

    <!-- Tucked Hidden Bonus Memory + Scene Continuation -->
    <div class="mt-16 flex flex-col items-start justify-between gap-8 border-t border-[var(--color-warm-brown)]/18 pt-8 sm:flex-row sm:items-center">
      <!-- Subtle optional tucked paper corner -->
      <button
        type="button"
        class="group inline-flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-[var(--color-warm-brown)]/30 bg-[var(--color-paper)]/70 px-3.5 py-2 text-left transition-all duration-400 hover:-translate-y-0.5 hover:border-[var(--color-lavender)]/70 hover:shadow-sm"
        @click="isHiddenOpen = true"
      >
        <Sparkles
          class="h-3.5 w-3.5 text-[var(--color-warm-brown)]/70 transition-colors group-hover:text-[var(--color-lavender)]"
          :stroke-width="1.6"
        />
        <span class="font-handwritten text-lg text-[var(--color-warm-brown)]">
          {{ hiddenMemory.triggerLabel }}
        </span>
      </button>

      <button
        type="button"
        class="group inline-flex cursor-pointer items-center gap-3 self-end border-b border-[var(--color-warm-brown)]/30 pb-1.5 text-sm tracking-wide text-[var(--color-espresso)] transition-all hover:border-[var(--color-espresso)] sm:self-auto"
        @click="goToScene('distance')"
      >
        <span>Across the distance</span>
        <ArrowRight
          class="h-4 w-4 text-[var(--color-warm-brown)] transition-transform duration-400 group-hover:translate-x-1"
          :stroke-width="1.6"
        />
      </button>
    </div>

    <!-- Cinematic Photo Lightbox -->
    <MemoryLightbox
      :items="filteredMemories"
      :active-index="lightboxIndex"
      @close="lightboxIndex = null"
      @navigate="lightboxIndex = $event"
    />

    <!-- Optional Hidden Memory Dialog -->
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
          v-if="isHiddenOpen"
          role="dialog"
          aria-modal="true"
          :aria-label="hiddenMemory.title"
          class="fixed inset-0 z-50 flex items-center justify-center bg-[#080D1B]/75 p-5 backdrop-blur-sm"
          @click.self="isHiddenOpen = false"
        >
          <div class="relative w-full max-w-md rounded-2xl border border-[var(--color-warm-brown)]/20 bg-[var(--color-paper)] p-7 text-[var(--color-espresso)] shadow-2xl sm:p-9">
            <button
              type="button"
              aria-label="Close tucked note"
              class="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--color-warm-brown)] transition-colors hover:bg-[var(--color-warm-brown)]/10"
              @click="isHiddenOpen = false"
            >
              <X class="h-4 w-4" :stroke-width="1.6" />
            </button>

            <span class="micro-label text-[var(--color-warm-brown)]/80">
              Kept Between the Pages
            </span>
            <h2 class="font-editorial mt-3 text-2xl font-normal leading-snug text-[var(--color-espresso)] sm:text-3xl">
              {{ hiddenMemory.title }}
            </h2>
            <p
              v-if="hiddenMemory.dateOrPeriod"
              class="mt-1 text-xs tracking-wider text-[var(--color-warm-brown)]/75"
            >
              {{ hiddenMemory.dateOrPeriod }}
            </p>
            <p class="mt-5 text-sm leading-[1.85] text-[var(--color-espresso)]/85 sm:text-base">
              {{ hiddenMemory.message }}
            </p>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
