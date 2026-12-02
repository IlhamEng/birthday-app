import { computed } from 'vue'
import { birthdayConfig } from '~/data/birthday'
import type { SceneId, SceneMeta, SceneWorld } from '~/types/content'

export function useJourney() {
  const currentSceneId = useState<SceneId>('journey-scene-id', () => 'signal')
  const visitedSceneIds = useState<SceneId[]>('journey-visited-scenes', () => ['signal'])
  const transitionDirection = useState<'forward' | 'backward'>(
    'journey-transition-direction',
    () => 'forward'
  )
  const duskWarmth = useState<number>('journey-dusk-warmth', () => 0)
  const secretUnlocked = useState<boolean>('journey-secret-unlocked', () => false)

  const scenes = birthdayConfig.scenes

  const currentIndex = computed<number>(() => {
    const idx = scenes.findIndex((s) => s.id === currentSceneId.value)
    return idx >= 0 ? idx : 0
  })

  const currentScene = computed<SceneMeta>(() => {
    return scenes[currentIndex.value] ?? scenes[0]!
  })

  const currentWorld = computed<SceneWorld>(() => currentScene.value.world)

  const visibleScenes = computed<SceneMeta[]>(() => {
    if (secretUnlocked.value) return scenes
    return scenes.filter((scene) => !scene.isSecret)
  })

  const goToScene = (targetId: SceneId) => {
    const targetIndex = scenes.findIndex((s) => s.id === targetId)
    if (targetIndex < 0) return

    transitionDirection.value = targetIndex >= currentIndex.value ? 'forward' : 'backward'
    currentSceneId.value = targetId

    if (!visitedSceneIds.value.includes(targetId)) {
      visitedSceneIds.value = [...visitedSceneIds.value, targetId]
    }

    if (scenes[targetIndex]?.isSecret) {
      secretUnlocked.value = true
    }
  }

  const nextScene = () => {
    const next = scenes[currentIndex.value + 1]
    if (next) {
      goToScene(next.id)
    }
  }

  const prevScene = () => {
    const prev = scenes[currentIndex.value - 1]
    if (prev) {
      goToScene(prev.id)
    }
  }

  const setDuskWarmth = (value: number) => {
    duskWarmth.value = Math.min(1, Math.max(0, value))
  }

  const unlockSecret = () => {
    secretUnlocked.value = true
  }

  const replay = () => {
    transitionDirection.value = 'backward'
    currentSceneId.value = 'signal'
    visitedSceneIds.value = ['signal']
    duskWarmth.value = 0
    secretUnlocked.value = false
  }

  return {
    scenes,
    visibleScenes,
    currentSceneId,
    currentScene,
    currentWorld,
    currentIndex,
    visitedSceneIds,
    transitionDirection,
    duskWarmth,
    secretUnlocked,
    goToScene,
    nextScene,
    prevScene,
    setDuskWarmth,
    unlockSecret,
    replay,
  }
}
