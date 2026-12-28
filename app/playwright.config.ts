import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "test/browser",
  forbidOnly: true,
  use: { baseURL: "http://localhost:4173" },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "webkit", use: { browserName: "webkit" } }
  ],
  webServer: {
    command: "pnpm build && pnpm preview --port 4173 --strictPort",
    url: "http://localhost:4173"
  }
})
