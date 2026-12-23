import type { Language } from '../context/language';
import type { CheckId } from '../demos/checks';
import type { Place, Slot } from '../name/lettering';

type EvidenceSource = { tool: string; work: string; claim: string };

export type PlayContent = {
  name: {
    label: string;
    invite: string;
    dot: (number: number, place: Place) => string;
    bare: string;
    unknown: string;
    unreadable: string;
    found: (found: number, total: number) => string;
    reset: string;
  };
  cohort: {
    sourcesLabel: string;
    resultLabel: string;
    opening: string;
    sources: EvidenceSource[];
    empty: string;
    note: string;
    noteAfter: string;
    source: string;
  };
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
    breaks: Record<'contrast' | 'alt' | 'overflow', string>;
    repair: string;
    checks: Record<CheckId, string>;
    pass: string;
    fail: string;
    running: string;
    summary: (passed: number, total: number) => string;
    wordHint: string;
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

const englishLetters = ['first', 'second', 'third', 'last'];
const arabicLetters = ['الأول', 'الثاني', 'الثالث', 'الأخير'];
const describe = (place: Place, floor: string, seated: (slot: Slot) => string) => (place ? seated(place) : floor);

export const playContent: Record<Language, PlayContent> = {
  en: {
    name: {
      label: 'My name in Arabic, with four dots you can move',
      invite: 'My name is four strokes and four dots. Move a dot and it becomes someone else’s word.',
      dot: (number, place) =>
        `Dot ${number}, ${describe(place, 'fallen off', (slot) => `${slot.side === 'above' ? 'above' : 'below'} the ${englishLetters[slot.letter]} letter`)}. Arrow keys move it, Enter drops it or puts it back.`,
      bare: 'No dots at all. Early Arabic was often written like this, and readers worked it out.',
      unknown: 'You can read it, but I don’t know that word. Do you?',
      unreadable: 'That is no longer a word. The dots do more than people think.',
      found: (found, total) => `${found} of ${total} words found`,
      reset: 'Put the dots back',
    },
    cohort: {
      sourcesLabel: 'Finished work',
      resultLabel: 'What may be said about it',
      opening: 'This week Sara',
      sources: [
        {
          tool: 'Code · GitHub',
          work: 'Merged: search without a page reload',
          claim: 'rebuilt search so the page no longer reloads',
        },
        { tool: 'Task · Plane', work: 'Done: tests for sign-in', claim: 'wrote the tests for sign-in' },
        {
          tool: 'Design · Figma',
          work: 'Updated: the empty page, version 3',
          claim: 'took the empty page to its third version',
        },
      ],
      empty: 'Nothing. Without evidence there is nothing to say.',
      note: 'Each claim leans on one piece of work. Untick one and read the sentence again.',
      noteAfter: 'The work is gone, so the claim went with it.',
      source:
        'An illustration of the idea, with an invented intern. On the platform, evidence comes weekly from GitHub, Plane, Figma and Langfuse.',
    },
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
        'Real output of the released 78.5 MiB model on sentences I made up, recorded and replayed. It is not perfect: it also misses things, and the numbers are below.',
    },
    selfTest: {
      title: 'This page takes its own test',
      lede: 'I represented Saudi Arabia in Software Testing at WorldSkills Shanghai 2026, so my own page should not get off easily. These checks run on the page in front of you, in your browser. Break something and see if they notice.',
      breakLabel: 'Break the page',
      breaks: {
        contrast: 'Fade the text',
        alt: 'Drop my photo’s description',
        overflow: 'Push the page sideways',
      },
      repair: 'Repair it',
      checks: {
        contrast: 'All text is readable (4.5 to 1 or better)',
        alt: 'Every image is described or marked as decoration',
        names: 'Every link and button has a name',
        headings: 'Headings go in order, with one at the top',
        overflow: 'Nothing scrolls sideways',
        anchors: 'Every link inside the page leads somewhere',
        word: 'My name still says Yahya',
      },
      pass: 'Pass',
      fail: 'Fail',
      running: 'Testing…',
      summary: (passed, total) => (passed === total ? `${total} of ${total} passed, just now.` : `${passed} of ${total} passed.`),
      wordHint: 'That one is on you. Somebody moved my dots.',
    },
    makkahTime: (time) => `It is ${time} in Makkah right now.`,
  },
  ar: {
    name: {
      label: 'اسمي بأربع نقاط يمكنك تحريكها',
      invite: 'اسمي أربعة حروف وأربع نقاط. حرّك نقطة واحدة فيصير كلمة أخرى.',
      dot: (number, place) =>
        `النقطة ${number}، ${describe(place, 'ساقطة', (slot) => `${slot.side === 'above' ? 'فوق' : 'تحت'} الحرف ${arabicLetters[slot.letter]}`)}. الأسهم تحرّكها، وزر الإدخال يُسقطها أو يعيدها.`,
      bare: 'بلا نقاط. هكذا كُتبت العربية كثيرًا في بداياتها، وكان القارئ يفهمها من السياق.',
      unknown: 'تُقرأ، لكني لا أعرف هذه الكلمة. هل تعرفها؟',
      unreadable: 'لم تعد كلمة. للنقاط شأن أكبر مما نظن.',
      found: (found, total) => `وجدت ${found} من ${total} كلمة`,
      reset: 'أعد النقاط إلى مكانها',
    },
    cohort: {
      sourcesLabel: 'عمل منجز',
      resultLabel: 'ما يمكن قوله عنه',
      opening: 'سارة هذا الأسبوع',
      sources: [
        {
          tool: 'شيفرة · GitHub',
          work: 'دُمج: البحث دون إعادة تحميل الصفحة',
          claim: 'أعادت بناء البحث ليعمل دون إعادة تحميل الصفحة',
        },
        { tool: 'مهمة · Plane', work: 'أُنجز: اختبارات تسجيل الدخول', claim: 'كتبت اختبارات تسجيل الدخول' },
        {
          tool: 'تصميم · Figma',
          work: 'حُدّث: الصفحة الفارغة، النسخة 3',
          claim: 'أوصلت تصميم الصفحة الفارغة إلى نسخته الثالثة',
        },
      ],
      empty: 'لا شيء. بلا شواهد لا يوجد ما يُقال.',
      note: 'كل عبارة تستند إلى عمل واحد. أزل عملًا واقرأ الجملة من جديد.',
      noteAfter: 'ذهب العمل، فذهبت العبارة معه.',
      source:
        'توضيح للفكرة بمتدربة من الخيال. في المنصة تُجمع الشواهد أسبوعيًا من GitHub وPlane وFigma وLangfuse.',
    },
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
        'مخرجات حقيقية للنموذج المنشور بحجم 78.5 MiB على جمل ألّفتها، سُجّلت ويُعاد عرضها. والنموذج يعمل بالإنجليزية، وليس كاملًا: تفوته أشياء أيضًا، والأرقام في الأسفل.',
    },
    selfTest: {
      title: 'هذه الصفحة تختبر نفسها',
      lede: 'مثّلت المملكة العربية السعودية في اختبار البرمجيات في WorldSkills Shanghai 2026، فلا يصح أن تنجو صفحتي من الاختبار. هذه الفحوص تعمل الآن على الصفحة التي أمامك، في متصفحك. أفسد شيئًا وانظر هل تلاحظه.',
      breakLabel: 'أفسد الصفحة',
      breaks: { contrast: 'بهّت النص', alt: 'احذف وصف صورتي', overflow: 'ادفع الصفحة جانبًا' },
      repair: 'أصلحها',
      checks: {
        contrast: 'كل النصوص مقروءة (تباين 4.5 إلى 1 أو أعلى)',
        alt: 'كل صورة لها وصف أو معلّمة كزخرفة',
        names: 'لكل رابط وزر اسم',
        headings: 'العناوين مرتبة، وفي أعلاها عنوان واحد',
        overflow: 'لا شيء يتحرك جانبيًا',
        anchors: 'كل رابط داخل الصفحة يصل إلى مكان',
        word: 'اسمي ما زال يُقرأ يحيى',
      },
      pass: 'ناجح',
      fail: 'فاشل',
      running: 'يجري الاختبار…',
      summary: (passed, total) => (passed === total ? `نجحت كلها الآن: ${total} من ${total}.` : `نجح ${passed} من ${total}.`),
      wordHint: 'هذه عليك أنت. أحدهم حرّك نقاطي.',
    },
    makkahTime: (time) => `الساعة الآن ${time} في مكة المكرمة.`,
  },
};
