import type { PersonProfile } from '~/types/content'

export const herProfile: PersonProfile = {
  name: '[HER_NAME]',
  nickname: '[NICKNAME]',
  headline: 'The Universe Is You',
  intro:
    'Before any dates, miles, or photographs, this story begins with the quiet wonder of who you are—and the small, unmistakable ways you make ordinary days brighter.',
  primaryPortraitAssetId: 'her-portrait-primary',
  secondaryPortraitAssetId: 'her-portrait-secondary-01',
  notes: [
    {
      id: 'note-laugh',
      label: '01 · Small Joy',
      preview: 'The way you laugh at the smallest things.',
      detail: '[PERSONAL_OBSERVATION_01 — Edit with a real detail about her laugh or warmth]',
      annotation: 'my favorite sound',
      pinPosition: 'top-left',
    },
    {
      id: 'note-conversation',
      label: '02 · Ordinary Days',
      preview: 'How you make an ordinary conversation feel special.',
      detail: '[PERSONAL_OBSERVATION_02 — Edit with what makes talking with her feel effortless]',
      pinPosition: 'top-right',
    },
    {
      id: 'note-unnoticed',
      label: '03 · Quiet Details',
      preview: "Little things you probably don't even realize I notice.",
      detail: '[PERSONAL_OBSERVATION_03 — Edit with a habit or small gesture only you notice]',
      annotation: 'always noticed',
      pinPosition: 'mid-right',
    },
    {
      id: 'note-character',
      label: '04 · Who You Are',
      preview: '[PERSONAL_APPRECIATION_TITLE — Edit with a quality you admire in her]',
      detail: '[PERSONAL_OBSERVATION_04 — Edit with something genuine you appreciate about her heart or mind]',
      pinPosition: 'bottom-left',
    },
  ],
}
