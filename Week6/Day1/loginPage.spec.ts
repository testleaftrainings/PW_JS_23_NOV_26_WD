
import { test } from "@playwright/test";
import { LoginPageLeafTaps } from "./loginPage";


test("Login page functionality", async ({ page }) => {

    const objlop2 = new LoginPageLeafTaps(page)// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

    await objlop2.loadurl("https://leaftaps.com/opentaps/control/main")
    await objlop2.fillCredentials("demosalesmanager", "crmsfa")
    await objlop2.clickLogin()


})