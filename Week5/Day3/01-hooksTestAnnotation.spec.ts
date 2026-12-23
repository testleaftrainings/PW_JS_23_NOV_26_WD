import { parse } from "csv-parse/sync";
import { readFileSync } from "fs";
import { test } from "@playwright/test"

let jsonData: any[] // explicit inference

test.describe.serial("Testsing LeafTaps moduels",async () => {
    
test.beforeAll(async () => {

    console.log("BeforeAll annotation/block invoked before any test is invoked in the file once ");
    jsonData = parse(readFileSync("data/loginLF.csv"), { columns: true })
    console.log(jsonData)

})

test.beforeEach("Login FUnctionality", async ({ page }) => {

    //Login to leaftaps
    console.log("Before Each test execution invoked before each of the actual test execution inside the spec file");
    await page.goto('https://leaftaps.com/opentaps/control/main')

    //attribute based xpath
    await page.locator('//input[@name="USERNAME"]').fill(jsonData[0].username) //democsr2

    //text based x-path
    //await page.locator('//label[text()="Password"]').fill('crmsfa')

    //collection or index based xpath
    await page.locator('(//input[@class="inputLogin"])[2]').fill(jsonData[0].password) //crmsfa

    //partial attribute based xpath
    await page.locator('//input[contains(@class,"decor")]').click()

    //partial text based xpath
    await page.locator('//a[contains(text(),"CRM")]').click()

})


test(`Create Lead `, async ({ page }) => {

    console.log("Executing Create LEad TEst Flow");

    //click on leads
    await page.locator('//a[text()="Create Lead"]').click()
    await page.waitForTimeout(3000) // wait for demo purpose
})

test(`Create Account `, async ({ page }) => {

    console.log("Executing Create Account TEst Flow");
    //click on leads
    await page.locator('//a[text()="Create Account"]').click()
    await page.waitForTimeout(3000) // wait for demo purpose
})

test.afterEach("Collects report from Each test", async ({ }, testInfo) => {

    console.log("Invoked after execution of each test in the spec file");

    console.log(testInfo.title)

    console.log(testInfo.status)

})

test.afterAll("Test cleanup process and close sessions after sharing consolidated report to JIRA", async () => {

    console.log("The reports and sreesnhot is sent to JIRA test management tool");
    
})
})