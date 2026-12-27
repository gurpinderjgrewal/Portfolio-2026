import { expect, test, type Page } from "@playwright/test";

const loaded = (page: Page) => expect(page.locator("#load")).toHaveCount(0, { timeout: 15_000 });

test("loads, removes the loading screen and draws the stars without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await page.goto("/");
  await loaded(page);
  await expect(page.locator(".star-field")).toHaveClass(/on/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});

test("never scrolls sideways, and every number fits its bar", async ({ page }) => {
  await page.goto("/");
  await loaded(page);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(
    await page
      .locator(".bar i")
      .evaluateAll((bars) => bars.filter((bar) => bar.scrollWidth > bar.clientWidth).length),
  ).toBe(0);
});

test("menu links go to their sections", async ({ page }) => {
  await page.goto("/");
  await loaded(page);
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole("link", { name: "Projects" }).click();
  await expect(page.getByRole("heading", { name: "Projects" })).toBeInViewport();
});

test("a wrong address shows the not-found robot, and its button leads home", async ({ page }) => {
  const response = await page.goto("/nope");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Nothing is plugged in here" })).toBeVisible();
  await page.getByRole("button", { name: "Take me to the portfolio" }).click();
  await expect(page).toHaveURL("/");
  await loaded(page);
});

test("shows the error screen when the site's JavaScript can't be downloaded", async ({ page }) => {
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Oops, I tripped on my own cable" })).toBeVisible();
  await expect(page.locator("#load")).toBeHidden();
  await page.unroute("**/_next/static/**/*.js");
  await page.getByRole("button", { name: "Plug it back in" }).click();
  await loaded(page);
  await expect(page.locator("#site")).toBeVisible();
});

test("works with 3D turned off", async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  await loaded(page);
  await expect(page.locator(".sp").first()).toBeVisible();
});

test("keeps still for visitors who ask for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await loaded(page);
  await expect(page.locator(".type")).toHaveText("My Portfolio");
  await expect(page.locator(".caret")).toHaveCount(0);
});

test("the resume downloads as a PDF", async ({ page }) => {
  await page.goto("/");
  await loaded(page);
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download my resume" }).first().click();
  expect((await download).suggestedFilename()).toBe("gurpinder-grewal-resume.pdf");
  const file = await page.request.get("/gurpinder-grewal-resume.pdf");
  expect(file.headers()["content-type"]).toContain("application/pdf");
});

test("the page's own heading comes before the hidden error screen", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1").first()).toContainText("Gurpinder Grewal");
  await expect(page.locator(".start-failed")).toHaveAttribute("data-nosnippet", /.*/);
});
