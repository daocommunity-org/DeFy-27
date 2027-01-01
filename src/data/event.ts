// Event facts. Source: DeFy'27 sponsorship deck (Nov 2026).
// Times are pinned to IST so the countdown is right in every timezone.

export const EVENT = {
  name: "DeFy'27",
  edition: '4th edition',
  tagline: 'Defy the ordinary',
  dates: '9–10 January 2027',
  datesShort: '9–10 Jan 2027',
  venue: 'Kasturba Auditorium, VIT Chennai',
  city: 'VIT Chennai',
  format: '24-hour Web3 hackathon',
  /** Selection: Round 1 shortlists `perTrack` teams in each of the 3 tracks
   *  (`shortlisted` in all) to VIT Chennai. At the hackathon, judges pick the
   *  top `finalists` of those teams overall; they pitch, and judges pick a
   *  winner and a runner-up in each track (6 prizes). */
  perTrack: 10,
  shortlisted: 30,
  finalists: 10,
  /** Team registrations closed at 6:30 PM IST on 24 Dec; Round 1 submissions close later, at submissionsClose. Set true to bring the Register buttons back. */
  registrationOpen: false as boolean,
  registrationCloses: new Date('2026-12-24T18:30:00+05:30').getTime(),
  registrationClosesLabel: '24 December 2026, 6:30 PM IST',
  registrationClosesShort: '24 Dec',
  /** Round 1 (idea submission) window, as set on Unstop. */
  submissionsOpen: new Date('2026-11-11T23:59:00+05:30').getTime(),
  submissionsClose: new Date('2026-12-24T23:59:00+05:30').getTime(),
  submissionsCloseLabel: '24 December 2026, 11:59 PM IST',
  /** Hacking runs 11 AM to 11 AM; the event itself closes at 3:45 PM on Sunday (Run of Show, 9 Dec). */
  start: new Date('2027-01-09T11:00:00+05:30').getTime(),
  end: new Date('2027-01-10T11:00:00+05:30').getTime(),
  closes: new Date('2027-01-10T15:45:00+05:30').getTime(),
}

/** Read once on page load: Round 1 wording switches to "closed" by itself after the deadline. */
export const SUBMISSIONS_OPEN = Date.now() < EVENT.submissionsClose

const EVENT_SHORTLISTED = EVENT.shortlisted
const EVENT_PER_TRACK = EVENT.perTrack
const EVENT_FINALISTS = EVENT.finalists

export type Round = {
  id: string
  label: string
  when: string
  title: string
  body: string
  /** Phase window used to light up the live progress rail. */
  from: number
  to: number
}

export const ROUNDS: Round[] = [
  {
    id: 'r1',
    label: 'Round 1 · Online',
    when: '11 Nov – 24 Dec',
    title: 'Idea submission',
    body: `Every registered team answers the Round 1 questions on Unstop. Judges shortlist ${EVENT_PER_TRACK} teams per track, ${EVENT_SHORTLISTED} in all, and invite them to VIT Chennai.`,
    from: EVENT.submissionsOpen,
    to: EVENT.submissionsClose,
  },
  {
    id: 'r2',
    label: 'Round 2 · 9–10 Jan',
    when: '9–10 January',
    title: '24-hour hackathon',
    body: `Only the ${EVENT_SHORTLISTED} shortlisted teams build here, on campus, for 24 hours. From them, judges pick the top ${EVENT_FINALISTS} teams for the finals.`,
    from: EVENT.start,
    to: new Date('2027-01-10T14:00:00+05:30').getTime(),
  },
  {
    id: 'r3',
    label: 'Round 2 · finals',
    when: '10 January',
    title: 'Pitching finals',
    body: `The top ${EVENT_FINALISTS} teams pitch their prototype and business model to the judges, who pick a winner and a runner-up in each track.`,
    from: new Date('2027-01-10T14:00:00+05:30').getTime(),
    to: EVENT.closes,
  },
]

export const AGENDA = [
  { day: 'Sat 9 Jan', items: ['Inauguration', 'Speaker sessions', 'Hacking begins', 'Initial judging', 'Overnight hacking'] },
  { day: 'Sun 10 Jan', items: ['Final judging', 'Hacking ends', 'Top 10 pitch to the judges', 'Winner + runner-up per track'], highlight: 'Winner + runner-up per track' },
]

export const PILLARS = [
  { title: 'Build', body: 'Working Web3 prototypes, not slideware.' },
  { title: 'Pitch', body: 'A business model and an investor-style pitch to a judging panel.' },
  { title: 'Launch', body: `The top ${EVENT_FINALISTS} teams pitch to judges and partners, ready for partnership or investment.` },
]

// PROVISIONAL: DeFy'26's tracks carried forward. Swap once Core confirms '27 tracks.
/** `sponsor` puts a "Track sponsor" logo on the card. */
export type Track = { id: string; title: string; icon: 'coins' | 'globe' | 'spark'; body: string; sponsor?: { name: string; logo: string; href: string } }
export const TRACKS: readonly Track[] = [
  { id: 'defi', title: 'DeFi', icon: 'coins', body: 'Lending, liquidity, derivatives, payments. Rewire how value moves on-chain.', sponsor: { name: 'BharatLiquid', logo: '/logos/current/bharatliquid.svg', href: 'https://www.bharatliquid.xyz/?ref=A660FF4AD5' } },
  { id: 'public-goods', title: 'Public Goods', icon: 'globe', body: 'Infrastructure, identity, governance and access. The things everything else stands on.' },
  { id: 'open', title: 'Open Innovation', icon: 'spark', body: "No category and no ceiling. If it's on-chain and audacious, it belongs here.", sponsor: { name: 'Unity', logo: '/logos/current/unity.svg', href: 'https://unity.com' } },
]

/** What a Round 1 submission must cover, as published on Unstop. `help` is our plain-words hint. */
export const QUESTIONS = [
  { q: 'What problem are you solving?', help: 'Name who has the problem, how they cope with it today and why that falls short.' },
  { q: 'What is your solution?', help: 'Say what you will build and how someone would use it.' },
  { q: 'How does it fit your track?', help: 'Name one track and explain why your idea belongs there.' },
  { q: 'How does Web3 contribute to it?', help: 'Say what goes on-chain and what would be lost without it.' },
  { q: 'What is its business value and real-world impact?', help: 'Say who pays or benefits, and how it keeps running and grows after the hackathon.' },
]

/** The scored parameters set on the Unstop round. */
export const CRITERIA = ['Innovation and originality', 'Technical complexity', 'Feasibility', 'Real-world impact', 'Scalability and sustainability']

export const RULES = [
  { k: 'Web3', v: 'All projects must be Web3-based. The organisers may make an exception for an exceptionally strong project, case by case.' },
  { k: 'Team', v: 'Teams have 4 to 6 members. Every member joins the team on Unstop and completes registration.' },
  { k: 'Track', v: 'Pick one of the three tracks and find your own problem statement within it.' },
  { k: 'Qualifying', v: 'Only teams that qualify in Round 1 are invited to Round 2, which is the final round.' },
  { k: 'In person', v: 'Round 2 is offline at VIT Chennai. Shortlisted teams must RSVP and attend.' },
  { k: 'Same project', v: 'In Round 2 you build the project you proposed in Round 1, in the same track.' },
  { k: 'Full 24 hours', v: 'Every team in Round 2 hacks for the full 24 hours and is welcome to stay through the closing ceremony. Nobody is sent home during the event.' },
  { k: 'AI tools', v: 'You may use generative AI and LLM tools, such as ChatGPT, Claude or GitHub Copilot, to build your project.' },
  { k: 'Conduct', v: 'Everyone taking part follows the MLH Code of Conduct.' },
  { k: 'Photos', v: 'DeFy’27 and MLH take photos and videos at the venue and may publish them. By attending, you agree to this.' },
]

/** Judges for the Round 1 shortlist. Kept low-key on purpose: names and job roles only. */
export const ROUND1_JUDGES = [
  { name: 'Salil Shete', role: 'Associate Director, Business Analytics, Stellantis Financial Services' },
  { name: 'Shraddha Mehta', role: 'Associate Director, Stellantis Financial Services' },
  { name: 'Sravani Nagaruru', role: 'Senior QA Engineer, Advanity Technologies' },
  { name: 'Kameswara Prasad Mukkamala', role: 'Solution Architect & Technical Lead, Wipro' },
  { name: 'Saranya Saktikumar', role: 'Technical Lead & Solution Architect' },
  { name: 'Aswath Narayan Murthy', role: 'Data Analyst II, Healthcare Analytics, Centene Corporation' },
  { name: 'Vinuraj Vasudevapanicker Santhakumari', role: 'Principal Software Engineer, Microsoft' },
  { name: 'Nikita Dhole', role: 'Senior Software Engineer, Microsoft' },
  { name: 'Nikunj Gajjar', role: 'Principal Software Engineer, Motorola Solutions' },
  { name: 'Srinivasan Ramkumar', role: 'CRM Architect, Eureka Infotech' },
  { name: 'Rachal Ajjamada Jaya', role: 'Senior Business Analyst, Micron Technology' },
  { name: 'Ashok Apati', role: 'Digital Transformation Leader & Integration Lead' },
  { name: 'Pranati Abhyankar', role: 'Lead Analyst, Oracle ERP, Sherwin-Williams' },
  { name: 'Vibha Nair', role: 'Software Engineer (Application Architect), Sunray Enterprise' },
  { name: 'Naresh Padakanti', role: 'SAP Performance Engineer, Apple' },
  { name: 'Mohammad Khaliquzzama', role: 'Senior Telecom Engineer' },
  { name: 'Sadiskumar Vivekanandhan', role: 'Technical Project Lead, Acer America' },
  { name: 'Vamshi Krishna Kodithyala', role: 'Salesforce Development Manager, Archer Daniels Midland' },
  { name: 'Revanth Chimmani', role: 'Software Development Engineer II, Amazon Web Services' },
  { name: 'Antony Ronald Reagan Panguraj', role: 'Senior Front End Engineer' },
]

export const FAQS = [
  { q: 'Can I still register?', a: `No. Team registrations closed on ${EVENT.registrationClosesLabel}.${SUBMISSIONS_OPEN ? ` Teams that are already registered can submit Round 1 until ${EVENT.submissionsCloseLabel}.` : ''}` },
  { q: 'I’ve registered. What do I do now?', a: `${SUBMISSIONS_OPEN ? `Answer the Round 1 questions on Unstop and submit by ${EVENT.submissionsCloseLabel}.` : `Round 1 submissions closed on ${EVENT.submissionsCloseLabel}.`} Registering alone doesn’t enter you into shortlisting. Make sure every member has checked in at https://checkin.daocommunity.in with the same email they used on Unstop (a different email means the registration isn’t counted). Shortlisted teams will be notified.` },
  { q: 'Is Round 1 online or offline?', a: `Online. ${SUBMISSIONS_OPEN ? 'It is running now on Unstop, so you don’t need to travel for it.' : 'It ran on Unstop and is now closed.'} Only Round 2, the final round, is held in person at VIT Chennai.` },
  { q: 'Does my project have to be Web3?', a: 'Yes, all projects must be Web3-based. The organisers may make an exception for an exceptionally strong project, but that is decided case by case.' },
  { q: 'What will I be asked in Round 1?', a: 'Your submission must cover five things: the problem, your solution, how it fits your track, how Web3 contributes, and its business value and real-world impact.' },
  { q: 'Do I need a working prototype for Round 1?', a: 'No. Round 1 is an idea submission. You build the working solution in Round 2, at the 24-hour hackathon.' },
  { q: 'Is there a given problem statement?', a: 'You choose one of the three tracks (DeFi, Public Goods or Open Innovation) and identify your own problem statement within it.' },
  { q: 'How is Round 1 judged?', a: `On ${CRITERIA.map((c) => c.toLowerCase()).join(', ')}.` },
  { q: 'Who judges Round 1?', a: `A panel of ${ROUND1_JUDGES.length} industry professionals from companies including Microsoft, Amazon Web Services, Apple, Wipro and Motorola Solutions. Our strategic partner PurpleRain sourced the panel. Every name and role is listed under Selection.` },
  {
    q: 'How does selection work?',
    a: `From Round 1, judges shortlist ${EVENT_PER_TRACK} teams in each track, ${EVENT_SHORTLISTED} in all. Those teams RSVP and build for 24 hours at VIT Chennai in Round 2. From those ${EVENT_SHORTLISTED}, judges pick the top ${EVENT_FINALISTS} teams, who pitch to the judges for a winner and runner-up spot in each track. You can’t reach the finals without being shortlisted and attending. Every shortlisted team hacks for the full 24 hours and is welcome to stay for the closing ceremony, whether or not it reaches the finals.`,
  },
  { q: 'What happens if we’re shortlisted?', a: 'You’ll be notified, and your team then completes the RSVP to confirm it will attend Round 2 in person.' },
  { q: 'Can we change our idea after Round 1?', a: 'No. The project you build in Round 2 must match your Round 1 submission and the track you chose.' },
  { q: 'Who can take part?', a: 'Undergraduate and postgraduate students, including engineering, management, arts, commerce, sciences, law and medical.' },
  { q: 'How big can my team be?', a: 'Teams of 4 to 6. Mix developers, designers and someone who can pitch the business: judges score both.' },
  { q: 'Is there an entry fee?', a: 'No. Registering and competing are both free.' },
  { q: 'When and where is DeFy’27?', a: `Round 1 is online, with submissions closing on ${EVENT.submissionsCloseLabel}. Round 2 runs 9–10 January 2027 at Kasturba Auditorium, VIT Chennai. Dates are tentative: any change will be announced on Unstop.` },
  { q: 'What do the top 10 teams pitch?', a: 'Both the working prototype and the business behind it, in an investor-style pitch to the judges. The judges then pick a winner and a runner-up in each track.' },
  { q: 'Can I use AI tools?', a: 'Yes. You may use generative AI and LLM tools, such as ChatGPT, Claude or GitHub Copilot, to build your project.' },
  { q: 'Will I be photographed?', a: 'Yes. DeFy’27 and Major League Hacking (MLH) take photos and videos at the venue and may publish them on their websites and social media. By attending, you agree to this.' },
  { q: 'Is there a code of conduct?', a: 'Yes. DeFy’27 follows the MLH Code of Conduct. Every participant, mentor, judge and sponsor agrees to it when they take part.' },
  { q: 'Who organises DeFy?', a: 'The DAO Community and BIC, VIT Chennai’s entrepreneurship club. DeFy’27 is the 4th edition.' },
]

/** Confirmed speakers, judges and mentors. Empty slots on the homepage show
 *  "Revealing soon" until there are four people here. */
export type Person = { name: string; role: string; kind: 'Guest speaker' | 'Speaker' | 'Judge' | 'Mentor'; org: string; orgLogo?: string; session?: string }
export const PEOPLE: Person[] = [
  { name: 'BharatLiquid', role: 'Strategic Partner talk at the opening', kind: 'Speaker', org: 'BharatLiquid', orgLogo: '/logos/current/bharatliquid.svg', session: 'Sat 9 Jan · 10:10 AM' },
]
