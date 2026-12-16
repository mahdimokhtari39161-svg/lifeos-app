# LifeOS AI API

This backend powers the AI daily planner at \`/api/ai/plan\`.

## Run locally

1. Install Node.js 20 or newer.
2. In this directory, run \`npm install\`.
3. Copy \`.env.example\` to \`.env\` and add your API key to \`OPENAI_API_KEY\`.
4. Run \`npm run dev\`.

The API listens on port 8787 by default. The health endpoint is \`GET /health\`.

## Deploy on Render

Create a **Web Service** from this GitHub repository.

- Root directory: \`server\`
- Build command: \`npm install\`
- Start command: \`npm start\`
- Runtime: Node

Add these environment variables in the Render dashboard:

- \`OPENAI_API_KEY\`: your secret API key
- \`OPENAI_MODEL\`: \`gpt-6.3-astra\` (or a model enabled for your API account)
- \`ALLOWED_ORIGINS\`: \`https://mahdimokhtari39161-svg.github.io\`
- \`NODE_VERSION\`: \`20\` (if required by the service settings)

After deployment, test \`https://YOUR-SERVICE.onrender.com/health\`. It should return \`ok: true\` and \`aiConfigured: true\`.

Then edit the root \`ai-config.js\` file and set:

\`\`\`js
window.LIFEOS_AI_API_URL = "https://YOUR-SERVICE.onrender.com";
\`\`\`

Commit that public service URL to GitHub. Do not put the API key in \`ai-config.js\`, GitHub source files, or browser storage.

## Privacy and safety

The API does not store prompts or task context. By default, the frontend sends no existing LifeOS data. If a user explicitly checks the context option, only open task titles and habit titles are sent. Notes and financial records are not sent.

This is an MVP. Before public launch, add authentication, per-user usage limits, billing, monitoring, a retention policy, and a privacy notice appropriate to the markets where the app operates.
