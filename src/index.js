#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createInterface } from 'node:readline';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);

function printHelp() {
  console.log('Usage: blitzparse [options] <input>');
  console.log('Options:');
  console.log('  --json               Treat input as JSON and pretty‑print');
  console.log('  --csv                Treat input as CSV and output JSON array');
  console.log('  --scrape <selector> Extract text matching a simple CSS‑like selector (tag or .class)');
  console.log('  -o <file>            Write output to file instead of stdout');
  console.log('If <input> is omitted, data is read from STDIN.');
}

function parseJSON(data) {
  return JSON.stringify(JSON.parse(data), null, 2);
}

function parseCSV(data) {
  const lines = data.trim().split(/\r?
/);
  const headers = lines[0].split(',').map(h => h.trim());
  const rows = lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    const obj = {};
    headers.forEach((h, i) => { obj[h] = values[i] ?? null; });
    return obj;
  });
  return JSON.stringify(rows, null, 2);
}

function scrapeHTML(data, selector) {
  // Very naive selector: either tag name (e.g., div) or .class (e.g., .title)
  const regex = selector.startsWith('.')
    ? new RegExp(`<[^>]*class=["'][^"'>]*${selector.slice(1)}[^"'>]*["'][^>]*>(.*?)<\/[^>]+>`, 'gis')
    : new RegExp(`<${selector}[^>]*>(.*?)<\/${selector}>`, 'gis');
  const matches = [];
  let match;
  while ((match = regex.exec(data)) !== null) {
    matches.push(match[1].replace(/\s+/g, ' ').trim());
  }
  return JSON.stringify(matches, null, 2);
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function main() {
  if (args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }

  let inputPath = null;
  let outputPath = null;
  let mode = null; // 'json' | 'csv' | 'scrape'
  let selector = null;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    switch (arg) {
      case '--json':
        mode = 'json';
        break;
      case '--csv':
        mode = 'csv';
        break;
      case '--scrape':
        mode = 'scrape';
        selector = args[++i];
        break;
      case '-o':
        outputPath = args[++i];
        break;
      default:
        if (!inputPath && !arg.startsWith('-')) {
          inputPath = arg;
        }
        break;
    }
  }

  let rawData;
  if (inputPath) {
    const resolved = resolve(process.cwd(), inputPath);
    rawData = await readFile(resolved, 'utf8');
  } else {
    rawData = await readStdin();
  }

  let result;
  try {
    if (mode === 'json') {
      result = parseJSON(rawData);
    } else if (mode === 'csv') {
      result = parseCSV(rawData);
    } else if (mode === 'scrape') {
      if (!selector) throw new Error('Selector required for --scrape');
      result = scrapeHTML(rawData, selector);
    } else {
      // Auto‑detect: try JSON, fallback to raw output
      try {
        result = parseJSON(rawData);
      } catch {
        result = rawData;
      }
    }
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }

  if (outputPath) {
    const outResolved = resolve(process.cwd(), outputPath);
    await writeFile(outResolved, result, 'utf8');
  } else {
    console.log(result);
  }

  process.exit(0);
}

await main();
