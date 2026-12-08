import { KolamField } from '../components/Kolam.jsx';
import { PageHead } from '../components/Architecture.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { SocialLinks } from '../components/Layout.jsx';
import { KURALS } from '../data/site.js';

export default function Contact() {
  return (
    <>
      {/* <PageHead title="Contact us" tamil="தொடர்பு">
        Tell us about your business. Send your message on WhatsApp or by email.
      </PageHead> */}

      <section className="open contact-grid">
        <div className="card form-card">
          <h2>Send an enquiry</h2>
          <ContactForm />
        </div>
        <aside className="card plum direct">
          <KolamField seed={71} count={1} />
          <h2>Reach us directly</h2>
          <SocialLinks />
        </aside>
      </section>

      {/* <Verse kural={KURALS.words} note="Kind words are the first thing we write into a reply." /> */}
    </>
  );
}
