import { $, driver, browser } from '@wdio/globals';

export default class CommonPage {

    /**
     * Assertion to check if an element or array of texts has the expected text (with normalization)
     */
    public async shouldHaveText(elementOrTexts: { getText: () => Promise<string> } | string[], expectedText: string) {
        const normalize = (str: string) => str.replace(/\s+/g, '').replace(/[\u2009\u200A\u200B\u202F\u00A0]/g, '');
        if (Array.isArray(elementOrTexts)) {
            const normalizedTexts = elementOrTexts.map(normalize);
            if (!normalizedTexts.includes(normalize(expectedText))) {
                throw new Error(`Expected array to contain text "${expectedText}" (normalized), but got [${elementOrTexts.join(', ')}]`);
            }
        } else {
            const actualText = await elementOrTexts.getText();
            if (normalize(actualText) !== normalize(expectedText)) {
                throw new Error(`Expected text "${expectedText}", but got "${actualText}"`);
            }
        }
    }
    /**
     * Dynamic function to check if any modal is displayed
     */
    public async isModalDisplayed(modalElement: any): Promise<boolean> {
        return await modalElement.isDisplayed();
        
    }

    /**
     * Get all text from TextView children under a given parent element
     */
    public async getTextsFromParent(parentElement: any): Promise<string[]> {
        const textViews = await parentElement.$$('android.widget.TextView');
        const texts: string[] = [];
        for (const view of textViews) {
            texts.push(await view.getText());
        }
        return texts;
    }
    // maybe some generic waits, navigation utilities, etc.
    async waitForVisible(element: { waitForDisplayed: (arg0: { timeout: number; }) => any; }, timeout = 5000) {
        await element.waitForDisplayed({ timeout });
    }

   
}