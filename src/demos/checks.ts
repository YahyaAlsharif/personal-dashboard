/**
 * Real checks on the page that is open right now, in the visitor's browser.
 * Each returns null when it passes, or a short measurement when it fails.
 */
export type CheckId = 'alt' | 'names' | 'headings' | 'contrast' | 'overflow' | 'anchors' | 'word';

export const checkIds: CheckId[] = ['contrast', 'alt', 'names', 'headings', 'overflow', 'anchors', 'word'];

const isVisible = (element: Element) => element.checkVisibility?.() ?? true;

const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);

const luminance = ([r, g, b]: number[]) => {
  const [red, green, blue] = [r, g, b].map((value) => {
    const part = value / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

function backgroundOf(element: Element | null): number[] {
  for (let current = element; current; current = current.parentElement) {
    const color = channels(getComputedStyle(current).backgroundColor);
    if (color.length === 3 || color[3] === 1) return color;
  }
  return [255, 255, 255];
}

function lowestContrast() {
  let lowest = 21;
  document.querySelectorAll('main p, main li, main h1, main h2, main h3, main a, main button').forEach((element) => {
    const hasText = [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim());
    if (!hasText || !isVisible(element)) return;
    const text = luminance(channels(getComputedStyle(element).color));
    const ground = luminance(backgroundOf(element));
    lowest = Math.min(lowest, (Math.max(text, ground) + 0.05) / (Math.min(text, ground) + 0.05));
  });
  return lowest;
}

const nameOf = (element: Element) =>
  element.getAttribute('aria-label') || element.textContent?.trim() || element.querySelector('img')?.alt;

export function runCheck(id: CheckId): string | null {
  const count = (selector: string, isBad: (element: Element) => boolean) => {
    const bad = [...document.querySelectorAll(selector)].filter(isBad).length;
    return bad ? String(bad) : null;
  };

  switch (id) {
    case 'alt':
      return count('img', (image) => !image.hasAttribute('alt'));
    case 'names':
      return count('a, button, [role="button"]', (control) => isVisible(control) && !nameOf(control));
    case 'anchors':
      return count('a[href^="#"]', (link) => !document.getElementById(link.getAttribute('href')!.slice(1)));
    case 'headings': {
      const levels = [...document.querySelectorAll('h1, h2, h3, h4')].map((heading) => Number(heading.tagName[1]));
      const skips = levels.filter((level, index) => index > 0 && level > levels[index - 1] + 1).length;
      const tops = levels.filter((level) => level === 1).length;
      return tops === 1 && skips === 0 ? null : String(skips + Math.abs(tops - 1));
    }
    case 'overflow': {
      const { scrollWidth, clientWidth } = document.documentElement;
      return scrollWidth > clientWidth ? `${scrollWidth - clientWidth} px` : null;
    }
    case 'contrast': {
      const lowest = lowestContrast();
      return lowest < 4.5 ? `${lowest.toFixed(1)}:1` : null;
    }
    case 'word':
      return document.documentElement.dataset.word === 'يحيى' ? null : document.documentElement.dataset.word || '؟';
  }
}
