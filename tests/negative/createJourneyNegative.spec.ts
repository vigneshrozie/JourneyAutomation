import { test } from '@playwright/test';
import { JourneyPage } from '../../pages/JourneyPage';

test('Journey Negative Test Cases', async ({ page }) => {

    const journey = new JourneyPage(page);

    // Open Journey page once
    await journey.openJourneyPage();

    // ==========================================
    // TC01 - Create Journey with only Name
    // ==========================================
    await test.step('TC01 - Create Journey with only Name', async () => {

        await journey.clickNewJourney();

        await journey.enterName('Airline Journey Test');

        await journey.clickCreate();

        await journey.refreshPage();

    });

    // ==========================================
    // TC02 - Create Journey with Name and Empty Input
    // ==========================================
    await test.step('TC02 - Create Journey with Name and Empty Input', async () => {

        await journey.clickNewJourney();

        await journey.enterName('Airline Journey Test');

        await journey.addInput(0, '', '');

        await journey.clickCreate();

        await journey.refreshPage();

    });

    // ==========================================
    // TC03 - Create Journey with Name and PNR only
    // ==========================================
    await test.step('TC03 - Create Journey with Name and PNR only', async () => {

        await journey.clickNewJourney();

        await journey.enterName('Airline Journey Test');

        await journey.addInput(0, 'pnr', 'pnr');

        await journey.clickCreate();

        await journey.refreshPage();

    });

    // Keep browser open after execution
    await journey.pauseExecution();

});