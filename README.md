# DSR OGGY — CSC & Cyber Cafe Digital Studio (v98)

## Fixed in v98
- **Helper Bot Click / Open Fix**: Escaped literal line breaks inside `DSR_BOT_KNOWLEDGE` string literals in `index.html` so the bot script block parses cleanly without a syntax error, and hardened `toggleDsrHelperBot` / `setDsrBotWindowVisible` so clicking the bot button reliably opens and closes the chat window.
