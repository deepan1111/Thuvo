import { useState } from 'react';
import { CONTACT, SERVICES, whatsappLink } from '../data/site.js';

const EMPTY = { name: '', business: '', phone: '', need: '', message: '' };

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Enter your name.';
  const digits = v.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) errors.phone = 'Enter a phone number with at least 10 digits.';
  return errors;
}

function compose(v) {
  return [
    'Vanakkam Thuvo,',
    `Name: ${v.name.trim()}`,
    v.business.trim() && `Business: ${v.business.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.need && `I need: ${v.need}`,
    v.message.trim() && `Message: ${v.message.trim()}`,
  ].filter(Boolean).join('\n');
}

/**
 * There is no server. The form writes the message, then hands it to WhatsApp or
 * the visitor's email app, where they press send.
 */
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(null);

  const set = (key) => (event) => {
    setValues({ ...values, [key]: event.target.value });
    setErrors({ ...errors, [key]: undefined });
    setReady(null);
  };

  const submit = (event) => {
    event.preventDefault();
    const channel = event.nativeEvent.submitter?.value === 'email' ? 'email' : 'whatsapp';
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      event.currentTarget.elements.namedItem(first)?.focus();
      return;
    }
    const text = compose(values);
    const href = channel === 'email'
      ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry from ${values.name.trim()}`)}&body=${encodeURIComponent(text)}`
      : whatsappLink(text);
    setReady({ channel, href });
    if (channel === 'email') window.location.href = href;
    else window.open(href, '_blank', 'noopener');
  };

  const field = (key) => ({
    id: key,
    name: key,
    value: values[key],
    onChange: set(key),
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  const error = (key) => errors[key] && <p className="error" id={`${key}-error`}>{errors[key]}</p>;

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input {...field('name')} autoComplete="name" required />
        {error('name')}
      </div>
      <div className="field">
        <label htmlFor="phone">Phone or WhatsApp number</label>
        <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" required />
        {error('phone')}
      </div>
      <div className="field">
        <label htmlFor="business">Business name (optional)</label>
        <input {...field('business')} autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="need">What do you need? (optional)</label>
        <select {...field('need')}>
          <option value="">Not sure yet</option>
          {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="message">How do customers reach you today? (optional)</label>
        <textarea {...field('message')} rows="4" />
      </div>
      <div className="actions wide">
        <button type="submit" className="button" value="whatsapp">Send on WhatsApp</button>
        <button type="submit" className="button button-quiet" value="email">Send by email</button>
      </div>
      <div className="form-status wide" role="status">
        {ready && (
          <p>
            Your message is written but not sent yet. Press send in {ready.channel === 'email' ? 'your email app' : 'WhatsApp'}.{' '}
            <a href={ready.href} target={ready.channel === 'email' ? undefined : '_blank'} rel="noreferrer">
              Nothing opened? Open {ready.channel === 'email' ? 'email' : 'WhatsApp'} here
            </a>.
          </p>
        )}
      </div>
    </form>
  );
}
