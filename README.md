# #200 TOUSI Command Center - Advanced

The capstone of the Advanced 48 (#153 to #200) and project 200 of the 280 plan. Plain HTML, CSS, and JavaScript. Open `index.html` directly in a browser (file:// works). No server, no external libraries, assets, fonts, images, or APIs. The logo is inline SVG and text only.

Built by MITHAIGHAR TOUFIQ

## Honesty notes - what is real and what is simulated

- **Real:** the 200-project list (152 original projects with their levels, plus the 48 Advanced projects #153 to #200), the level counts (Beginner 54, Intermediate 89, Advanced 57 = 9 original + 48 new), the 25-agent roster names and roles, and the 152 to 200 to 250 to 280 roadmap.
- **Simulated:** agent status and every system stat (CPU, RAM, storage, network). This offline page cannot read live agents or your real hardware, and it says SIMULATION / SIMULATED on both panels. Only the session uptime (time since this page opened) and the local clock are real.
- **Rule-based assistant:** TOUSI here answers from keyword rules inside `script.js`, fully offline. She is not a cloud LLM and no chat data leaves the browser.

## Features

- All-200-projects explorer: every entry from #1 to #200 with number, name, and level badge; milestone cards highlighted (#152 original complete, #153 Advanced 48 start, #200 capstone)
- Search by project name or exact number, level filter chips with correct counts (All 200, Beginner 54, Intermediate 89, Advanced 57), sort by number or name, live "Showing X of 200" count, reset button, empty-state message
- Level share bars (54 / 89 / 57 of 200)
- 25-agent roster panel: Prestige (LinkedIn), Privé (WhatsApp), Signature (Email), Gallery (Instagram), Foundry (Factory), Cinema (YouTube), Society (Facebook), Capital (Finance), Estate (Home), Herald (X / Twitter), Boutique (Shopping), Odyssey (Travel), Architect (Coding), Sentinel (Security), Chronicle (News), Vitality (Health), Symphony (Music), Academy (Study), Portrait (Photo), Gourmet (Recipe), Archive (Document), Atelier (Design), Atmosphere (Weather), Rosetta (Translation), Maestro (Task). Status is labelled simulated; agents present in the local registry are marked differently from planned roster members
- Simulated system stats: CPU, memory, storage, and network meters with a canvas history sparkline, all labelled simulated, plus real session uptime
- Rule-based TOUSI assistant: TOUSI is female and speaks as Boss ki assistant in Hinglish ("main TOUSI hu", "main bataungi", "main dungi"). Keyword rules answer about total and per-level counts, agents, the 280 roadmap, specific project numbers and names, the capstone, the builder, and help, with an honest fallback when she does not understand. Quick-question chips included
- Milestone timeline: 152 original complete, 200 Advanced capstone (you are here), 250 Cybersecurity next, 280 AI final, with a 200/280 (71%) progress bar
- Dark and light theme toggle, persisted; assistant chat history persisted (last 40 messages) with a clear button
- All user-entered text is HTML-escaped before rendering
- Persistence in localStorage (theme, chat history), guarded with try/catch so the page still runs where storage is unavailable; stored chat is shape-validated on load
- Responsive layout for phone and desktop; zero emojis, SVG and text only

## How to run

Double-click `index.html`, or open it with any modern browser. Everything works offline.

## Architecture

- `index.html` - page structure: TOUSI wordmark header with clock and theme toggle, honesty banner, KPI strip, explorer, agent roster, simulated stats, assistant, roadmap timeline, footer credit
- `style.css` - dark navy command-center theme with cyan, mint, and amber accents, light theme variant, cards, meters, chat bubbles, timeline, responsive breakpoints
- `script.js` - single IIFE: embedded 200-project dataset and 25-agent roster, explorer search/filter/sort, simulated stats with canvas sparkline, rule-based assistant with Hinglish replies, guarded localStorage persistence

## Honest limits

- Agent status and system stats are simulated display values, not live readings
- The assistant is keyword rule-based: it answers the topics listed above and honestly says so when a question is outside its rules; it does not understand free-form conversation like a cloud LLM
- Project cards are an index of names, numbers, and levels; they do not link to or launch the other 199 project folders
- Chat history and theme live in this browser's localStorage; clearing browser data removes them
