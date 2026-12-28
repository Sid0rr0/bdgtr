import { test as base } from "@playwright/test"

export { expect } from "@playwright/test"

// WebKit only opens the device database in an on-disk profile, so every test gets its own.
export const test = base.extend({
  context: async ({ playwright, browserName, baseURL }, use, testInfo) => {
    const context = await playwright[browserName].launchPersistentContext(testInfo.outputPath("profile"), { baseURL: baseURL! })
    await use(context)
    await context.close()
  }
})
