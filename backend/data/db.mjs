import { readFile, writeFile } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Vercel's filesystem is read-only except /tmp, and /tmp doesn't persist
// between cold starts or deployments. Locally, we use the real data folder
// so posts survive server restarts.
const DB_PATH = process.env.VERCEL
  ? "/tmp/posts.json"
  : path.join(__dirname, "posts.json");

// Make sure the data file exists before anything tries to read it.
async function ensureDbFile() {
  if (!existsSync(DB_PATH)) {
    await writeFile(DB_PATH, JSON.stringify([], null, 2), "utf-8");
  }
}

export async function readPosts() {
  await ensureDbFile();
  const raw = await readFile(DB_PATH, "utf-8");
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function writePosts(posts) {
  await ensureDbFile();
  await writeFile(DB_PATH, JSON.stringify(posts, null, 2), "utf-8");
}
