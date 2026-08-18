/**
 * Word Counter - Core Module
 *
 * Counts words, lines, and characters in text content.
 * Supports CJK characters and emoji.
 */

function countWords(text) {
  if (!text || text.length === 0) return 0;
  // CJK characters are individual words (no spaces between them)
  // English words are space-separated
  let count = 0;
  const segments = text.split(/(\p{Script=Han}+|\p{Script=Hiragana}+|\p{Script=Katakana}+|\p{Script=Hangul}+)/u);
  for (const seg of segments) {
    if (/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+$/u.test(seg)) {
      count += [...seg].length;
    } else {
      const words = seg.split(/\s+/).filter(w => w.length > 0);
      count += words.length;
    }
  }
  return count;
}

function countLines(text) {
  if (!text) return 0;
  const lines = text.split('\n');
  return lines.length;
}

function countChars(text) {
  if (!text) return 0;
  // Use spread operator to count actual Unicode code points, not UTF-16 units
  return [...text].length;
}

function analyze(text) {
  return {
    words: countWords(text),
    lines: countLines(text),
    chars: countChars(text),
  };
}

module.exports = { countWords, countLines, countChars, analyze };
