/**
 * The 25-day Advent reading plan: one source for the /advent calendar page.
 * The same readings, with commentary, are in the blog post
 * /blog/advent-reading-plan. Readings run December 1–25 every year, so the
 * plan is evergreen; only ADVENT_YEAR (for the Advent Sunday answer) changes.
 */

export const ADVENT_YEAR = 2026;

/** Advent Sunday: the fourth Sunday before Christmas Day. */
export function adventSunday(year: number): Date {
  const christmas = new Date(Date.UTC(year, 11, 25));
  const back = christmas.getUTCDay() === 0 ? 7 : christmas.getUTCDay();
  return new Date(Date.UTC(year, 11, 25 - back - 21));
}

export type AdventReading = { day: number; ref: string; title: string; line: string; week: 1 | 2 | 3 | 4 };

export const ADVENT_WEEKS = [
  { week: 1, name: "The promise", sub: "December 1–7" },
  { week: 2, name: "The waiting", sub: "December 8–14" },
  { week: 3, name: "The coming", sub: "December 15–21" },
  { week: 4, name: "The meaning", sub: "December 22–25" },
] as const;

export const ADVENT_READINGS: AdventReading[] = [
  { day: 1, week: 1, ref: "Genesis 3:8–15", title: "The first promise", line: "Right after the first sin: a descendant who will crush the serpent." },
  { day: 2, week: 1, ref: "Genesis 12:1–3", title: "A blessing for every family", line: "Through Abraham's family, all families of the earth will be blessed." },
  { day: 3, week: 1, ref: "2 Samuel 7:8–16", title: "A forever King", line: "A king from David's line whose throne will last forever." },
  { day: 4, week: 1, ref: "Isaiah 7:10–14", title: "Immanuel", line: "A virgin shall conceive, and bear a son, and call his name Immanuel." },
  { day: 5, week: 1, ref: "Isaiah 9:2–7", title: "Unto us a child is born", line: "Wonderful, Counsellor, The mighty God, The Prince of Peace." },
  { day: 6, week: 1, ref: "Isaiah 11:1–10", title: "A shoot from Jesse", line: "A shoot from a stump, and a kingdom of peace." },
  { day: 7, week: 1, ref: "Micah 5:2–5", title: "Little Bethlehem", line: "The ruler will come from the smallest of towns." },
  { day: 8, week: 2, ref: "Isaiah 40:1–11", title: "Comfort ye my people", line: "A voice crying in the wilderness: prepare the way." },
  { day: 9, week: 2, ref: "Isaiah 53:1–12", title: "The suffering servant", line: "Wounded for our transgressions. The manger leads to the cross." },
  { day: 10, week: 2, ref: "Jeremiah 33:14–16", title: "The righteous Branch", line: "He shall be called The LORD our righteousness." },
  { day: 11, week: 2, ref: "Malachi 3:1; 4:5–6", title: "Then silence", line: "A messenger is coming. Then four hundred years without a prophet." },
  { day: 12, week: 2, ref: "Luke 1:5–25", title: "The silence breaks", line: "An angel appears to an old priest named Zechariah." },
  { day: 13, week: 2, ref: "Luke 1:26–38", title: "Mary's yes", line: "Be it unto me according to thy word." },
  { day: 14, week: 2, ref: "Luke 1:39–56", title: "The Magnificat", line: "Mary visits Elizabeth and sings: my soul doth magnify the Lord." },
  { day: 15, week: 3, ref: "Matthew 1:18–25", title: "Joseph's dream", line: "Call his name Jesus: for he shall save his people from their sins." },
  { day: 16, week: 3, ref: "Luke 1:57–80", title: "John is born", line: "Zechariah finally speaks, and sings." },
  { day: 17, week: 3, ref: "Luke 2:1–7", title: "No room", line: "A census, a long road, and a feeding trough for a bed." },
  { day: 18, week: 3, ref: "Luke 2:8–20", title: "Shepherds first", line: "Good tidings of great joy, to the people nobody else invited." },
  { day: 19, week: 3, ref: "Luke 2:21–38", title: "Simeon and Anna", line: "Two who waited their whole lives finally hold the promise." },
  { day: 20, week: 3, ref: "Matthew 2:1–12", title: "The wise men", line: "A star, a long journey, and gifts for a King." },
  { day: 21, week: 3, ref: "Matthew 2:13–23", title: "Escape to Egypt", line: "Danger in the night, and God's protection." },
  { day: 22, week: 4, ref: "John 1:1–14", title: "The Word made flesh", line: "The Word was made flesh, and dwelt among us." },
  { day: 23, week: 4, ref: "Philippians 2:5–11", title: "He made Himself nothing", line: "The One who was God took the form of a servant." },
  { day: 24, week: 4, ref: "John 3:16–17", title: "Why He came", line: "Not to condemn the world, but that the world might be saved." },
  { day: 25, week: 4, ref: "Luke 2:1–20", title: "Christmas morning", line: "Read the whole story aloud, before the presents." },
];

/** Bible Gateway passage link (NIV): free, no sign-up, works on any phone. */
export const passageUrl = (ref: string) =>
  `https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref.replace(/–/g, "-"))}&version=NIV`;
