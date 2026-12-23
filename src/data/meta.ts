import type { Language } from '../context/language';
import { profileLinks } from './content';

export const siteUrl = 'https://yahyaalsharif.github.io/personal-dashboard/';

/**
 * The code from Google Search Console ("HTML tag" method, only the content
 * value). Leave it empty and the tag is not written.
 */
export const googleVerification = '';

/** `title` and `description` are plain for search results; `card*` is what a shared link shows. */
export const meta: Record<
  Language,
  { title: string; description: string; cardTitle: string; cardDescription: string; cardAlt: string }
> = {
  en: {
    title: 'Yahya Alsharif (يحيى الشريف) | AI Engineer at MawHub',
    description:
      'Yahya Alsharif is an AI Engineer and Cohort Team Lead at MawHub in Saudi Arabia, working on applied and edge AI, agents and software testing. Projects, experience and CV.',
    cardTitle: 'Yahya Alsharif. Some assembly required.',
    cardDescription:
      'My name lost its four dots on the way here. Open the link and put them back, or move one and read whose word you get. AI engineering, projects and a CV underneath.',
    cardAlt:
      'The Arabic name Yahya in large cream strokes on deep green, with its four saffron dots fallen to the bottom, and the words: My name fell apart on the way here.',
  },
  ar: {
    title: 'يحيى الشريف | مهندس ذكاء اصطناعي في MawHub',
    description:
      'يحيى الشريف (Yahya Alsharif)، مهندس ذكاء اصطناعي وقائد فريق Cohort في MawHub. يعمل على الذكاء الاصطناعي التطبيقي والطرفي والوكلاء الأذكياء واختبار البرمجيات. المشاريع والخبرة والسيرة الذاتية.',
    cardTitle: 'يحيى الشريف. ينقصه تركيب بسيط.',
    cardDescription:
      'سقطت نقاط اسمي الأربع في الطريق إليك. افتح الرابط وأعدها، أو حرّك واحدة واقرأ الكلمة الجديدة. وتحتها أعمالي في الذكاء الاصطناعي وسيرتي الذاتية.',
    cardAlt: 'اسم يحيى بحروف كبيرة على خلفية خضراء، ونقاطه الأربع البرتقالية ساقطة في الأسفل، مع عبارة: تفكّك اسمي في الطريق إليك.',
  },
};

/** Tells search engines that this page is about one person, and which other profiles are the same person. */
const structuredData = (language: Language) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl + (language === 'ar' ? 'ar/' : ''),
  inLanguage: language,
  mainEntity: {
    '@type': 'Person',
    '@id': `${siteUrl}#yahya`,
    name: 'Yahya Alsharif',
    alternateName: ['يحيى الشريف', 'YahyaAlsharif'],
    description: meta[language].description,
    image: `${siteUrl}yahya-alsharif.webp`,
    url: siteUrl,
    jobTitle: 'AI Engineer',
    worksFor: { '@type': 'Organization', name: 'MawHub', url: 'https://mawhub.io/' },
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Umm Al-Qura University' },
    homeLocation: { '@type': 'Place', name: 'Makkah Region, Saudi Arabia' },
    knowsAbout: ['Artificial intelligence', 'Edge AI', 'AI agents', 'Software engineering', 'Software testing'],
    sameAs: profileLinks,
  },
});

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function renderHead(language: Language) {
  const page = meta[language];
  const url = siteUrl + (language === 'ar' ? 'ar/' : '');
  const card = `${siteUrl}card-${language}.png`;
  const named = (name: string, content: string) => `<meta name="${name}" content="${escape(content)}" />`;
  const property = (name: string, content: string) => `<meta property="${name}" content="${escape(content)}" />`;

  return [
    `<title>${escape(page.title)}</title>`,
    named('description', page.description),
    ...(googleVerification ? [named('google-site-verification', googleVerification)] : []),
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${siteUrl}" />`,
    `<link rel="alternate" hreflang="ar" href="${siteUrl}ar/" />`,
    `<link rel="alternate" hreflang="x-default" href="${siteUrl}" />`,
    property('og:type', 'profile'),
    property('profile:first_name', 'Yahya'),
    property('profile:last_name', 'Alsharif'),
    property('og:site_name', 'Yahya Alsharif'),
    property('og:locale', language === 'ar' ? 'ar_SA' : 'en_US'),
    property('og:url', url),
    property('og:title', page.cardTitle),
    property('og:description', page.cardDescription),
    property('og:image', card),
    property('og:image:width', '1200'),
    property('og:image:height', '630'),
    property('og:image:alt', page.cardAlt),
    named('twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify(structuredData(language)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
