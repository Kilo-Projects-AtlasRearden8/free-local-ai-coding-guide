# Free Local AI Coding Guide

Code with AI for $0.

This is a beginner manual for anyone who wants to write code with AI but cannot pay for a subscription. If you have ever pasted your code into a public chatbot because you could not afford GitHub Copilot or Cursor, this guide is for you. It shows you how to run AI models on your own computer, for free, with no API keys, no credit card, and no code leaving your machine.

Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. This guide accompanies the work of Dylan Asdale, a registered nurse turned AI author, whose book *The Massive AI Manual* and hub site explain AI plainly and without condescension, like a friend would.

## What you will learn

1. Install Ollama and run a free coding model on your own computer
2. Connect a free coding agent (Continue or Aider) to that local model
3. Keep your code private — nothing goes to a public chatbot
4. Work offline with no API key and no subscription
5. Verify that your total cost is $0

## Contents

- [docs/](docs/) — the full manual in markdown (5 docs, meant to be read in order)
- [site/](site/) — the same manual as a static HTML site you can open in any browser
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `test/` — automated offline tests that verify the guide is complete

## Usage

Start with the markdown docs, read in order:

```bash
# See the docs
ls docs/

# Read them one at a time, in order
cat docs/01-getting-started.md
cat docs/02-ollama-local-models.md
cat docs/03-free-coding-agents.md
cat docs/04-privacy-no-key-setup.md
cat docs/05-verifying-zero-cost.md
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

Then follow the hands-on steps inside:

1. Install Ollama from https://ollama.com (free, no account, no credit card)
2. Download a coding model: `ollama pull qwen2.5-coder:3b`
3. Start a chat: `ollama run qwen2.5-coder:3b`
4. Connect Continue (VS Code) or Aider (terminal) to `http://localhost:11434`
5. Work offline — no API key needed
6. Confirm your cost is $0 (see docs/05-verifying-zero-cost.md)

## Run the automated tests

```bash
npm install
npm test
```

All tests run offline with no network and no secrets.

## What this means

- **Local AI:** the model lives on your computer; your code never leaves your machine
- **Privacy:** no company reads, stores, or trains on your code
- **No keys:** no API key, no account, no subscription
- **Cost:** $0, verified

## About

This guide is education only. It is not medical advice.

Copyright (c) 2026 Asdale Dynamics, LLC. Credit Asdale Dynamics, LLC.
