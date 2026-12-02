import { ref } from 'vue'
import { birthdayConfig } from '~/data/birthday'

let audioElement: HTMLAudioElement | null = null
let fadeFrameId: number | null = null

const isPlaying = ref(false)
const isMuted = ref(false)
const isAvailable = ref(true)
const hasError = ref(false)
const volume = ref(birthdayConfig.audio.defaultVolume)

function ensureAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null
  if (audioElement) return audioElement

  const el = new Audio(birthdayConfig.audio.src)
  el.loop = true
  el.preload = 'metadata'
  el.volume = volume.value

  el.addEventListener('error', () => {
    isAvailable.value = false
    hasError.value = true
    isPlaying.value = false
  })

  el.addEventListener('canplaythrough', () => {
    isAvailable.value = true
    hasError.value = false
  })

  el.addEventListener('play', () => {
    isPlaying.value = true
  })

  el.addEventListener('pause', () => {
    isPlaying.value = false
  })

  audioElement = el
  return audioElement
}

function cancelFade() {
  if (fadeFrameId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(fadeFrameId)
    fadeFrameId = null
  }
}

export function useAudio() {
  const fadeTo = (targetVolume: number, durationMs = 1200) => {
    if (typeof window === 'undefined') return
    const clamped = Math.min(1, Math.max(0, targetVolume))
    const el = ensureAudio()
    if (!el || !isAvailable.value) {
      volume.value = clamped
      return
    }

    cancelFade()
    const startVolume = el.volume
    const startTime = performance.now()

    if (durationMs <= 0) {
      el.volume = clamped
      volume.value = clamped
      return
    }

    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextVol = startVolume + (clamped - startVolume) * eased
      el.volume = nextVol
      volume.value = nextVol

      if (progress < 1) {
        fadeFrameId = window.requestAnimationFrame(step)
      } else {
        fadeFrameId = null
      }
    }

    fadeFrameId = window.requestAnimationFrame(step)
  }

  const startSoftly = async () => {
    if (isMuted.value || !isAvailable.value) return
    const el = ensureAudio()
    if (!el) return

    try {
      el.volume = 0
      await el.play()
      fadeTo(birthdayConfig.audio.defaultVolume, 1600)
    } catch {
      isPlaying.value = false
    }
  }

  const toggle = async () => {
    const el = ensureAudio()
    if (!el || !isAvailable.value) return

    if (isPlaying.value && !isMuted.value) {
      isMuted.value = true
      cancelFade()
      el.pause()
      isPlaying.value = false
      return
    }

    isMuted.value = false
    try {
      el.volume = volume.value > 0 ? volume.value : birthdayConfig.audio.defaultVolume
      await el.play()
      isPlaying.value = true
    } catch {
      isAvailable.value = false
      hasError.value = true
      isPlaying.value = false
    }
  }

  return {
    isPlaying,
    isMuted,
    isAvailable,
    hasError,
    volume,
    toggle,
    startSoftly,
    fadeTo,
  }
}
