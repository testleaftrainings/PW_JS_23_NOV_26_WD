
/* Constructor:
It is a special method in typescript that gets executed/ invoked at the time of object creation and it sets up the initial state of the object  */


/* *********************************Constructor -- SPECIAL METHOD****************************************************** */

class LoginPage3 {

    url :string  // properties // declared globally 
    usr : string
    pwd : string


    constructor(arg:string,urlval:string,usrval:string,pwdval:string) { // parametrized constructor
        console.log("I am a constructor "+arg);
        // this.url = "leaftaps.com" // url is the property / variable that stores data that can be passed on to the methods
        // this.usr = "demosalesmanager"
        // this.pwd = "crmsfa"

        this.url = urlval // url is the property / variable that stores data that can be passed on to the methods
        this.usr = usrval
        this.pwd = pwdval
    }



    /* *************LoadURL*********************** */

    loadurl() { // method used to perform an action inside a class

        console.log("Loading the url " + this.url);

    }
    /* *************FillCredentials*********************** */

    fillCredentials() {

        console.log("Fill username and password", this.usr + " " + this.pwd);

    }
    /* ************CLick Login************************ */
    clickLogin() {

        console.log("Click the login button");

    }

}

const objlop3 = new LoginPage3("Special Method","leaftaps.com","demosalesmanager","crmsfa")// This is the way to create an object for the class , now using the created object we can invoke the methods present inside the class using fot notation

objlop3.loadurl()
objlop3.fillCredentials()
objlop3.clickLogin()