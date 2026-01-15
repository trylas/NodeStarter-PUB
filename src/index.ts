import { NODE_ENV } from "./config.ts";
import runWorker from "./worker/index.ts";

console.log('Hello, Node.js with TypeScript!', NODE_ENV);

await Promise.all([
  runWorker(40),
  runWorker(41),
  runWorker(42)
]);

