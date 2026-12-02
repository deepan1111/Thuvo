import { KolamField } from '../components/Kolam.jsx';
import { ArrowDot, Invitation, PageHead } from '../components/Architecture.jsx';
import { whatsappLink } from '../data/site.js';
import { CHARGES, EXAMPLE, PACKAGES, PLATFORM_PLANS, TERMS, rupees } from '../data/pricing.js';

export default function Pricing() {
  const pack = PACKAGES.find((p) => p.name === EXAMPLE.packageName);
  const plan = PLATFORM_PLANS.find((p) => p.name === EXAMPLE.platformName);
  const total = pack.setup + pack.monthly * 12 + plan.perYear;

  return (
    <>
      <PageHead title="Clear pricing" tamil="கட்டணம்">
        A one-time setup fee, then a monthly Thuvo fee. These are tentative introductory prices.
      </PageHead>

      <section className="open">
        <div className="tiers">
          {PACKAGES.map((p, i) => (
            <article key={p.name} className={i === 1 ? 'tier tier-feature' : 'tier'}>
              <p lang="ta" className="tier-tamil">{p.tamil}</p>
              <h2>{p.name}</h2>
              <p className="price"><strong>{rupees(p.monthly)}</strong> per month</p>
              <p className="setup">plus {rupees(p.setup)} one-time setup</p>
              <ul>{p.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <a className={i === 1 ? 'button button-gold' : 'button'} href={whatsappLink(`Vanakkam Thuvo, I am interested in the ${p.name} package.`)} target="_blank" rel="noreferrer">
                Ask about {p.name} <ArrowDot />
              </a>
            </article>
          ))}
        </div>
        <p className="support-note">Final pricing may change with the number of WhatsApp numbers, workflows, integrations, message volume, complexity and support needs. Custom work is quoted separately.</p>
      </section>

      <section className="panel sand platform">
        <KolamField seed={67} count={1} />
        <div>
          <h2>The platform fee is separate</h2>
          <p>We use Gallabox as the automation platform. Its subscription is not part of the Thuvo fees. It is billed once a year; the monthly figure is only the yearly price divided into months and cannot be paid monthly under this offer.</p>
          <div className="table-scroll">
            <table>
              <caption>Gallabox plans on annual billing. Confirm current prices before you decide.</caption>
              <thead><tr><th scope="col">Plan</th><th scope="col">Monthly equivalent</th><th scope="col">Paid each year</th></tr></thead>
              <tbody>
                {PLATFORM_PLANS.map((p) => (
                  <tr key={p.name}><th scope="row">{p.name}</th><td>{rupees(p.perMonth)}</td><td>{rupees(p.perYear)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="ledger">
          <h2>An example first year</h2>
          <p>{pack.name} package with Gallabox {plan.name}</p>
          <dl>
            <div><dt>Setup, once</dt><dd>{rupees(pack.setup)}</dd></div>
            <div><dt>Thuvo fee, 12 months</dt><dd>{rupees(pack.monthly * 12)}</dd></div>
            <div><dt>Gallabox, one year</dt><dd>{rupees(plan.perYear)}</dd></div>
            <div className="total"><dt>First year</dt><dd>{rupees(total)}</dd></div>
          </dl>
          <p className="fine">Before taxes and usage or add-on charges. The right Gallabox plan is confirmed against your needs before we quote.</p>
        </div>
      </section>

      <section className="open">
        <div className="section-head"><h2>How you are charged</h2></div>
        <dl className="charges">
          {CHARGES.map((c, i) => (
            <div key={c.title} className={`card tint-${i % 2}`}><dt>{c.title}</dt><dd>{c.text}</dd></div>
          ))}
        </dl>
        <details className="terms">
          <summary>Read the service terms</summary>
          <ul>{TERMS.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="fine">Prices and scope are confirmed in a quotation for your business before work begins.</p>
        </details>
      </section>

      <Invitation />
    </>
  );
}
