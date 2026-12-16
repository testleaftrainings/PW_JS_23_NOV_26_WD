import {test} from "@playwright/test"

test('learn sequential way of handling windows',async ({page,context}) => {

await page.goto('https://www.amazon.in/')

//locator for Amazon search box
let searchBox=page.getByRole('searchbox',{name:"Search Amazon.in"})

//click the textbox

await searchBox.click()

//fill with search data

await searchBox.fill('iphone')

//click enter using keyboard action

await searchBox.press('Enter')

//for window handling

//register the event listener and create the promise

let childWindowpromise=context.waitForEvent('page')

//click action- triggers the new page

await page.getByText('iPhone 18 Pro (256 GB) - Black',{exact:true}).click()

//resolve the promise and storing the new page/child page reference in another variable

let childPage=await childWindowpromise

//print the title of child page

let childPageTitle=await childPage.title()
console.log(childPageTitle);

//print the Url of child page

let childPageUrl=childPage.url()
console.log(childPageUrl);

//print the mobile price in the child window
let iphonePrice=await childPage.getByText('1,59,900',{exact:true}).innerText()
console.log(iphonePrice);

//print the title of main page

let pageTitle=await page.title()
console.log(pageTitle);

//print the Url of main page

let pageUrl=page.url()
console.log(pageUrl);

//bringToFront()

await page.bringToFront()

//click on today deal on the main page

await page.getByRole('link',{name:"Today's Deals"}).first().click()

    
})