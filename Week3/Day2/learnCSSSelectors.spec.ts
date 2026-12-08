import {test} from "@playwright/test"

test('learn CSS selectors',async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

//using tagname
//await page.locator('input').first().fill('democsr2')
//await page.locator('input').nth(0).fill('democsr2')

//using ID(#)
await page.locator('#username').fill('democsr')

//using class(.)
await page.locator('.inputLogin').nth(1).fill('crmsfa')
//await page.locator('input').nth(1).fill('crmsfa')

//await page.locator('input').last().click()

//using attribute value
//await page.locator('[class="decorativeSubmit"]').click()
await page.locator('input[class="decorativeSubmit"]').click()
    
//using text
await page.locator('text=CRM/SFA').click()

})