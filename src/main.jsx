import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-ext-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/tiro-tamil/tamil-400.css';
import '@fontsource/tiro-tamil/latin-400.css';
import '@fontsource/anek-latin/latin-400.css';
import '@fontsource/anek-latin/latin-500.css';
import '@fontsource/anek-latin/latin-600.css';
import '@fontsource/anek-latin/latin-ext-400.css';
import '@fontsource/anek-latin/latin-ext-600.css';
import '@fontsource/anek-tamil/tamil-400.css';
import '@fontsource/anek-tamil/tamil-500.css';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
