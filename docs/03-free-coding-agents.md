# Connect a Free Coding Agent to Ollama

A coding agent is a helper inside your code editor that reads your code, suggests changes, and writes new functions for you. Paid agents such as Cursor and GitHub Copilot send your code to their servers and charge a monthly subscription. The free alternative is to connect an open-source coding agent to your local Ollama model.

This section shows two free options: **Continue** (a Visual Studio Code extension) and **Aider** (a terminal tool). Both work with Ollama, both need no API key, and both keep your code on your computer.

## Option A: Continue (free VS Code extension)

Continue is the easiest way to start. It runs inside Visual Studio Code and talks to Ollama on `localhost:11434`.

### Step 1: Install Visual Studio Code

If you do not have it, download Visual Studio Code from https://code.visualstudio.com. It is free for individuals and businesses.

### Step 2: Install the Continue extension

Open Visual Studio Code, click the Extensions icon on the left (or press `Ctrl+Shift+X` / `Cmd+Shift+X`), search for **Continue**, and click Install. The Continue logo looks like a small arrow.

### Step 3: Tell Continue to use your local Ollama model

Open the Continue settings panel in VS Code. You are looking for the model configuration, usually in a file named `config.json` inside the Continue sidebar. Add or edit an entry so it looks like this:

```json
{
  "model": {
    "provider": "ollama",
    "model": "qwen2.5-coder:3b",
    "baseUrl": "http://localhost:11434"
  }
}
```

Save the file. Continue will now send requests to Ollama on your own computer instead of to a cloud service.

### Step 4: Start coding with the agent

Open any code file or create a new one. In the Continue chat panel on the right, type:

```
Create a Python function that checks whether a date string is valid.
```

Continue will suggest code. You can accept the suggestion, ask for changes, or paste in your own code and ask Continue to explain it or fix a bug.

### What this means

Continue sends your code to `http://localhost:11434`, which is Ollama running on your computer. No account, no API key, and no monthly charge. Your code stays on your machine.

## Option B: Aider (free terminal coding agent)

Aider is a command-line coding agent. It works inside your terminal and can edit files directly. It pairs well with Ollama for people who like working in the terminal.

### Step 1: Install Aider

Aider requires Python. If you have Python installed, run:

```bash
pip install aider-chat
```

If you do not have Python, download it from https://python.org first, then run the command above.

### Step 2: Tell Aider to use Ollama

Run aider with the Ollama model:

```bash
aider --model ollama/qwen2.5-coder:3b
```

Aider will connect to `http://localhost:11434` by default. If you need to set the address explicitly, use:

```bash
aider --model ollama/qwen2.5-coder:3b --ollama-base-url http://localhost:11434
```

### Step 3: Code in your project folder

Run aider inside a folder that contains your code:

```bash
cd ~/my-project
aider --model ollama/qwen2.5-coder:3b
```

Inside aider, type:

```
Add a function that converts Celsius to Fahrenheit to the file converter.py.
```

Aider will read the file, suggest edits, and apply them if you approve.

### What this means

Aider talks to your local Ollama model. There is no cloud account to create and no API key to manage.

## Choosing between Continue and Aider

| | Continue | Aider |
|---|---|---|
| Best for | Visual Studio Code users who want a chat panel | Terminal users who want direct file edits |
| Setup | Install extension, paste config | Install with pip, run one command |
| Code stays local | Yes | Yes |
| Cost | $0 | $0 |

Pick one to start. You can try the other later.

## What this means: no API keys

Paid coding agents ask you to paste an API key — a secret string that identifies a paid account. Neither Continue nor Aider needs one when connected to Ollama. If a setup screen asks for an API key, look for a "local" or "Ollama" option instead.

## Troubleshooting

- **Continue cannot connect to Ollama** — Make sure Ollama is running (`ollama serve`) and that the `baseUrl` in Continue's config is `http://localhost:11434`.
- **Model not found** — Run `ollama list` to confirm the model is downloaded, and check that the name in your config matches exactly, including `qwen2.5-coder:3b`.
- **`pip: command not found`** — Install Python first, then try `python -m pip install aider-chat`.

## Next step

Your coding agent is now connected to a local model. The next step is to confirm that everything stays private and that no keys are needed at all. Continue to [Keep everything private and key-free](04-privacy-no-key-setup.md).
