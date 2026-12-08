
import { useEffect, useState } from 'react';

const KEY = 'thuvo-theme';

function currentTheme() {
  // Check previously saved user preference
  try {
    const saved = localStorage.getItem(KEY);

    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }

  // Default preferred theme
  return 'light';
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme);

  // Apply selected theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Toggle between light and dark
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';

    setTheme(next);

    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Theme remains active for current session
    }
  };

  const dark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={
        dark ? 'Switch to light mode' : 'Switch to dark mode'
      }
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      {dark ? (
        // Sun icon
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l-1.6-1.6M17.1 6.9l1.6-1.6" />
        </svg>
      ) : (
        // Moon icon
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}
