import { Icon } from '../components/Icon'
import { Button, Eyebrow, Frame, SectionHead } from '../components/ui'
import { CONTACT, LINKS } from '../config/links'
import { EVENT } from '../data/event'
import { BUSES, HOTELS, HOTELS_MORE, NEARBY, ROUTES, TIMINGS, VIT } from '../data/travel'
import { Link } from '../lib/router'

const JUMP = [
  { to: 'timings', label: 'Timings' },
  { to: 'venue', label: 'Where it is' },
  { to: 'routes', label: 'Getting here' },
  { to: 'buses', label: 'Buses' },
  { to: 'stay', label: 'Hotels' },
  { to: 'help', label: 'Help' },
]
const ext = { target: '_blank', rel: 'noopener noreferrer' }
const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`

export default function Shortlisted() {
  return (
    <>
      <section className="ahero sl">
        <div className="wrap">
          <Eyebrow>For shortlisted teams</Eyebrow>
          <h1 className="display">You made the shortlist. Here&rsquo;s how to get here.</h1>
          <ul className="sl__key">
            <li>
              <span>Be here by</span>
              <b>Sat 9 Jan, 9:30 AM</b>
              No entry after this
            </li>
            <li>
              <span>Hacking starts</span>
              <b>Sat 9 Jan, 11:00 AM</b>
              24 hours, overnight
            </li>
            <li>
              <span>Event ends</span>
              <b>Sun 10 Jan, 3:45 PM</b>
              After the prizes
            </li>
            <li>
              <span>Venue</span>
              <b>Kasturba Auditorium</b>
              VIT Chennai
            </li>
          </ul>
          <nav className="sl__jump" aria-label="On this page">
            {JUMP.map((j) => (
              <Link key={j.to} to={`/shortlisted#${j.to}`}>
                {j.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <Frame id="timings">
        <SectionHead n="01" eyebrow="Timings" title="The two days" sub="The times that matter for planning your trip. If anything moves, we’ll announce it to shortlisted teams." />
        <div className="sl__days">
          {TIMINGS.map((d) => (
            <div key={d.day}>
              <h3 className="sl__h">{d.day}</h3>
              <ol className="sl__rows">
                {d.rows.map((r) => (
                  <li key={r.t + r.what} className={r.hl ? 'is-hl' : undefined}>
                    <span className="sl__t">{r.t}</span>
                    <div>
                      <b>{r.what}</b>
                      {r.note && <p>{r.note}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Frame>

      <Frame id="venue" tone="raised">
        <SectionHead n="02" eyebrow="Where it is" title="VIT Chennai is south of the city" sub="The campus is on Vandalur–Kelambakkam Road, which joins GST Road at Vandalur to OMR at Kelambakkam." />
        <div className="sl__venue">
          <div>
            <h3 className="sl__h">Address</h3>
            <p className="sl__addr">{EVENT.venue}, Vandalur–Kelambakkam Road, Chennai 600127</p>
            <Button href={VIT.map} icon="arrow">
              Open in Google Maps
            </Button>
            <p className="sl__warn">
              Booking a cab? Pick <b>VIT Chennai</b>. VIT&rsquo;s main campus is in Vellore, more than 100 km away. And Kilambakkam, the bus terminus, is not the same place as Kelambakkam.
            </p>
          </div>
          <div>
            <h3 className="sl__h">Distance by road</h3>
            <dl className="sl__near">
              {NEARBY.map((n) => (
                <div key={n.k}>
                  <dt>{n.k}</dt>
                  <dd>{n.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Frame>

      <Frame id="routes">
        <SectionHead n="03" eyebrow="Getting here" title="Where are you coming from?" sub="Cheapest way first, then the cab option. Times are our estimates with waiting and traffic, so check live directions before you leave." />
        <div className="sl__routes">
          {ROUTES.map((r) => (
            <article key={r.id} id={`from-${r.id}`} className="sl__route">
              <header>
                <h3>{r.name}</h3>
                <span>{r.km}</span>
              </header>
              <ol>
                {r.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <p className="sl__allow">{r.transit}</p>
              <p className="sl__cab">{r.cab}</p>
              <a href={r.map} {...ext}>
                Live directions <Icon name="arrow" />
              </a>
            </article>
          ))}
        </div>
        <p className="sl__tip">
          <b>Arriving late at night or before 5 AM?</b> Suburban trains and city buses thin out or stop, so take a cab booked through an app.
        </p>
      </Frame>

      <Frame id="buses" tone="raised">
        <SectionHead n="04" eyebrow="Buses" title="Take the 515. Get down at VIT." sub="These MTC city buses run along Vandalur–Kelambakkam Road past the campus. Tell the conductor “VIT college”. Coming from Tambaram, if you reach Mambakkam you have gone 2 km too far." />
        <ul className="sl__buses">
          {BUSES.map((b) => (
            <li key={b.n} className={b.hl ? 'is-hl' : undefined}>
              <b className="sl__no">{b.n}</b>
              <div>
                <strong>
                  {b.from} to {b.to}
                </strong>
                <p>Board at: {b.board}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="sl__tip">The 515 is the most frequent. It runs from about 5 AM, and the last ones leave Tambaram around 8 PM. After that, take a cab or auto from Tambaram or Vandalur.</p>
      </Frame>

      <Frame id="stay">
        <SectionHead n="05" eyebrow="Hotels" title="Where to stay" sub="The hall stays open all night on Saturday, so most teams only need a room for Friday night, 8 January. Book early and confirm the price by phone." />
        <ul className="sl__hotels">
          {HOTELS.map((h) => (
            <li key={h.name}>
              <div>
                <b>{h.name}</b>
                <p>{h.where}</p>
                {h.note && <p className="sl__small">{h.note}</p>}
              </div>
              <span className="sl__km">{h.km}</span>
              <span className="sl__links">
                {h.tel && <a href={tel(h.tel)}>{h.tel}</a>}
                <a href={h.map} {...ext}>
                  Map
                </a>
              </span>
            </li>
          ))}
        </ul>
        <p className="sl__tip">
          All except Waves Residency are on VIT Chennai&rsquo;s own hotel list. We have no tie-up with any of them.{' '}
          <a href={HOTELS_MORE} {...ext}>
            See more hotels near campus
          </a>
        </p>
      </Frame>

      <Frame id="help" tone="raised">
        <SectionHead n="06" eyebrow="Help" title="Stuck on the way? Call us." sub="Save these numbers before you travel." />
        <div className="sl__help">
          {CONTACT.phones.map((p) => (
            <a key={p.number} href={tel(p.number)} className="sl__call">
              <span>{p.name}</span>
              <b>{p.number}</b>
            </a>
          ))}
          <a href={`mailto:${CONTACT.emails[0]}`} className="sl__call">
            <span>Email</span>
            <b>{CONTACT.emails[0]}</b>
          </a>
        </div>
        <p className="sl__tip">
          Every team member also has to{' '}
          <a href={LINKS.checkin} {...ext}>
            check in online
          </a>{' '}
          with the email they used on Unstop.
        </p>
      </Frame>
    </>
  )
}
