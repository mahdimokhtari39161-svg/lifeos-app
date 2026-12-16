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

## AI daily planner (MVP)

The \`ai.html\` page adds a daily planning assistant. A user writes a goal, receives an AI-generated plan with prioritized tasks and time estimates, then chooses which tasks to add to the existing LifeOS task list.

The frontend uses the server endpoint \`POST /api/ai/plan\`. The Node backend is in \`server/\` and connects to GroqCloud through its OpenAI-compatible Chat Completions API.

### Important: live AI is not active until configured

GitHub Pages hosts static files only; it cannot run the Node API. To enable live AI:

1. Deploy \`server/\` as a Render Web Service with root directory \`server\`, build command \`npm install\`, and start command \`npm start\`.
2. Add \`GROQ_API_KEY\` as a secret environment variable in Render. Set \`GROQ_MODEL\` to \`openai/gpt-oss-120b\` (or another model available to your account with JSON Object Mode).
3. Test the service at \`https://YOUR-SERVICE.onrender.com/health\`.
4. Set \`window.LIFEOS_AI_API_URL\` in root \`ai-config.js\` to the public API service URL.
5. Commit the public API URL to GitHub. Never add the Groq API key to this repository or frontend JavaScript.

See [server/README.md](server/README.md) for deployment details and [docs/AI_PLANNER.md](docs/AI_PLANNER.md) for the MVP architecture.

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
