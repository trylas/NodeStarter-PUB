import { workerData, parentPort } from "node:worker_threads";

function fib(n:number): number {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

if (parentPort)
parentPort.postMessage(fib(workerData));