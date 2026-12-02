import type { DistanceStory } from '~/types/content'

export const distanceStory: DistanceStory = {
  headline:
    'Different skies. Different places. Yet somehow, you still find your way into my everyday.',
  subheadline: 'Between two places, every quiet call and small check-in becomes a bridge.',
  leftOrbLabel: '[MY_NAME_OR_INITIAL]',
  rightOrbLabel: '[HER_NAME_OR_INITIAL]',
  dragHintDesktop: 'Draw either light closer—or tap the stars along the line',
  tapHintMobile: 'Tap to bring our lights closer',
  convergenceMessage:
    "Distance changes where we are. It doesn't erase what we've shared.",
  convergenceSubtext: '[LDR_CLOSING_NOTE — One personal sentence about staying connected across miles]',
  vignettes: [
    {
      id: 'ldr-calls',
      label: 'Late Nights',
      title: 'The calls that made the hours disappear',
      story: '[LDR_STORY_01 — Share a real memory of your late-night calls or long conversations.]',
      arcPosition: 0.2,
    },
    {
      id: 'ldr-ordinary',
      label: 'Ordinary Days',
      title: 'Small moments in the middle of busy days',
      story: '[LDR_STORY_02 — Mention the little messages or updates that keep you close during the day.]',
      arcPosition: 0.4,
    },
    {
      id: 'ldr-missing',
      label: 'Across Miles',
      title: 'The quiet ache of wishing you were right here',
      story: '[LDR_STORY_03 — Express honestly what missing her feels like on ordinary evenings.]',
      arcPosition: 0.6,
    },
    {
      id: 'ldr-closer',
      label: 'What Stays',
      title: 'Memories that make the distance feel smaller',
      story: '[LDR_STORY_04 — Name a shared memory or ritual that shrinks the distance between you.]',
      arcPosition: 0.8,
    },
  ],
}
