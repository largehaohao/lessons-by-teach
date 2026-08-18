#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { analyze } = require('./counter');

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error('Usage: wc2 <file> [--format json|text]');
    process.exit(1);
  }

  const filePath = args[0];
  const formatIdx = args.indexOf('--format');
  const format = formatIdx !== -1 ? args[formatIdx + 1] : 'text';

  try {
    const content = fs.readFileSync(path.resolve(filePath), 'utf-8');
    const result = analyze(content);

    if (format === 'json') {
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.log(`  ${result.lines}  ${result.words}  ${result.chars}  ${filePath}`);
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
