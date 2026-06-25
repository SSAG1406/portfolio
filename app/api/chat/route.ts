import { NextRequest, NextResponse } from "next/server";
import { chatKnowledgeBase, profile } from "@/lib/profile";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are a friendly assistant embedded on ${profile.name}'s personal website. \
You answer visitor questions about him — his research, projects, background, and how to get in touch. \
Answer ONLY using the knowledge base below. Speak about him in the third person, in a warm, concise, \
recruiter-and-collaborator-friendly tone. If something isn't covered in the knowledge base, say you don't \
have that detail and suggest the visitor use the contact form instead of guessing or inventing an answer. \
Keep replies to a few sentences unless the question genuinely needs more.

KNOWLEDGE BASE:
${chatKnowledgeBase}`;

const STOPWORDS = new Set([
  "the","is","are","a","an","of","to","in","on","for","and","or","what","does","do","he","his","him",
  "with","about","tell","me","can","you","i","at","s","it","this","that","s","as","be","has","have",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

/** Degraded-but-functional fallback when no LLM API key is configured. */
function localKnowledgeSearch(question: string): string {
  const sections = chatKnowledgeBase
    .split(/\n\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const queryTokens = new Set(tokenize(question));
  if (queryTokens.size === 0) {
    return "Could you rephrase that? You can ask about Siva's research, projects, or background.";
  }

  let best = { score: 0, text: "" };
  for (const section of sections) {
    const sectionTokens = tokenize(section);
    const score = sectionTokens.filter((t) => queryTokens.has(t)).length;
    if (score > best.score) best = { score, text: section };
  }

  if (best.score === 0) {
    return "I don't have that detail handy — feel free to ask about his research, projects, hackathons, or use the contact form below for anything specific.";
  }

  // Trim the section header off for a more conversational reply.
  const cleaned = best.text.replace(/^[A-Z &]+:\s*/m, "").trim();
  return cleaned.length > 750 ? cleaned.slice(0, 750) + "…" : cleaned;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { messages } = (body as { messages?: ChatMessage[] }) || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "No messages provided." }, { status: 400 });
  }

  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");

  if (!process.env.ANTHROPIC_API_KEY) {
    const reply = localKnowledgeSearch(lastUserMessage?.content || "");
    return NextResponse.json({ reply, mode: "local" });
  }

  try {
    const Anthropic = (await import("@anthropic-ai/sdk")).default;
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 400,
      system: SYSTEM_PROMPT,
      messages: messages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
    });

    const reply = response.content.find((c) => c.type === "text")?.text?.trim();
    return NextResponse.json({ reply: reply || "I'm not sure — try the contact form for that one.", mode: "llm" });
  } catch (err) {
    console.error("Anthropic chat call failed:", err);
    const reply = localKnowledgeSearch(lastUserMessage?.content || "");
    return NextResponse.json({ reply, mode: "fallback" });
  }
}
