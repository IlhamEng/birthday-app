import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useReducedMotion() {
  const prefersReducedMotion = ref(false)
  let mediaQuery: MediaQueryList | null = null

  const updatePreference = (event?: MediaQueryListEvent) => {
    if (event) {
      prefersReducedMotion.value = event.matches
    } else if (mediaQuery) {
      prefersReducedMotion.value = mediaQuery.matches
    }
  }

  onMounted(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = mediaQuery.matches
    mediaQuery.addEventListener('change', updatePreference)
  })

  onBeforeUnmount(() => {
    if (mediaQuery) {
      mediaQuery.removeEventListener('change', updatePreference)
      mediaQuery = null
    }
  })

  return {
    prefersReducedMotion,
  }
}
