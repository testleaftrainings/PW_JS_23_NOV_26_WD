/* Data Parameterization:

1. JSON : Java Script Object Notation

//JSON Structure:
{
"Username":"demosalesmanager",
"Password":"crmsfa"
}

2. CSV
3. ENV


*/


import credentials from "../../../data/loginLF.json"

//credentials is a userdefined variable that is used to hold data from the .json file

console.log(credentials)

/* Output:
[
  { username: 'demosalesmanager', password: 'crmsfa' },
  { username: 'demosalesmanager', password: 'crmsfa' }
] */

console.log(credentials[1])

/* Output :
{ username: 'democsr2', password: 'crmsfa' }
  */

console.log(credentials[1].username)

/* Output :
democsr2
  */



//[object1,object2] =>index =>[0,1]
/* object1 => {

"username":"demosalesmanager",
"password":"crmsfa"

}

object2 => {
    
"username":"demosalesmanager",
"password":"crmsfa"

}*/

import {test} from "@playwright/test"

//Script level of  executing a script in serial by using test annotation test.describe.serial
test.describe.serial("Serial way of execution",async () => {
    
for (let index = 0; index < credentials.length; index++) {
    
test(`learn to read JSON file ${index}`, async ({page}) => {
    
await page.goto('https://leaftaps.com/opentaps/control/main')

//attribute based xpath
await page.locator('//input[@name="USERNAME"]').fill(credentials[index].username) //democsr2

//text based x-path
//await page.locator('//label[text()="Password"]').fill('crmsfa')

//collection or index based xpath
await page.locator('(//input[@class="inputLogin"])[2]').fill(credentials[index].password) //crmsfa

//partial attribute based xpath
await page.locator('//input[contains(@class,"decor")]').click()

//partial text based xpath
await page.locator('//a[contains(text(),"CRM")]').click()

//click on leads
await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()
})
    
}

})



/* Iteration 1:

test('learn to read JSON file 0', async ({page}) => {
    
await page.goto('https://leaftaps.com/opentaps/control/main')

//attribute based xpath
await page.locator('//input[@name="USERNAME"]').fill(credentials[0].username) //democsr2

//text based x-path
//await page.locator('//label[text()="Password"]').fill('crmsfa')

//collection or index based xpath
await page.locator('(//input[@class="inputLogin"])[2]').fill(credentials[0].password) //crmsfa

//partial attribute based xpath
await page.locator('//input[contains(@class,"decor")]').click()

//partial text based xpath
await page.locator('//a[contains(text(),"CRM")]').click()

//click on leads
await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()
})

Iteration 2:

test('learn to read JSON file 1', async ({page}) => {
    
await page.goto('https://leaftaps.com/opentaps/control/main')

//attribute based xpath
await page.locator('//input[@name="USERNAME"]').fill(credentials[1].username) //democsr2

//text based x-path
//await page.locator('//label[text()="Password"]').fill('crmsfa')

//collection or index based xpath
await page.locator('(//input[@class="inputLogin"])[2]').fill(credentials[1].password) //crmsfa

//partial attribute based xpath
await page.locator('//input[contains(@class,"decor")]').click()

//partial text based xpath
await page.locator('//a[contains(text(),"CRM")]').click()

//click on leads
await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()
})
 */
