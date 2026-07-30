import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import dotenv from 'dotenv';

dotenv.config();

export class GmailHelper {

    static async getOTP(): Promise<string> {

        const client = new ImapFlow({
            host: 'imap.gmail.com',
            port: 993,
            secure: true,
            auth: {
                user: process.env.GMAIL_USER!,
                pass: process.env.GMAIL_APP_PASSWORD!
            }
        });

        try {

            await client.connect();

            const lock = await client.getMailboxLock('INBOX');

            try {

                const mailbox = await client.mailboxOpen('INBOX');

                const latest = Number(mailbox.exists);

                if (latest === 0) {
                    throw new Error('Inbox is empty.');
                }

                for (let i = latest; i >= 1; i--) {

                    const message = await client.fetchOne(i.toString(), {
                        envelope: true,
                        source: true
                    });

                    if (!message || !message.source) {
                        continue;
                    }

                    const parsed = await simpleParser(message.source);

                    const subject = parsed.subject ?? '';

                    if (!subject.includes('Your sign-in code')) {
                        continue;
                    }

                    const body =
                        parsed.text ??
                        (typeof parsed.html === 'string' ? parsed.html : '');

                    const otp = body.match(/\b\d{6}\b/);

                    if (otp) {

                        console.log('OTP Found:', otp[0]);

                        return otp[0];
                    }
                }

                throw new Error('OTP email not found.');

            } finally {

                lock.release();

            }

        } finally {

            await client.logout();

        }

    }

}