import type { FutureWish } from '~/types/content'

export const futureWishes: FutureWish[] = [
  {
    id: 'wish-place',
    category: '01 · A Place',
    title: 'A place I want to visit with you',
    teaser: '[FUTURE_PLACE_TEASER — Optional short place or mood]',
    explanation:
      '[FUTURE_WISH_01 — Share why you want to stand somewhere new together and take in the view side by side.]',
    skyWarmthStep: 0.25,
  },
  {
    id: 'wish-meal',
    category: '02 · A Table',
    title: 'A meal I want to share with you',
    teaser: '[FUTURE_MEAL_TEASER — Warm food, unhurried talk]',
    explanation:
      '[FUTURE_WISH_02 — Describe a quiet dinner, coffee, or homemade meal you hope to share without watching the clock.]',
    skyWarmthStep: 0.5,
  },
  {
    id: 'wish-simple-day',
    category: '03 · A Simple Day',
    title: 'A simple day I want to spend with you',
    teaser: 'Nowhere urgent to be',
    explanation:
      '[FUTURE_WISH_03 — Describe an unhurried ordinary day together—walking, errands, quiet laughter, nothing rushed.]',
    skyWarmthStep: 0.75,
  },
  {
    id: 'wish-ordinary-moments',
    category: '04 · Always Ahead',
    title: 'A thousand ordinary moments I hope we get to experience',
    teaser: 'All the small things in between',
    explanation:
      '[FUTURE_WISH_04 — Share your grounded, sincere hope for the small everyday chapters still waiting for the two of you.]',
    skyWarmthStep: 1.0,
  },
]
