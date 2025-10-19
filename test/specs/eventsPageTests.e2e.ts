import HomePage, { Wordings } from '../pageobjects/homePage'
import CommonPage from '../pageobjects/commonPage'
import eventsPage, { WordingsOnEvents } from '../pageobjects/eventsPage'

const homePage = new HomePage();
const commonPage = new CommonPage();


describe('This Week Events', () => {
    beforeEach(async () => {
        await commonPage.waitForVisible(homePage.popularPage);
    })

    it('This week event, check each event with a screenshot', async () => {
        // Scroll to make sure events are visible
        // @ts-ignore
        await browser.execute('mobile: scrollGesture', {
            left: 100, top: 100, width: 800, height: 1200,
            direction: 'down',
            percent: 0.65
        });

        const events = [
            homePage.thisWeekCarouselPika,
            homePage.ChariCarouselLocator,
            homePage.blastCarouselLocator
        ];
        const eventNames = ['pika', 'char', 'blas'];

        for (let i = 0; i < events.length; i++) {
            await commonPage.waitForVisible(events[i]);
            await events[i].click();

            // Take screenshot with dynamic name
            await eventsPage.wholeEvent.saveScreenshot(`./tmp/${eventNames[i]}-event-page.png`);
            await commonPage.shouldHaveText(eventsPage.eventDetails, WordingsOnEvents.eventDetails);
            await eventsPage.backButton.click();
            await commonPage.waitForVisible(homePage.popularPage);
        }
    });
})

describe('Main Event', () => {
    beforeEach(async () => {
        await commonPage.waitForVisible(homePage.popularPage);
    })

    it('Main Event - check event details with a screenshot', async () => {
        homePage.popularPage.click();
        await commonPage.waitForVisible(eventsPage.wholeEvent);
        await eventsPage.wholeEvent.saveScreenshot('./tmp/main-event-event-page.png');

    })
})
