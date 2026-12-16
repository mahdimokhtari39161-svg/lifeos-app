import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
const port = Number(process.env.PORT || 8787);
const model = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
const allowedOrigins = new Set(
  String(process.env.ALLOWED_ORIGINS || "http://localhost:3000")
    .split(",").map((value) => value.trim()).filter(Boolean)
);

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed"));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json({ limit: "24kb" }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false
}));

const appClient = () => new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "lifeos-ai-api", aiConfigured: Boolean(process.env.GROQ_API_KEY), provider: "groq" });
});

app.post("/api/ai/plan", async (req, res) => {
  if (!process.env.GROQ_API_KEY) {
    return res.status(503).json({ error: "Groq AI service is not configured yet." });
  }

  const goal = typeof req.body?.goal === "string" ? req.body.goal.trim() : "";
  if (!goal || goal.length > 3000) {
    return res.status(400).json({ error: "Please provide a goal between 1 and 3000 characters." });
  }

  const language = ["fa", "en", "ar"].includes(req.body?.language) ? req.body.language : "en";
  const rawContext = req.body?.context && typeof req.body.context === "object" ? req.body.context : {};
  const tasks = Array.isArray(rawContext.tasks)
    ? rawContext.tasks.slice(0, 20).filter((item) => item && typeof item.title === "string")
      .map((item) => ({ title: item.title.slice(0, 120), done: Boolean(item.done) }))
    : [];
  const habits = Array.isArray(rawContext.habits)
    ? rawContext.habits.slice(0, 12).filter((item) => item && typeof item.title === "string")
      .map((item) => ({ title: item.title.slice(0, 100), doneToday: Boolean(item.doneToday) }))
    : [];

  const languageName = language === "fa" ? "Persian" : language === "ar" ? "Arabic" : "English";
  const messages = [
    {
      role: "system",
      content:
        "You are LifeOS, a practical personal planning assistant. Respond in " + languageName + ". " +
        "Be supportive, concise, realistic, and specific. Break the user's goal into actionable tasks. " +
        "Prioritize urgent or important work, estimate reasonable minutes, and avoid impossible schedules. " +
        "Do not invent fixed appointments or deadlines. Do not give medical, legal, or investment advice. " +
        "If the request lacks enough information, state a reasonable assumption in the summary. " +
        "Return only a valid JSON object with this exact shape: " +
        '{"summary":"string","tasks":[{"title":"string","priority":"high|medium|low","estimated_minutes":25,"note":"string"}]}. ' +
        "Return at most 12 tasks. estimated_minutes must be an integer."
    },
    {
      role: "user",
      content: [
        "User's goal:", goal,
        "",
        "Existing open tasks (may be empty):", JSON.stringify(tasks),
        "",
        "Existing habits (may be empty):", JSON.stringify(habits),
        "",
        "Create a practical daily or short-term plan."
      ].join("\n")
    }
  ];

  try {
    const response = await appClient().chat.completions.create({
      model,
      messages,
      response_format: { type: "json_object" },
      temperature: 0.4,
      max_completion_tokens: 1800
    });

    const content = response.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) {
      return res.status(502).json({ error: "The AI could not complete this plan. Please try again." });
    }

    const plan = JSON.parse(content);
    if (!plan || typeof plan.summary !== "string" || !Array.isArray(plan.tasks)) {
      return res.status(502).json({ error: "The AI returned an invalid plan." });
    }

    plan.tasks = plan.tasks.slice(0, 12).filter((task) =>
      task && typeof task.title === "string" && task.title.trim()
    ).map((task) => ({
      title: task.title.trim().slice(0, 120),
      priority: ["high", "medium", "low"].includes(task.priority) ? task.priority : "medium",
      estimated_minutes: Number.isInteger(task.estimated_minutes)
        ? Math.max(5, Math.min(240, task.estimated_minutes)) : 25,
      note: typeof task.note === "string" ? task.note.slice(0, 240) : ""
    }));

    return res.json({ plan });
  } catch (error) {
    console.error("Groq plan request failed:", error?.status || error?.name || "unknown");
    return res.status(502).json({ error: "The AI service is temporarily unavailable. Please try again." });
  }
});

app.use((error, _req, res, _next) => {
  const status = error?.message === "Origin not allowed" ? 403 : 400;
  return res.status(status).json({ error: status === 403 ? "Origin not allowed." : "Invalid request." });
});

app.listen(port, () => {
  console.log("LifeOS Groq AI API listening on port " + port);
});