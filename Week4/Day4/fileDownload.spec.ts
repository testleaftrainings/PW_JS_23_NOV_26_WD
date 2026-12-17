import {test,expect} from "@playwright/test"

import fs from 'fs'

test('Learn to download file using event listener',async ({page}) => {

await page.goto('https://www.leafground.com/file.xhtml')

//register the listener and create the promise

let downloadPromise=page.waitForEvent('download')

//click action to trigger the download

await page.locator('//span[text()="Download"]').click()

//resolve the promise and capture the download ref

let fdownload=await downloadPromise

//download and saveAs with user-defined filename

await fdownload.saveAs('Utils/test.jpg')

//download with browser suggestedFilename()
await fdownload.saveAs(`Utils/${fdownload.suggestedFilename()}`)

//verify the download

expect(fdownload).toBeTruthy()

//verify the downloaded filename
//non-retry assertion

expect(fdownload.suggestedFilename()).toContain('TestLeaf')

//verify the file is existing in the path

const customPath='Utils/TestLeaf Logo.png'
expect(fs.existsSync(customPath)).toBeTruthy()


})