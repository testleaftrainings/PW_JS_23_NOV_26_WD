import {test} from "@playwright/test"

test('learn custom dropdowns',async ({page}) => {

await page.goto('https://www.leafground.com/select.xhtml')

//select the dropdown using click() method
await page.locator('//label[text()="Select Country"]').click()

//select the desired option from the dropdown using click() method
await page.locator('[data-label="India"]').click() 


})