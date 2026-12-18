# Install Ollama and Run Your First Local Model

Ollama is free, open-source software that downloads and runs AI models on your own computer. Once a model is downloaded, it stays on your machine. You can turn off the internet and keep coding with AI.

This section walks you through installing Ollama, downloading a coding model, and testing it. No credit card is required at any point.

## Step 1: Check that your computer can run Ollama

Ollama runs on Windows, macOS, and Linux. The main requirement is memory (RAM). AI models use RAM while they run, so the model you choose should match your computer.

| Computer RAM | Recommended model | What it feels like |
|---|---|---|
| 8 GB | `qwen2.5-coder:0.5b` or `deepseek-coder:1.3b` | Small, fast, good for simple scripts |
| 16 GB | `qwen2.5-coder:3b` or `deepseek-coder:6.7b` | Stronger, good for most beginner coding |
| 32 GB or more | `qwen2.5-coder:7b` or `qwen2.5-coder:14b` | Very capable, slower on older machines |

If you are not sure, start with `qwen2.5-coder:3b`. It is a good balance for beginners, and you can switch models later.

You do not need a graphics card. Ollama runs fine on your processor, though it will be faster if your computer has a modern GPU.

## Step 2: Install Ollama

Go to https://ollama.com and download the installer for your operating system.

- **Windows:** download the `.exe` installer and run it. Ollama installs as a background service.
- **macOS:** download the `.dmg`, open it, and drag Ollama into your Applications folder.
- **Linux:** open a terminal and run the official install script:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

After installation, open a terminal (Command Prompt or PowerShell on Windows, Terminal on macOS or Linux) and type:

```bash
ollama --version
```

You should see a version number such as `ollama version is 0.6.x`. If you see `command not found`, restart your terminal and try again.

## Step 3: Start Ollama

Ollama usually starts automatically after installation. To check, type:

```bash
ollama serve
```

If Ollama is already running, you will see a message saying the port is already in use. That is fine — it means Ollama is ready. Leave that terminal open, or close it if Ollama runs as a background service on your system.

Ollama listens on `http://localhost:11434`. That address means "my own computer." Nothing goes to the internet when you use it.

## Step 4: Download your first coding model

In your terminal, run:

```bash
ollama pull qwen2.5-coder:3b
```

You will see a progress bar. The download is about 2 GB. On a typical home connection this takes a few minutes. Once it finishes, the model is stored on your computer and you do not need to download it again unless you want a different one.

To see every model you have downloaded, run:

```bash
ollama list
```

## Step 5: Run the model and ask it a coding question

Start a chat with the model:

```bash
ollama run qwen2.5-coder:3b
```

When the prompt changes to `>>>`, type a coding question:

```
Write a small Python script that reads a list of names and prints a greeting for each one.
```

The model will answer right in your terminal. When you are done, type `/bye` to exit the chat.

## Step 6: Try a second model (optional)

If you want to compare, download a smaller model:

```bash
ollama pull deepseek-coder:1.3b
ollama run deepseek-coder:1.3b
```

Ask the same coding question and see which answers you prefer. You can keep as many models as your computer has space for.

## What this means: models stay local

When you run `ollama pull`, the model file is saved on your disk. When you run `ollama run`, the model executes on your processor. Your questions and the model's answers travel between Ollama and your terminal only — they never leave your computer unless you explicitly share them.

## Troubleshooting

- **`ollama: command not found`** — Restart your terminal after installing. On Linux, you may need to log out and back in.
- **Not enough memory** — If the model is slow or crashes, try a smaller model such as `qwen2.5-coder:0.5b`.
- **Download fails** — Check your internet connection and run `ollama pull qwen2.5-coder:3b` again. Ollama resumes interrupted downloads.

## Next step

You now have a local AI model that can read and write code. The next step is to connect a free coding agent to it so you can use the model directly inside your editor. Continue to [Connect a free coding agent to Ollama](03-free-coding-agents.md).
