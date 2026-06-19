const { test, expect } = require('@playwright/test');
const { TwitchHomePage } = require('../pages/TwitchHomePage');
const { SearchPage } = require('../pages/SearchPage');

test.describe('Twitch UI search flow', () => {
  test('searches StarCraft II, opens a streamer, and captures the page screenshot', async ({ page }) => {
    const homePage = new TwitchHomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.goto();
    await homePage.acceptCookiesIfPresent();
    await homePage.clickSearch();

    await searchPage.searchFor('StarCraft II');
    await searchPage.scrollDown(2);
    await searchPage.selectFirstStream();

    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: 'test-results/twitch-streamer-page.png', fullPage: true });

    await expect(page).toHaveURL(/twitch\.tv/);
  });
});