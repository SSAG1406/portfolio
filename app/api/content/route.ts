import { NextRequest, NextResponse } from "next/server";
import { kv } from "@/lib/kv";
import { getProjects } from "@/lib/content";

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects, kvConfigured: kv.configured });
}

export async function PUT(req: NextRequest) {
  const token = req.headers.get("x-admin-token");
  if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  if (!kv.configured) {
    return NextResponse.json(
      { error: "Upstash KV isn't configured, so changes can't be persisted yet. See README.md." },
      { status: 400 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const { projects } = (body as { projects?: unknown }) || {};
  if (!Array.isArray(projects)) {
    return NextResponse.json({ error: "Expected a body shaped like { projects: [...] }." }, { status: 400 });
  }

  const ok = await kv.set("content:projects", projects);
  if (!ok) return NextResponse.json({ error: "Failed to save to KV." }, { status: 500 });

  return NextResponse.json({ ok: true });
}
