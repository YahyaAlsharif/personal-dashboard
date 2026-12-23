import type { Language } from '../context/language';
import type { CheckId, Damage } from '../demos/checks';

export type PlayContent = {
  onkith: {
    label: string;
    reading: string;
    result: (hidden: number) => string;
    choose: string;
    choices: string[];
    source: string;
  };
  selfTest: {
    title: string;
    lede: string;
    breakLabel: string;
    breaks: Record<Damage, string>;
    repair: string;
    checks: Record<CheckId, string>;
    pass: string;
    fail: string;
    running: string;
    summary: (passed: number, total: number) => string;
  };
  makkahTime: (time: string) => string;
};

/**
 * Real output of the released OnKith INT8 model on invented sentences, recorded
 * on 23 December 2026 (see PROVENANCE.md in public/projects). `label` is what the model wrote in
 * place of the words.
 */
export type Piece = { text: string; label?: string; after?: string };

const plain = (text: string): Piece[] => text.split(' ').map((word) => ({ text: word }));

export const recordings: Piece[][] = [
  [
    ...plain('Hi, this is'),
    { text: 'Sara', label: 'GIVENNAME_1' },
    { text: 'Mansour', label: 'SURNAME_1', after: '. ' },
    ...plain('My number is'),
    { text: '055 214 7788', label: 'TELEPHONENUM_1' },
    ...plain('and I live at'),
    { text: '12', label: 'BUILDINGNUM_1' },
    { text: 'Palm Street', label: 'STREET_1' },
    ...plain('in'),
    { text: 'Jeddah', label: 'CITY_1', after: '.' },
  ],
  [
    ...plain('Please book'),
    { text: 'Omar', label: 'GIVENNAME_1' },
    { text: 'Haddad', label: 'SURNAME_1' },
    ...plain('with'),
    { text: 'Doctor', label: 'TITLE_1' },
    { text: 'Lina', label: 'GIVENNAME_2' },
    ...plain('on March 14 and email the bill to'),
    { text: 'omar.haddad@example.com', label: 'EMAIL_1', after: '.' },
  ],
  plain('Remind me to buy dates, water the plants and call my mother after sunset.'),
];

export const playContent: Record<Language, PlayContent> = {
  en: {
    onkith: {
      label: 'What the privacy model hides',
      reading: 'Reading…',
      result: (hidden) =>
        hidden === 0
          ? 'Nothing private here, so it left every word alone. That is just as hard to get right.'
          : `${hidden} private details covered before anything leaves the device.`,
      choose: 'Choose a sentence',
      choices: ['A phone call', 'A booking', 'Nothing private'],
      source:
        'Real output of the released 78.5 MiB model on sentences I made up, recorded and replayed. It is not perfect: on unfamiliar text it covers about 84% of the private characters and misses the rest.',
    },
    selfTest: {
      title: 'WorldSkills Shanghai 2026',
      lede: 'I represented Saudi Arabia in Software Testing, after four months of preparation.',
      breakLabel: 'Break this page',
      breaks: {
        contrast: 'Fade the text',
        overflow: 'Tilt the page',
        images: 'Lose the pictures',
        direction: 'Flip left and right',
      },
      repair: 'Put it back',
      checks: {
        contrast: 'All text is readable (4.5 to 1 or better)',
        images: 'Every picture shows and has a description',
        direction: 'The page reads in the right direction',
        overflow: 'Nothing scrolls sideways',
        names: 'Every link and button has a name',
        headings: 'Headings go in order, with one at the top',
        anchors: 'Every link inside the page leads somewhere',
      },
      pass: 'Pass',
      fail: 'Fail',
      running: 'Testing…',
      summary: (passed, total) => (passed === total ? `${total} of ${total} passed, just now.` : `${passed} of ${total} passed.`),
    },
    makkahTime: (time) => `It is ${time} in Makkah right now.`,
  },
  ar: {
    onkith: {
      label: 'ما يخفيه نموذج الخصوصية',
      reading: 'يقرأ…',
      result: (hidden) =>
        hidden === 0
          ? 'لا شيء خاص هنا، فترك كل كلمة كما هي. وهذا لا يقل صعوبة.'
          : `عدد المعلومات الخاصة التي غُطّيت قبل أن يغادر أي شيء الجهاز: ${hidden}.`,
      choose: 'اختر جملة',
      choices: ['مكالمة هاتفية', 'حجز موعد', 'لا شيء خاص'],
      source:
        'مخرجات حقيقية للنموذج المنشور بحجم \u206678.5 MiB\u2069 على جمل ألّفتها، سُجّلت ويُعاد عرضها. والنموذج يعمل بالإنجليزية، وليس كاملًا: في النصوص غير المألوفة يغطي نحو 84% من المحارف الخاصة ويفوته الباقي.',
    },
    selfTest: {
      title: 'WorldSkills Shanghai 2026',
      lede: 'مثّلت المملكة العربية السعودية في اختبار البرمجيات، بعد أربعة أشهر من الاستعداد.',
      breakLabel: 'أفسد هذه الصفحة',
      breaks: {
        contrast: 'بهّت النص',
        overflow: 'أمِل الصفحة',
        images: 'أخفِ الصور',
        direction: 'اعكس الاتجاه',
      },
      repair: 'أعدها كما كانت',
      checks: {
        contrast: 'كل النصوص مقروءة (تباين 4.5 إلى 1 أو أعلى)',
        images: 'كل صورة ظاهرة ولها وصف',
        direction: 'الصفحة تُقرأ في اتجاهها الصحيح',
        overflow: 'لا شيء يتحرك جانبيًا',
        names: 'لكل رابط وزر اسم',
        headings: 'العناوين مرتبة، وفي أعلاها عنوان واحد',
        anchors: 'كل رابط داخل الصفحة يصل إلى مكان',
      },
      pass: 'ناجح',
      fail: 'فاشل',
      running: 'يجري الاختبار…',
      summary: (passed, total) => (passed === total ? `نجحت كلها الآن: ${total} من ${total}.` : `نجح ${passed} من ${total}.`),
    },
    makkahTime: (time) => `الساعة الآن ${time} في مكة المكرمة.`,
  },
};
