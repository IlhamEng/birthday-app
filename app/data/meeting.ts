import type { StoryFrame } from '~/types/content'

export const meetingFrames: StoryFrame[] = [
  {
    id: 'frame-beginning',
    frameCode: '01A',
    chapterTitle: 'The Beginning',
    dateOrPeriod: '[FIRST_MEETING_DATE]',
    location: '[MEETING_LOCATION]',
    imageAssetId: 'meeting-frame-01',
    narrative:
      '[FIRST_MEETING_STORY — Describe how and where your paths first crossed, in your own words.]',
    caption: 'Where the reel begins.',
  },
  {
    id: 'frame-impression',
    frameCode: '02A',
    chapterTitle: 'The First Impression',
    dateOrPeriod: '[EARLY_PERIOD_OR_DATE]',
    narrative:
      '[FIRST_IMPRESSION — Share the first thought or detail that stayed with you after meeting her.]',
    caption: 'Something quiet that stayed.',
  },
  {
    id: 'frame-conversation',
    frameCode: '03A',
    chapterTitle: 'The First Conversation',
    dateOrPeriod: '[FIRST_CONVERSATION_DATE]',
    location: '[OPTIONAL_LOCATION]',
    imageAssetId: 'meeting-frame-02',
    narrative:
      '[FIRST_CONVERSATION — Recall the moment talking with her turned from brief words into real curiosity.]',
    caption: 'The first real thread between us.',
  },
  {
    id: 'frame-turning-point',
    frameCode: '04A',
    chapterTitle: 'The Little Turning Point',
    dateOrPeriod: '[TURNING_POINT_DATE]',
    imageAssetId: 'meeting-frame-03',
    narrative:
      '[TURNING_POINT — Describe the moment you realized she was no longer just someone you knew.]',
    caption: 'When everything tilted gently.',
  },
  {
    id: 'frame-unexpected-chapter',
    frameCode: '05A',
    chapterTitle: 'The Unexpected Chapter',
    dateOrPeriod: '[CHAPTER_DATE_OR_PERIOD]',
    narrative:
      '[UNEXPECTED_CHAPTER — Reflect on how naturally your lives became woven together from that point forward.]',
    caption: 'And somehow, here we are.',
  },
]
