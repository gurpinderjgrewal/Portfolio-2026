import { expect, it } from "vitest";
import { createStarGeometry } from "@/lib/star-scene";

it("builds a closed star with valid points", () => {
  const geometry = createStarGeometry(16, 4);
  const points = geometry.getAttribute("position");
  expect(points.count).toBe(16 * 5 * 2);
  expect([...points.array].every(Number.isFinite)).toBe(true);
  expect(Math.max(...geometry.getIndex()!.array)).toBeLessThan(points.count);
});
