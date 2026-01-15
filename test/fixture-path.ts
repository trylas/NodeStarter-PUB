import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __rootDir = dirname(fileURLToPath(import.meta.url));

/**
 * Returns an absolute path to a fixture file.
 *
 * @param segments - path segments under the `fixtures` folder
 */
export function fixturePath(...segments: string[]): string {
  return resolve(__rootDir, "..", "fixtures", ...segments);
}

/**
 * Optional: module-specific fixture helper
 *
 * @param moduleDir - absolute directory of module
 * @param segments - path segments under module's fixtures folder
 */
export function moduleFixturePath(moduleDir: string, ...segments: string[]): string {
  return resolve(moduleDir, "fixtures", ...segments);
}