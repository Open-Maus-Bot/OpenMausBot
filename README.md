# OpenMausBot

Open-source **Grok Bot** alternative aligned with **`milind-soni/OpenMausBot` `v0.1.212`** (Electron + React 19 desktop app for macOS, Windows, and Ubuntu Linux). Every contact in the sidebar is an autonomous local-first AI agent (**Claude** or **Codex**) with its own persona, model selection, cloud computer panel, connected apps, and explicit human approval cards.

<p align="center">
<img width="512" height="512" alt="image" src="https://github.com/user-attachments/assets/8e112bba-b85a-4540-84a0-0e9a144b734b" />
<img width="2880" height="1800" alt="image" src="https://github.com/user-attachments/assets/e27f99b1-d011-4357-b3c2-bef136369770" />



## Local-First Team of AI Bots and Approval Cards
- **Sidebar bot roster**: defines independent agent contacts (`Brody`, `GitScout`, `Emaily`, `Omiii`) with isolated model assignments and workspace scopes in [`bots.mjs`](files/src/bots.mjs).
- **Action approval policy**: gates external web searches, file writes, and connected-app mutations behind interactive approval cards in [`approvals.mjs`](files/src/approvals.mjs).

<p align="center">
<img width="576" height="360" alt="image" src="https://github.com/user-attachments/assets/dafb9c40-9bf6-4a55-8468-d0afe449d1b6" />


## Multi-Model Agent Routing and Node CLI Inspector
1. Maps available Claude, Codex, and Gemini backends per contact inside [`models.mjs`](files/src/models.mjs).
2. Inspect the local agent roster with Node.js: `node files/src/cli.mjs roster`.

<img width="310" height="163" alt="image" src="https://github.com/user-attachments/assets/3cae0032-083c-4573-96f1-d3791beb3558" />
