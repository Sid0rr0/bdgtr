import { expect, test } from "./test.ts"

test("the built app opens and shows its name", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { name: "bdgtr" })).toBeVisible()
})
