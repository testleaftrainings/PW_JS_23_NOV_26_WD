import {test} from '@playwright/test'


test('learn to handle frames',async ({page}) => {
    

await page.goto('https://www.leafground.com/frame.xhtml')


//single frame 

//direct approach
//await page.frameLocator('//iframe[@src="default.xhtml"]').locator('#Click').click()

//using frame reference
let frameref=page.frameLocator('//iframe[@src="default.xhtml"]')

//print the text before click

let beforeclick=await frameref.locator('#Click').innerText()
console.log(beforeclick)//Click Me

//click on the button
await frameref.locator('#Click').click()

//print the text after click
let Afterclick=await frameref.locator('#Click').innerText()
console.log(Afterclick)//Hurray! You Clicked Me.


//nested frame

// outerframe(f3).innerframe(f4).locator(button).click()
await page.frameLocator('[src="page.xhtml"]').frameLocator('#frame2').locator('#Click').click()

})