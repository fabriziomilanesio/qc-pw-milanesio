import { expect, test } from "../fixtures/saucedemo.fixture";
import { SauceSocialLinksPage } from "../../pages/saucedemo/SauceSocialLinksPage";

const socialLinks = [
  { name: "X", network: "x", url: "https://x.com/saucelabs" },
  { name: "Facebook", network: "facebook", url: "https://www.facebook.com/saucelabs" },
  { name: "LinkedIn", network: "linkedin", url: "https://www.linkedin.com/company/sauce-labs/" },
] as const;

test.describe("SauceDemo - Enlaces sociales", { tag: ["@saucedemo", "@social"] }, () => {
  for (const { name, network, url } of socialLinks) {
    test(`abre el enlace de ${name} en una nueva pestaña`, async ({
      page,
      context,
      authenticatedInventoryPage,
    }) => {
      const social = new SauceSocialLinksPage(page);
      const link = social.getLink(network);

      await test.step("Verificar el enlace del pie de página", async () => {
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute("href", url);
        await expect(link).toHaveAttribute("target", "_blank");
      });

      await test.step("Comprobar la pestaña nueva y volver al inventario", async () => {
        // El contexto intercepta también la primera solicitud de la pestaña nueva.
        await context.route(url, (route) => route.fulfill({ status: 200, body: "" }));
        const popup = await social.openInNewTab(network);
        try {
          await expect(popup).toHaveURL(url);
        } finally {
          await popup.close();
        }
        await expect(page).toHaveURL(/\/inventory\.html$/);
        await authenticatedInventoryPage.waitUntilLoaded();
      });
    });
  }
});
