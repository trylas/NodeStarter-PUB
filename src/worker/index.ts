import { Worker } from "node:worker_threads";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const filePath = resolve(__dirname, "./worker.ts");

export default function runWorker(data:number): Promise<number> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(filePath, { workerData: data });
    worker.on("message", resolve);
    worker.on("error", reject);
  });
}
