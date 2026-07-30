import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login and Save Session', async ({ page }) => {

    const login = new LoginPage(page);

    await login.login();

    await page.context().storageState({
        path: 'playwright/.auth/auth.json'
    });

    // Keeps browser open
    await page.pause();

});