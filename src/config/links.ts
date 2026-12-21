// The ONLY place outbound CTA links live (DEFY27-BUILD-SPEC.md §10).
// A null value means "we don't have it yet": every component that reads
// one renders its own fallback (disabled or hidden), never a dead link.
// Got the link? Edit one line here, redeploy, done.

export const LINKS = {
  /** Registrations are OPEN. Paste the registration URL here (Devfolio, Unstop, form…).
   *  While it's null, Register buttons scroll to the #register block on the homepage. */
  register: 'https://unstop.com/o/d7bXJy5' as string | null,
  /** Shown on Register buttons: "Register on Unstop". */
  registerPlatform: 'Unstop',
  /** WhatsApp community. null → button hidden. */
  whatsappCommunity: 'https://chat.whatsapp.com/HM7x66noOUj1Ab8qtXXOqP' as string | null,
  /** Heap Heap Hurray signup (their tracking link for our site and socials; signups are counted through it). */
  newsletter: 'https://dub.sh/i7rsRPz',
  /** Participant check-in. Every member checks in with the same email they used on Unstop. */
  checkin: 'https://checkin.daocommunity.in',
  /** BharatLiquid referral link (our strategic partner; sign-ups are tracked through it). Required step for every participant. */
  bharatliquidReferral: 'https://www.bharatliquid.xyz/?ref=A660FF4AD5',
  /** ElevenLabs hacker guide (their docs links + hacker feedback form). Share with every participant. */
  elevenlabsGuide: 'https://docs.google.com/document/d/1mCh5MtOzBw0aJpurQVUmIVFfPMAHW3MjNemE-LNiMto/edit?usp=sharing',
  /** Adaption referral link (their tracking for our participants). Share with every participant. */
  adaptionReferral: 'https://adaptionlabs.ai/app/auth/referral?ref=400d1a4214f7ca481c6b12b6',
  /** Adaption's short product walkthrough video. */
  adaptionWalkthrough: 'https://drive.google.com/file/d/1B7-xNt6iC5W-F-X0P4BMy9-3oJQ844M3/view?usp=sharing',
  /** Adaption's step-by-step guide to training a model in their app. */
  adaptionGuide: 'https://docs.adaptionlabs.ai/tutorials/autoscientist-app-walkthrough/',
  /** Shortlisted teams after Round 1. null → button hidden. */
  shortlistedTeams: null as string | null,
  /** MLH 2027 season trust badge target (India is in MLH's APAC region). */
  mlhBadge: 'https://mlh.io/apac?utm_source=apac-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=white',
  /** MLH Code of Conduct. */
  mlhCodeOfConduct: 'https://mlh.io/code-of-conduct',
  /** Sponsorship deck PDF served from /public. Set to null to stop offering it. */
  sponsorDeck: '/DeFy27-Sponsorship-Deck.pdf' as string | null,
}

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/daovitcc/' },
  { label: 'Instagram', href: 'https://www.instagram.com/daovitcc/' },
  { label: 'X', href: 'https://x.com/daovitcc' },
] as const

export const CONTACT = {
  emails: ['chennai.daocommunity@vit.ac.in', 'bic.vitchennai@gmail.com'],
  phones: [
    { name: 'Nitish Kumar', number: '+91 92824 28826' },
    { name: 'Srivats', number: '+91 98409 82968' },
  ],
  handles: ['@daocommunity_', '@bic_vitc'],
}
