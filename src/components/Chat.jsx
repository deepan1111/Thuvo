import { useEffect, useState } from 'react';
import { Kolam } from './Kolam.jsx';

const SCRIPT = [
  { from: 'customer', text: 'Hi, are you open tomorrow?' },
  { from: 'business', text: 'Vanakkam! Yes, 10 am to 7 pm. May I have your name?' },
  { from: 'customer', text: 'Ravi' },
  { from: 'business', text: 'Thanks Ravi! Our team will confirm your visit shortly.' },
];

/** The hook: a customer writes at 11:47 pm and gets an instant reply. Plays once, then rests on the result. */
export default function Chat() {
  const calm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(calm ? SCRIPT.length : 0);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(calm);

  useEffect(() => {
    if (calm) return undefined;
    let stopped = false;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(() => !stopped && fn(), ms));
    setShown(0); setTyping(false); setDone(false);
    at(1000, () => setShown(1));
    at(1900, () => setTyping(true));
    at(3500, () => { setTyping(false); setShown(2); });
    at(4600, () => setShown(3));
    at(5300, () => setTyping(true));
    at(6800, () => { setTyping(false); setShown(4); });
    at(7700, () => setDone(true));
    return () => { stopped = true; timers.forEach(clearTimeout); };
  }, [calm, run]);

  return (
    <div className="hero-demo">
      <figure className="chat hero-chat" aria-label="Example conversation">
        <div className="chat-head">
          <span className="chat-avatar"><Kolam size={26} /></span>
          <span className="chat-who">
            <strong>Your salon</strong>
            <small><i className="live-dot" />Auto-reply on</small>
          </span>
          <span className="chat-time">11:47 pm</span>
        </div>
        <div className="chat-body">
          {SCRIPT.map((m, i) => {
            const state = i < shown ? 'shown' : i === shown && typing ? 'typing' : 'waiting';
            return (
              <p key={m.text} className={`msg ${m.from}`} data-state={state}>
                <span className="sr-only">{m.from === 'customer' ? 'Customer: ' : 'Automated reply: '}</span>
                {m.text}
                {m.from === 'business' && <span className="typing" aria-hidden="true"><i /><i /><i /></span>}
              </p>
            );
          })}
        </div>
        <div className="chat-result" data-done={done}>
          <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" opacity=".18" /><path d="M5.5 10.5l3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Lead saved for your team
        </div>
      </figure>
      <button type="button" className="chat-replay" data-done={done} onClick={() => setRun(run + 1)} tabIndex={done ? 0 : -1}>Replay</button>
    </div>
  );
}