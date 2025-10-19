import HomePage, { Wordings } from '../pageobjects/homePage'
import CommonPage from '../pageobjects/commonPage'
import eventsPage, { WordingsOnEvents } from '../pageobjects/eventsPage'

const homePage = new HomePage();
const commonPage = new CommonPage();
describe('Navigate to empty ticket screen', () => {
    it('Check ticket Page is empty initially', async () => {
        await commonPage.waitForVisible(homePage.menuOptions.searchBtn);
        await homePage.menuOptions.ticketsBtn.click();
        // @ts-ignore
        await browser.pause(3000);
        await homePage.menuOptions.homeBtn.click();
        await commonPage.waitForVisible(homePage.popularPage);
    })
})