
import {test} from "@playwright/test"

test('learn to handle alerts',async ({page}) => {


await page.goto('https://www.leafground.com/alert.xhtml')

//register event listener to handle the alert
//listener-page.on()
//event-'dialog'
//alert inside the async function used defined

page.on('dialog',async(alert)=>{

let alertType=alert.type()
console.log(alertType)

let alertMessage=alert.message()
console.log(alertMessage)

//accepts all alerts
//await alert.accept()

//dismiss all alerts
//await alert.dismiss()

//if-else to handle individual alerts using altert Type
if(alertType==="alert"){

await alert.accept()

} else if(alertType==='prompt'){
    await alert.dismiss()

}else{
    await alert.accept()
}

})

//by default playwright will auto cancel all the alerts
//simple alert(ok)
await page.locator('(//span[text()="Show"])[1]').click()

//confirmation alert(ok, cancel)
await page.locator('(//span[text()="Show"])[2]').click()

//prompt alert(ok, cancel and input field)
await page.locator('(//span[text()="Show"])[5]').click()

await page.waitForTimeout(3000)
    
})


test.only('learn to handle alerts using page.once',async ({page}) => {


await page.goto('https://www.leafground.com/alert.xhtml')

page.once('dialog',async(alert)=>{

let alertType=alert.type()
console.log(alertType)

let alertMessage=alert.message()
console.log(alertMessage)

//if-else to handle individual alerts using altert Type
if(alertType==="alert"){

await alert.accept()

} else if(alertType==='prompt'){
    await alert.accept("Playwright Alerts")

}else{
    await alert.accept()
}

})

//by default playwright will auto cancel all the alerts
//simple alert(ok)
await page.locator('(//span[text()="Show"])[1]').click()

//confirmation alert(ok, cancel)
await page.locator('(//span[text()="Show"])[2]').click()

//prompt alert(ok, cancel and input field)
await page.locator('(//span[text()="Show"])[5]').click()

await page.waitForTimeout(3000)
    
})