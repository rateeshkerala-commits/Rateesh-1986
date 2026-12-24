import { useCallback, useEffect, useState } from 'react';

export type TempleTheme = 'day' | 'night';

const THEME_STORAGE_KEY = 'sacred_kerala_theme_v1';

function readInitialTheme(): TempleTheme {
  if (typeof window === 'undefined') return 'day';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'night' || saved === 'day') return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'day';
}

function applyThemeToDocument(theme: TempleTheme) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'night');
  document.documentElement.style.colorScheme = theme === 'night' ? 'dark' : 'light';
}

export function useTempleTheme() {
  const [theme, setTheme] = useState<TempleTheme>(() => {
    const initial = readInitialTheme();
    applyThemeToDocument(initial);
    return initial;
  });

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === 'night' || e.newValue === 'day')) {
        setTheme(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'night' ? 'day' : 'night'));
  }, []);

  return {
    theme,
    isNight: theme === 'night',
    setTheme,
    toggleTheme,
  };
}
