export type SceneId =
  | 'signal'
  | 'her-universe'
  | 'first-meeting'
  | 'memory-gallery'
  | 'distance'
  | 'future'
  | 'letter'
  | 'unexpected-reveal'
  | 'birthday-finale'

export type SceneWorld = 'midnight' | 'warm' | 'dusk'

export interface SceneMeta {
  id: SceneId
  index: number
  chapterNumber?: number
  title: string
  shortLabel: string
  world: SceneWorld
  isSecret?: boolean
}

export interface PersonNote {
  id: string
  label: string
  preview: string
  detail: string
  annotation?: string
  pinPosition?: 'top-left' | 'top-right' | 'mid-right' | 'bottom-left' | 'bottom-right'
}

export interface PersonProfile {
  name: string
  nickname: string
  headline: string
  intro: string
  primaryPortraitAssetId: string
  secondaryPortraitAssetId?: string
  notes: PersonNote[]
}

export interface StoryFrame {
  id: string
  frameCode: string
  chapterTitle: string
  dateOrPeriod: string
  location?: string
  imageAssetId?: string
  narrative: string
  caption: string
}

export type MemoryCategory =
  | 'all'
  | 'smiles'
  | 'little-moments'
  | 'memories'
  | 'moments-i-miss'

export type MemoryDisplayVariant =
  | 'gallery-print'
  | 'polaroid'
  | 'film-duo'
  | 'date-slip'

export interface MemoryItem {
  id: string
  assetId: string
  category: Exclude<MemoryCategory, 'all'>
  dateOrPeriod: string
  caption: string
  story: string
  displayVariant: MemoryDisplayVariant
  tiltDeg?: number
  handwrittenNote?: string
}

export interface HiddenMemory {
  triggerLabel: string
  title: string
  dateOrPeriod?: string
  message: string
  imageAssetId?: string
}

export interface DistanceVignette {
  id: string
  label: string
  title: string
  story: string
  arcPosition: number
}

export interface DistanceStory {
  headline: string
  subheadline: string
  leftOrbLabel: string
  rightOrbLabel: string
  dragHintDesktop: string
  tapHintMobile: string
  convergenceMessage: string
  convergenceSubtext: string
  vignettes: DistanceVignette[]
}

export interface FutureWish {
  id: string
  category: string
  title: string
  teaser: string
  explanation: string
  skyWarmthStep: number
}

export type LetterSectionRole =
  | 'greeting'
  | 'appreciation'
  | 'memory'
  | 'distance'
  | 'wishes'
  | 'closing'

export interface LetterSection {
  id: string
  role: LetterSectionRole
  paragraphs: string[]
}

export interface BirthdayLetter {
  envelopePrompt: string
  envelopeActionLabel: string
  dateLine: string
  salutation: string
  sections: LetterSection[]
  signature: string
  postscript?: string
  completionLine: string
  closeActionLabel: string
}

export interface SurpriseReveal {
  epilogueTitle: string
  epilogueReturnLabel: string
  interceptWhisper: string
  starCue: string
  transitionLine: string
  secretPhotoAssetId: string
  secretPhotoCaption: string
  privateMessage: string[]
  continueLabel: string
}

export interface AudioTrackConfig {
  src: string
  title: string
  defaultVolume: number
  quietVolume: number
  finaleVolume: number
}

export interface BirthdayConfig {
  projectTitle: string
  tagline: string
  birthdayDate: string
  recipientName: string
  audio: AudioTrackConfig
  signal: {
    initialCopy: string
    orbHint: string
    revealMessage: string
    ctaLabel: string
  }
  finale: {
    wishPrompt: string
    candleHint: string
    greetingPrefix: string
    supportingMessage: string
    finalPersonalMessage: string
    replayLabel: string
  }
  scenes: SceneMeta[]
}
