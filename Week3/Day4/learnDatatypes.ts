/* datatypes in TypeScript

1.number
2.string
3.boolean
4.null
5.undefined
6.bigint
7.symbol

specific to typeScript

8.any
9.unknown
10.never
11.tuple
*/


//any -> it accepts any kind of datatype, similar to JS i.e dynamic typing

// let userDetails:any="gauthami.vn@testleaf.com"
// userDetails=7689
// userDetails=true


// console.log(userDetails);true


//unknown -> similar to any, but safer as it enforces type checking before using the value

// let user1:unknown="gauthami"

// user1=true
// user1="hello"
// user1=1234

// if(typeof user1==="number"){

// console.log(user1+10);  //1244

// }


//functions in typescript- reusable block of code
//named function without parameters
// function login(){
// console.log("welcome");//welcome
// }
// login()


//function with parameters
// function login(name:string){
// console.log("welcome",name);//welcome ramya
// }
// login("ramya")


//function with return as string
// function login(name:string):string{
// return "welcome"+" "+ name
// }
// console.log(login("ramya")); //welcome ramya


//when function uses void as the return type, it will return anything

// function login(name:string):void{
//     console.log("welcome",name) //But still can print the message
// //return "welcome"+" "+ name    //because of void, function will not return anything
// }
// //console.log(login("ramya"));
// login("kavitha")


//never-A type that represents a value that never occurs. 
// It is used for functions that always throw exceptions or run infinite loops.

// function error():never{
//     //throw new Error('some thing went wrong')
//     console.log("welcome")

// }
// error()



//tuple-defines an array with a fixed number of elements, where each element has a specific data type and position.

//implicit
let arr2=[12,"hello",true]

//explicit

let arr3:[number,string,boolean,number]=[12,"welcome",false,12]
console.log(arr3)//[ 12, 'welcome', false, 12 ]


