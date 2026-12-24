import { LINKS } from '../config/links'
import { CRITERIA, EVENT, QUESTIONS, ROUND1_JUDGES, RULES, SUBMISSIONS_OPEN } from '../data/event'
import { Link } from '../lib/router'
import { Icon } from './Icon'
import { Frame, RegisterButton, SectionHead } from './ui'

// "What do I do?": the steps, the Round 1 questions and the rules in one
// place. No reveal animation here: people deep-link to it looking for answers.

export function Guide() {
  return (
    <Frame id="guide" className="guide">
      <SectionHead
        n="02"
        eyebrow="How it works"
        title="What you need to do"
        sub="There are two rounds. Round 1 is online. Teams that qualify are invited to Round 2, the final round, in person at VIT Chennai."
      />

      <div className="guide__top">
        <div className="guide__do">
          <h3 className="guide__h">{SUBMISSIONS_OPEN ? 'Round 1, online now' : 'Round 1, now closed'}</h3>
          <p className="guide__next">
            {SUBMISSIONS_OPEN ? (
              <>
                Team registrations are closed. Registered teams can still submit until <strong>{EVENT.submissionsCloseLabel}</strong>.
              </>
            ) : (
              <>
                Submissions closed on <strong>{EVENT.submissionsCloseLabel}</strong>. This is what each team had to do:
              </>
            )}
          </p>
          <ol className="guide__steps">
            <li>Form a team of 4–6 and get every member registered on Unstop.</li>
            <li>
              <strong>Required:</strong> every member checks in at{' '}
              <a href={LINKS.checkin} target="_blank" rel="noopener noreferrer">
                checkin.daocommunity.in
              </a>{' '}
              using the same email they registered with on Unstop. If it doesn&rsquo;t match, your registration won&rsquo;t be counted.
            </li>
            <li>
              <strong>Required:</strong> every member signs up for BharatLiquid, our strategic partner, through{' '}
              <a href={LINKS.bharatliquidReferral} target="_blank" rel="noopener noreferrer">
                our DeFy&rsquo;27 link
              </a>
              .
            </li>
            <li>
              Pick <Link to="/#tracks">one of the three tracks</Link> and a real problem within it.
            </li>
            <li>Work out your Web3 solution and the business behind it.</li>
            <li>
              Answer the questions on Unstop and submit by <strong>{EVENT.submissionsCloseLabel}</strong>.
            </li>
            <li>
              <strong>Required:</strong> subscribe free to{' '}
              <a href={LINKS.newsletter} target="_blank" rel="noopener noreferrer">
                Heap Heap Hurray
              </a>
              , our official newsletter partner: Indian tech in under five minutes, every weekday morning. Then click the confirmation link in your inbox.
            </li>
            <li>
              <strong>Required:</strong> sign up for Adaption through{' '}
              <a href={LINKS.adaptionReferral} target="_blank" rel="noopener noreferrer">
                our DeFy&rsquo;27 link
              </a>
              . You get 1,250 free credits to train your own AI model, and you need the account for the Adaption bounty.
            </li>
          </ol>

          <h3 className="guide__h">Round 2, in person</h3>
          <p className="guide__next">
            The top {EVENT.perTrack} teams in each track ({EVENT.shortlisted} in all) are notified, confirm by RSVP, and build the idea they submitted over 24 hours at {EVENT.city} on {EVENT.dates}.
          </p>
          <RegisterButton />
        </div>

        <div className="qsheet chamfer" id="questions">
          <div className="qsheet__head">
            <span className="qsheet__k">Round 1 · submission</span>
            <h3 className="guide__h">What your answers must cover</h3>
            <p>Every submission must cover all five.</p>
          </div>
          <ol className="qsheet__list">
            {QUESTIONS.map(({ q, help }, i) => (
              <li key={q} data-n={`Q${String(i + 1).padStart(2, '0')}`}>
                <p className="qsheet__q">{q}</p>
                <p className="qsheet__help">{help}</p>
              </li>
            ))}
          </ol>
          <div className="qsheet__judged">
            <span className="qsheet__k">Judged on</span>
            <ul>
              {CRITERIA.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="qsheet__panel">
              Shortlisted by <Link to="/#round1-judges">a panel of {ROUND1_JUDGES.length} industry judges</Link>.
            </p>
          </div>
        </div>
      </div>

      <div className="rules" id="rules">
        <h3 className="guide__h">The rules</h3>
        <dl>
          {RULES.map(({ k, v }) => (
            <div key={k} className="rules__row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="guide__ask">
        <p>Still have a question?</p>
        <Link to="/#faq" className="textlink">
          Read the FAQ <Icon name="right" />
        </Link>
        {LINKS.whatsappCommunity && (
          <a className="textlink" href={LINKS.whatsappCommunity} target="_blank" rel="noopener noreferrer">
            Ask on WhatsApp <Icon name="arrow" />
          </a>
        )}
      </div>
    </Frame>
  )
}
