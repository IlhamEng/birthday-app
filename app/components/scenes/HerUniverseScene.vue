<script setup lang="ts">
import { ArrowRight, Minus, Plus } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import ManifestImage from '~/components/ui/ManifestImage.vue'
import { herProfile } from '~/data/her'

const { goToScene } = useJourney()

const activeNoteId = ref<string | null>(null)
const noteElements = ref<Record<string, HTMLElement | null>>({})

const marginaliaPins = computed(() => {
  const first = herProfile.notes[0]
  const third = herProfile.notes[2] ?? herProfile.notes[1]
  return [
    first ? { id: first.id, code: '01', position: 'top-4 left-4' } : null,
    third ? { id: third.id, code: '03', position: 'bottom-4 right-4' } : null,
  ].filter((pin): pin is { id: string; code: string; position: string } => pin !== null)
})

function setNoteRef(id: string, el: unknown) {
  noteElements.value[id] = el instanceof HTMLElement ? el : null
}

function toggleNote(id: string) {
  activeNoteId.value = activeNoteId.value === id ? null : id
}

function selectFromPin(id: string) {
  activeNoteId.value = id
  const target = noteElements.value[id]
  if (target && typeof window !== 'undefined' && window.innerWidth < 1024) {
    target.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }
}
</script>

<template>
  <section
    aria-label="The Universe Is You"
    class="mx-auto w-full max-w-5xl py-6 sm:py-12"
  >
    <!-- Top Editorial Header -->
    <header class="mb-10 sm:mb-14">
      <p class="micro-label text-[var(--color-warm-brown)]">
        02 · The Universe Is You
      </p>
      <div class="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <h1 class="font-editorial text-4xl font-light tracking-tight text-[var(--color-espresso)] sm:text-6xl">
          {{ herProfile.name }}
        </h1>
        <span class="font-handwritten text-2xl text-[var(--color-warm-brown)] sm:text-3xl">
          {{ herProfile.nickname }}
        </span>
      </div>
    </header>

    <!-- Asymmetric 12-column Editorial Monograph Spread -->
    <div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
      <!-- Left 5 columns: Portrait + Floating Marginalia Pins -->
      <div class="space-y-8 lg:col-span-5">
        <div class="relative">
          <ManifestImage
            :asset-id="herProfile.primaryPortraitAssetId"
            :eager="true"
            rounded-class="rounded-2xl shadow-[0_24px_60px_rgba(45,36,33,0.12)]"
          />

          <!-- Floating Optical Vellum Marginalia Pins -->
          <button
            v-for="pin in marginaliaPins"
            :key="pin.id"
            type="button"
            :aria-label="`Highlight observation ${pin.code}`"
            :aria-pressed="activeNoteId === pin.id"
            class="glass-vellum absolute z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[11px] font-medium tracking-widest transition-all duration-400 hover:scale-105"
            :class="[
              pin.position,
              activeNoteId === pin.id
                ? 'border-[var(--color-warm-brown)]/55 bg-[var(--color-paper)] text-[var(--color-espresso)] ring-2 ring-[var(--color-lavender)]/60'
                : 'text-[var(--color-warm-brown)]',
            ]"
            @click="selectFromPin(pin.id)"
          >
            {{ pin.code }}
          </button>
        </div>

        <!-- Optional secondary portrait (omitted cleanly when absent) -->
        <div
          v-if="herProfile.secondaryPortraitAssetId"
          class="ml-auto w-3/4 sm:w-2/3"
        >
          <ManifestImage
            :asset-id="herProfile.secondaryPortraitAssetId"
            :hide-when-missing="true"
            rounded-class="rounded-xl shadow-[0_18px_45px_rgba(45,36,33,0.1)]"
          />
        </div>
      </div>

      <!-- Right 7 columns: Unboxed Editorial Intro & Hairline Interactive Notes -->
      <div class="space-y-10 lg:col-span-7 lg:pt-2">
        <p class="max-w-xl text-base leading-[1.8] text-[var(--color-espresso)]/85 sm:text-lg">
          {{ herProfile.intro }}
        </p>

        <ul class="divide-y divide-[var(--color-warm-brown)]/18 border-y border-[var(--color-warm-brown)]/18">
          <li
            v-for="note in herProfile.notes"
            :key="note.id"
            :ref="(el) => setNoteRef(note.id, el)"
            class="transition-colors duration-300"
            :class="activeNoteId === note.id ? 'bg-[var(--color-paper)]/45' : ''"
          >
            <button
              type="button"
              :aria-expanded="activeNoteId === note.id"
              class="flex w-full cursor-pointer items-start justify-between gap-4 px-2 py-5 text-left transition-opacity hover:opacity-80 sm:px-3 sm:py-6"
              @click="toggleNote(note.id)"
            >
              <div class="space-y-1.5">
                <span class="micro-label block text-[var(--color-warm-brown)]/80">
                  {{ note.label }}
                </span>
                <span class="font-editorial block text-xl font-normal leading-snug text-[var(--color-espresso)] sm:text-2xl">
                  {{ note.preview }}
                </span>
              </div>

              <span
                aria-hidden="true"
                class="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-warm-brown)]/20 text-[var(--color-warm-brown)]"
              >
                <Minus v-if="activeNoteId === note.id" class="h-3.5 w-3.5" :stroke-width="1.6" />
                <Plus v-else class="h-3.5 w-3.5" :stroke-width="1.6" />
              </span>
            </button>

            <div
              v-if="activeNoteId === note.id"
              class="px-2 pb-6 sm:px-3"
            >
              <p class="max-w-lg text-sm leading-relaxed text-[var(--color-espresso)]/80 sm:text-base">
                {{ note.detail }}
              </p>
              <p
                v-if="note.annotation"
                class="font-handwritten mt-3 text-xl text-[var(--color-warm-brown)]"
              >
                — {{ note.annotation }}
              </p>
            </div>
          </li>
        </ul>

        <!-- Continuation -->
        <div class="flex justify-end pt-2">
          <button
            type="button"
            class="group inline-flex cursor-pointer items-center gap-3 border-b border-[var(--color-warm-brown)]/30 pb-1.5 text-sm tracking-wide text-[var(--color-espresso)] transition-all hover:border-[var(--color-espresso)]"
            @click="goToScene('first-meeting')"
          >
            <span>The day our paths crossed</span>
            <ArrowRight
              class="h-4 w-4 text-[var(--color-warm-brown)] transition-transform duration-400 group-hover:translate-x-1"
              :stroke-width="1.6"
            />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
