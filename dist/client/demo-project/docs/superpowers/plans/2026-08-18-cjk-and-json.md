# CJK 修复 + JSON 输出 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:test-driven-development

**Goal:** 修复 CJK 词/字符计数 bug，确保 `--format json` 输出正确

**Architecture:** 修改 `src/counter.js` 中的 `countWords` 和 `countChars`，不改变 API 签名

**Tech Stack:** Node.js 原生，无新依赖

**Spec:** `docs/superpowers/specs/2026-08-18-cjk-fix-and-json-output-design.md`

## Global Constraints

- 无新运行时依赖（用原生 JS/Unicode 实现）
- API 签名不变：`countWords(text)`, `countLines(text)`, `countChars(text)`, `analyze(text)`
- `analyze()` 返回结构不变：`{words, lines, chars}`
- `--format json` 输出必须是合法 JSON，结构同上

---

## Task 1: 修复 countChars（最简单，先练手）

**文件:** `src/counter.js`
**验证:** `npm test` 全部通过

1. RED: 在 `test/counter.test.js` 加一条失败测试 `countChars('😀') === 1`
2. GREEN: 修改 `countChars` 用 `[...text].length`
3. REFACTOR: 确认无其他影响

## Task 2: 修复 countWords

**文件:** `src/counter.js`
**验证:** `npm test` 全部通过

1. RED: 加失败测试 `countWords('你好世界') === 4` 和混合文本测试
2. GREEN: 修改 `countWords`，用正则匹配 CJK 字符
3. REFACTOR: 检查边界（空字符串、纯英文、纯中文、混合）

## Task 3: 测试 --format json 输出

**文件:** `test/counter.test.js`（如有需要也改 `src/index.js`）
**验证:** `npm test` 全部通过

1. RED: 加测试验证 JSON 输出结构合法且值正确
2. GREEN: 确保现有实现通过（如需修复则修复）
3. REFACTOR: 清理
