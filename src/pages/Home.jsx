import { DrawnKolam, Kolam, KolamField } from '../components/Kolam.jsx';
import { ArrowDot, Invitation, Verse } from '../components/Architecture.jsx';
import Chat from '../components/Chat.jsx';
import Process from '../components/Process.jsx';
import { HELLO_MESSAGE, KURALS, PILLARS, SERVICES, whatsappLink } from '../data/site.js';


const SETUP = ['Instant replies', 'Lead capture', 'Bookings', 'Follow-ups'];

export default function Home() {
  return (
    <>
      <section className="panel sand hero">
        <KolamField seed={2} count={2} />
        <div className="hero-copy">
          <h1>WhatsApp automation <em>for your business.</em></h1>
          <p className="hero-tamil" lang="ta">ஒவ்வொரு பதிலும் ஒரு துவக்கம்</p>
          <p className="hero-lead">We help Tamil Nadu businesses reply to enquiries, capture leads, manage bookings and follow up.</p>
          <div className="actions">
            <a className="button" href={whatsappLink(HELLO_MESSAGE)} target="_blank" rel="noreferrer">
              Talk to us on WhatsApp <ArrowDot />
            </a>
            <a className="button button-quiet" href="#services">See what we do</a>
          </div>
        </div>

        <div className="hero-stage">
          <div className="stage-col">
            <div className="orb orb-kolam"><DrawnKolam /></div>
            <div className="capsule">
              <p className="capsule-title">What we set up</p>
              <ul>
                {SETUP.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <div className="stage-col">
            <Chat />
            <div className="orb orb-gold">
              <strong lang="ta">௫</strong>
              <span>steps from hello to live</span>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((n) => (
            <ul key={n}>
              {SERVICES.map((s) => <li key={s.title}>{s.title}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <section className="open">
        <div className="section-head center">
          <h2>An enquiry is a visitor at your door</h2>
          <p>When nobody answers, or the answer leads nowhere, the visitor moves on. Thuvo sets up the three things that keep the conversation going.</p>
        </div>
        <div className="triad">
          {PILLARS.map((p, i) => (
            <article key={p.title} className={`card tint-${i}`}>
              <p className="big-tamil" lang="ta">{p.tamil}</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Verse kural={KURALS.delay} note="Written long ago about work and timing. It fits a customer’s message well." />

      <section className="open">
        <div className="section-head">
          <h2>What we do</h2>
          <p>Six kinds of work, shaped around the way your business already runs.</p>
        </div>
        <ul className="service-grid">
          {SERVICES.map((s) => (
            <li key={s.title}>
              <a className="card service-card" href="#services">
                <Kolam size={34} />
                <span className="index-tamil" lang="ta">{s.tamil}</span>
                <strong>{s.title}</strong>
                <span>{s.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Process />
      <Invitation />
    </>
  );
}
