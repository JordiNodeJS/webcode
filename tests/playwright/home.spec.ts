import { expect, test } from "@playwright/test";

import { precios } from "../../src/lib/precios";

test.describe("Home Barrio cálido", () => {
  test("titular, precios y caso real visibles", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Hago webs para tu negocio/ })
    ).toBeVisible();
    await expect(
      page.getByText(precios.desarrollo.etiqueta).filter({ visible: true }).first()
    ).toBeVisible();
    await expect(
      page.getByText(precios.mantenimiento.etiqueta).filter({ visible: true }).first()
    ).toBeVisible();
    await expect(page.getByText("Mudanzas Andy").first()).toBeVisible();
    await expect(page.getByText("24/7")).toHaveCount(0);
  });

  test("formulario corto envía con la API simulada", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true })
      });
    });
    await page.goto("/#contacto");
    await page.getByLabel("Tu nombre").fill("Ana");
    await page.getByLabel("Tu negocio").fill("Peluquería Ana");
    await page.getByLabel("Email").fill("ana@ejemplo.es");
    await page
      .getByLabel("Qué necesitas")
      .fill("Quiero una web con reservas para mi peluquería.");
    await page.getByLabel(/Acepto que uses estos datos/).check();
    await page.getByRole("button", { name: "Enviar mensaje" }).click();
    await expect(page.getByText("Mensaje enviado. Gracias.")).toBeVisible();
  });
});
