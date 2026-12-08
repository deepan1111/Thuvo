import { Kolam } from '../components/Kolam.jsx';
import { Invitation, PageHead } from '../components/Architecture.jsx';
import { useSeen } from '../components/useSeen.js';

import Process from '../components/Process.jsx';
const SERVICES = [
  { title: 'WhatsApp Business API setup', tamil: 'தொடக்க அமைப்பு', text: 'Onboarding and configuration of your business account and profile.' },
  { title: 'Chatbot development', tamil: 'சாட்பாட் உருவாக்கம்', text: 'Welcome messages, FAQs and basic automated conversation flows.' },
  { title: 'Lead capture and management', tamil: 'வாடிக்கையாளர் பதிவு', text: 'Customer enquiries and details collected and organised.' },
  { title: 'Follow-up automation', tamil: 'தொடர் நினைவூட்டல்', text: 'Automated follow-ups for enquiries, within platform capabilities and WhatsApp rules.' },
  { title: 'Maintenance and support', tamil: 'பராமரிப்பு', text: 'Monitoring, troubleshooting and minor updates to the automations we build.' },
];

const PROCESS = [
  { numeral: '௧', title: 'Understand', tamil: 'புரிதல்', text: 'Your business, needs and budget.' },
  { numeral: '௨', title: 'Recommend', tamil: 'பரிந்துரை', text: 'We compare suitable platforms and recommend one.' },
  { numeral: '௩', title: 'Implement', tamil: 'செயல்படுத்தல்', text: 'We configure the platform and build the agreed automations.' },
  { numeral: '௪', title: 'Launch and support', tamil: 'துவக்கமும் துணையும்', text: 'We test, go live and provide the agreed support.' },
];

const FEES = [
  { title: 'One-time implementation fee', text: 'For setup and the agreed automation work.' },
  { title: 'Monthly service fee', text: 'For the agreed maintenance and support.' },
];

export default function Services() {
  const [stepsRef, stepsSeen] = useSeen(0.25);

  return (
    <>
   
      <section className="open">
        <div className="niches">
          {SERVICES.map((s, i) => (
            <article key={s.title} className={`card niche tint-${i % 2}`}>
              <Kolam size={44} />
              <p className="niche-tamil" lang="ta">{s.tamil}</p>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

     <Process/>
      

      <Invitation />
    </>
  );
}