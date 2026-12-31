import { expect, test } from "@playwright/test";

// Barrio cálido no tiene modo oscuro: crema siempre, sin interruptor.
test("sin interruptor de tema y fondo crema", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  const fondo = await page.evaluate(
    () => getComputedStyle(document.body).backgroundColor
  );
  expect(fondo).toBe("rgb(250, 243, 231)");
});
