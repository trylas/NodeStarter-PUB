import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, "..");

export function resolvePath(...segments: string[]) {
    if (segments.length === 1) {
      segments.splice(0,0,"public");
    }
  return resolve(PROJECT_ROOT, ...segments);
}

export function moduleFixturePath(moduleDir: string, ...segments: string[]) {
  return resolve(moduleDir, "fixtures", ...segments);
}
