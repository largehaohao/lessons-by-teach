const { describe, it } = require('node:test');
const assert = require('node:assert');
const { countWords, countLines, countChars, analyze } = require('../src/counter');

describe('countWords', () => {
  it('counts English words separated by spaces', () => {
    assert.strictEqual(countWords('hello world'), 2);
  });

  it('returns 0 for empty string', () => {
    assert.strictEqual(countWords(''), 0);
  });

  it('counts CJK characters as individual words', () => {
    assert.strictEqual(countWords('你好世界'), 4);
  });

  it('handles mixed CJK and English text', () => {
    // Each CJK char is a word, English words are space-separated
    assert.strictEqual(countWords('hello 你好 world'), 4);
  });

  it('counts Korean characters as individual words', () => {
    assert.strictEqual(countWords('안녕하세요'), 5);
  });
});

describe('countLines', () => {
  it('counts newline-separated lines', () => {
    assert.strictEqual(countLines('line1\nline2\nline3'), 3);
  });

  it('returns 0 for empty string', () => {
    assert.strictEqual(countLines(''), 0);
  });
});

describe('countChars', () => {
  it('counts ASCII characters', () => {
    assert.strictEqual(countChars('abc'), 3);
  });

  it('returns 0 for empty string', () => {
    assert.strictEqual(countChars(''), 0);
  });

  it('counts emoji as single characters (not surrogate pairs)', () => {
    assert.strictEqual(countChars('😀'), 1);
  });

  it('counts CJK characters correctly', () => {
    assert.strictEqual(countChars('你好'), 2);
  });
});

describe('analyze', () => {
  it('returns an object with words, lines, chars', () => {
    const result = analyze('hello');
    assert.deepStrictEqual(result, { words: 1, lines: 1, chars: 5 });
  });

  it('analyzes mixed CJK and English text correctly', () => {
    const result = analyze('hello 你好');
    assert.strictEqual(result.words, 3);  // hello + 你 + 好
    assert.strictEqual(result.chars, 8);  // hello(5) + ' '(1) + 你好(2)
  });
});

const { execFileSync } = require('child_process');
const path = require('path');

describe('CLI --format json', () => {
  it('outputs valid JSON with correct structure', () => {
    const samplePath = path.resolve(__dirname, '../samples/mixed.txt');
    const output = execFileSync('node', [
      path.resolve(__dirname, '../src/index.js'),
      samplePath,
      '--format', 'json'
    ], { encoding: 'utf-8' });

    const result = JSON.parse(output);
    assert.strictEqual(typeof result.words, 'number');
    assert.strictEqual(typeof result.lines, 'number');
    assert.strictEqual(typeof result.chars, 'number');
    assert.ok(result.words > 0, 'should have words');
    assert.ok(result.lines > 0, 'should have lines');
    assert.ok(result.chars > 0, 'should have chars');
  });
});
