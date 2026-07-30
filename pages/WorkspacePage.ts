import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class WorkspacePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ==========================================
    // Locators
    // ==========================================

    private btnWorkspace = this.page.getByRole('button', {
        name: 'Workspace'
    });

    private txtWorkspaceName = this.page.getByRole('textbox', {
        name: /Workspace Name/i
    });

    private txtWorkspaceDescription = this.page.getByRole('textbox', {
        name: /Description/i
    });

    private btnSave = this.page.getByRole('button', {
        name: 'Save'
    });

    // ==========================================
    // Navigation
    // ==========================================

    async openWorkspace() {

        await this.click(this.btnWorkspace);

    }

    // ==========================================
    // Workspace
    // ==========================================

    async updateWorkspaceName(name: string) {

        await this.enterText(
            this.txtWorkspaceName,
            name
        );

    }

    async updateWorkspaceDescription(description: string) {

        await this.enterText(
            this.txtWorkspaceDescription,
            description
        );

    }

    async saveWorkspace() {

        await this.click(this.btnSave);

    }

    async verifyWorkspaceName(name: string) {

        await this.verifyValue(
            this.txtWorkspaceName,
            name
        );

    }

}