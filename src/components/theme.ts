import { writeStorage } from '../context/storage';
import { withViewTransition } from './withViewTransition';

export type Theme = 'light' | 'dark';

/** Matches the green field under the header, so the browser's own bars blend in. */
export const themeColors: Record<Theme, string> = { light: '#0b4030', dark: '#0a2c22' };

const listeners = new Set<() => void>();

/** The attribute on <html> is the only copy of the theme; a script in index.html sets it before first paint. */
export const readTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export const subscribeToTheme = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const toggleTheme = () => {
  withViewTransition(() => {
    const theme = readTheme() === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;

    // Every colour switches at once instead of buttons and cards easing on
    // their own timers; the forced style read commits the change untransitioned.
    root.classList.add('theme-switching');
    root.dataset.theme = theme;
    window.getComputedStyle(root).getPropertyValue('color');
    root.classList.remove('theme-switching');

    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
    writeStorage('theme', theme);
    listeners.forEach((listener) => listener());
  });
};
