import { describe, it, expect, vi, beforeEach, afterAll } from "vitest";
import { resolve } from "node:path";
import * as resolver  from "../../utils/path.js";
import fsPromises from "node:fs/promises";

const fixtures = Array.from({ length: 3 }, (_, i) =>
  resolve(__dirname, `fixtures/file-${i}.txt`)
);

import { readFiles, readFilesConcurrently, readFilesSequentially } from "./read-files.js";

describe("readFiles", () => {
  beforeEach(() => {
    vi.spyOn(resolver, "resolvePath").mockImplementation((n) => `${n}`);
    vi.clearAllMocks();
  });
  
  afterAll(() => {
    vi.resetAllMocks();
  });

  it("reads three files concurrently and concatenates their contents", async () => {
    const fsSpy = vi.spyOn(fsPromises, "readFile")
      .mockResolvedValueOnce("File 1")
      .mockResolvedValueOnce("File 2")
      .mockResolvedValueOnce("File 3");

    const result = await readFiles();
    expect(fsPromises.readFile).toHaveBeenCalledTimes(3);
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(1, "file-1.txt", "utf8");
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(2, "file-2.txt", "utf8");
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(3, "file-3.txt", "utf8");
    
    expect(result).toBe("File 1 File 2 File 3");
    fsSpy.mockRestore();
  });
  it("handles errors when reading files", async () => {
    const fsSpy = vi.spyOn(fsPromises, "readFile")
      .mockResolvedValueOnce("A")
      .mockRejectedValueOnce(new Error("File not found"))
      .mockResolvedValueOnce("C");

    await expect(readFiles()).rejects.toThrow("File not found");

    expect(fsPromises.readFile).toHaveBeenCalledTimes(3);
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(1, "file-1.txt", "utf8");
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(2, "file-2.txt", "utf8");
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(3, "file-3.txt", "utf8");
    fsSpy.mockRestore();
  });
  it("reads files with simulated delays", async () => {
    const fsSpy = vi.spyOn(fsPromises, "readFile")
      .mockImplementationOnce(() => new Promise((res) => setTimeout(() => res("A"), 100)))
      .mockImplementationOnce(() => new Promise((res) => setTimeout(() => res("B"), 50)))
      .mockImplementationOnce(() => new Promise((res) => setTimeout(() => res("C"), 150)));

    const result = await readFiles();

    expect(result).toBe("A B C");

    expect(fsPromises.readFile).toHaveBeenCalledTimes(3);
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(1, "file-1.txt", "utf8");
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(2, "file-2.txt", "utf8");
    expect(fsPromises.readFile).toHaveBeenNthCalledWith(3, "file-3.txt", "utf8");
    fsSpy.mockRestore();
  });
  it("should read files concurrently within acceptable time", async () => {
    const fsSpy = vi.spyOn(fsPromises, "readFile")
      .mockImplementationOnce(() => new Promise((res) => setTimeout(() => res("A"), 100)))
      .mockImplementationOnce(() => new Promise((res) => setTimeout(() => res("B"), 100)))
      .mockImplementationOnce(() => new Promise((res) => setTimeout(() => res("C"), 100)));
  
    const start = Date.now();
    const result = await readFiles();
    const duration = Date.now() - start;
  
    expect(result).toBe("A B C");
    expect(duration).toBeLessThan(250); // Expecting concurrent reads to complete in under 250ms
    fsSpy.mockRestore();
  });
});

describe("readFiles edge cases", () => {
  beforeEach(() => {
    vi.unmock("node:fs/promises");
  });
  it("reads real files", async () => {
    const result = await readFiles();
    expect(result).toBe(`File 1 File 2 File 3`);
  });
});

describe("fs.readFile concurrency", () => {
  beforeEach(() => {
    vi.unmock("node:fs/promises");
  });
  it("concurrent reads should be significantly faster", async () => {
    const sequential = await readFilesSequentially(fixtures);
    const concurrent = await readFilesConcurrently(fixtures);

    console.log({
      sequential: `${sequential.toFixed(1)}ms`,
      concurrent: `${concurrent.toFixed(1)}ms`
    });

    expect(concurrent).toBeLessThan(sequential * 0.6);
  });
});
