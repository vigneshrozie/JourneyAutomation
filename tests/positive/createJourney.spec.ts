import { test } from '@playwright/test';
import { JourneyPage } from '../../pages/JourneyPage';

test('Create Journey', async ({ page }) => {

    const journey = new JourneyPage(page);

    // Open Journey Page
    await journey.openJourneyPage();

    // Click New Journey
    await journey.clickNewJourney();

    // Journey Details
    await journey.enterName('Airline Journey Test');

    await journey.enterCode('airline-journey-test');

    await journey.enterDescription('Automation Testing Journey');

    // Input 1
    await journey.addInput(0, 'pnr', 'PNR');

    // Input 2
    await journey.addInput(1, 'lastname', 'Last Name');

    // Input 3
    await journey.addInput(2, 'boundnumber', 'Bound Number', false);

    // Input 4
    await journey.addInput(3, 'currentUTCPassed', 'Current UTC Passed', false);

    // Language Option
    await journey.selectInheritWorkspace();

    // Create Journey
    await journey.clickCreate();

    // Verification
    await journey.verifyJourneyCreated('Airline Journey Test');

    // Keep browser open
    await journey.pauseExecution();

});