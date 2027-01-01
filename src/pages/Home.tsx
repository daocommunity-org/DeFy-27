import { Countdown } from '../components/Countdown'
import { Icon } from '../components/Icon'
import { DefyWordmark, Mark27 } from '../components/Marks'
import { Gallery } from '../components/Gallery'
import { Guide } from '../components/Guide'
import { Wire } from '../components/Wire'
import { DotMatrix, GlyphField, PixelCluster } from '../components/Pixel'
import { Accordion, Button, CountUp, Frame, RegisterButton, SectionHead, Stars } from '../components/ui'
import { LINKS } from '../config/links'
import { DEFY26 } from '../data/archive'
import { AGENDA, EVENT, FAQS, PEOPLE, PILLARS, ROUND1_JUDGES, ROUNDS, SUBMISSIONS_OPEN, TRACKS } from '../data/event'
import { ALL_BRANDS, COMMUNITY, CURRENT_SPONSORS, ORGANIZERS, type CurrentSponsor } from '../data/sponsors'
import { AUDIENCE } from '../data/sponsorship'
import { useNow } from '../lib/hooks'
import { Link } from '../lib/router'

/* bitmaps for the block shapes ('#' = one cell) */
const BLK_D = ['####....', '####....', '########', '..######', '....####']

/* ── hero: centred, framed by the live mosaic ───────────────────── */

const FACTS = [
  { k: 'When', g: '◎', v: '9–10 Jan 2027' },
  { k: 'Where', g: '□', v: 'VIT Chennai' },
  { k: 'Teams', g: '✕', v: '4–6 builders' },
  { k: 'Entry', g: '+', v: 'Free', hl: true },
]

/* partners grouped by role, in list order (the hero's bottom band).
   The strategic partners sit apart, bigger, at the band's left. */
const LEAD_ROLE = 'Strategic Partner'
const LEAD = CURRENT_SPONSORS.filter((s) => s.role === LEAD_ROLE)
const PARTNER_GROUPS = CURRENT_SPONSORS.filter((s) => s.role !== LEAD_ROLE).reduce<{ role: string; list: CurrentSponsor[] }[]>((acc, s) => {
  const g = acc.find((x) => x.role === s.role)
  if (g) g.list.push(s)
  else acc.push({ role: s.role, list: [s] })
  return acc
}, [])

function Hero() {
  return (
    <section className="hx" id="home">
      <div className="hx__art" aria-hidden="true">
        <div className="hx__field" data-speed="-0.1">
          <GlyphField cell={26} solids={false} />
        </div>
      </div>

      <div className="wrap hx__top">
        <a className="hx__status" href={SUBMISSIONS_OPEN ? LINKS.register ?? '/#guide' : '/#selection'} {...(SUBMISSIONS_OPEN && LINKS.register ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <span className="hx__dot" aria-hidden="true" />
          Regs closed <i>·</i> <b>{SUBMISSIONS_OPEN ? 'submit by 11:59 PM' : 'shortlisting on'}</b>
        </a>
        <ul className="hx__facts">
          {FACTS.map((f) => (
            <li key={f.k} className={f.hl ? 'is-hl' : undefined}>
              <span aria-hidden="true">{f.g}</span>
              {f.v}
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap hx__main">
        <p className="hx__eyebrow">24-hour Web3 &amp; blockchain hackathon · {EVENT.edition}</p>
        <h1 className="hx__mark">
          <DefyWordmark className="hx__defy" title="" />
          <Mark27 className="hx__27" title="" />
          <span className="sr">DeFy&rsquo;27: 24-hour Web3 and blockchain hackathon at VIT Chennai</span>
        </h1>
        <div className="hx__row">
          <p className="hx__title">
            24 hours to build the next block of Web3, <span className="lime">and the business that runs on it.</span>
          </p>
          <div className="hx__cta">
            <Button to="/shortlisted" size="lg" icon="right">
              Shortlisted? Click here
            </Button>
            <Link to="/sponsor" className="hero__link">
              Sponsor DeFy&rsquo;27 <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <a className="hnews hx__news" href={LINKS.newsletter} target="_blank" rel="noopener noreferrer">
          <img className="hnews__mark" src="/logos/current/heapheaphurray-mark.png" alt="" width="16" height="16" />
          <span>
            Newsletter partner <b>Heap Heap Hurray</b>: the tech actually worth knowing. <u>Subscribe free</u>
          </span>
        </a>
      </div>

      <div className="hx__band">
        <div className="wrap hx__band-in">
          <div className="hx__lead">
            <span className="hx__role">{LEAD_ROLE}s</span>
            <span className="hx__logos">
              {LEAD.map((b) => (
                <a key={b.name} href={b.href} target="_blank" rel="noopener noreferrer" title={`${b.name}, ${b.role}`} className="hx__logo hx__logo--lead">
                  <img src={b.logo} alt={b.name} className={`hx__img hx__img--lead hx__img--${b.name.toLowerCase().replace(/\W+/g, '')}`} />
                </a>
              ))}
            </span>
          </div>
          <ul className="hx__groups">
            {PARTNER_GROUPS.map((g) => (
              <li key={g.role} className={`hx__group${g.list.length > 1 ? ' hx__group--pair' : ''}`}>
                <span className="hx__role">{g.role.replace(/ (Partner|Sponsor)$/, '')}</span>
                <span className="hx__logos">
                  {g.list.map((b) => (
                    <a key={b.name} href={b.href} target="_blank" rel="noopener noreferrer" title={`${b.name}, ${b.role}`} className={`hx__logo hx__logo--w${b.weight}`}>
                      <img src={b.logo} alt={b.name} className={`hx__img hx__img--${b.name.toLowerCase().replace(/\W+/g, '')}`} />
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ── DeFy'26 in photos, right under the hero ─────────────────── */

function Photos() {
  return (
    <Frame id="photos" className="photos">
      <SectionHead eyebrow="DeFy’26 · last edition" title="This is what 24 hours at DeFy looks like" aside={<Link to="/archive" className="textlink">Past editions <Icon name="right" /></Link>} />
      <Gallery />
    </Frame>
  )
}

/* ── about ────────────────────────────────────────────────────── */

function About() {
  return (
    <Frame id="about" className="about">
      <div className="about__deco" data-speed="0.22">
        <PixelCluster map={BLK_D} />
      </div>
      <div className="about__grid">
        <div>
          <SectionHead n="01" eyebrow="What is DeFy" title="Built like a startup. Judged like one too." />
          <p className="lede" data-reveal>
            DeFy is a {EVENT.format} by The DAO Community and BIC at {EVENT.city}. You don&rsquo;t just ship a working prototype: you ship the business model behind it and pitch both to a judging panel.
          </p>
          <ul className="pillars" data-reveal>
            {PILLARS.map((p) => (
              <li key={p.title}>
                <span className="pillars__k">{p.title}</span>
                <span>{p.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="statpanel chamfer" data-reveal>
          <div className="statpanel__row">
            <span className="statpanel__v">
              <CountUp value={DEFY26.headline.value} suffix="+" />
            </span>
            <span className="statpanel__k">team submissions at DeFy&rsquo;26</span>
          </div>
          <div className="statpanel__row">
            <span className="statpanel__v">{EVENT.shortlisted}</span>
            <span className="statpanel__k">teams shortlisted to build at VIT Chennai, {EVENT.perTrack} per track</span>
          </div>
          <div className="statpanel__row">
            <span className="statpanel__v">{EVENT.finalists}</span>
            <span className="statpanel__k">teams picked from those {EVENT.shortlisted} to pitch for a winner and runner-up in each track</span>
          </div>
          <div className="statpanel__row">
            <span className="statpanel__v">
              4<sup>th</sup>
            </span>
            <span className="statpanel__k">edition of DeFy</span>
          </div>
        </div>
      </div>
    </Frame>
  )
}

/* ── tracks ───────────────────────────────────────────────────── */

const TRACK_DOTS = [
  ['##..', '####', '.###', '..##'],
  ['.##.', '####', '####', '.##.'],
  ['#..#', '.##.', '.##.', '#..#'],
]

function Tracks() {
  return (
    <Frame id="tracks" tone="raised">
      <SectionHead n="03" eyebrow="Tracks" title="Pick your battleground" sub="Full briefs drop to registered teams first, along with sponsor problem statements and their bounties." />
      <div className="tracks rail-m">
        {TRACKS.map((t, i) => (
          <article key={t.id} className="track chamfer" data-reveal style={{ ['--i' as string]: i }}>
            <div className="track__top">
              <span className="track__id">TRK-0{i + 1}</span>
              <DotMatrix pattern={TRACK_DOTS[i]} className="track__dots" />
            </div>
            <h3 className="track__name">{t.title}</h3>
            <p className="track__body">{t.body}</p>
            {t.sponsor && (
              <a className="track__sponsor" href={t.sponsor.href} target="_blank" rel="noopener noreferrer">
                <span>Track sponsor</span>
                <img src={t.sponsor.logo} alt={t.sponsor.name} loading="lazy" />
              </a>
            )}
            <span className="track__go">
              <Icon name={t.icon} />
              <span>Build here</span>
              <Icon name="arrow" />
            </span>
          </article>
        ))}
      </div>
      <p className="swipe" aria-hidden="true">Swipe through the tracks</p>
      <a className="xtrack chamfer" href={LINKS.adaptionReferral} target="_blank" rel="noopener noreferrer" data-reveal>
        <span className="xtrack__k">Bounty · open to every track</span>
        <img className="xtrack__logo" src="/logos/current/adaption.svg" alt="Adaption" loading="lazy" />
        <span className="xtrack__body">
          <strong>Adaption bounty.</strong> Train your own AI model on Adaption and build it into your project. The best build on Adaption wins $1,000 in credits and 3 months of Builder access for each member, plus swag.
        </span>
        <span className="xtrack__go">
          Get 1,250 free credits <Icon name="arrow" />
        </span>
      </a>
      <a className="xtrack chamfer" href="https://unity.com" target="_blank" rel="noopener noreferrer" data-reveal>
        <span className="xtrack__k">Bounty · open to every track</span>
        <img className="xtrack__logo" src="/logos/current/unity.svg" alt="Unity" loading="lazy" />
        <span className="xtrack__body">
          <strong>Unity bounty.</strong> Build with Unity in your project. The best project built using Unity wins a separate ₹8,000 bounty, on top of the track prizes.
        </span>
        <span className="xtrack__go">
          Explore Unity <Icon name="arrow" />
        </span>
      </a>
    </Frame>
  )
}

/* ── prizes + perks ───────────────────────────────────────────── */

const PERKS = [
  { k: 'Entry', v: 'Free', d: 'No fee to register, no fee to compete.' },
  { k: 'Bounties', v: 'Sponsor problem statements', d: 'Partners fund their own challenges, with prizes on top of the main pool.' },
  { k: 'Mentors', v: 'Industry judges & mentors', d: 'Partners sit on the judging panel and run workshops and talks.' },
  { k: 'Careers', v: 'Get hired', d: 'Hiring partners see your work, your GitHub and your LinkedIn.' },
  { k: 'Swag', v: 'Stickers & swag', d: 'Stickers and swag for every team at the venue.' },
  { k: 'Network', v: 'Investor-style pitch', d: 'The top 10 teams pitch to people who back startups.' },
]

/** Credits are per member, so the $ totals assume full teams of 6:
 *  ElevenLabs 6 × ($297 Pro + $897 Scale) + Adaption 6 × $1,000 = $13,164,
 *  plus Crouton's per-team credits, 3 tracks × ($2,000 + $1,000 + $300) = $9,900.
 *  Total $23,064. */
const PRIZE_LINES = [
  { k: 'Cash', v: 'Each track (DeFi, Public Goods and Open Innovation): ₹15,000 for the winner and ₹6,000 for the runner-up.' },
  { k: 'Unity', v: '₹8,000 bounty for the best project built using Unity.' },
  { k: 'Crouton', v: 'Top 3 teams in every track: $2,000, $1,000 and $300 in Crouton Digital infrastructure credits ($9,900 in all).' },
  { k: 'ElevenLabs', v: 'Overall winning team: 3 months of Pro per member ($297 each). Best project built with ElevenLabs: 3 months of Scale per member ($897 each).' },
  { k: 'Adaption', v: 'Adaption bounty winner: $1,000 in credits and 3 months of Builder access per member, plus Adaption swag.' },
  { k: 'Everyone', v: '1 month of ElevenLabs Creator free, and 1,250 Adaption credits when you sign up through our link.' },
]

function Prizes() {
  return (
    <Frame id="prizes">
      <SectionHead n="04" eyebrow="Prizes & perks" title="What’s on the table" />
      <div className="prizes">
        <div className="pool chamfer" data-reveal>
          <span className="pool__k">Prize pool</span>
          {/* Cash: 3 × (₹15,000 + ₹6,000) + ₹8,000 Unity bounty = ₹71,000, plus $23,064 in credits ≈ ₹21.4 lakh+ at ₹92.8/$; shown as 20 lakh+ to stay true if the rate moves. */}
          <span className="pool__v">₹20 Lakh+</span>
          <span className="pool__plus">in cash and sponsor credits</span>
          <span className="pool__s">The pool is cash plus sponsor credits, so not all of it is cash. Credits come from ElevenLabs, Adaption, Crouton Digital and other sponsors.</span>
          <ul className="pool__list">
            {PRIZE_LINES.map((p) => (
              <li key={p.k}>
                <span className="pool__lk">{p.k}</span>
                <span>{p.v}</span>
              </li>
            ))}
          </ul>
          <GlyphField cell={18} density={0.92} className="pool__field" />
        </div>
        <ul className="perks">
          {PERKS.map((p, i) => (
            <li key={p.k} className="perk" data-reveal style={{ ['--i' as string]: i }}>
              <span className="perk__k">{p.k}</span>
              <span className="perk__v">{p.v}</span>
              <span className="perk__d">{p.d}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

/* ── how it works: pinned horizontal chain ────────────────────── */

const STEP_MAPS = [
  ['#..', '##.', '###'],
  ['###', '#.#', '###'],
  ['##.', '###', '.##'],
  ['###', '###', '###'],
]

function HowItWorks() {
  const now = useNow(60_000)
  const steps = [
    { id: 'reg', when: `Until ${EVENT.registrationClosesShort}`, title: 'Register your team', body: `Form a team of 4–6 and register on Unstop by ${EVENT.registrationClosesLabel}. Entry is free.`, from: 0, to: EVENT.registrationCloses, cta: true },
    ...ROUNDS.map((r) => ({ id: r.id, when: r.when, title: r.title, body: r.body, from: r.from, to: r.to, cta: false })),
  ]
  return (
    <section className="how" id="how" data-hscroll>
      <div className="how__sticky">
        <div className="wrap how__head">
          <SectionHead n="05" eyebrow="Timeline" title="Four blocks to the win" />
          <div className="how__bar" aria-hidden="true">
            <span />
          </div>
        </div>
        <ol className="how__track rail-m" data-htrack>
          {steps.map((s, i) => {
            const state = now >= s.to ? 'done' : now >= s.from ? 'live' : 'next'
            return (
              <li key={s.id} className={`step step--${state}`}>
                <div className="step__top">
                  <span className="step__n">0{i}</span>
                  <span className={`step__st step__st--${state}`}>{state === 'live' ? (s.id === 'reg' ? 'Open now' : 'Live') : state === 'done' ? 'Done' : s.when}</span>
                </div>
                <PixelCluster map={STEP_MAPS[i]} className="step__pix" tone={state === 'live' ? 'lime' : 'ink'} />
                <h3 className="step__title">{s.title}</h3>
                <p className="step__body">{s.body}</p>
                {s.cta && <RegisterButton label="Register" />}
                {i < steps.length - 1 && <span className="step__link" aria-hidden="true" />}
              </li>
            )
          })}
        </ol>
        <p className="swipe swipe--pad" aria-hidden="true">Swipe through the steps</p>
      </div>
    </section>
  )
}

/* ── selection: laid out explicitly ───────────────────────────── */

function Selection() {
  const steps = [
    { k: 'Step 1', t: 'Register', d: `Every team registers on Unstop by ${EVENT.registrationClosesLabel}. Entry is free.`, who: 'All teams' },
    { k: 'Step 2', t: 'Round 1 · online', d: 'Every registered team answers the Round 1 questions on Unstop, from anywhere.', who: 'All teams' },
    { k: 'Step 3', t: 'Shortlist', d: `Judges shortlist the top ${EVENT.perTrack} teams in each track. Only these ${EVENT.shortlisted} teams are invited to VIT Chennai, and each must RSVP.`, who: `${EVENT.perTrack} per track` },
    { k: 'Step 4', t: 'Round 2 · on campus', d: `The ${EVENT.shortlisted} shortlisted teams build their prototype and pitch deck on campus, overnight.`, who: `${EVENT.shortlisted} teams` },
    { k: 'Step 5', t: 'Top 10', d: `From the ${EVENT.shortlisted} teams on campus, judges pick the top ${EVENT.finalists} overall.`, who: `${EVENT.finalists} teams` },
    { k: 'Step 6', t: 'Pitch + winners', d: `The top ${EVENT.finalists} pitch to the judges, who pick a winner and runner-up in each track.`, who: '2 per track' },
  ]
  return (
    <Frame id="selection">
      <SectionHead n="06" eyebrow="Selection" title="Exactly how teams reach the finals" sub="No guesswork. The top 10 come only from the shortlisted teams who build at VIT Chennai." />
      <ol className="funnel">
        {steps.map((s, i) => (
          <li key={s.k} className={`funnel__row${i === 4 ? ' is-key' : ''}`} style={{ ['--w' as string]: `${100 - i * 9}%`, ['--i' as string]: i }} data-reveal>
            <span className="funnel__k">{s.k}</span>
            <span className="funnel__t">{s.t}</span>
            <span className="funnel__d">{s.d}</span>
            <span className="funnel__who">{s.who}</span>
          </li>
        ))}
      </ol>
      <p className="funnel__note" data-reveal>
        <strong>Important:</strong> the top {EVENT.finalists} teams are chosen only from the {EVENT.shortlisted} shortlisted teams that come to VIT Chennai and take part in the 24-hour hackathon. If your team isn&rsquo;t shortlisted in Round 1, or doesn&rsquo;t attend the hackathon, it can&rsquo;t reach the finals.
      </p>
      <div className="r1j" id="round1-judges">
        <p className="r1j__k">Judges for the Round 1 shortlist <span>· sourced by our partner PurpleRain</span></p>
        <ul>
          {ROUND1_JUDGES.map((j) => (
            <li key={j.name}>
              <span>{j.name}</span> {j.role}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

/* ── schedule ─────────────────────────────────────────────────── */

function Schedule() {
  return (
    <Frame id="schedule">
      <SectionHead n="07" eyebrow="Schedule" title="Two days, one night" sub={`${EVENT.dates} · ${EVENT.venue}. Exact timings go out to shortlisted teams.`} />
      <div className="sched">
        {AGENDA.map((d, di) => (
          <div key={d.day} className="sched__day chamfer" data-reveal style={{ ['--i' as string]: di }}>
            <p className="sched__h">
              <span>Day {di + 1}</span>
              {d.day}
            </p>
            <ol>
              {d.items.map((it) => (
                <li key={it} className={it === d.highlight ? 'is-hl' : ''}>
                  <span className="sched__dot" aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/* ── people (honest placeholders) ─────────────────────────────── */

function People() {
  const open = ['Judge', 'Mentor', 'Speaker', 'Judge'].slice(PEOPLE.length)
  return (
    <Frame id="people" tone="raised">
      <SectionHead n="08" eyebrow="Judges, mentors & speakers" title="The room you’ll pitch to" sub="Founders, investors and builders from the companies backing DeFy. More names drop soon, so watch our socials." />
      <div className="people rail-m">
        {PEOPLE.map((p, i) => (
          <article key={p.name} className="person person--on chamfer" data-reveal style={{ ['--i' as string]: i }}>
            <div className="person__img">
              {p.orgLogo ? <img src={p.orgLogo} alt={p.org} className="person__org" /> : <DotMatrix pattern={['.####.', '##..##', '##..##', '.####.', '......', '######', '######']} />}
              <span className="person__kind">{p.kind}</span>
            </div>
            <span className="person__name person__name--on">{p.name}</span>
            <span className="person__meta">{p.role}</span>
            {p.session && <span className="person__session">{p.session}</span>}
          </article>
        ))}
        {open.map((r, i) => (
          <div key={i} className="person chamfer" data-reveal style={{ ['--i' as string]: PEOPLE.length + i }}>
            <div className="person__img">
              <DotMatrix pattern={['.####.', '##..##', '##..##', '.####.', '......', '######', '######']} />
            </div>
            <span className="person__role">{r}</span>
            <span className="person__name">Revealing soon</span>
          </div>
        ))}
      </div>
      <p className="swipe" aria-hidden="true">Swipe to see who&rsquo;s confirmed</p>
    </Frame>
  )
}

/* ── sponsors: this year big, a pitch band for new ones ───────── */

function Partner({ s, size }: { s: CurrentSponsor; size: 'lg' | 'md' }) {
  return (
    <a className={`partner partner--${size} chamfer`} href={s.href} target="_blank" rel="noopener noreferrer">
      <span className="partner__role">{s.role}</span>
      <span className="partner__logo">
        <img src={s.logo} alt={s.name} loading="lazy" />
      </span>
      <span className="partner__name">
        {s.name}
        <Icon name="arrow" />
      </span>
    </a>
  )
}

/* the newsletter partner: signups through their link are what the deal pays on */
function Newsletter() {
  return (
    <div className="news chamfer" data-reveal>
      <img className="news__logo" src="/logos/current/heapheaphurray.png" alt="Heap Heap Hurray" loading="lazy" />
      <div className="news__copy">
        <p className="news__k">Official Newsletter Partner</p>
        <h3 className="news__t">Heap Heap Hurray</h3>
        <p className="news__d">The tech newsletter written for India, not San Francisco: one free email every weekday morning, read on 100+ Indian campuses.</p>
      </div>
      <div className="news__cta">
        <a className="btn btn--lime" href={LINKS.newsletter} target="_blank" rel="noopener noreferrer">
          <span>Subscribe free</span>
          <Icon name="arrow" className="btn__ico" />
        </a>
        <p className="news__note">Then click the confirmation link in your inbox, or nothing arrives.</p>
      </div>
    </div>
  )
}

function Sponsors() {
  const main = CURRENT_SPONSORS.filter((s) => s.weight === 3)
  const rest = CURRENT_SPONSORS.filter((s) => s.weight < 3)
  return (
    <Frame id="sponsors">
      <SectionHead n="09" eyebrow="Sponsors & partners" title="Powering DeFy’27" />
      <div className="partners" data-reveal>
        <div className="partners__main">
          {main.map((s) => (
            <Partner key={s.name} s={s} size="lg" />
          ))}
        </div>
        <div className="partners__rest">
          {rest.map((s) => (
            <Partner key={s.name} s={s} size="md" />
          ))}
        </div>
      </div>

      <Newsletter />

      <div className="pitch chamfer" data-reveal>
        <div className="pitch__copy">
          <p className="pitch__k">For sponsors</p>
          <h3 className="pitch__t">Put your protocol in front of India&rsquo;s next Web3 founders.</h3>
          <div className="pitch__cta">
            <Link to="/sponsor" className="btn btn--dark">
              <span>See sponsor tiers</span>
              <Icon name="arrow" className="btn__ico" />
            </Link>
            {LINKS.sponsorDeck && (
              <a href={LINKS.sponsorDeck} className="btn btn--dark-ghost" download>
                <span>Deck · PDF</span>
                <Icon name="download" className="btn__ico" />
              </a>
            )}
          </div>
        </div>
        <dl className="pitch__stats">
          {AUDIENCE.slice(1).map((a) => (
            <div key={a.value}>
              <dt>{a.value}</dt>
              <dd>{a.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Frame>
  )
}

/* ── last edition ─────────────────────────────────────────────── */

function LastEdition() {
  return (
    <Frame id="numbers" tone="raised">
      <SectionHead n="10" eyebrow="DeFy’26 · last edition" title="The proof of work" />
      <div className="proof">
        <div className="proof__big" data-reveal>
          <span className="proof__v">
            <CountUp value={DEFY26.headline.value} suffix={DEFY26.headline.suffix} />
          </span>
          <span className="proof__k">{DEFY26.headline.label}</span>
        </div>
        <div className="proof__cell" data-reveal>
          <span className="proof__m">
            <CountUp value={DEFY26.rating} decimals={1} />
            <small>/5</small>
          </span>
          <Stars r={DEFY26.rating} />
          <span className="proof__k">Participant rating</span>
        </div>
        <div className="proof__cell" data-reveal>
          <span className="proof__m">
            <CountUp value={DEFY26.reach.value} suffix={DEFY26.reach.suffix} />
          </span>
          <span className="proof__k">{DEFY26.reach.label}</span>
        </div>
        <div className="proof__cell proof__cell--wide" data-reveal>
          <span className="proof__k proof__k--lime">Builders came from</span>
          <span className="pills">
            {DEFY26.institutions.map((i) => (
              <span key={i} className="chip">
                {i}
              </span>
            ))}
          </span>
          <span className="proof__k">and 90+ premier engineering colleges across India.</span>
        </div>
      </div>
      <Link to="/archive" className="textlink">
        Past editions <Icon name="right" />
      </Link>
    </Frame>
  )
}

/* ── past sponsors: quiet ─────────────────────────────────────── */

function PastSponsors() {
  return (
    <section className="past" aria-labelledby="past-h">
      <div className="wrap past__in">
        <p className="past__k" id="past-h">
          Previously backed by
        </p>
        <ul className="past__logos">
          {[...ALL_BRANDS, ...COMMUNITY].map((b) => (
            <li key={b.name}>
              <img src={b.logo} alt={b.name} title={b.name} loading="lazy" className={b.mono ? '' : 'is-color'} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── faq ──────────────────────────────────────────────────────── */

function Faq() {
  return (
    <Frame id="faq">
      <div className="faq">
        <div>
          <SectionHead n="11" eyebrow="FAQ" title="Got a question?" />
          <div className="orgs" data-reveal>
            <p className="orgs__k">Organised by</p>
            <div className="orgs__logos">
              <img src={ORGANIZERS.dao.logo} alt="The DAO Community" />
              <span aria-hidden="true">×</span>
              <img src={ORGANIZERS.bic.logo} alt="BIC, VIT Chennai" />
            </div>
          </div>
        </div>
        <div data-reveal>
          <Accordion items={FAQS} />
        </div>
      </div>
    </Frame>
  )
}

/* ── final call ───────────────────────────────────────────────── */

function FinalCall() {
  return (
    <section className="final" id="register">
      <div className="final__field" data-speed="-0.1">
        <GlyphField cell={24} color="#0a0b09" density={0.95} />
      </div>
      <div className="wrap final__in">
        <div className="final__card chamfer" data-reveal>
          <p className="final__k">Block #027 is sealed</p>
          <h2 className="final__t">Registrations are closed.</h2>
          <p className="final__s">Team registrations closed on {EVENT.registrationClosesLabel}. {SUBMISSIONS_OPEN ? `Already registered? Submit Round 1 on Unstop by ${EVENT.submissionsCloseLabel}.` : 'Thank you to every team that entered.'} The top {EVENT.perTrack} teams per track build at VIT Chennai for 24 hours, and the top {EVENT.finalists} pitch for a winner and runner-up in each track.</p>
          <div className="final__cta">
            <RegisterButton size="lg" />
          </div>
          <div className="final__cd">
            <Countdown />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Wire />
      <Photos />
      <About />
      <Guide />
      <Tracks />
      <Prizes />
      <HowItWorks />
      <Selection />
      <Schedule />
      <People />
      <Sponsors />
      <LastEdition />
      <PastSponsors />
      <Faq />
      <FinalCall />
    </>
  )
}
