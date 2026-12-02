import { useEffect, useState } from 'react';

const SCRIPT = [
  { from: 'customer', text: 'Hi, are you open on Sunday? I need a haircut.' },
  { from: 'business', text: 'Vanakkam! Yes, we are open on Sunday, 10 am to 7 pm. What time suits you?' },
  { from: 'customer', text: '11 am' },
  { from: 'business', text: 'Noted for Sunday, 11 am. We will confirm and remind you on Saturday evening.' },
];

/** A salon enquiry that plays itself: the customer writes, three dots show, the reply arrives. */
export default function Chat() {
  const calm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [shown, setShown] = useState(calm ? SCRIPT.length : 0);
  const [typing, setTyping] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (calm) return undefined;
    let stopped = false;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(() => !stopped && fn(), ms));
    const play = () => {
      setLeaving(false);
      setShown(0);
      setTyping(false);
      at(900, () => setShown(1));
      at(1900, () => setTyping(true));
      at(3700, () => { setTyping(false); setShown(2); });
      at(5200, () => setShown(3));
      at(6100, () => setTyping(true));
      at(8000, () => { setTyping(false); setShown(4); });
      at(15000, () => setLeaving(true));
      at(15800, play);
    };
    play();
    return () => {
      stopped = true;
      timers.forEach(clearTimeout);
    };
  }, [calm]);

  return (
    <figure className={leaving ? 'arch chat is-leaving' : 'arch chat'}>
      <figcaption>A salon enquiry, answered</figcaption>
      {SCRIPT.map((m, i) => {
        const state = i < shown ? 'shown' : i === shown && typing ? 'typing' : 'waiting';
        return (
          <p key={m.text} className={`msg ${m.from}`} data-state={state}>
            <span className="sr-only">{m.from === 'customer' ? 'Customer: ' : 'Automated reply: '}</span>
            {m.text}
            {m.from === 'business' && (
              <span className="typing" aria-hidden="true"><i /><i /><i /></span>
            )}
          </p>
        );
      })}
    </figure>
  );
}
