const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('assets/quiz.js', 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);

const { gradeChoice } = context.window.SEOQuiz;

assert.equal(gradeChoice('index', 'index'), true);
assert.equal(gradeChoice('crawl', 'index'), false);
assert.equal(gradeChoice('', 'index'), false);

process.stdout.write('quiz tests passed\n');
