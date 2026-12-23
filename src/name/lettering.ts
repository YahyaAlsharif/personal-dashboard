/**
 * The name يحيى as a skeleton plus four loose dots, and the rules that turn an
 * arrangement of dots back into letters. Outlines and dot positions come from
 * Scheherazade New Bold (see src/assets/fonts/PROVENANCE.md).
 */

/** The bare strokes, from the last letter to the first. */
export const strokes = [
  'M1622 -138Q1622 -118 1618 -85Q1613 -52 1598 -26Q1582 0 1548 0H1418Q1399 0 1356 0Q1314 1 1264 2Q1213 4 1170 7Q1127 10 1108 15Q1064 28 1036 48Q1008 68 1008 89Q1008 100 1039 111Q1070 122 1143 131Q1269 144 1331 177Q1393 210 1393 311Q1393 374 1336 451Q1278 528 1175 598Q1072 669 935 715Q798 761 640 761Q443 761 328 695Q214 629 165 523Q116 417 116 296Q116 207 148 113Q179 19 220 -62Q261 -143 294 -193Q327 -243 330 -243Q338 -243 358 -231Q377 -219 377 -214Q377 -210 360 -178Q342 -145 318 -92Q295 -39 278 28Q260 96 260 170Q260 318 370 406Q480 493 711 493Q750 493 816 485Q883 477 958 463Q1032 449 1099 432Q1166 414 1208 396Q1251 378 1251 361Q1251 331 1202 325Q1153 319 1064 316Q937 312 892 270Q848 227 848 155Q848 112 865 68Q882 25 912 -15Q970 -98 1061 -166Q1152 -233 1234 -258Q1252 -264 1288 -268Q1323 -271 1360 -273Q1398 -275 1418 -275H1548Q1582 -275 1598 -250Q1613 -224 1618 -192Q1622 -159 1622 -138Z',
  'M2199 -140Q2199 -75 2188 -38Q2176 0 2125 0H2074Q2036 0 2010 -10Q1985 -20 1959 -42Q1937 -60 1916 -92Q1896 -123 1882 -162Q1835 -98 1766 -49Q1696 0 1566 0H1518Q1467 0 1455 -36Q1443 -71 1443 -140Q1443 -204 1455 -240Q1467 -275 1518 -275H1566Q1672 -275 1736 -302Q1800 -328 1836 -363Q1871 -398 1890 -424Q1909 -451 1925 -451Q1934 -451 1944 -439Q1954 -427 1964 -377Q1971 -343 1992 -309Q2013 -275 2074 -275H2125Q2176 -275 2188 -240Q2199 -206 2199 -140Z',
  'M3670 -138Q3670 -118 3665 -85Q3660 -52 3644 -26Q3629 0 3595 0H3546Q3389 0 3268 -14Q3148 -29 3087 -71Q3008 -124 3008 -238Q3008 -265 3018 -310Q3029 -355 3042 -388H3019Q2935 -388 2862 -353Q2789 -318 2720 -266Q2650 -213 2576 -159Q2488 -95 2380 -48Q2272 0 2140 0H2092Q2058 0 2042 -26Q2026 -52 2022 -85Q2017 -118 2017 -138Q2017 -159 2022 -192Q2026 -224 2042 -250Q2058 -275 2092 -275H2140Q2274 -275 2374 -290Q2473 -304 2552 -337Q2601 -357 2661 -388Q2721 -419 2772 -431Q2735 -445 2669 -475Q2603 -505 2526 -530Q2448 -556 2376 -556Q2339 -556 2303 -542Q2267 -527 2242 -513Q2218 -499 2215 -499Q2210 -499 2192 -508Q2175 -516 2175 -520Q2175 -573 2210 -646Q2246 -720 2305 -761Q2338 -784 2380 -800Q2421 -816 2483 -816Q2525 -816 2580 -796Q2635 -776 2696 -748Q2756 -720 2814 -695Q2873 -670 2920 -659Q3028 -634 3178 -617Q3328 -600 3487 -600Q3502 -600 3502 -582Q3502 -580 3498 -556Q3494 -532 3488 -500Q3483 -467 3478 -440Q3472 -412 3469 -404Q3468 -400 3435 -396Q3402 -392 3351 -390Q3300 -388 3244 -386Q3188 -385 3141 -385Q3140 -382 3140 -368Q3140 -330 3192 -310Q3232 -293 3297 -286Q3362 -278 3430 -276Q3498 -275 3546 -275H3595Q3629 -275 3644 -250Q3660 -224 3665 -192Q3670 -159 3670 -138Z',
  'M4057 -476Q4057 -347 4004 -239Q3950 -131 3850 -66Q3750 0 3609 0H3555Q3526 0 3508 -29Q3489 -58 3489 -140Q3489 -221 3511 -248Q3533 -275 3555 -275H3609Q3651 -275 3708 -278Q3765 -281 3816 -289Q3867 -297 3890 -310Q3916 -324 3926 -340Q3937 -357 3937 -368Q3937 -394 3914 -420Q3890 -447 3859 -473Q3828 -499 3804 -522Q3781 -545 3781 -564Q3781 -575 3803 -626Q3825 -676 3858 -736Q3891 -796 3923 -836Q3953 -790 3984 -728Q4015 -667 4036 -601Q4057 -535 4057 -476Z',
];

/** One pen dot, drawn around (0, 0) once this offset is applied. */
export const dotPath =
  'M1987 -785Q1987 -778 1969 -746Q1951 -713 1926 -674Q1901 -636 1878 -608Q1855 -579 1846 -579Q1842 -579 1813 -598Q1784 -617 1748 -643Q1713 -669 1686 -692Q1659 -714 1659 -721Q1659 -730 1678 -762Q1697 -795 1722 -834Q1748 -872 1770 -900Q1792 -929 1799 -929Q1807 -929 1836 -910Q1866 -890 1901 -864Q1936 -837 1962 -814Q1987 -792 1987 -785Z';
export const dotOffset = 'scale(0.92) translate(-1823 754)';

/** Rough centre lines in writing order. Stroked wide, they uncover the letters as a pen would. */
export const penPaths = [
  'M3905 -790Q4080 -420 3860 -190Q3760 -138 3560 -138L3120 -190',
  'M2190 -560Q2360 -760 2620 -690T3560 -490Q3040 -440 2720 -300Q2450 -138 2050 -138L1940 -400L1900 -200Q1760 -138 1400 -138Q1120 -130 940 40Q890 180 1130 240Q1330 300 1260 420Q1060 640 640 640Q240 560 190 260Q190 0 340 -240',
];

export type Side = 'above' | 'below';
/** Letters are numbered in reading order, from the right. */
export type Slot = { letter: 0 | 1 | 2 | 3; side: Side };
/** Where a dot sits; null means it is lying on the floor. */
export type Place = Slot | null;
type Point = readonly [x: number, y: number];

export const home: Place[] = [
  { letter: 0, side: 'below' },
  { letter: 0, side: 'below' },
  { letter: 2, side: 'below' },
  { letter: 2, side: 'below' },
];

/** Dot centres by letter and side, listed for one dot, then two, then three. */
const layouts: Record<string, readonly (readonly Point[])[]> = {
  '0below': [[[3806, 278]], [[3677, 281], [3975, 281]]],
  '0above': [[[3875, -1163]], [[3726, -1141], [4024, -1141]], [[3726, -1141], [4024, -1141], [3838, -1483]]],
  '1below': [[[2835, 276]]],
  '1above': [[[2851, -1098]]],
  '2below': [[[1807, 289]], [[1674, 287], [1972, 287]]],
  '2above': [[[1823, -754]], [[1673, -755], [1971, -755]], [[1673, -755], [1971, -755], [1781, -1094]]],
  '3below': [[[627, 1013]], [[478, 1013], [776, 1013]]],
};

const keyOf = (slot: Slot) => `${slot.letter}${slot.side}`;

export const slots: Slot[] = Object.keys(layouts).map((key) => ({
  letter: Number(key[0]) as Slot['letter'],
  side: key.slice(1) as Side,
}));

export const anchorOf = (slot: Slot): Point => layouts[keyOf(slot)][0][0];

export const isSame = (a: Place, b: Place) => a?.letter === b?.letter && a?.side === b?.side;

/** Whether `dot` could sit in `slot`, given where the other dots are. */
export const hasRoom = (places: Place[], dot: number, slot: Slot) => {
  const layout = layouts[keyOf(slot)];
  const others = places.filter((place, index) => index !== dot && isSame(place, slot)).length;
  return layout !== undefined && others < layout.length;
};

/** Final position of every seated dot. `xs` keeps neighbours from crossing over each other. */
export const positionsFor = (places: Place[], xs: number[]): (Point | null)[] => {
  const result: (Point | null)[] = places.map(() => null);

  slots.forEach((slot) => {
    const members = places.flatMap((place, index) => (isSame(place, slot) ? [index] : []));
    if (members.length === 0) return;
    const points = layouts[keyOf(slot)][members.length - 1];
    members
      .sort((a, b) => xs[a] - xs[b])
      .forEach((dot, index) => {
        result[dot] = points[index];
      });
  });

  return result;
};

const teeth = { below: ['', 'ب', 'ي'], above: ['', 'ن', 'ت', 'ث'] };

/**
 * Reads the letters the dots spell. A letter that does not exist (dots on both
 * sides, or one dot under the last letter) makes the whole word unreadable.
 */
export function readWord(places: Place[]): string | null {
  const count = (letter: number, side: Side) =>
    places.filter((place) => place?.letter === letter && place.side === side).length;

  const letters = [0, 1, 2, 3].map((letter) => {
    const above = count(letter, 'above');
    const below = count(letter, 'below');
    if (above && below) return null;
    if (letter === 1) return above ? 'خ' : below ? 'ج' : 'ح';
    if (letter === 3) return below === 0 ? 'ى' : below === 2 ? 'ي' : null;
    // A bare tooth is not a letter in modern Arabic.
    return teeth.above[above] || teeth.below[below] || null;
  });

  return letters.includes(null) ? null : letters.join('');
}

export const ownName = 'يحيى';

/** Real words these strokes can spell with at most four dots, vowelled. The page never claims the list is complete. */
export const words: Record<string, { vowelled: string; en: string; ar: string }> = {
  يحيى: { vowelled: 'يحيى', en: 'Yahya. That is me.', ar: 'يحيى. هذا أنا.' },
  نحني: { vowelled: 'نَحني', en: 'we bend', ar: 'نُميل الشيء' },
  يجنى: { vowelled: 'يُجنى', en: 'it is harvested', ar: 'يُقطف ثمره' },
  تجنى: { vowelled: 'تَجنّى', en: 'he accused someone unfairly', ar: 'اتّهم غيره ظلمًا' },
  يجبى: { vowelled: 'يُجبى', en: 'it is gathered in', ar: 'يُجمع ويُساق' },
  تجبى: { vowelled: 'تُجبى', en: 'it is collected, like a tax', ar: 'تُجمع كالضرائب' },
  بحبي: { vowelled: 'بحبّي', en: 'with my love', ar: 'بمحبّتي' },
  يحنى: { vowelled: 'يُحنى', en: 'it is bent', ar: 'يُمال' },
  تحنى: { vowelled: 'تَحنّى', en: 'he put on henna', ar: 'تخضّب بالحنّاء' },
  يحبى: { vowelled: 'يُحبى', en: 'he is given a gift', ar: 'يُعطى بلا مقابل' },
  تخبى: { vowelled: 'تخبّى', en: 'he hid (as we say it)', ar: 'اختبأ، بالعامية' },
};
