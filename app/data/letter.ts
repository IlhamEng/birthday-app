import type { BirthdayLetter } from '~/types/content'

export const birthdayLetter: BirthdayLetter = {
  envelopePrompt: "There is something I couldn't fit into all these little memories.",
  envelopeActionLabel: 'Open the letter',
  dateLine: '[BIRTHDAY_DATE]',
  salutation: 'Dear [HER_NAME],',
  sections: [
    {
      id: 'letter-greeting',
      role: 'greeting',
      paragraphs: [
        '[PERSONAL_LETTER_GREETING — Open with a warm, sincere birthday greeting in your own voice.]',
      ],
    },
    {
      id: 'letter-appreciation',
      role: 'appreciation',
      paragraphs: [
        '[PERSONAL_LETTER_APPRECIATION — Tell her what you genuinely admire and appreciate about who she is.]',
      ],
    },
    {
      id: 'letter-memory',
      role: 'memory',
      paragraphs: [
        '[PERSONAL_LETTER_MEMORY — Reflect on a specific moment between the two of you that still makes you smile.]',
      ],
    },
    {
      id: 'letter-distance',
      role: 'distance',
      paragraphs: [
        '[PERSONAL_LETTER_DISTANCE — Speak honestly about what loving and caring for her across the distance means to you.]',
      ],
    },
    {
      id: 'letter-wishes',
      role: 'wishes',
      paragraphs: [
        '[PERSONAL_LETTER_WISHES — Share your heartfelt wishes for her year ahead, her peace, and her dreams.]',
      ],
    },
    {
      id: 'letter-closing',
      role: 'closing',
      paragraphs: [
        '[PERSONAL_LETTER_CLOSING — End with a sincere, grounded personal closing before your signature.]',
      ],
    },
  ],
  signature: 'Always yours,\n[MY_NAME]',
  postscript: '[OPTIONAL_PS — Short postscript or leave empty]',
  completionLine: "I think that's everything...",
  closeActionLabel: 'Close this little letter',
}
