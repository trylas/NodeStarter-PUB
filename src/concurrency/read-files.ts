import fs from "fs/promises";
import { resolvePath } from "../../utils/path.js";

export async function readFiles() {  
  const a = fs.readFile(resolvePath("file-1.txt"), "utf8");
  const b = fs.readFile(resolvePath("file-2.txt"), "utf8");
  const c = fs.readFile(resolvePath("file-3.txt"), "utf8");

  const [ra, rb, rc] = await Promise.all([a, b, c]);
  return `${ra} ${rb} ${rc}`;
}

export async function readFilesConcurrently(files: string[]) {
  const start = performance.now();

  await Promise.all(
    files.map((file) => fs.readFile(file))
  );

  return performance.now() - start;
}

export async function readFilesSequentially(files: string[]) {
  const start = performance.now();

  for (const file of files) {
    await fs.readFile(file);
  }

  return performance.now() - start;
}