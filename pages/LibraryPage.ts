import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LibraryPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ==========================================
    // Locators
    // ==========================================

    private btnLibrary = this.page.getByRole('button', {
        name: 'Library'
    });

    private txtSearch = this.page.getByPlaceholder(/Search/i);

    private btnNewFolder = this.page.getByRole('button', {
        name: 'New Folder'
    });

    private btnImport = this.page.getByRole('button', {
        name: 'Import'
    });

    // ==========================================
    // Navigation
    // ==========================================

    async openLibrary() {

        await this.click(this.btnLibrary);

    }

    // ==========================================
    // Search
    // ==========================================

    async search(keyword: string) {

        await this.enterText(
            this.txtSearch,
            keyword
        );

    }

    // ==========================================
    // Folder
    // ==========================================

    async createFolder(folderName: string) {

        await this.click(this.btnNewFolder);

        const txtFolder = this.page.getByRole('textbox');

        await this.enterText(
            txtFolder,
            folderName
        );

        await this.page
            .getByRole('button', {
                name: 'Create'
            })
            .click();

    }

    // ==========================================
    // Import
    // ==========================================

    async clickImport() {

        await this.click(this.btnImport);

    }

    // ==========================================
    // Verification
    // ==========================================

    async verifyItemExists(name: string) {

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