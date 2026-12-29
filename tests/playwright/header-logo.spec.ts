import { expect, test } from "@playwright/test";

test("el logo con toldo enlaza a inicio y se lee webcode", async ({ page }) => {
  await page.goto("/");
  const logo = page.getByRole("link", { name: "webcode, inicio" });
  await expect(logo).toBeVisible();
  await expect(logo).toContainText("webcode");
  await expect(logo.locator("svg")).toHaveCount(1);
});
