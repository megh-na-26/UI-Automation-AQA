class TwitchHomePage {
  constructor(page) {
    this.page = page;
    this.keepUsingWebBtn = page.locator('button').filter({ hasText: /Keep using web/i }).first();
    this.searchTrigger = page.locator('button[aria-label="Search"], a[aria-label="Search"], [data-a-target="search-input-button"]').first();
    this.acceptCookiesBtn = page.locator('button[data-a-target="consent-banner-accept"]');
  }

  async goto() {
    // Force Twitch to keep the mobile emulator on the WWW site
    await this.page.goto('/?desktop-redirect=true');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async acceptCookiesIfPresent() {
    try {
      await this.acceptCookiesBtn.waitFor({ state: 'visible', timeout: 5000 });
      await this.acceptCookiesBtn.click();
    } catch (e) {
      console.log('Cookie banner not present, continuing...');
    }
  }

  // New method to dismiss the App banner
  async dismissAppBannerIfPresent() {
    try {
      await this.keepUsingWebBtn.waitFor({ state: 'visible', timeout: 5000 });
      await this.keepUsingWebBtn.click({ force: true });
      await this.page.waitForTimeout(1000);
      console.log('App banner dismissed.');
    } catch (e) {
      console.log('App banner not present, continuing...');
    }
  }

  async clickSearch() {
    await this.dismissAppBannerIfPresent();

    if (await this.searchTrigger.isVisible().catch(() => false)) {
      await this.searchTrigger.click({ force: true });
      return;
    }

    await this.page.goto('/search');
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { TwitchHomePage };