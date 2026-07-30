export class RandomData {

    static randomNumber(length: number = 5): string {
        return Math.floor(
            Math.random() * Math.pow(10, length)
        ).toString().padStart(length, '0');
    }

    static randomString(length: number = 8): string {

        const chars = 'abcdefghijklmnopqrstuvwxyz';

        let result = '';

        for (let i = 0; i < length; i++) {
            result += chars.charAt(
                Math.floor(Math.random() * chars.length)
            );
        }

        return result;
    }

    static randomAlphaNumeric(length: number = 10): string {

        const chars =
            'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

        let result = '';

        for (let i = 0; i < length; i++) {

            result += chars.charAt(
                Math.floor(Math.random() * chars.length)
            );

        }

        return result;
    }

    static journeyName(): string {
        return `Journey-${Date.now()}`;
    }

    static journeyCode(): string {
        return `journey-${Date.now()}`;
    }

    static description(): string {
        return `Automation Description ${Date.now()}`;
    }

    static firstName(): string {

        const names = [
            'John',
            'David',
            'Vignesh',
            'Robert',
            'James',
            'Steve',
            'Peter'
        ];

        return names[Math.floor(Math.random() * names.length)];
    }

    static lastName(): string {

        const names = [
            'Smith',
            'Kumar',
            'Raj',
            'Wilson',
            'Brown',
            'Thomas'
        ];

        return names[Math.floor(Math.random() * names.length)];
    }

    static email(): string {

        return `automation${Date.now()}@gmail.com`;

    }

    static phone(): string {

        return `9${Math.floor(
            100000000 + Math.random() * 900000000
        )}`;

    }

    static pnr(): string {

        return this.randomString(6).toUpperCase();

    }

    static bookingReference(): string {

        return `BR-${this.randomNumber(6)}`;

    }

    static airportCode(): string {

        const airports = [
            'MAA',
            'DXB',
            'AUH',
            'FRA',
            'LHR',
            'SIN',
            'DEL',
            'BOM'
        ];

        return airports[
            Math.floor(Math.random() * airports.length)
        ];

    }

    static flightNumber(): string {

        return `EY${this.randomNumber(3)}`;

    }

}