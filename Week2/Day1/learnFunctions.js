//functions-> reusable block of code

/* 

1. Named function/ function declaration
2. Function Expression or anonymous function
3. Arrow functions
4. Callback function

*/


//1. Named function.

/* function name(params) {
    
} 

name()*/

// greet("Aftab")
// function greet(a){  //parameters-temp placeholder

//     //console.log("Welcome Team");
//     console.log(`Welcome ${a} `); 
    
// }

//greet("Team")//argument


// ex:
// function add(x,y){

//     // let a=3
//     // let b=4
//     let c=x+y
//     console.log(c)
//     //return c
    
// }
// //add()
// console.log(add(1,2))
// console.log(add(1,10))



//2. Function expression or Anonymous function

/* funExp() //ReferenceError: Cannot access 'funExp' before initialization
let funExp=function (){

console.log("this is an function expression");

}
//funExp() */


//3. Arrow function => shorter syntax for actual function

// let add1=(x,y)=>x+y   //1 line syntax without {} 
// console.log(add1(45,65));  


// let add=(a,b)=>{
//     return a+b           //with {}, we should use return to print the result
// }
// console.log(add(14,20))



//4. callback function  => when 1 function is passed as an argument to another function, it is 
// called as callback function



function login(cb1,cb2){ //parameters
console.log("login functionality");
cb1()
cb2()

}

function username(){
console.log("enter the username");

}

function password(){
console.log("enter the password");

}

// login(username,password) //arguments


