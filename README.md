# LifeOS — Your Everyday Hub

LifeOS is a mobile-first, installable Progressive Web App (PWA) for everyday productivity. The project is configured for GitHub Pages:

\`https://mahdimokhtari39161-svg.github.io/lifeos-app/\`

## Core features

- Persian, English, and Arabic interface with RTL/LTR layout switching
- Responsive dashboard and bottom navigation
- Tasks, notes, income/expense tracking, and daily habits
- Calculator, unit converter, and percentage calculator
- Dark/light theme and local JSON backup/restore
- Installable PWA with offline app-shell caching

## AI daily planner

The `ai.html` page is the LifeOS AI companion and can be installed as a Progressive Web App. It connects to a Node.js API on Render and uses Groq's OpenAI-compatible Chat Completions API.

### What it can do

- Turn a goal into a prioritized, time-estimated plan.
- Adapt suggestions to available time, energy level, focus area, and break preference.
- Optionally use open task titles and habit titles from LifeOS. Notes and financial data are never sent.
- Save the latest six plans in this browser, reopen them, and copy a plan.
- Add selected AI suggestions to the LifeOS task list with priority, estimate, and optional note.
- Run a 25- or 50-minute focus timer and count completed sessions locally.
- Support Persian, English, and Arabic, with responsive RTL/LTR layouts.

### Live services

The current feature branch is deployed to Render for preview:

- Frontend: [LifeOS AI Planner](https://lifeos-ai-frontend-6xaw.onrender.com/ai.html)
- API health endpoint: [LifeOS AI API](https://lifeos-ai-api-0xeq.onrender.com/health)

The API requires the `GROQ_API_KEY` secret in the Render Web Service environment. The selected model is configured through `GROQ_MODEL`. Never add the Groq key to GitHub, browser code, local storage, or a public issue.

### Deploy the API

1. Deploy `server/` as a Render Web Service with root directory `server`, build command `npm install`, and start command `npm start`.
2. Add `GROQ_API_KEY` as a secret environment variable in Render.
3. Set `GROQ_MODEL` to a model available to your Groq account that supports JSON Object Mode.
4. Set `ALLOWED_ORIGINS` to the exact public frontend origins.
5. Keep the public API URL in `ai-config.js`; it is not a secret.

See [server/README.md](server/README.md) for deployment details and [docs/AI_PLANNER.md](docs/AI_PLANNER.md) for the architecture.

## Publish the frontend with GitHub Pages

In the repository, open **Settings → Pages**. Select **Deploy from a branch**, choose \`main\` and \`/(root)\`, then save. For this feature branch, review the changes before merging to \`main\`.

## Privacy and current limitations

- Tasks, notes, expenses, and habits remain in the browser's local storage; they are not synchronized between devices.
- The AI planner sends no saved LifeOS context unless the user explicitly enables the context checkbox. If enabled, only open task titles and habit titles are sent. Notes and financial records are excluded.
- The backend does not persist prompts or task context. Add authentication, per-user usage limits, billing, monitoring, and a retention policy before public commercial launch.
- Review AI suggestions before acting on them. Do not store passwords, payment-card details, identity documents, or other highly sensitive information in this prototype.
- The Groq API key must stay in the backend host's secret environment variables; never place it in GitHub files, browser storage, or frontend code.

## Development

The frontend is plain HTML, CSS, and JavaScript. The backend requires Node.js 20 or newer; see \`server/README.md\`.
