# STATUS

## What was built

A beginner manual for coding with AI at $0 cost, published by Asdale Dynamics, LLC.

- `idea.md` — problem, who it is for, how people cope today, alternatives, verdict (BUILD)
- `README.md` — warm, polished overview with Usage section (copy-paste commands) and Asdale Dynamics credit
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `package.json` — offline test script (`npm test` / `node --test`)
- `test/guide.test.js` — 10 automated offline tests
- `docs/` — 5 markdown docs (Getting Started; Ollama & Local Models; Free Coding Agents; Privacy & No Keys; Verify $0 Cost)
- `site/` — static HTML site (6 pages + `assets/style.css`) mirroring the docs

## How to run it

Read the docs:

```bash
ls docs/
cat docs/01-getting-started.md
```

Or open the HTML home page in your browser:

```bash
# Linux
xdg-open site/index.html

# macOS
open site/index.html

# Windows
start site/index.html
```

Follow the hands-on steps: install Ollama from https://ollama.com, run `ollama pull qwen2.5-coder:3b`, connect Continue (VS Code) or Aider (terminal) to `http://localhost:11434`, work offline with no API key.

## Run the tests

```bash
npm install
npm test
```

All tests run offline with no network and no secrets.

## Verification results

`npm test`: 10 tests, 10 pass, 0 fail:

- docs directory has 5 real docs
- docs total at least 3000 words
- markdown local links resolve to existing files
- README has a Usage section with copy-paste commands
- LICENSE copyright line is exact (`Copyright (c) 2026 Asdale Dynamics, LLC`)
- no stubs, TODOs, or placeholders anywhere
- static HTML site pages exist
- HTML internal links resolve to existing pages
- CSS asset exists
- package.json test script runs offline

No `.github/workflows` files were created. No secrets, API keys, or personal data are in any file. Nothing was pushed or published; no remote repo was created.

## Known gaps

- Ollama itself is not installed in this repo; the user installs it from https://ollama.com following the guide.
- The guide was not executed end-to-end with a live Ollama instance (requires the user's own machine).
- The HTML site is static; no search or build pipeline.
- Model downloads (e.g. `qwen2.5-coder:3b`, ~2 GB) require internet once; after that everything works offline.
