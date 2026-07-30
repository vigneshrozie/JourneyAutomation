import { RandomData } from '../utils/RandomData';

export const journeyData = {

    validJourney: {

        name: RandomData.getJourneyName(),

        code: RandomData.getJourneyCode(),

        description: 'Journey created through Playwright Automation',

        inputs: [

            {
                name: 'pnr',
                label: 'PNR',
                required: true
            },

            {
                name: 'lastname',
                label: 'Last Name',
                required: true
            },

            {
                name: 'boundnumber',
                label: 'Bound Number',
                required: false
            },

            {
                name: 'currentUTCPassed',
                label: 'Current UTC Passed',
                required: false
            }

        ]

    }

};