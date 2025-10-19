import { browser, driver, expect } from '@wdio/globals'
import HomePage, { Wordings , pokemons } from '../pageobjects/homePage'
import CommonPage from '../pageobjects/commonPage'
import { Options } from '@wdio/types';

const homePage = new HomePage();
const commonPage = new CommonPage();

describe('Pokemon App Home Page', () => {
        beforeEach(async () => {
        await commonPage.waitForVisible(homePage.popularPage);
    })
    it('Check Region and Login in Register', async () => {
        await commonPage.waitForVisible(homePage.currentRegion);
        await commonPage.shouldHaveText(homePage.currentRegion, Wordings.regionKanto);
        await commonPage.waitForVisible(homePage.currentRegionBtn);
        await homePage.currentRegionBtn.click(); // Clicking the button to verify it's interactable
        // Wait briefly for any possible UI change
        await homePage.changeRegionModal.waitForDisplayed({ timeout: 3000, reverse: true }); // waits until element is NOT displayed
        expect(await commonPage.isModalDisplayed(homePage.changeRegionModal)).toBe(false);

        await commonPage.waitForVisible(homePage.signInOrRegisterButton);
        await commonPage.shouldHaveText(homePage.signInOrRegisterButton, Wordings.signInRegister);
        await homePage.signInOrRegisterButton.click(); // Clicking the button to verify it's interactable
        // Wait briefly for any possible UI change
        await homePage.signInOrRegisterModal.waitForDisplayed({ timeout: 3000, reverse: true }); // waits until element is NOT displayed
        expect(await commonPage.isModalDisplayed(homePage.signInOrRegisterModal)).toBe(false);
    })
    
    it('Check Main Event promotion', async () => {
        await commonPage.waitForVisible(homePage.popularPage);
        const texts = await commonPage.getTextsFromParent(homePage.popularPage);
        [
            Wordings.popularInKanto,
            Wordings.kantoLegends,
            Wordings.fuchsia
        ].forEach(async expected => {
        await commonPage.shouldHaveText(texts, expected);
        });

        /*
                                    **IMAGE COMPARISON** 
                    atm only manual can be done tools like percy could be used.
                    baseline holds the correct image to compare with 
                    the images can be found in ./tmp folder
        */
        await homePage.popularPage.saveScreenshot('./tmp/main-event-popular-page.png');
    })
    it('Check This Week Section', async () => {
        await commonPage.shouldHaveText(homePage.thisWeek, Wordings.thisWeek);

        // @ts-ignore
        await browser.execute('mobile: scrollGesture', {
            left: 100, top: 100, width: 800, height: 1200,
            direction: 'down',
            percent: 0.75
        });
        const textPika = await commonPage.getTextsFromParent(homePage.thisWeekCarouselPika);
        [
            Wordings.pikaEvent,
            // Wordings.pikaEventTime,
            Wordings.celadon
        ].forEach(async expected => {
        await commonPage.shouldHaveText(textPika, expected);
        });
        const textChar = await commonPage.getTextsFromParent(homePage.thisWeekCarouselChar);
        [
            Wordings.charEvent,
            // Wordings.charEventTime,
            Wordings.pallet
        ].forEach(async expected => {
        await commonPage.shouldHaveText(textChar, expected);
        });
        const textBlas = await commonPage.getTextsFromParent(homePage.thisWeekCarouselBlas);
        [
            Wordings.blasEvent,
            // Wordings.blastEventTime,
            Wordings.cinnebar
        ].forEach(async expected => {
        await commonPage.shouldHaveText(textBlas, expected);
        });
        

    })
    it('Check Popular Pokemons up to Gengar', async () => {
        // @ts-ignore
        await browser.execute('mobile: scrollGesture', {
            left: 100, top: 100, width: 800, height: 1200,
            direction: 'down',
            percent: 0.95
        });
        for (let i = 0; i < 4; i++) {
             // @ts-ignore
            await browser.pause(1500);
                    console.log('Test started',i);

            const box = homePage.getPokemonBox(pokemons[i], i); 
            await commonPage.shouldHaveText(box.pokemonName, pokemons[i]);
            await box.pokemonImage.waitForDisplayed();
            await box.connectButton.click();

            const carousel = await homePage.getPokemonBox(pokemons[i], i).pokemonName;
            // @ts-ignore
            await browser.execute('mobile: scrollGesture', {
                elementId: carousel.elementId,
                direction: 'right',
                percent: 100
            });
        }       
    })
})