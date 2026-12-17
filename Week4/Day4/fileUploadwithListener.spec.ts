import {test} from "@playwright/test"

test('upload the file using Event Listeners',async ({page}) => {

await page.goto('https://the-internet.herokuapp.com/upload')

//register the Event Listener and create promise

let filechooserPromise=page.waitForEvent('filechooser')

//click action to trigger the event of upload

await page.locator('.dz-success-mark.dz-clickable').click()

//resolve the filechooserPromise and capture the upload reference in var fupload

let fupload=await filechooserPromise

//use fupload ref to upload the file using setFiles()

await fupload.setFiles('Utils/TestLeaf Logo.png')
   
})