/*
browser -The actual browser instance, such as Chromium, Firefox, or WebKit
context - An isolated browser session, similar to an incognito session. Cookies, local 
storage, and session data are isolated from other contexts.
page - A browser tab inside the context

Execution command:npx playwright test filename.spec.ts

*/

import {chromium, test} from "@playwright/test"

test('Launch browser',async () => {

 let browser=await chromium.launch({headless:false,channel:"msedge"})

 let context=await browser.newContext()

 let page=await context.newPage()

 await page.goto('https://www.amazon.in/')

 await page.waitForTimeout(3000)
  
})