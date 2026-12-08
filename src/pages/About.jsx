import { DrawnKolam, KolamField } from '../components/Kolam.jsx';
import { Invitation, PageHead } from '../components/Architecture.jsx';
import { useSeen } from '../components/useSeen.js';
import { KURALS } from '../data/site.js';

const WORDS = [
  { tamil: 'துவக்கம்', say: 'thuvakkam', meaning: 'Beginning', text: 'Every enquiry can start a relationship, if it is answered well.', tone: 'plum' },
  { tamil: 'தூது', say: 'thoothu', meaning: 'Message', text: 'We carry your words to the customer, clearly and in good time.', tone: 'lilac' },
  { tamil: 'துணை', say: 'thunai', meaning: 'Support', text: 'We stay beside your business after launch, to maintain and improve.', tone: 'sand' },
];

const PROMISES = [
  { title: 'Your accounts stay yours', text: 'Your WhatsApp Business assets and platform account should be in your name. We receive only the access the work needs.' },
  { title: 'Costs are shown separately', text: 'Our fee, the platform subscription and message charges are listed apart, so you know who is paid for what.' },
  { title: 'Scope is agreed first', text: 'We confirm the workflow, plan and price in writing before setup begins.' },
  // { title: 'Messages go to willing people', text: 'Marketing messages are sent only to customers who have opted in, following WhatsApp and Meta policies.' },
];

export default function About() {
  const [markRef, markSeen] = useSeen(0.4);
  return (
    <>
      <PageHead title="A messenger for your business" tamil="எங்களைப் பற்றி">
        Thuvo helps businesses simplify customer communication through WhatsApp automation.
      </PageHead>

      <section className="open who">
        <h2>Who we are</h2>
        <div>
          <p className="large">We plan, set up and look after practical workflows that help your team respond to enquiries, capture lead details, manage booking requests and follow up with customers.</p>
          <p>We are made for small and medium businesses: clinics, salons, tuition centres, restaurants and local service providers who receive the same questions again and again, and cannot afford to miss one.</p>
        </div>
      </section>

      <section className="open">
        <div className="section-head center">
          <h2>Three words behind one name</h2>
          <p>Thuvo is a new name, inspired by three Tamil words that open with the same soft sound.</p>
        </div>
        <div className="arches">
          {WORDS.map((w) => (
            <article key={w.tamil} className={`arch-card tone-${w.tone}`}>
              <h3 lang="ta">{w.tamil}</h3>
              <p className="say">{w.meaning} <span>({w.say})</span></p>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel sand mark-story">
        <KolamField seed={47} count={1} />
        <div className="mark-stage" ref={markRef}><DrawnKolam play={markSeen} /></div>
        <div>
          <h2>Five dots and one unbroken line</h2>
          <p>In many Tamil homes the day begins with a kolam at the threshold. In a pulli kolam, dots are placed first, and a line is then drawn around them.</p>
          <p>Our kolam has five dots. The line circles every one of them and returns to where it started. No dot is left outside, and that is the standard we set for your enquiries: each one gets a reply and a next step.</p>
        </div>
      </section>

      <section className="open">
        <div className="section-head">
          <h2>What you can hold us to</h2>
        </div>
        <div className="promises">
          {PROMISES.map((p, i) => (
            <article key={p.title} className={`card tint-${i % 2 ? 1 : 0}`}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* <Verse kural={KURALS.messenger} note="From the chapter on envoys, whose Tamil title is தூது." /> */}
      <Invitation />
    </>
  );
}
