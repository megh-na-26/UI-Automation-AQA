class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('input[placeholder="Search"]');
    this.searchResults = page.locator('a[data-a-target="search-result-stream"], a[href*="/videos/"], a[href*="/directory/category/"]');
  }

  async searchFor(query) {
    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.fill(query);
    await this.page.keyboard.press('Enter');
  }

  async scrollDown(times) {
    for (let i = 0; i < times; i++) {
      await this.page.mouse.wheel(0, 1200);
      await this.page.waitForTimeout(1200);
    }
  }

  async selectFirstStream() {
    await this.searchResults.first().waitFor({ state: 'visible', timeout: 15000 });
    await this.searchResults.first().click({ force: true });
  }
}

module.exports = { SearchPage };