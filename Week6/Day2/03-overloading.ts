

/* Notes : In other pgm language :

class JavaPgm{

click(locator:string){
await page.locator(locator).click() // here locator : #click using css selectors
console.log("Normal CLick")
}

click(locator:string, forceClick:boolean){
console.log("Force Click")
}

const clickObj = new JavaPgm()
clickObj.click("#click"); // This will point towards the first method with one parameter and
clickObj.click("#click",true) //This points towards the second method with one parameter 

}*/


// class ClickActions {

//     click(locator: string): void
//     click(locator: string, forceClick: boolean): void

//     click(locator: string, forceClick?: boolean) { // oprional parameter is used to accomodate both the method calls from the object

//         if (forceClick) {

//             console.log(`ForceCLick ${locator}, ${forceClick} `);

//             // await page.locator(locator).click({force:forceClick}) // forceClick

//         } else {

//             //await page.locator(locator).click() // normal click
//             console.log(`NormalClick ${locator} `);
//         }
//     }
// }

// const clickObj = new ClickActions()
// //clickObj.click("#click"); // This will point towards the first method with one parameter and
// clickObj.click("#click", true) //This points towards the second method with one parameter 


class ClickActions {

    click(locator: string): string;
    click(locator: string, forceClick: boolean): boolean;

    click(locator: string, forceClick?: boolean): string | boolean {

        if (forceClick) {

            console.log(`Force Click on ${locator}`);
            return true;

        } else {

            console.log(`Normal Click on ${locator}`);
            return "Click Successful";
        }
    }
}

const clickObj = new ClickActions();

let result1 = clickObj.click("#login");
console.log(result1);  // string

let result2 = clickObj.click("#submit", true);
console.log(result2);  // boolean