import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { Nav } from "@/components/Nav";

const button = () => screen.getByRole("button");

describe("phone menu", () => {
  beforeEach(async () => {
    render(
      <>
        <Nav />
        <p>Outside</p>
      </>,
    );
    await userEvent.click(button());
    expect(button()).toHaveAttribute("aria-expanded", "true");
  });

  it("closes with Escape and puts focus back on the button", async () => {
    await userEvent.keyboard("{Escape}");
    expect(button()).toHaveAttribute("aria-expanded", "false");
    expect(button()).toHaveFocus();
  });

  it("closes when a link is chosen", async () => {
    await userEvent.click(screen.getByRole("link", { name: "Projects" }));
    expect(button()).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when the page outside it is pressed", async () => {
    await userEvent.click(screen.getByText("Outside"));
    expect(button()).toHaveAttribute("aria-expanded", "false");
  });
});
