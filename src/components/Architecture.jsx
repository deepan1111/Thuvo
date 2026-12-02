import { KolamField } from './Kolam.jsx';
import { useSeen } from './useSeen.js';
import { HELLO_MESSAGE, whatsappLink } from '../data/site.js';

/** The small circled arrow used inside buttons. */
export function ArrowDot() {
  return (
    <span className="arrow-dot" aria-hidden="true">
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 10h10M11 6l4 4-4 4" />
      </svg>
    </span>
  );
}

/** A Thirukkural couplet. Each line is written out from left to right, as if being recited. */
export function Verse({ kural, note }) {
  const [ref, seen] = useSeen(0.4);
  return (
    <section className={seen ? 'panel plum verse is-seen' : 'panel plum verse'} ref={ref}>
      <KolamField seed={kural.number} count={2} />
      <figure>
        <blockquote lang="ta">
          {kural.lines.map((line, i) => (
            <span key={line} style={{ '--line': i }}>{line}</span>
          ))}
        </blockquote>
        <figcaption>
          <p className="meaning">{kural.meaning}</p>
          {note && <p className="note">{note}</p>}
          <cite>Thirukkural {kural.number}</cite>
        </figcaption>
      </figure>
    </section>
  );
}

export function PageHead({ title, tamil, children }) {
  return (
    <header className="panel sand page-head">
      <KolamField seed={title.length * 3} count={2} />
      <h1>{title}</h1>
      <p className="page-tamil" lang="ta">{tamil}</p>
      <p className="page-lead">{children}</p>
    </header>
  );
}

export function Invitation() {
  return (
    <section className="panel plum invitation">
      <KolamField seed={31} count={2} />
      <h2>Tell us how your customers reach you.</h2>
      <p>We will suggest a practical flow, and confirm the scope and costs before any work begins.</p>
      <div className="actions">
        <a className="button button-gold" href={whatsappLink(HELLO_MESSAGE)} target="_blank" rel="noreferrer">
          Message us on WhatsApp <ArrowDot />
        </a>
        <a className="button button-ghost" href="#contact">Send an enquiry</a>
      </div>
    </section>
  );
}
