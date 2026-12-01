/**
 * Line-break rules for display text (Vietnamese and English; Japanese has no spaces and is left alone).
 *
 * A single word alone on the last line ("nghiệm.", "gian.") looks careless. We glue the last two
 * words with a non-breaking space, so the last line always carries at least two words. CSS
 * `text-wrap: balance / pretty` (globals.css) does the rest in browsers that support it; this rule
 * also works where they don't, and it is the same on the server and in the browser.
 */
const NBSP = ' ';

/** Longest two-word tail we glue; longer tails could overflow a narrow column on a phone. */
const MAX_TAIL = 20;
const MAX_TAIL_HYPHEN = 32;

/** "vòng/phút", "g/phút" never break after the slash (WORD JOINER is invisible). */
const SLASH = /([\p{L}\d])\/([\p{L}\d])/gu;
/** "100–240V", "25–40 phút": no break after the dash of a range. */
const RANGE = /(\d)([–-])(\d)/gu;
const WJ = '\u2060';

/** A number always stays with its unit or noun: "4.000 Pa", "250 ml", "12 tháng". */
const NUMBER_UNIT = /(\d) (?=[^\s\d<])/gu;

export function noWidow(text: string): string {
  if (typeof text !== 'string') return text;
  if (text.includes('<')) return noWidowInline(text);
  // A lone separator ("M1-S / M1-G", "5V – 1A", "UNIQ · Hà Nội") stays with the word before it.
  text = text.replace(/ ([/–·]) /g, `${NBSP}$1 `);
  text = text
    .replace(NUMBER_UNIT, `$1${NBSP}`)
    .replace(SLASH, `$1/${WJ}$2`)
    .replace(RANGE, `$1$2${WJ}$3`);
  const end = text.search(/\s*$/);
  const body = text.slice(0, end);
  const last = body.lastIndexOf(' ');
  if (last <= 0) return text;
  const before = body.lastIndexOf(' ', last - 1);
  const tail = body.slice(before + 1);
  // A tail with a hyphen ("colour-changing indicator") can still break at the hyphen, so it may be longer.
  if (tail.length > (/[-–]/.test(tail) ? MAX_TAIL_HYPHEN : MAX_TAIL)) return text;
  return body.slice(0, last) + NBSP + body.slice(last + 1) + text.slice(end);
}

/** A line with inline tags ("<strong>Nhà rộng:</strong> Falcon Q5…"): glue its last word, outside the tags. */
function noWidowInline(html: string): string {
  return html
    .replace(NUMBER_UNIT, `$1${NBSP}`)
    .replace(/ ([^\s<>]{1,16})((?:<\/[a-z]+>)*)$/, `${NBSP}$1$2`);
}

/** Same rule inside article HTML: the last word of each paragraph, list item and heading. */
export function noWidowHtml(html: string): string {
  return html
    .replace(/(\d) (?=[^\s\d<])/gu, `$1${NBSP}`)
    .replace(/ ([^\s<>]{1,16})(<\/(?:p|li|h2|h3|h4|td|th|figcaption)>)/g, `${NBSP}$1$2`);
}

/** Applies the rule to every string of a content object (product or article copy). Cached per object. */
const cache = new WeakMap<object, unknown>();

export function noWidowDeep<T>(value: T, htmlKeys: readonly string[] = []): T {
  if (typeof value === 'string') return noWidow(value) as T;
  if (!value || typeof value !== 'object') return value;
  const hit = cache.get(value as object);
  if (hit) return hit as T;
  let out: unknown;
  if (Array.isArray(value)) {
    out = value.map((v) => noWidowDeep(v, htmlKeys));
  } else {
    out = Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [
        k,
        htmlKeys.includes(k) && typeof v === 'string'
          ? noWidowHtml(v)
          : noWidowDeep(v, htmlKeys),
      ]),
    );
  }
  cache.set(value as object, out);
  return out as T;
}
