import { useEffect, useState } from 'react';
import { ThemeContext } from './theme';

function preferredTheme() {
  let stored;
  try { stored = localStorage.getItem('theme'); } catch { /* Storage can be disabled. */ }
  return stored === 'dark' || (!stored && window.matchMedia?.('(prefers-color-scheme: dark)')?.matches === true);
}

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(preferredTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try { localStorage.setItem('theme', darkMode ? 'dark' : 'light'); } catch { /* Optional preference. */ }
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme: () => setDarkMode(value => !value) }}>
      {children}
    </ThemeContext.Provider>
  );
}
