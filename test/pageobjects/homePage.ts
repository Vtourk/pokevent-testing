import { $, expect, $$, browser } from "@wdio/globals";

export const pokemons = [
    'Charizard', 
    'Pikachu', 
    'Venusaur', 
    'Gengar', 
    'Blastoise', 
    'Arbok', 
    'Starmie'
];
export const Wordings = {
    regionKanto: "Kanto",
    signInRegister: "Sign In or Register",
    thisWeek: "This week",
    fuchsia: "Fuchsia City",
    celadon: "Celadon City",
    pallet: "Pallet Town",
    cinnebar: "Cinnebar Island",
    connect: "Connect",
    disconnet: "Disconnect",
    popularInKanto: "Popular in Kanto",
    kantoLegends: "Kanto Legends: Clash of Titans",
    mainEventTime: "10/19/25, 7:02 PM",
    popularPokemons: "Popular Pokemons",
    pikaEvent: "Pikachu's Power Play",
    pikaEventTime: "10/20/25, 8:38 PM",
    charEvent: "Charizard's Flame Frenzy",
    charEventTime: "10/21/25, 8:38 PM",
    blasEvent: "Blastoise's Hydro Havoc",
    blastEventTime: "10/22/25, 9:09 PM"
};
    // time is not working, each time you open the app, it has different time
export default class HomePage {


    public get currentRegion () {
        return $('android=new UiSelector().text("Kanto")')
    }
    public get currentRegionBtn () {
        return $('android=new UiSelector().className("android.widget.Button").instance(0)');
    }
    public get changeRegionModal () {
        return $('android=new UiSelector().resourceId("region-modal")');
    }
    public get signInOrRegisterButton () {
        return $('android=new UiSelector().text("Sign In or Register")');
    }
    public get signInOrRegisterModal () {
        return $('android=new UiSelector().resourceId("signInOrRegister-modal")');
    }
    public get popularPage () {
        return $('android=new UiSelector().className("android.view.View").instance(3)');
    }
    public get thisWeek () {
        return $('android=new UiSelector().text("This week")');
    }
    public get thisWeekCarouselPika () {
        return $('android=new UiSelector().className("android.view.View").instance(6)');
    }
    public get thisWeekCarouselChar () {
        return $('android=new UiSelector().className("android.view.View").instance(7)');
    }
    public get ChariCarouselLocator () {
        return $('android=new UiSelector().description("Image of Charizard\'s Flame Frenzy")');
    }
    public get thisWeekCarouselBlas () {
        return $('android=new UiSelector().className("android.view.View").instance(9)');
    }    
    public get blastCarouselLocator () {
        return $('android=new UiSelector().description("Image of Blastoise\'s Hydro Havoc")');
    }
    public get popularPokemonsText () {
        return $('android=new UiSelector().text("Popular Pokemons")');
    }
    public getPokemonBox(pokemon: string, index: number) {
        return {
            pokemonImage: $(`android=new UiSelector().description("Image of ${pokemon}")`),
            pokemonName: $(`android=new UiSelector().text("${pokemon}")`),
            connectButton: $(`android=new UiSelector().className("android.widget.Button").instance(${index})`)
        };
    }
    public get menuOptions () {
        return {
        homeBtn: $('android=new UiSelector().text("HOME")'),
        searchBtn: $('android=new UiSelector().text("SEARCH")'),
        ticketsBtn: $('android=new UiSelector().text("TICKETS")'),
        };
    }
    public get allTextViews () {
        return $$('android=new UiSelector().className("android.widget.TextView")');
    }
    public get scrollableContainer() {
        return $('android=new UiSelector().scrollable(true)');
    }
}