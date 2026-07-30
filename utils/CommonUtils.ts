import { expect, Locator, Page } from '@playwright/test';

export class CommonUtils {

    static async waitForLoader(page: Page) {
        try {
            await page.waitForLoadState('networkidle');
        } catch {
            // Ignore if already loaded
        }
    }

    static async click(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    static async fill(locator: Locator, value: string) {
        await locator.waitFor({ state: 'visible' });
        await locator.fill(value);
    }

    static async clear(locator: Locator) {
        await locator.fill('');
    }

    static async scrollIntoView(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
    }

    static async isVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    static async verifyText(locator: Locator, expectedText: string) {
        await expect(locator).toContainText(expectedText);
    }

    static async verifyVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    static async verifyHidden(locator: Locator) {
        await expect(locator).toBeHidden();
    }

    static async wait(seconds: number) {
        await new Promise(resolve => setTimeout(resolve, seconds * 1000));
    }

    static async takeScreenshot(page: Page, fileName: string) {
        await page.screenshot({
            path: `screenshots/${fileName}.png`,
            fullPage: true
        });
    }

    static async pressTab(page: Page) {
        await page.keyboard.press('Tab');
    }

    static async pressEnter(page: Page) {
        await page.keyboard.press('Enter');
    }

    static async pressEscape(page: Page) {
        await page.keyboard.press('Escape');
    }

}