/* A type alias in TypeScript is a way to create a new name for an existing type 

1.type union(|)
2.type intersection(&)*/

//type union (|), used to restrict your choice.

//using 'let' keyword for union to restrict the choice between string and  number (inbuilt types)
let loginCredentials:string|number
loginCredentials="testleaf"
loginCredentials=1234

console.log(loginCredentials);


//using 'type' keyword for type union to create custom datatype ex:supportedBrowser to restrict the choice between chrome, edge and firefox

type supportedBrowser="chrome"|"edge"|"firefox"

function invokeBrowser(browser:supportedBrowser){

if(browser==="chrome"){

    console.log('launch chrome browser');
    
} else if(browser==="edge"){

    console.log('launch edge browser');

} else if(browser==="firefox"){

    console.log('launch firefox browser');

} else{

    console.log('invalid browser');

}


}
invokeBrowser("chrome")