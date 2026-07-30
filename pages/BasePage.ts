import { Page, Locator, expect } from '@playwright/test';

export class BasePage {

    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ==========================================
    // Navigation
    // ==========================================

    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async refresh(): Promise<void> {
        await this.page.reload();
    }

    async back(): Promise<void> {
        await this.page.goBack();
    }

    async forward(): Promise<void> {
        await this.page.goForward();
    }

    // ==========================================
    // Click
    // ==========================================

    async click(locator: Locator): Promise<void> {

        await expect(locator).toBeVisible();

        await expect(locator).toBeEnabled();

        await locator.scrollIntoViewIfNeeded();

        await locator.click();

    }

    async doubleClick(locator: Locator): Promise<void> {

        await expect(locator).toBeVisible();

        await locator.dblclick();

    }

    async rightClick(locator: Locator): Promise<void> {

        await expect(locator).toBeVisible();

        await locator.click({ button: 'right' });

    }

    async forceClick(locator: Locator): Promise<void> {

        await locator.click({ force: true });

    }

    // ==========================================
    // Textbox
    // ==========================================

    async enterText(locator: Locator, value: string): Promise<void> {

        await expect(locator).toBeVisible();

        await locator.fill(value);

    }

    async clear(locator: Locator): Promise<void> {

        await locator.clear();

    }

    async appendText(locator: Locator, value: string): Promise<void> {

        await locator.pressSequentially(value);

    }

    // ==========================================
    // Dropdown
    // ==========================================

    async selectByLabel(locator: Locator, label: string): Promise<void> {

        await locator.selectOption({ label });

    }

    async selectByValue(locator: Locator, value: string): Promise<void> {

        await locator.selectOption(value);

    }

    async selectByIndex(locator: Locator, index: number): Promise<void> {

        await locator.selectOption({ index });

    }

    // ==========================================
    // Checkbox
    // ==========================================

    async check(locator: Locator): Promise<void> {

        await locator.check();

    }

    async uncheck(locator: Locator): Promise<void> {

        await locator.uncheck();

    }

    // ==========================================
    // Mouse
    // ==========================================

    async hover(locator: Locator): Promise<void> {

        await locator.hover();

    }

    async dragAndDrop(source: Locator, target: Locator): Promise<void> {

        await source.dragTo(target);

    }

    // ==========================================
    // Keyboard
    // ==========================================

    async press(locator: Locator, key: string): Promise<void> {

        await locator.press(key);

    }

    async pressEnter(locator: Locator): Promise<void> {

        await locator.press('Enter');

    }

    async pressTab(locator: Locator): Promise<void> {

        await locator.press('Tab');

    }

    // ==========================================
    // Wait
    // ==========================================

    async wait(seconds: number): Promise<void> {

        await this.page.waitForTimeout(seconds);

    }

    async waitForLoad(): Promise<void> {

        await this.page.waitForLoadState('networkidle');

    }

    // ==========================================
    // Assertions
    // ==========================================

    async verifyVisible(locator: Locator): Promise<void> {

        await expect(locator).toBeVisible();

    }

    async verifyHidden(locator: Locator): Promise<void> {

        await expect(locator).toBeHidden();

    }

    async verifyEnabled(locator: Locator): Promise<void> {

        await expect(locator).toBeEnabled();

    }

    async verifyDisabled(locator: Locator): Promise<void> {

        await expect(locator).toBeDisabled();

    }

    async verifyChecked(locator: Locator): Promise<void> {

        await expect(locator).toBeChecked();

    }

    async verifyText(locator: Locator, value: string): Promise<void> {

        await expect(locator).toHaveText(value);

    }

    async verifyContainsText(locator: Locator, value: string): Promise<void> {

        await expect(locator).toContainText(value);

    }

    async verifyValue(locator: Locator, value: string): Promise<void> {

        await expect(locator).toHaveValue(value);

    }

    async verifyURL(url: string | RegExp): Promise<void> {

        await expect(this.page).toHaveURL(url);

    }

    // ==========================================
    // Get Values
    // ==========================================

    async getText(locator: Locator): Promise<string> {

        return (await locator.textContent()) ?? '';

    }

    async getValue(locator: Locator): Promise<string> {

        return await locator.inputValue();

    }

    async isVisible(locator: Locator): Promise<boolean> {

        return await locator.isVisible();

    }

    async isEnabled(locator: Locator): Promise<boolean> {

        return await locator.isEnabled();

    }

    async getTitle(): Promise<string> {

        return await this.page.title();

    }

    async getURL(): Promise<string> {

        return this.page.url();

    }

    // ==========================================
    // Screenshot
    // ==========================================

    async takeScreenshot(name: string): Promise<void> {

        await this.page.screenshot({
            path: `screenshots/${name}.png`,
            fullPage: true
        });

    }

    // ==========================================
    // Utility
    // ==========================================

    async pause(): Promise<void> {

        await this.page.pause();

    }

    async close(): Promise<void> {

        await this.page.close();

    }

}