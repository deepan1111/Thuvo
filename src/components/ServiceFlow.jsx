import { useEffect, useState } from 'react';
import { Kolam } from './Kolam.jsx';
import { useSeen } from './useSeen.js';

const STAGES = [
  { numeral: '௧', short: 'Setup', title: 'WhatsApp Business API setup', tamil: 'தொடக்க அமைப்பு', text: 'We onboard and configure your business account and profile.' },
  { numeral: '௨', short: 'Chatbot', title: 'Chatbot development', tamil: 'சாட்பாட் உருவாக்கம்', text: 'Welcome messages, FAQs and basic conversation flows answer customers at once.' },
  { numeral: '௩', short: 'Leads', title: 'Lead capture and management', tamil: 'வாடிக்கையாளர் பதிவு', text: 'Enquiries and customer details are collected and organised for your team.' },
  { numeral: '௪', short: 'Follow-up', title: 'Follow-up automation', tamil: 'தொடர் நினைவூட்டல்', text: 'Automated follow-ups bring customers back, within platform capabilities and WhatsApp rules.' },
  { numeral: '௫', short: 'Support', title: 'Maintenance and support', tamil: 'பராமரிப்பு', text: 'We monitor, troubleshoot and make minor updates to what we have built.' },
];

const SECONDS = 5.2;

function Tick({ i }) {
  return (
    <span className="sc-tick" style={{ '--i': i }}>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" pathLength="1" /></svg>
    </span>
  );
}

const Dots = () => <span className="sc-typing"><i /><i /><i /></span>;

/* One small animated example per service. They replay each time a stage opens. */
const SCENES = [
  () => (
    <div className="scene">
      <div className="sc-row sc-profile">
        <span className="sc-logo"><Kolam size={30} /></span>
        <span><b>Your business</b><small>WhatsApp Business profile</small></span>
      </div>
      {['Business account', 'Profile details', 'Number connected'].map((label, i) => (
        <div key={label} className="sc-row" style={{ '--i': i + 1 }}><Tick i={i + 1} />{label}</div>
      ))}
    </div>
  ),
  () => (
    <div className="scene">
      <p className="sc-bubble sc-in" style={{ '--at': '.2s' }}>Hi, what are your timings?</p>
      <div className="sc-slot">
        <Dots />
        <p className="sc-bubble sc-out" style={{ '--at': '2.7s' }}>Vanakkam! We are open 10 am to 7 pm. How can we help?</p>
      </div>
      <div className="sc-chips">
        {['Timings', 'Prices', 'Book a slot'].map((c, i) => <span key={c} className="sc-chip" style={{ '--i': i }}>{c}</span>)}
      </div>
    </div>
  ),
  () => (
    <div className="scene">
      <div className="sc-card">
        <p className="sc-card-title">New enquiry</p>
        {[['Name', 'Ravi K'], ['Needs', 'Haircut'], ['When', 'Sunday, 11 am']].map(([k, v], i) => (
          <div key={k} className="sc-field"><span>{k}</span><b style={{ '--i': i }}>{v}</b></div>
        ))}
      </div>
      <span className="sc-badge"><Tick i={0} /> Sent to your team</span>
    </div>
  ),
  () => (
    <div className="scene">
      <div className="sc-timeline">
        {['Enquiry', 'Reminder', 'Reply'].map((l, i) => <span key={l} className="sc-tl" style={{ '--i': i }}><i />{l}</span>)}
      </div>
      <p className="sc-bubble sc-out" style={{ '--at': '1.4s' }}>Reminder: your appointment is tomorrow at 11 am.</p>
      <p className="sc-bubble sc-in" style={{ '--at': '2.8s' }}>Yes, I will be there.</p>
      <span className="sc-badge" style={{ '--at': '3.6s' }}><Tick i={0} /> Booked</span>
    </div>
  ),
  () => (
    <div className="scene">
      {['Welcome flow', 'Lead form', 'Reminders'].map((n, i) => (
        <div key={n} className="sc-row sc-run" style={{ '--i': i * 0.5 }}><i className="sc-dot" />{n}<small>Running</small></div>
      ))}
      <svg className="sc-beat" viewBox="0 0 200 40" aria-hidden="true" preserveAspectRatio="none">
        <polyline points="0,20 38,20 50,6 62,34 74,20 118,20 130,9 142,31 154,20 200,20" pathLength="1" />
      </svg>
    </div>
  ),
];

export default function ServiceFlow() {
  const [ref, seen] = useSeen(0.3);
  const calm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(calm);
  const [hover, setHover] = useState(false);
  const playing = seen && !paused && !hover;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setActive((a) => (a + 1) % STAGES.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const go = (n) => {
    setActive(n);
    document.getElementById(`flow-tab-${n}`)?.focus();
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go((active + 1) % STAGES.length); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go((active + STAGES.length - 1) % STAGES.length); }
  };

  const stage = STAGES[active];
  const Scene = SCENES[active];

  return (
    <section className="open flow" ref={ref} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="section-head">
        <h2>What we do</h2>
        <p>Five services that take a customer’s message from the first hello to everyday support.</p>
      </div>

      <div className="flow-track" style={{ '--active': active }}>
        <div className="flow-line" aria-hidden="true"><span className="flow-fill" /></div>
        <span className="flow-runner" aria-hidden="true">
          <span className="flow-hop" key={active}><i /><i /><i /></span>
        </span>
        <ol role="tablist" aria-label="Our five services">
          {STAGES.map((s, i) => (
            <li key={s.title}>
              <button
                type="button" role="tab" id={`flow-tab-${i}`} aria-controls="flow-panel"
                aria-selected={i === active} tabIndex={i === active ? 0 : -1}
                data-state={i < active ? 'done' : i === active ? 'active' : 'next'}
                onClick={() => setActive(i)} onKeyDown={onKey}
              >
                <span className="flow-dot" lang="ta">{s.numeral}</span>
                <span className="flow-name">{s.short}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="flow-stage" id="flow-panel" role="tabpanel" aria-labelledby={`flow-tab-${active}`}>
        <div className="flow-copy" key={`copy-${active}`}>
          <p className="flow-tamil" lang="ta">{stage.tamil}</p>
          <h3>{stage.title}</h3>
          <p>{stage.text}</p>
          <div className="flow-meta">
            <span className="flow-count">Step {active + 1} of {STAGES.length}</span>
            <span className="flow-timer" aria-hidden="true">
              <i key={`t-${active}-${playing}`} style={{ animationDuration: `${SECONDS}s`, animationPlayState: playing ? 'running' : 'paused' }} />
            </span>
            <button type="button" className="button button-small button-quiet" onClick={() => setPaused(!paused)}>
              {paused ? 'Play' : 'Pause'}
            </button>
          </div>
        </div>
        <figure className="flow-scene" key={`scene-${active}`}>
          <Scene />
          <figcaption>Example</figcaption>
        </figure>
      </div>
    </section>
  );
}