import { useEffect, useState } from 'react';

import { useLanguage } from '../context/useLanguage';
import { playContent } from '../data/play';

/** Rendered only in the browser, because the built page cannot know the time. */
export function MakkahTime() {
  const { language } = useLanguage();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 20_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  const time = now?.toLocaleTimeString(language === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Riyadh',
  });

  return <p className="makkah-time type-meta">{time ? playContent[language].makkahTime(time) : '\u00a0'}</p>;
}
