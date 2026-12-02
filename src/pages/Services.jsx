import { Kolam } from '../components/Kolam.jsx';
import { Invitation, PageHead, Verse } from '../components/Architecture.jsx';
import Process from '../components/Process.jsx';
import { KURALS, SERVICES } from '../data/site.js';

export default function Services() {
  return (
    <>
      <PageHead title="What we do" tamil="சேவைகள்">
        WhatsApp automation set up around your business process. The exact workflow is agreed with you before setup.
      </PageHead>

      <section className="open">
        <div className="niches">
          {SERVICES.map((s, i) => (
            <article key={s.title} className={`card niche tint-${i % 2}`}>
              <Kolam size={44} />
              <p className="niche-tamil" lang="ta">{s.tamil}</p>
              <h2>{s.title}</h2>
              <ul>
                {s.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="support-note"><strong>Ongoing support.</strong> WhatsApp account help, automation maintenance, campaign management, performance summaries and workflow improvements are available according to the package you choose.</p>
      </section>

      <Process />
      <Verse kural={KURALS.trust} note="Choose the right hands for the work, then let them carry it." />
      <Invitation />
    </>
  );
}
