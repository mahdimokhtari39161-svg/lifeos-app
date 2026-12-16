# LifeOS AI Planner — MVP

The AI planner is a separate page at \`ai.html\` so the existing LifeOS modules stay stable.

## What it does

- Accepts a goal or a natural-language request.
- Optionally sends open task titles and habit titles after an explicit opt-in.
- Calls the server-side Groq Chat Completions API.
- Displays a structured plan with task priorities and time estimates.
- Lets the user select suggested tasks and save them into the existing \`lifeos-v1\` browser state.

## Local and hosted setup

See \`server/README.md\`. The Groq API key belongs only in the backend host's environment variables. GitHub Pages can host the frontend but cannot run the Node API.

The frontend API base URL is configured in \`ai-config.js\`. An empty value intentionally keeps live requests disabled until a backend has been deployed.

## Not included yet

No authentication, cloud sync, payments, subscription enforcement, or user-level quotas are implemented. The feature must not be marketed as a production service until these are added and security/privacy checks are completed.
