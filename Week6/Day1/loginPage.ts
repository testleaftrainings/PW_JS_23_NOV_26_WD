import { Page } from "@playwright/test";

export class LoginPageLeafTaps {

    leafpage:Page // this is a global property // lfapge is holding the reference of page fixture

    constructor(pg:Page){ // pg is a local variable => page fixture
        this.leafpage = pg //leafpage is a global variable
    }

    /* *************LoadURL*********************** */

    async loadurl(url: string) { // method used to perform an action inside a class

        console.log("Loading the url " + url);

        await this.leafpage.goto(url)

    }
    /* *************FillCredentials*********************** */

    async fillCredentials(usr: string, pwd: string) {

        console.log("Fill username and password", usr + " " + pwd);

        await this.leafpage.locator('//input[@name="USERNAME"]').fill(usr)
        await this.leafpage.locator('(//input[@class="inputLogin"])[2]').fill(pwd)

    }
    /* ************CLick Login************************ */
    async clickLogin() {

        console.log("Click the login button");
        await this.leafpage.locator('//input[contains(@class,"decor")]').click()

    }
}

// const objlop2 = new LoginPageLeafTaps()// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

// objlop2.loadurl("https://leaftaps.com/opentaps/control/main")
// objlop2.fillCredentials("demosalesmanager","crmsfa")
// objlop2.clickLogin()