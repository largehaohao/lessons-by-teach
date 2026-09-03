import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const lessons = [
  '0001-project-is-a-temporary-result.html',
  '0002-write-the-project-brief.html',
  '0003-decompose-deliverables.html',
  '0004-map-dependencies-milestones.html',
  '0005-estimate-and-manage-risk.html',
  '0006-choose-your-project-tool.html'
];

const read = (file) => readFileSync(resolve(root, file), 'utf8');

assert.ok(existsSync(resolve(root, 'MISSION.md')));
assert.ok(existsSync(resolve(root, 'RESOURCES.md')));
assert.ok(existsSync(resolve(root, 'assets/course.css')));
assert.ok(existsSync(resolve(root, 'assets/lesson.js')));
assert.ok(existsSync(resolve(root, 'assets/quiz.js')));

lessons.forEach((name, index) => {
  const html = read(`lessons/${name}`);
  assert.match(html, /<html[^>]+lang=["']zh-CN["']/i, `${name}: language`);
  assert.match(html, /\.\.\/assets\/course\.css/, `${name}: shared CSS`);
  assert.match(html, /\.\.\/assets\/lesson\.js/, `${name}: lesson JS`);
  assert.match(html, /\.\.\/assets\/quiz\.js/, `${name}: quiz JS`);
  assert.match(html, /data-quiz/, `${name}: quiz`);
  assert.match(html, /<fieldset[\s\S]*<legend>/, `${name}: fieldset legend`);
  assert.match(html, /role=["']status["'][^>]+aria-live=["']polite["']/, `${name}: live feedback`);
  assert.match(html, /data-save-key/, `${name}: saved exercise`);
  assert.match(html, /data-ask-teacher/, `${name}: follow-up reminder`);
  assert.match(html, /\.\.\/reference\/project-management-core\.html/, `${name}: core reference`);
  assert.match(html, /\.\.\/reference\/project-management-tools\.html/, `${name}: tool reference`);
  if (index > 0) assert.match(html, new RegExp(lessons[index - 1]), `${name}: previous lesson link`);
  if (index < lessons.length - 1) assert.match(html, new RegExp(lessons[index + 1]), `${name}: next lesson link`);
});

console.log(`course structure: PASS (${lessons.length} lessons)`);