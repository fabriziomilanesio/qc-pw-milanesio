import { Locator, Page } from "@playwright/test";

type SocialNetwork = "x" | "facebook" | "linkedin";

export class SauceSocialLinksPage {
  private readonly footer: Locator;

  constructor(private readonly page: Page) {
    this.footer = page.locator("footer");
  }

  getLink(network: SocialNetwork): Locator {
    return this.footer.locator(`a[data-test="social-${network}"]`);
  }

  async openInNewTab(network: SocialNetwork): Promise<Page> {
    const [popup] = await Promise.all([
      this.page.waitForEvent("popup"),
      this.getLink(network).click(),
    ]);
    return popup;
  }
}
