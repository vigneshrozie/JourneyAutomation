import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { GmailHelper } from '../utils/GmailHelper';

export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ==========================================
    // Locators
    // ==========================================

    private txtEmail = this.page.locator('input[type="email"]');

    private txtPassword = this.page.locator('input[type="password"]');

    private btnSignIn = this.page.getByRole('button', {
        name: 'Sign in'
    });

    private btnVerify = this.page.getByRole('button', {
        name: 'Verify'
    });

    private otpBoxes = this.page.locator('input');

    // ==========================================
    // Login
    // ==========================================

    async openApplication() {

        await this.navigate(process.env.APP_URL!);

        await this.verifyURL(/login/);

    }

    async enterEmail(email: string) {

        await this.enterText(this.txtEmail, email);

    }

    async enterPassword(password: string) {

        await this.enterText(this.txtPassword, password);

    }

    async clickSignIn() {

        await this.click(this.btnSignIn);

    }

    async enterOTP() {

        await expect(
            this.page.getByText('Check your email')
        ).toBeVisible();

        console.log('Waiting for OTP...');

        const otp = await GmailHelper.getOTP();

        console.log(`OTP : ${otp}`);

        for (let i = 0; i < 6; i++) {

            await this.otpBoxes.nth(i).fill(otp[i]);

        }

    }

    async clickVerify() {

        await this.click(this.btnVerify);

    }

    async verifyLoginSuccess() {

        await this.wait(5000);

        await this.verifyURL(/journey/);

        await this.takeScreenshot('LoginSuccess');

    }

    // ==========================================
    // Complete Login
    // ==========================================

    async login() {

        await this.openApplication();

        await this.enterEmail(process.env.EMAIL!);

        await this.enterPassword(process.env.PASSWORD!);

        await this.clickSignIn();

        await this.enterOTP();

        await this.clickVerify();

        await this.verifyLoginSuccess();

    }

}