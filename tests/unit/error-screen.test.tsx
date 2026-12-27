import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import PageError from "@/app/error";
import { ErrorScreen } from "@/components/ErrorScreen";
import { CRASHED } from "@/components/error-messages";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it("plugs the robot in first, then runs the fix", async () => {
  const onFix = vi.fn();
  const { container } = render(<ErrorScreen {...CRASHED} onFix={onFix} />);
  fireEvent.click(screen.getByRole("button", { name: CRASHED.button }));
  expect(container.querySelector(".mess")).toHaveClass("fix");
  expect(screen.getByRole("button")).toBeDisabled();
  expect(onFix).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1100);
  expect(onFix).toHaveBeenCalledOnce();
});

it("shows the error screen and logs the error when the page crashes", () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const error = new Error("boom");
  render(<PageError error={error} />);
  expect(screen.getByRole("heading", { name: CRASHED.title })).toBeVisible();
  expect(log).toHaveBeenCalledWith("The page crashed:", error);
  log.mockRestore();
});
