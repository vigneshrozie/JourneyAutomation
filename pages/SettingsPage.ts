import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SettingsPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ==========================================
    // Locators
    // ==========================================

    private btnSettings = this.page.getByRole('button', {
        name: 'Settings'
    });

    private btnSave = this.page.getByRole('button', {
        name: 'Save'
    });

    // ==========================================
    // Navigation
    // ==========================================

    async openSettings() {

        await this.click(this.btnSettings);

    }

    // ==========================================
    // Generic Settings
    // ==========================================

    async enableToggle(toggleName: string) {

        const toggle = this.page.getByRole('switch', {
            name: toggleName
        });

        if (!(await toggle.isChecked())) {
            await toggle.click();
        }

    }

    async disableToggle(toggleName: string) {

        const toggle = this.page.getByRole('switch', {
            name: toggleName
        });

        if (await toggle.isChecked()) {
            await toggle.click();
        }

    }

    async updateSetting(fieldName: string, value: string) {

        const textbox = this.page.getByRole('textbox', {
            name: fieldName
        });

        await this.enterText(
            textbox,
            value
        );

    }

    async saveSettings() {

        await this.click(this.btnSave);

    }

}