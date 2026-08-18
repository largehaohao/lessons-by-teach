# CJK 修复 + JSON 输出设计

## 问题

1. `countWords('你好世界')` 返回 1（整行当一个词），应该返回 4（每个 CJK 字符是一个词）
2. `countChars('😀')` 返回 2（UTF-16 code unit），应该返回 1（一个可见字符）
3. `--format json` 骨架已有，但没有被测试覆盖，输出结构需确认

## 设计

### countWords

- 连续 CJK 字符序列中，每个字符算一个词
- 英文单词仍按空格分割
- 混合文本正确处理

实现：用正则匹配 CJK 字符 `\p{Script=Han}` 等 Unicode 属性，逐字符计数 + 英文单词计数。

### countChars

- 用 `[...text].length` 展开 surrogate pairs
- emoji、CJK、所有 BMP 和 SMP 字符都正确计数

### --format json

输出结构：`{"words": N, "lines": N, "chars": N}`，和 `analyze()` 一致。
