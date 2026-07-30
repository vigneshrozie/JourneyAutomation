import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class UserManagementPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ==========================================
    // Locators
    // ==========================================

    private btnUsers = this.page.getByRole('button', {
        name: /Users|User Management/i
    });

    private txtSearch = this.page.getByPlaceholder(/Search/i);

    private btnInviteUser = this.page.getByRole('button', {
        name: /Invite User/i
    });

    private btnSave = this.page.getByRole('button', {
        name: 'Save'
    });

    // ==========================================
    // Navigation
    // ==========================================

    async openUserManagement() {

        await this.click(this.btnUsers);

    }

    // ==========================================
    // Search
    // ==========================================

    async searchUser(email: string) {

        await this.enterText(
            this.txtSearch,
            email
        );

    }

    // ==========================================
    // Invite User
    // ==========================================

    async inviteUser(email: string) {

        await this.click(this.btnInviteUser);

        const txtEmail = this.page.getByRole('textbox', {
            name: /Email/i
        });

        await this.enterText(
            txtEmail,
            email
        );

        await this.click(this.btnSave);

    }

    // ==========================================
    // Verification
    // ==========================================

    async verifyUserExists(email: string) {

        await this.verifyVisible(
            this.page.getByText(email)
        );

    }

}   