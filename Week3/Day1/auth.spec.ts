import {test, expect} from "@playwright/test"

test("learn PW locators",async ({page}) => {

await page.goto('https://login.salesforce.com/')

//getByAltText
await expect(page.getByAltText('Salesforce Homepage')).toBeVisible()

//getByRole
await page.getByRole('textbox',{name:'Email'}).fill('gauthami.vn@testleaf.com')

//await page.getByRole('button',{name:"Continue"}).click()
//getByText()
await page.getByText('Continue',{exact:true}).click()

//getByLabel
await page.getByLabel("Password for gauthami.vn@testleaf.com").fill('Welcome@123')

await page.getByRole('button',{name:"Log In"}).click()


await page.waitForTimeout(30000)

await page.context().storageState({path:'Utils/sflogin.json'})


})