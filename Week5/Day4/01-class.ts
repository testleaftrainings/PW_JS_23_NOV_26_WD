/* Testing an application basics steps followed :

1. Launching the browser.
2. Loading the login url.
3.Fill the credentials.
4. Click Login button.*/

//Now we are to organsie the function block inside the class in the form of methds

/* *********************************Normal Method calling****************************************************** */

class LoginPage1{

url:string ="leaftaps.com" // url is the property / variable that stores data that can be passed on to the methods
usr:string = "demosalesmanager"
pwd:string  = "crmsfa"

/* *************LoadURL*********************** */

loadurl(){ // method used to perform an action inside a class

console.log("Loading the url "+this.url);

}
/* *************FillCredentials*********************** */

fillCredentials(){

console.log("Fill username and password",this.usr+" "+this.pwd);

}
/* ************CLick Login************************ */
clickLogin(){

console.log("Click the login button");

}
}

const objlop1 = new LoginPage1()// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

objlop1.loadurl()
objlop1.fillCredentials()
objlop1.clickLogin()

/* Output for normal  */

/* **************************************Parameterized method calling************************************************* */


// class LoginPage2{

    
// /* *************LoadURL*********************** */

// loadurl(url:string){ // method used to perform an action inside a class

// console.log("Loading the url "+url);

// }
// /* *************FillCredentials*********************** */

// fillCredentials(usr:string,pwd:string){

// console.log("Fill username and password",usr+" "+pwd);

// }
// /* ************CLick Login************************ */
// clickLogin(){

// console.log("Click the login button");

// }
// }

// const objlop2 = new LoginPage2()// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

// objlop2.loadurl("leaftaps.com")
// objlop2.fillCredentials("demosalesmanager","crmsfa")
// objlop2.clickLogin()


/* Output:
Loading the url leaftaps.com
Fill username and password demosalesmanager crmsfa */






/* *************************************************************************************** */




/* Using function */
//Loading url action :


// function loadurl(){
// let url =" "
// console.log("Loading the url "+url);

// }

// loadurl("leaftaps.com")


// //Fill Crdentials action :

// function fillCredentials(usr:string,pwd:string){

// console.log("Fill username and password",usr+" "+pwd);

// }

// fillCredentials("demosalesmanager","crmsfa")


// //Click Login action :

// function clickLogin(){

// console.log("Click the login button");

// }

// clickLogin()


//Object Literal

const loginPage = {

url : "leaftaps.com",
usr : "democsr",
pwd : "crmsfa"

};

loginPage.url