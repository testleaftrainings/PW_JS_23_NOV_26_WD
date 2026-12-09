import {test,expect} from "@playwright/test"

test('Learn Assertions', async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

let pageUrl=page.url()
console.log(pageUrl);//https://leaftaps.com/opentaps/control/main

let pageTitle=await page.title()
console.log(pageTitle);//Leaftaps - TestLeaf Automation Platform

//Auto - retry assertion or locator assertion

//verifying title of the page
await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform')

//verifying the URL of the page
await expect(page).toHaveURL('https://leaftaps.com/opentaps/control/main')

//Non-retry assertion or Generic assertion

//expect(pageUrl).toBe('https://leaftaps.com/opentaps/control/main')
expect(pageUrl).toContain('https://leaftaps.com/opentaps/control/main')
expect(pageTitle).toContain('Leaftaps - TestLeaf Automation Platform')


//locator assertion

//direct assertion                                  //assertion timeout
await expect(page.locator('#username')).toBeVisible({timeout:3000})

await expect(page.locator('#username')).toBeEditable()

//using variable for locator ref
let uName=page.locator('#username')


//await expect(uName).toBeEnabled()

//negative testing
//by default hard assertion- stops the execution at the same line when assertion fails
//await expect(uName).toBeDisabled() //failed because actual reult is not equal to expected result

//soft assertion - even if assertion fails,it executes complete test case but still result is failed
await expect.soft(uName).toBeDisabled()


//action timeout
await page.locator('#username').fill('demosalesmanager',{timeout:4000})
console.log("Assertion completed successfully");

    
})