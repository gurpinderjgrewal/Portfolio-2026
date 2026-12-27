import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Results } from "@/components/Results";
import { Skills } from "@/components/Skills";
import { jobs, profile, projects, results, skillGroups } from "@/content/portfolio";

describe("page sections", () => {
  it("shows every result with its numbers inside the bars", () => {
    const { container } = render(<Results />);
    const bars = [...container.querySelectorAll<HTMLElement>(".bar i")];
    const expected = results.flatMap((result) => result.bars);
    expect(bars.map((bar) => bar.textContent)).toEqual(expected.map((bar) => bar.value));
    expect(bars.map((bar) => bar.style.width)).toEqual(expected.map((bar) => `${bar.width}%`));
  });

  it("shows every job and all of its points", () => {
    render(<Experience />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(jobs.length);
    expect(screen.getAllByRole("listitem")).toHaveLength(jobs.flatMap((job) => job.points).length);
  });

  it("shows every project and skill", () => {
    render(
      <>
        <Projects />
        <Skills />
      </>,
    );
    for (const { name } of projects) expect(screen.getByRole("heading", { name })).toBeVisible();
    for (const skill of skillGroups.flatMap((group) => group.skills))
      expect(screen.getByText(skill)).toBeVisible();
  });

  it("links to the right contact addresses", () => {
    render(<Contact />);
    const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(links).toEqual([`mailto:${profile.email}`, profile.linkedin, profile.github, profile.resume]);
  });
});

describe("content", () => {
  it("keeps bar widths between 0 and 100, with one full bar per result", () => {
    for (const { bars } of results) {
      expect(Math.max(...bars.map((bar) => bar.width))).toBe(100);
      expect(Math.min(...bars.map((bar) => bar.width))).toBeGreaterThan(0);
    }
  });
});
