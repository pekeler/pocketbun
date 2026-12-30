// Ported from pocketbase/tools/inflector/inflector.go

const columnifyRemoveRegex = /[^\w.*\-_@#]+/g;
const snakecaseSplitRegex = /[\W_]+/g;
const alphaNumRegex = /[\p{L}\p{N}]/u;

// UcFirst converts the first character of a string into uppercase.
export function ucFirst(value: string): string {
  if (!value) {
    return "";
  }
  const first = String.fromCodePoint(value.codePointAt(0)!);
  return upperRune(first) + value.slice(first.length);
}

// Go uppercases one rune at a time, without expanding ß to SS.
function upperRune(char: string): string {
  const upper = char.toUpperCase();
  return upper.length === char.length ? upper : char;
}

// Columnify strips invalid db identifier characters.
export function columnify(value: string): string {
  return value.replace(columnifyRemoveRegex, "");
}

// Sentenize converts and normalizes string into a sentence.
export function sentenize(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }

  const result = ucFirst(trimmed);
  const lastChar = result.slice(-1);
  if (lastChar === "." || lastChar === "?" || lastChar === "!") {
    return result;
  }
  return `${result}.`;
}

// Sanitize sanitizes `str` by removing all characters satisfying `removePattern`.
// Returns an error if the pattern is not valid regex string.
export function sanitize(value: string, removePattern: string): string {
  let regex: RegExp;
  try {
    regex = new RegExp(removePattern, "g");
  } catch (error) {
    throw error instanceof Error ? error : new Error("invalid regex pattern");
  }
  return value.replace(regex, "");
}

// Snakecase removes all non word characters and converts any english text into a snakecase.
// "ABBREVIATIONS" are preserved, eg. "myTestDB" will become "my_test_db".
export function snakecase(value: string): string {
  // split at any non word character and underscore
  const parts = value.split(snakecaseSplitRegex);
  const result: string[] = [];

  for (const part of parts) {
    if (!part) {
      continue;
    }
    let segment = "";
    for (let i = 0; i < part.length; i += 1) {
      const char = part[i] ?? "";
      const prev = i > 0 ? (part[i - 1] ?? "") : "";
      const isUpper = char !== char.toLowerCase();
      // is not a following uppercase character
      const prevIsUpper = prev !== prev.toLowerCase();
      if (i > 0 && isUpper && !prevIsUpper) {
        segment += "_";
      }
      segment += char;
    }
    result.push(segment);
  }

  return result.join("_").toLowerCase();
}

// Camelize converts the provided string to its "CamelCased" version
// (non alphanumeric characters are removed).
//
// For example:
//
//	inflector.Camelize("send_email") // "SendEmail"
export function camelize(value: string): string {
  let result = "";
  let prevSpecial = false;

  for (const char of value) {
    if (!alphaNumRegex.test(char)) {
      prevSpecial = true;
      continue;
    }

    if (prevSpecial || result.length === 0) {
      result += upperRune(char);
      prevSpecial = false;
    } else {
      result += char;
    }
  }

  return result;
}

export { singularize } from "./singularize.ts";

// Old-new replacement characters mapping used by the Slugify helper.
//
// Please note that it is manually complied from various internet
// resources and it is incomplete. More characters can be added on
// users demand as long as there is no ambiguity in the "translation".
const slugifyReplacer: Record<string, string> = {
  // german
  ä: "ae",
  ö: "oe",
  ü: "ue",
  ß: "ss",

  // cyrillic
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "i",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "h",
  ц: "c",
  ч: "ch",
  ш: "sh",
  щ: "sht",
  ъ: "y",
  ь: "x",
  ю: "u",
  я: "q",
  ђ: "dj",
  ё: "yo",
  є: "ye",
  і: "i",
  ґ: "g",
  ї: "i",
  ј: "j",
  ћ: "c",
  ы: "y",
  э: "e",

  // spanish/french
  á: "a",
  à: "a",
  â: "a",
  é: "e",
  è: "e",
  ë: "e",
  ê: "e",
  æ: "ae",
  ç: "c",
  î: "i",
  í: "i",
  ï: "i",
  ô: "o",
  ó: "o",
  œ: "oe",
  ù: "u",
  ú: "u",
  û: "u",
  ÿ: "y",
  ñ: "n",

  // greek
  α: "a",
  ά: "a",
  β: "v",
  γ: "g",
  δ: "d",
  ε: "e",
  έ: "e",
  ζ: "z",
  η: "i",
  θ: "th",
  ι: "i",
  ί: "i",
  κ: "k",
  λ: "l",
  μ: "m",
  ν: "n",
  ξ: "x",
  ο: "o",
  ό: "o",
  π: "p",
  ρ: "r",
  σ: "s",
  ς: "s",
  τ: "t",
  υ: "u",
  ύ: "u",
  φ: "f",
  χ: "ch",
  ψ: "ps",
  ω: "o",
};

// Slugify returns a "slugified" version of the provided plain string, meaning:
//   - the output is lower-cased without punctuation
//   - known mapped characters are transliterated to their english equivalent
//   - spaces and other special characters are replaced with a single delimiter
//
// Returns an empty string if all characters are unknown.
//
// For example:
//
//	inflector.Slugify("Здравей, свят 123!", "-") // "zdravei-svqt-123"
//	inflector.Slugify("!@#", "-") // "" (empty string because the characters are unknown)
export function slugify(value: string, delimiter = ""): string {
  // Go uses simple lowercase mapping for dotted I.
  const lower = value.replaceAll("İ", "I").toLowerCase();
  const mapped = lower.replace(/[^a-z0-9]/gu, (char) => slugifyReplacer[char] ?? " ");
  return mapped.match(/[a-z0-9]+/g)?.join(delimiter) ?? "";
}
