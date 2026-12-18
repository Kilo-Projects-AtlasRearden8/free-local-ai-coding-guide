# Keep Everything Private and Key-Free

One of the best reasons to run AI locally is privacy. When you use a public chatbot, your code and questions travel to someone else's servers. When you use Ollama and a local coding agent, nothing leaves your computer unless you choose to share it.

This section explains how to confirm your setup is private, how to work offline, and why you will never need an API key.

## What private means in this guide

Private means:

- Your code stays on your computer's disk
- Your prompts and the AI's answers stay on your computer
- No company reads, stores, or trains on your code
- You can disconnect from the internet and keep working

## Confirm that Ollama is local only

Ollama listens on `http://localhost:11434`. The word `localhost` means this computer only. It is not a public address, and other people on the internet cannot reach it.

To confirm Ollama is not reachable from outside your machine, run:

```bash
curl http://localhost:11434/api/tags
```

You should see a list of your downloaded models. If you try that same address from another device on your network and it does not connect, Ollama is bound to your computer only.

On most installations Ollama binds to `127.0.0.1`, the loopback address that means "this machine." If you ever see Ollama configured with `0.0.0.0`, that means it is listening on all network addresses — change it back to `127.0.0.1` for maximum privacy.

## Work completely offline

Once you have downloaded Ollama and your model, you do not need the internet.

1. Disconnect from Wi-Fi or unplug the ethernet cable.
2. Run `ollama run qwen2.5-coder:3b` in your terminal.
3. Ask a coding question. The model answers without any network access.

Your coding agent works the same way offline, because it sends requests to `localhost:11434`, which does not require an internet connection.

## No API keys, ever

Paid AI services require an API key — a secret string that proves you have an account and authorizes billing. With local Ollama:

- There is no account to create
- There is no key to copy or paste
- There is nothing to leak in a git commit or a screenshot

If a tutorial or extension asks you to paste an API key to use a local model, look for an "Ollama," "local," or "none" option instead. You will not enter a credit card number anywhere in this guide.

## What this means for your code

Because the model runs locally, you can safely:

- Paste private project code into the coding agent
- Experiment with scripts that contain personal information
- Work on client or employer code without sending it to a third party

You still should not paste passwords or secret keys into any AI, local or otherwise, as a general safety habit. But your ordinary code stays yours.

## Checking that nothing phones home

If you want extra certainty, you can watch Ollama's network use. On Linux or macOS, run this in a separate terminal while you chat with the model:

```bash
nettop -p 11434   # macOS
```

or on Linux:

```bash
ss -tlnp | grep 11434
```

You will see connections only to your own machine. There are no calls to external AI servers.

## Privacy does not mean perfect security

Local AI keeps your code off public chatbot servers, but it does not replace good security habits:

- Keep your computer's operating system updated
- Use a screen lock when you step away
- Back up your code folders regularly
- Do not paste actual passwords, even into local tools

## Next step

Your setup is private and key-free. The final step is to verify that the whole thing costs $0. Continue to [Verify your cost is $0](05-verifying-zero-cost.md).
