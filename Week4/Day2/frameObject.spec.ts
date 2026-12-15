import {test} from '@playwright/test'

test('learn to handle frames',async ({page}) => {
    
await page.goto('https://www.leafground.com/frame.xhtml')


//single frame

await page.frame({url:"https://www.leafground.com/default.xhtml"})?.locator('#Click').click()


//nested frame
await page.frame({name:'frame2'})?.locator('#Click').click()


})