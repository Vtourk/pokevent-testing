import { $ } from '@wdio/globals'
export const WordingsOnEvents = {
    eventDetails: "Event Details"
};
class eventsPage {
    /**
     * define selectors using getter methods
     */
    public get menuOptions () {
        // Example selectors for menu options
        return {
            homeBtn: $('#home-btn'),
            searchBtn: $('#search-btn'),
            ticketsBtn: $('#tickets-btn')
        };
    }
    
    public get backButton () {
        return $('android=new UiSelector().description("Back")');
    }
    public get wholeEvent () {
        return $('android=new UiSelector().className("android.widget.ScrollView")');
    }
    public get eventDetails () {
        return $('android=new UiSelector().text("Event Details")');
    }
}

export default new eventsPage();
