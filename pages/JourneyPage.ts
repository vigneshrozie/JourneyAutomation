import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class JourneyPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ==========================================
    // Locators
    // ==========================================

    private btnNewJourney = this.page.getByRole('button', {
        name: 'New Journey'
    });

    private txtName = this.page.getByRole('textbox', {
        name: 'Name *'
    });

    private txtCode = this.page.getByRole('textbox', {
        name: 'Code *'
    });

    private txtDescription = this.page.getByRole('textbox', {
        name: 'Description'
    });

    private btnAddInput = this.page.getByRole('button', {
        name: 'Add Input'
    });

    private btnCreate = this.page.getByRole('button', {
        name: 'Create'
    });

    private btnCancel = this.page.getByRole('button', {
        name: 'Cancel'
    });

    private radioInherit = this.page.getByRole('radio', {
        name: 'Inherit workspace'
    });

    private radioOverride = this.page.getByRole('radio', {
        name: 'Override'
    });

    // ==========================================
    // Navigation
    // ==========================================

    async openJourneyPage() {

        await this.navigate('/journey');

        await this.verifyURL(/journey/);

        await this.verifyVisible(this.btnNewJourney);

    }

    // ==========================================
    // Journey
    // ==========================================

    async clickNewJourney() {

        await this.click(this.btnNewJourney);

    }

    async enterName(name: string) {

        await this.enterText(this.txtName, name);

    }

    async enterCode(code: string) {

        await this.enterText(this.txtCode, code);

    }

    async enterDescription(description: string) {

        await this.enterText(this.txtDescription, description);

    }

    async addInput(
        index: number,
        name: string,
        label: string,
        required: boolean = true
    ) {

        await this.click(this.btnAddInput);

        const txtInputName = this.page.locator(`#ri-name-${index}`);

        const txtInputLabel = this.page.locator(`#ri-label-${index}`);

        const chkRequired = this.page.locator(`#ri-req-${index}`);

        await this.verifyVisible(txtInputName);

        await this.enterText(txtInputName, name);

        await this.enterText(txtInputLabel, label);

        if (!required) {

            await this.uncheck(chkRequired);

        }

    }

    async selectInheritWorkspace() {

        await this.check(this.radioInherit);

    }

    async selectOverrideWorkspace() {

        await this.check(this.radioOverride);

    }

    async clickCreate() {

        await this.verifyEnabled(this.btnCreate);

        await this.click(this.btnCreate);

    }

    async clickCancel() {

        await this.click(this.btnCancel);

    }

    // ==========================================
    // Validation
    // ==========================================

    async verifyJourneyCreated(name: string) {

        await this.verifyVisible(

            this.page.getByText(name, {
                exact: true
            })

        );

    }

    async searchJourney(name: string) {

        const searchBox = this.page.getByPlaceholder('Search journeys...');

        await this.enterText(searchBox, name);

    }

    async verifyJourneyExists(name: string) {

        await this.verifyVisible(

            this.page.getByText(name, {
                exact: true
            })

        );

    }

    // ==========================================
    // Utility
    // ==========================================

    async refreshPage() {

        await this.refresh();

        await this.verifyURL(/journey/);

        await this.verifyVisible(this.btnNewJourney);

    }

    async pauseExecution() {

        await this.pause();

    }

}