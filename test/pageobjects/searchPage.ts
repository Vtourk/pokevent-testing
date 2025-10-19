import { $ } from '@wdio/globals'
import Page from './eventsPage';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class searchPage extends Page {
    /**
     * define selectors using getter methods
     */
    public get flashAlert () {
        return $('#flash');
    }
}

export default new searchPage();
