import {test} from "@playwright/test"

test('learn concurrent way of handling windows',async ({page,context}) => {

await page.goto('https://www.leafground.com/window.xhtml')

//register the event listener to resolve an array of promise

let [newPage]=await Promise.all([context.waitForEvent('page'),page.getByText('Open Multiple').click()])

//Array destructuring newpage=[page,void]
// console.log(newPage[0])//child pages
// console.log(newPage[1])//void returns undefined

//get the reference of all the pages using context
//context()=gets the browser contex of the page
//pages()=returns all open pages in the context

let allPages=newPage.context().pages()

//find no. of pages 
let pageCount=allPages.length
console.log(pageCount)//3  -> index 0-> main page,index 1-childpage 1,index 2- childpage 2

//use for loop to find the title or url of the page

for (let index = 0; index <pageCount ; index++) {

    await page.waitForLoadState('domcontentloaded')

 // printing the title of the pages
    const pageTitle = await allPages[index].title()
    console.log(pageTitle);
       
}

let chPage1:any
let chPage2:any

/* 3
Window
Web Table
Dashboard */


//childpage 1-web table
chPage1=allPages[1]

await chPage1.getByPlaceholder('Search',{exact:true}).fill('Germany')

//childpage 2-Dashboard
chPage2=allPages[2]

await chPage2.getByPlaceholder('E-mail Address').fill('gauthami@testleaf.com')

await chPage2.getByPlaceholder('Write your message...').fill('Playwright Window handling')

    
})