<script setup lang="ts">
interface Props {
  transitionKey: string
  mode?: 'fade' | 'iris' | 'shutter' | 'dusk' | 'stillness' | 'spark'
  direction?: 'forward' | 'backward'
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'fade',
  direction: 'forward',
})

const { prefersReducedMotion } = useReducedMotion()

let gsapModule: typeof import('gsap').gsap | null = null

async function getGsap() {
  if (gsapModule) return gsapModule
  const mod = await import('gsap')
  gsapModule = mod.gsap
  return gsapModule
}

function onBeforeEnter(el: Element) {
  const htmlEl = el as HTMLElement
  htmlEl.style.opacity = '0'
}

async function onEnter(el: Element, done: () => void) {
  const htmlEl = el as HTMLElement
  if (typeof window === 'undefined') {
    htmlEl.style.opacity = '1'
    done()
    return
  }

  try {
    const gsap = await getGsap()
    gsap.killTweensOf(htmlEl)

    if (prefersReducedMotion.value) {
      gsap.fromTo(
        htmlEl,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: 'power1.out', onComplete: done }
      )
      return
    }

    const dirSign = props.direction === 'forward' ? 1 : -1

    switch (props.mode) {
      case 'iris':
        gsap.fromTo(
          htmlEl,
          { opacity: 0, scale: 0.965 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            onComplete: done,
          }
        )
        break
      case 'shutter':
        gsap.fromTo(
          htmlEl,
          { opacity: 0, x: 24 * dirSign },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform',
            onComplete: done,
          }
        )
        break
      case 'dusk':
        gsap.fromTo(
          htmlEl,
          { opacity: 0, y: 14 * dirSign },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.inOut',
            clearProps: 'transform',
            onComplete: done,
          }
        )
        break
      case 'stillness':
        gsap.fromTo(
          htmlEl,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.95,
            ease: 'power2.out',
            onComplete: done,
          }
        )
        break
      case 'spark':
        gsap.fromTo(
          htmlEl,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            onComplete: done,
          }
        )
        break
      default:
        gsap.fromTo(
          htmlEl,
          { opacity: 0, y: 10 * dirSign },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
            onComplete: done,
          }
        )
    }
  } catch {
    htmlEl.style.opacity = '1'
    done()
  }
}

async function onLeave(el: Element, done: () => void) {
  const htmlEl = el as HTMLElement
  if (typeof window === 'undefined') {
    done()
    return
  }

  try {
    const gsap = await getGsap()
    gsap.killTweensOf(htmlEl)

    if (prefersReducedMotion.value) {
      gsap.to(htmlEl, { opacity: 0, duration: 0.2, ease: 'power1.in', onComplete: done })
      return
    }

    const dirSign = props.direction === 'forward' ? -1 : 1

    switch (props.mode) {
      case 'shutter':
        gsap.to(htmlEl, {
          opacity: 0,
          x: 18 * dirSign,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: done,
        })
        break
      case 'stillness':
        gsap.to(htmlEl, {
          opacity: 0,
          duration: 0.65,
          ease: 'power2.inOut',
          onComplete: done,
        })
        break
      default:
        gsap.to(htmlEl, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
          onComplete: done,
        })
    }
  } catch {
    done()
  }
}
</script>

<template>
  <Transition
    mode="out-in"
    :css="false"
    @before-enter="onBeforeEnter"
    @enter="onEnter"
    @leave="onLeave"
  >
    <div :key="transitionKey" class="w-full">
      <slot />
    </div>
  </Transition>
</template>
