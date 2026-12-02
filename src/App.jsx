import { useCallback, useEffect, useRef, useState } from 'react';
import Entrance, { shouldShowEntrance } from './components/Entrance.jsx';
import { KolamSprite } from './components/Kolam.jsx';
import { Footer, Header } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Pricing from './pages/Pricing.jsx';
import Contact from './pages/Contact.jsx';

const ROUTES = {
  '/': { page: Home, title: 'Thuvo | WhatsApp automation for your business' },
  '/about': { page: About, title: 'About | Thuvo' },
  '/services': { page: Services, title: 'Services | Thuvo' },
  '/pricing': { page: Pricing, title: 'Pricing | Thuvo' },
  '/contact': { page: Contact, title: 'Contact | Thuvo' },
};

// Hash addresses (#about) work on any static host without server settings.
const readPath = () => {
  const name = window.location.hash.replace(/^#\/?/, '');
  const path = name ? `/${name}` : '/';
  return ROUTES[path] ? path : '/';
};

export default function App() {
  const [path, setPath] = useState(readPath);
  const [entering, setEntering] = useState(shouldShowEntrance);
  const main = useRef(null);
  const done = useCallback(() => setEntering(false), []);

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
    <div className={entering ? 'site is-entering' : 'site'}>
      <KolamSprite />
      {entering && <Entrance onDone={done} />}
      <div inert={entering ? true : undefined}>
        <button type="button" className="skip" onClick={() => main.current?.focus()}>Skip to content</button>
        <Header path={path} />
        <main ref={main} tabIndex={-1}>
          <Page key={path} />
        </main>
        <Footer />
      </div>
    </div>
  );
}
