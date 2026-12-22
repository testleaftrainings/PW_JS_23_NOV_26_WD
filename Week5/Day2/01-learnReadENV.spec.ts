/// <reference types="node" />


import dotenv from "dotenv"

let filename = process.env.environFileName ||"qa"   //Command to be given from terminal as an input to the script==>  $env:environFileName

dotenv.config({path:`data/${filename}.env`}) 

// Here using dotenv we are using the method config to set the envirnment of the script where it should get executed

console.log(process.env.BaseUrl)
console.log(process.env.LFUsername)
console.log(process.env.LFPassword)

/* Output : qa env
http://leaftaps.com/opentaps/control/main
democsr
crmsfa */

import {test} from "@playwright/test"

 
test(`learn to read ENV file `, async ({page}) => {
    
await page.goto(process.env.BaseUrl as string) // type assertion in 

//attribute based xpath
await page.locator('//input[@name="USERNAME"]').fill(process.env.LFUsername as string ) //democsr2

//text based x-path
//await page.locator('//label[text()="Password"]').fill('crmsfa')

//collection or index based xpath
await page.locator('(//input[@class="inputLogin"])[2]').fill(process.env.LFPassword as string) //crmsfa

//partial attribute based xpath
await page.locator('//input[contains(@class,"decor")]').click()

//partial text based xpath
await page.locator('//a[contains(text(),"CRM")]').click()

//click on leads
await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()
})
    



// //console.log(process.env.USERNAME) 
// //"process" is an object that comes from node modules to expose all the environment variables from an environment which is my local system