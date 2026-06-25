import { kv } from "./kv";
import { projects as staticProjects } from "./profile";

export type ProjectList = typeof staticProjects;

export async function getProjects(): Promise<ProjectList> {
  const stored = await kv.get<ProjectList>("content:projects");
  if (stored && Array.isArray(stored) && stored.length > 0) return stored;
  return staticProjects;
}
