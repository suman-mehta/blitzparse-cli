import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFile, readFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const cliPath = resolve(process.cwd(), 'src', 'index.js');

async function runCli(args, input = null) {
  const opts = { encoding: 'utf8', cwd: process.cwd() };
  if (input !== null) {
    opts.input = input;
  }
  const result = spawnSync('node', [cliPath, ...args], opts);
  return result;
}

test('JSON pretty‑print works', async (t) => {
  const jsonFile = resolve(process.cwd(), 'tmp-json.json');
  await writeFile(jsonFile, '{"a":1,"b":2}', 'utf8');
  const { stdout, status } = runCli(['--json', jsonFile]);
  assert.equal(status, 0);
  const parsed = JSON.parse(stdout);
  assert.deepEqual(parsed, { a: 1, b: 2 });
  await rm(jsonFile);
});

test('CSV to JSON conversion', async (t) => {
  const csvFile = resolve(process.cwd(), 'tmp-data.csv');
  await writeFile(csvFile, 'name,age
Alice,30
Bob,25', 'utf8');
  const { stdout, status } = runCli(['--csv', csvFile]);
  assert.equal(status, 0);
  const arr = JSON.parse(stdout);
  assert.deepEqual(arr, [
    { name: 'Alice', age: '30' },
    { name: 'Bob', age: '25' }
  ]);
  await rm(csvFile);
});

test('HTML scraping with simple selector', async (t) => {
  const htmlFile = resolve(process.cwd(), 'tmp-page.html');
  const html = `<div class="title">First</div><div class="title">Second</div>`;
  await writeFile(htmlFile, html, 'utf8');
  const { stdout, status } = runCli(['--scrape', '.title', htmlFile]);
  assert.equal(status, 0);
  const result = JSON.parse(stdout);
  assert.deepEqual(result, ['First', 'Second']);
  await rm(htmlFile);
});
