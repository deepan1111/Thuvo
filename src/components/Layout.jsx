
import { useEffect, useState } from 'react';
import logo from '../assets/logo-on-light.svg';
import logoDark from '../assets/logo-on-dark.svg';
import tamilLogo from '../assets/tamil-on-dark.svg';
import { CONTACT, HELLO_MESSAGE, NAV, whatsappLink } from '../data/site.js';
import { KolamField } from './Kolam.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const hrefFor = (item) => (item.path === '/' ? '#' : `#${item.path.slice(1)}`);

export function Header({ path }) {
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className="site-header">
      <div className="bar">
        {/* Brand */}
        <a className="brand" href="#" aria-label="Thuvo home">
          <img
            className="logo-light"
            src={logo}
            alt="Thuvo"
            width="120"
            height="34"
          />
          <img
            className="logo-dark"
            src={logoDark}
            alt="Thuvo"
            width="120"
            height="34"
          />
        </a>

        {/* Navigation */}
        <nav
          id="site-nav"
          className={open ? 'is-open' : ''}
          aria-label="Main"
        >
          {NAV.map((item) => (
            <a
              key={item.path}
              href={hrefFor(item)}
              aria-current={path === item.path ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              <small lang="ta" aria-hidden="true">
                {item.tamil}
              </small>
            </a>
          ))}

          {/* Theme toggle - mobile only */}
          <div className="mobile-theme">
            <ThemeToggle />
          </div>

          {/* WhatsApp - mobile only */}
          <a
            className="button button-small mobile-cta"
            href={whatsappLink(HELLO_MESSAGE)}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
        </nav>

        {/* Theme toggle - desktop only */}
        <div className="desktop-theme">
          <ThemeToggle />
        </div>

        {/* WhatsApp - desktop only */}
        <a
          className="button button-small header-cta"
          href={whatsappLink(HELLO_MESSAGE)}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp us
        </a>

        {/* Hamburger button */}
        <button
          type="button"
          className={`menu-button ${open ? 'active' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

/* Social links */
export function SocialLinks() {
  return (
    <ul className="contact-list">
      <li>
        <span>Phone</span>
        <a href={CONTACT.phoneHref}>
          {CONTACT.phoneDisplay}
        </a>
      </li>

      <li>
        <span>WhatsApp</span>
        <a
          href={whatsappLink(HELLO_MESSAGE)}
          target="_blank"
          rel="noreferrer"
        >
          Start a chat
        </a>
      </li>

      <li>
        <span>Email</span>
        <a href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
      </li>

      <li>
        <span>Instagram</span>
        <a
          href={CONTACT.instagramUrl}
          target="_blank"
          rel="noreferrer"
        >
          @{CONTACT.instagramHandle}
        </a>
      </li>

      <li>
        <span>LinkedIn</span>
        {CONTACT.linkedinUrl ? (
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noreferrer"
          >
            Thuvo on LinkedIn
          </a>
        ) : (
          <em>Coming soon</em>
        )}
      </li>
    </ul>
  );
}

/* Footer */
export function Footer() {
  return (
    <footer className="panel plum site-footer">
      <KolamField seed={77} count={2} />

      <div className="footer-grid">
        <div className="footer-brand">
          <img
            src={tamilLogo}
            alt="துவோ"
            width="150"
            height="52"
          />

          <p className="footer-line" lang="ta">
            ஒவ்வொரு பதிலும் ஒரு துவக்கம்
          </p>

          <p>Every reply, a new beginning.</p>
        </div>

        <nav aria-label="Footer">
          <h2>Pages</h2>

          {NAV.map((item) => (
            <a key={item.path} href={hrefFor(item)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div>
          <h2>Reach us</h2>
          <SocialLinks />
        </div>
      </div>

      <div className="legal">
        <p>
          © {new Date().getFullYear()} Thuvo.
          WhatsApp automation for businesses in Tamil Nadu.
        </p>

        <p>
          Thuvo is an independent service provider.
          WhatsApp is a trademark of its owner, Meta.
        </p>
        <p className="footer-founder">
  Founded by Deepan
</p>
      </div>
    </footer>
  );
}
