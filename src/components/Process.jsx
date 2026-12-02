import { useSeen } from './useSeen.js';
import { STEPS } from '../data/site.js';

/** Five real steps, in order, numbered with Tamil numerals. Each numeral settles like a dot placed in a kolam. */
export default function Process() {
  const [ref, seen] = useSeen(0.25);
  return (
    <section className="process">
      <div className="section-head">
        <h2>How we work</h2>
        <p>Five steps from your first message to a live automation, and beyond.</p>
      </div>
      <ol className={seen ? 'steps is-seen' : 'steps'} ref={ref}>
        {STEPS.map((step, i) => (
          <li key={step.title} style={{ '--n': i }}>
            <span className="numeral" lang="ta" aria-hidden="true">{step.numeral}</span>
            <h3>{step.title}</h3>
            <p className="step-tamil" lang="ta">{step.tamil}</p>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
