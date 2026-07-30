import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class JourneyBuilderPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ======================================================
    // Process Node Locators
    // ======================================================

    private txtProcessNodeName = this.page.getByRole('textbox', {
        name: 'Name'
    });

    private txtProcessNodeDescription = this.page.getByRole('textbox', {
        name: 'Description'
    });

    // ======================================================
    // Tabs
    // ======================================================

    private tabInfo = this.page.getByRole('tab', {
        name: 'Info'
    });

    private tabOperations = this.page.getByRole('tab', {
        name: 'Operations'
    });

    private tabCriteria = this.page.getByRole('tab', {
        name: 'Criteria'
    });

    private tabLoop = this.page.getByRole('tab', {
        name: 'Loop'
    });

    private tabMetadata = this.page.getByRole('tab', {
        name: 'Metadata'
    });

    // ======================================================
    // Top Menu
    // ======================================================

    private btnTemplates = this.page.getByRole('button', {
        name: 'Templates'
    });

    private btnDataContract = this.page.getByRole('button', {
        name: 'Data Contract'
    });

    private btnMultiBound = this.page.getByRole('button', {
        name: 'Multi-bound'
    });

    private btnPreview = this.page.getByRole('button', {
        name: 'Preview'
    });

    private btnBranding = this.page.getByRole('button', {
        name: 'Branding'
    });

    private btnLoop = this.page.getByRole('button', {
        name: 'Loop'
    });

    // ======================================================
    // Builder Navigation
    // ======================================================

    async openBuilder(journeyId: string) {

        await this.navigate(`/journey/${journeyId}`);

        await this.verifyURL(new RegExp(`/journey/${journeyId}`));

    }

    // ======================================================
    // Process Node
    // ======================================================

    async updateProcessNode(
        name: string,
        description: string
    ) {

        await this.enterText(
            this.txtProcessNodeName,
            name
        );

        await this.enterText(
            this.txtProcessNodeDescription,
            description
        );

    }

    async verifyProcessNode(
        name: string,
        description: string
    ) {

        await this.verifyValue(
            this.txtProcessNodeName,
            name
        );

        await this.verifyValue(
            this.txtProcessNodeDescription,
            description
        );

    }

    // ======================================================
    // Tabs
    // ======================================================

    async openInfoTab() {

        await this.click(this.tabInfo);

    }

    async openOperationsTab() {

        await this.click(this.tabOperations);

    }

    async openCriteriaTab() {

        await this.click(this.tabCriteria);

    }

    async openLoopTab() {

        await this.click(this.tabLoop);

    }

    async openMetadataTab() {

        await this.click(this.tabMetadata);

    }

    // ======================================================
    // Top Menu
    // ======================================================

    async openTemplates() {

        await this.click(this.btnTemplates);

    }

    async openDataContract() {

        await this.click(this.btnDataContract);

    }

    async openMultiBound() {

        await this.click(this.btnMultiBound);

    }

    async openPreview() {

        await this.click(this.btnPreview);

    }

    async openBranding() {

        await this.click(this.btnBranding);

    }

    async openLoopConfiguration() {

        await this.click(this.btnLoop);

    }

    // ======================================================
    // Canvas
    // ======================================================

    async clickStartNode() {

        await this.page.getByText('START').click();

    }

    async clickProcessNode(processName: string) {

        await this.page
            .getByText(processName, { exact: false })
            .first()
            .click();

    }

    async clickPlusIcon() {

        await this.page.locator('[data-testid="add-node"]').click();

    }

    // ======================================================
    // Add Node
    // ======================================================

    async addSequentialNode() {

        await this.page
            .getByText('Sequential')
            .click();

    }

    async addParallelNode() {

        await this.page
            .getByText('Parallel')
            .click();

    }

    async addProcessNode() {

        await this.page
            .getByText('Process Node')
            .click();

    }

    async addProcessNodeTemplate() {

        await this.page
            .getByText('Process Node Template')
            .click();

    }

    async addImportNode() {

        await this.page
            .getByText('Import')
            .click();

    }

    async addProcessEvent() {

        await this.page
            .getByText('Process Event')
            .click();

    }

    // ======================================================
    // Save
    // ======================================================

    async saveJourney() {

        const saveButton = this.page
            .getByRole('button', { name: 'Save' });

        if (await saveButton.isVisible()) {

            await this.click(saveButton);

        }

    }

    // ======================================================
    // Generic
    // ======================================================

    async verifyBuilderLoaded() {

        await this.verifyVisible(
            this.txtProcessNodeName
        );

    }

    async takeBuilderScreenshot(name: string) {

        await this.takeScreenshot(name);

    }

    async pauseExecution() {

        await this.pause();

    }

}