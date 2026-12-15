import {test} from '@playwright/test'


test('learn to handle frames',async ({page}) => {
    

await page.goto('https://www.leafground.com/frame.xhtml')

//not able to click directly, as button is present inside the frame
//await page.locator('(//button[text()="Click Me"])[1]').click()

//page.frames()-> returns the array of frames present in the page
let Allframes=page.frames()
//console.log(Allframes)

//length property is used to find the no. of frames  present
let frameCount=Allframes.length
console.log(frameCount)  //5

//index-> starts from 0
//length-> index+1

//print the title or url of all the frames
for (let index = 0; index <frameCount ; index++) {

    //title of all the frames
    const frameTitle = await Allframes[index].title()
    console.log(`the frame title is ${frameTitle}`);
    
    //url of all the frames
    const frameUrl =  Allframes[index].url()
    console.log(`the frame url is ${frameUrl}`);
}


/* 
//main page frame title
the frame title is Frame

//url of all the frame
the frame url is https://www.leafground.com/frame.xhtml

the frame url is https://www.leafground.com/default.xhtml

the frame url is https://www.leafground.com/nested.xhtml

the frame url is https://www.leafground.com/page.xhtml

the frame url is https://www.leafground.com/framebutton.xhtml 

*/

//hadling frame using index.


//single frame

//direct approach
//await Allframes[1].locator('#Click').click()

//using frame reference
let frame1=Allframes[1]
await frame1.locator('#Click').click()

//nested frame
let nestedFrame=Allframes[4]
await nestedFrame.locator('#Click').click()

})