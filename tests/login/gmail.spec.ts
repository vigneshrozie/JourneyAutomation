import { test } from '@playwright/test';
import { GmailHelper } from '../utils/GmailHelper';

test('Read OTP', async () => {

    const otp = await GmailHelper.getOTP();

    console.log(otp);

});