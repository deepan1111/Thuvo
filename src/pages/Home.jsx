import { DrawnKolam, Kolam, KolamField } from '../components/Kolam.jsx';
import { ArrowDot, Invitation } from '../components/Architecture.jsx';
import Chat from '../components/Chat.jsx';
import Process from '../components/Process.jsx';
import { HELLO_MESSAGE, KURALS, PILLARS, SERVICES, whatsappLink } from '../data/site.js';
import ServiceFlow from '../components/ServiceFlow.jsx';


const SETUP = ['Instant replies', 'Lead capture', 'Bookings', 'Follow-ups'];

export default function Home() {
  return (
    <>
     <section className="panel sand hero">
  <KolamField seed={2} count={2} />
  <div className="hero-copy">
    <h1>WhatsApp automation <em>for your business.</em></h1>
    <p className="hero-tamil" lang="ta">ஒவ்வொரு பதிலும் ஒரு துவக்கம்</p>
    <p className="hero-lead">Customers message at all hours. Thuvo replies instantly, so no enquiry is left waiting.</p>
    <div className="actions">
      <a className="button" href={whatsappLink(HELLO_MESSAGE)} target="_blank" rel="noreferrer">
        Talk to us on WhatsApp <ArrowDot />
      </a>
      <a className="button button-quiet" href="#services">See what we do</a>
    </div>
    <ul className="hero-points">
      <li>Instant replies</li>
      <li>Lead capture</li>
      <li>Follow-ups</li>
    </ul>
  </div>
  <Chat />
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

      
      {/* <Verse kural={KURALS.delay} note="Written long ago about work and timing. It fits a customer’s message well." /> */}

     <ServiceFlow />
      <Process />
      <Invitation />
    </>
  );
}
