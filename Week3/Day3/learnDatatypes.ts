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

let user1:unknown="gauthami"

user1=true
user1="hello"
user1=1234

if(typeof user1==="number"){

console.log(user1+10);  //1244

}

