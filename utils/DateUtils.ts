export class DateUtils {

    static today(): string {

        return new Date().toLocaleDateString('en-GB');

    }

    static currentDateTime(): string {

        return new Date().toLocaleString('en-GB');

    }

    static currentTime(): string {

        return new Date().toLocaleTimeString('en-GB');

    }

    static currentTimestamp(): number {

        return Date.now();

    }

    static addDays(days: number): Date {

        const date = new Date();

        date.setDate(date.getDate() + days);

        return date;

    }

    static subtractDays(days: number): Date {

        const date = new Date();

        date.setDate(date.getDate() - days);

        return date;

    }

    static format(date: Date): string {

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            date.getDate()
        ).padStart(2, '0');

        return `${year}-${month}-${day}`;

    }

    static formatDateTime(date: Date): string {

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            date.getDate()
        ).padStart(2, '0');

        const hour = String(
            date.getHours()
        ).padStart(2, '0');

        const minute = String(
            date.getMinutes()
        ).padStart(2, '0');

        const second = String(
            date.getSeconds()
        ).padStart(2, '0');

        return `${year}-${month}-${day} ${hour}:${minute}:${second}`;

    }

    static futureDate(days: number): string {

        return this.format(
            this.addDays(days)
        );

    }

    static pastDate(days: number): string {

        return this.format(
            this.subtractDays(days)
        );

    }

    static currentYear(): number {

        return new Date().getFullYear();

    }

    static currentMonth(): number {

        return new Date().getMonth() + 1;

    }

    static currentDay(): number {

        return new Date().getDate();

    }

}