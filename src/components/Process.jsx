
import { useSeen } from './useSeen.js';

const STEPS = [
  {
    numeral: '01',
    title: 'Tell us what you need',
    text: 'Tell us about your business and what you want to automate.',
  },
  {
    numeral: '02',
    title: 'We set it up',
    text: 'We configure your WhatsApp chatbot, messages and workflows.',
  },
  {
    numeral: '03',
    title: 'Go live',
    text: 'We test the automation, guide your team and launch it.',
  },
];

export default function Process() {
  const [ref, seen] = useSeen(0.25);

  return (
    <section className="process">
      <div className="section-head">
        <h2>How it works</h2>
        <p>
          Three simple steps to automate your business
          conversations.
        </p>
      </div>

      <ol
        className={seen ? 'steps is-seen' : 'steps'}
        ref={ref}
      >
        {STEPS.map((step, i) => (
          <li key={step.title} style={{ '--n': i }}>
            <span className="numeral" aria-hidden="true">
              {step.numeral}
            </span>

            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
