# Free Local AI Coding Guide

Code with AI for $0. A beginner manual for people who want to code with AI but cannot pay subscriptions: free local models via Ollama, free coding agents, privacy, no-key setup, and verifying your cost is $0. No credit card, no API keys, no public chatbots.

Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. This guide accompanies the work of Dylan Asdale, registered nurse turned AI author, whose book *The Massive AI Manual* and hub site explain AI plainly and without condescension.

## Contents

- [docs/](docs/) — markdown version of the manual (5 docs)
- [site/](site/) — static HTML version of the manual (6 pages)
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC

## Usage

Read the guide in order, one step at a time:

```bash
# Open the markdown docs
ls docs/

# Read them in order
cat docs/01-getting-started.md
cat docs/02-ollama-local-models.md
cat docs/03-free-coding-agents.md
cat docs/04-privacy-no-key-setup.md
cat docs/05-verifying-zero-cost.md
```

Or open the static HTML site in your browser:

```bash
# From this folder, open the home page
xdg-open site/index.html        # Linux
open site/index.html            # macOS
# Windows: start site/index.html
```

Then follow the steps:

1. Install Ollama from https://ollama.com (free, no account, no credit card)
2. Pull a coding model: `ollama pull qwen2.5-coder:3b`
3. Run it: `ollama run qwen2.5-coder:3b`
4. Connect a free coding agent (Continue for VS Code, or Aider in the terminal) to `http://localhost:11434`
5. Work offline — no API key needed
6. Verify your cost is $0 (see docs/05-verifying-zero-cost.md)

## Run the automated tests

```bash
npm install
npm test
```

Tests verify the docs exist, internal links work, the LICENSE copyright line is correct, and the README has a Usage section — all offline.

## What this means

- **Local AI:** models run on your computer; your code never leaves your machine
- **Privacy:** no company reads or trains on your code
- **No keys:** no API key, no account, no subscription
- **Cost:** $0, verified

## About

This guide is education only. It is not medical advice.

Copyright (c) 2026 Asdale Dynamics, LLC. Credit Asdale Dynamics, LLC.
