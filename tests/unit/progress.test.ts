import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { trackProgress, wait } from "@/lib/progress";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

describe("trackProgress", () => {
  it("goes up as each task finishes and ends at 100", async () => {
    const seen: number[] = [];
    const run = trackProgress([wait(10), wait(20)], {
      from: 40,
      limit: 1000,
      onProgress: (p) => seen.push(p),
    });
    await vi.advanceTimersByTimeAsync(20);
    await run;
    expect(seen).toEqual([40, 60, 80, 100]);
  });

  it("still finishes when a task fails", async () => {
    const seen: number[] = [];
    await trackProgress([Promise.reject(new Error("no fonts"))], {
      from: 0,
      limit: 1000,
      onProgress: (p) => seen.push(p),
    });
    expect(seen.at(-1)).toBe(100);
  });

  it("stops waiting at the limit, and a late task can't move it back", async () => {
    const seen: number[] = [];
    const run = trackProgress([wait(9000)], { from: 40, limit: 4000, onProgress: (p) => seen.push(p) });
    await vi.advanceTimersByTimeAsync(4000);
    await run;
    await vi.advanceTimersByTimeAsync(9000);
    expect(seen).toEqual([40, 100]);
  });
});
