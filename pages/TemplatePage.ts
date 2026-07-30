import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TemplatePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ==========================================
    // Locators
    // ==========================================

    private btnTemplates = this.page.getByRole('button', {
        name: 'Templates'
    });

    private txtSearch = this.page.getByPlaceholder(/Search/i);

    private btnNewTemplate = this.page.getByRole('button', {
        name: 'New Template'
    });

    // ==========================================
    // Navigation
    // ==========================================

    async openTemplates() {

        await this.click(this.btnTemplates);

    }

    // ==========================================
    // Search
    // ==========================================

    async searchTemplate(name: string) {

        await this.enterText(
            this.txtSearch,
            name
        );

    }

    // ==========================================
    // Create Template
    // ==========================================

    async createTemplate(
        name: string,
        description: string
    ) {

        await this.click(this.btnNewTemplate);

        await this.enterText(
            this.page.getByRole('textbox', {
                name: 'Name'
            }),
            name
        );

        await this.enterText(
            this.page.getByRole('textbox', {
                name: 'Description'
            }),
            description
        );

        await this.page
            .getByRole('button', {
                name: 'Create'
            })
            .click();

    }

    // ==========================================
    // Open Template
    // ==========================================

    async openTemplate(name: string) {

        await this.click(
            this.page.getByText(name)
        );

    }

    // ==========================================
    // Verification
    // ==========================================

    async verifyTemplateExists(name: string) {

        await this.verifyVisible(
            this.page.getByText(name)
        );

    }

    // ==========================================
    // Utility
    // ==========================================

    async pauseExecution() {

        await this.pause();

    }

}