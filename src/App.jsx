
import { useEffect, useRef, useState } from 'react';
import { KolamSprite } from './components/Kolam.jsx';
import { Footer, Header } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
// import Pricing from './pages/Pricing.jsx';
import Contact from './pages/Contact.jsx';

const ROUTES = {
  '/': { page: Home, title: 'Thuvo | WhatsApp automation for your business' },
  '/about': { page: About, title: 'About | Thuvo' },
  '/services': { page: Services, title: 'Services | Thuvo' },
  '/contact': { page: Contact, title: 'Contact | Thuvo' },
};

const readPath = () => {
  const name = window.location.hash.replace(/^#\/?/, '');
  const path = name ? `/${name}` : '/';
  return ROUTES[path] ? path : '/';
};

export default function App() {
  const [path, setPath] = useState(readPath);
  const main = useRef(null);

  useEffect(() => {
    const onChange = () => {
      setPath(readPath());
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.current?.focus({ preventScroll: true });
    };

    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    document.title = ROUTES[path].title;
  }, [path]);

  const Page = ROUTES[path].page;

  return (
    <div className="site">
      <KolamSprite />

      <button
        type="button"
        className="skip"
        onClick={() => main.current?.focus()}
      >
        Skip to content
      </button>

      <Header path={path} />

      <main ref={main} tabIndex={-1}>
        <Page key={path} />
      </main>

      <Footer />
    </div>
  );
}
