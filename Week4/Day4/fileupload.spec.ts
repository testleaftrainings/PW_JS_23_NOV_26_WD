import {test,expect} from "@playwright/test"

import path from 'path'

test('File upload with input<type="file">',async ({page}) => {

await page.goto('https://www.leafground.com/file.xhtml')

//upload file using setInputFiles()

//used relative path to upload the file
//await page.locator('(//input[@type="file"])[1]').setInputFiles('Utils/TestLeaf Logo.png')

//Absolute path to upload the file
await page.locator('(//input[@type="file"])[1]').setInputFiles(path.join(__dirname,'../../../Utils/TestLeaf Logo.png'))

//__dirname : current file directory path
//console.log(__dirname)
//C:\Users\admin\OneDrive - TestLeaf Software Solutions Private Limited\Documents\Playwright\PW_23rd_Nov_WD_2026\tests\Week4\Day4


//verify the file name

let uploadedFile=await page.locator('.ui-fileupload-filename').innerText()
console.log(uploadedFile)

//retry assertion

//exact match
await expect(page.locator('.ui-fileupload-filename')).toHaveText('TestLeaf Logo.png 12.5 KB')

//partial match
await expect (page.locator('.ui-fileupload-filename')).toContainText('TestLeaf')

await page.waitForTimeout(2000)

//non-retry
expect(uploadedFile).toBe('TestLeaf Logo.png 12.5 KB')
    
})