import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { kv } from "@/lib/kv";
import { profile } from "@/lib/profile";

const schema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  message: z.string().min(1).max(4000),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please fill in all fields with a valid email." }, { status: 400 });
  }

  const { name, email, message } = parsed.data;

  // Preferred path: send a real email via Resend.
  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `New message from ${name} via ${profile.name}'s site`,
        text: `From: ${name} <${email}>\n\n${message}`,
      });
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Resend send failed:", err);
      // fall through to KV/log fallback below rather than failing the request
    }
  }

  // Fallback: persist to KV so messages aren't lost, if Upstash is configured.
  const stored = await kv.pushToList("contact:inbox", {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  });

  if (!stored) {
    // Last resort — at least surface it in server logs during local/dev use.
    console.warn(
      "[contact] No RESEND_API_KEY/CONTACT_TO_EMAIL or Upstash KV configured. Message was not persisted:",
      { name, email, message }
    );
  }

  return NextResponse.json({ ok: true });
}
