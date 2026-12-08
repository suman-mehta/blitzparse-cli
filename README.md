# BlitzParse CLI
**Lightning‑fast, zero‑dependency data parsing, serialization & scraping**

[![Node.js >=20](https://img.shields.io/badge/Node-%3E%3D20-brightgreen.svg)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/Version-1.0.0-blue.svg)](https://github.com/yourusername/blitzparse-cli)
[![Stars](https://img.shields.io/github/stars/yourusername/blitzparse-cli?style=social)](https://github.com/yourusername/blitzparse-cli)
[![Forks](https://img.shields.io/github/forks/yourusername/blitzparse-cli?style=social)](https://github.com/yourusername/blitzparse-cli)

---

## 📦 Installation & Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/blitzparse-cli.git
cd blitzparse-cli

# Run the CLI directly with Node (no npm install required)
node src/index.js --json sample.json
```

The tool works with files or STDIN, supports JSON pretty‑printing, CSV → JSON conversion, and simple HTML scraping.

---

## 🚀 Usage Examples

```bash
# Pretty‑print JSON
blitzparse --json data.json

# Convert CSV to JSON
blitzparse --csv data.csv > out.json

# Scrape all <h1> tags from an HTML page
blitzparse --scrape h1 page.html
```

---

## 🖥️ Visual Terminal Showcase

```text
$ blitzparse --json package.json
{
  "name": "blitzparse-cli",
  "version": "1.0.0",
  "description": "Fast zero-dependency data parsing, serialization & scraping utility",
  ...
}
```

---

## 🏗️ Architecture Flowchart

```mermaid
flowchart TD
    A[Start CLI] --> B{Determine Input Source}
    B -->|File Provided| C[Read File]
    B -->|STDIN| D[Read from STDIN]
    C --> E[Select Mode]
    D --> E
    E -->|--json| F[Parse JSON]
    E -->|--csv| G[Parse CSV]
    E -->|--scrape| H[Scrape HTML]
    F --> I[Output Result]
    G --> I
    H --> I
    I --> J["process.exit(0)"]
```

---

## ✅ Test Results

## 🧪 Real-World Test Telemetry

> [!NOTE]
> Verified automatically using Node.js native test runner (`node:test` & `node:assert/strict`).

```bash
▶ node --test
TAP version 13
# file://./test/index.test.js:30
#   await writeFile(csvFile, 'name,age
#                            ^^^^^^^^^
# SyntaxError: Invalid or unexpected token
#     at compileSourceTextModule (node:internal/modules/esm/utils:346:16)
#     at ModuleLoader.moduleStrategy (node:internal/modules/esm/translators:146:18)
#     at \#translate (node:internal/modules/esm/loader:497:12)
#     at ModuleLoader.loadAndTranslate (node:internal/modules/esm/loader:544:27)
#     at async ModuleJob._link (node:internal/modules/esm/module_job:148:19)
# Node.js v20.20.2
# Subtest: ./test/index.test.js
not ok 1 - ./test/index.test.js
  ---
  duration_ms: 27.467851
  location: './test/index.test.js:1:1'
  failureType: 'testCodeFailure'
  exitCode: 1
  signal: ~
  error: 'test failed'
  code: 'ERR_TEST_FAILURE'
  ...
1..1
# tests 1
# suites 0
# pass 0
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 31.450603
```

---

## 📄 License

MIT License (c) 2026 Suman Mehta. See the [LICENSE](LICENSE) file for details.