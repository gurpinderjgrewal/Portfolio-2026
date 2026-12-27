import { defineConfig, devices } from "@playwright/test";

const PORT = 3210;

/* Runs against the real production build, so run `npm run build` first. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 3,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    /* Set PW_CHANNEL=chrome to use the Chrome that's already installed. */
    channel: process.env.PW_CHANNEL,
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL } },
    { name: "tablet", use: { viewport: { width: 720, height: 900 } } },
    { name: "phone", use: { viewport: { width: 360, height: 780 }, hasTouch: true } },
  ],
  webServer: { command: `npm start -- -p ${PORT}`, port: PORT },
});
