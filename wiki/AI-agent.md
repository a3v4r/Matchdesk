[Русский](ИИ-агент)

# AI agent

The "Agent" tab is a chat with a language model that can do everything the panel does. Only the shared `admin` account can use it.

## Connecting

"Agent" → "Connection":
1. Service: OpenRouter, DeepSeek or Ollama on this PC (or any OpenAI-compatible API address).
2. API key.
3. Model. It must support tool calling; for OpenRouter, the button next to the "Model" field lists such models with prices.

- The key is stored in `data\settings.json` on the panel PC and is never sent to the browser. To erase the key, enter `-` in the field.
- The panel PC needs internet (except for a local Ollama). The logs, nicknames and chat the agent reads are sent to the chosen service.

## What it can do

Example requests:
- "What is on the servers now?", "Who has a high ping?"
- "Why are skins not applied?"
- "Add a button for infinite money in warmup"
- "Restore 1 round"
- "Install all plugins, create a server and start it"

The agent reads the state of servers, players, the match, chat, logs (server console, MatchZy, WeaponPaints), plugins and the action log by itself. Through the panel API it can do anything the interface can.

## Confirming actions

- Reading runs at once.
- Any change (an RCON command, starting or stopping a server, requests that change something) is only proposed. It runs after the "Run" button and goes into the action log.
- A new question instead of a decision cancels the pending actions.
- If parameters are missing, the agent takes sensible defaults and proposes the action right away: you can cancel it.

## Details

- The agent treats the server picked in the top right as the default server.
- Steps show as they happen: what the agent reads, what runs, what it waits for.
- The conversation is kept in the browser; "New chat" clears it.
