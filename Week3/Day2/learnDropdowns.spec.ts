import {test} from "@playwright/test"

test('learn select dropdown',async ({page}) => {

await page.goto('https://www.leafground.com/select.xhtml')

//locator and selection as 2 different methods
await page.locator('.ui-selectonemenu').first().selectOption({label:"Playwright"})

await page.waitForTimeout(2000)

await page.locator('.ui-selectonemenu').first().selectOption({index:3})

//using selectOption directly
//await page.selectOption('.ui-selectonemenu',{index:3})

//all locators reference is stored in variable allDDRef
let allDDRef=page.locator('.ui-selectonemenu>option')

//use count() to find the number of elements present in the dropdown
let ddcount=await allDDRef.count()
console.log(ddcount)//5

//use for loop to iterate and print all the dropdown values
for(let index=0;index<ddcount;index++){
   
   //innetText() Gets the visible text inside that selected element
   let ddElements= await allDDRef.nth(index).innerText() 
   console.log(ddElements);
   
}
/* 5
Select Tool
Selenium
Playwright
Puppeteer
Cypress */
 
})