//Arrays-collection of data, dynamic in size and it can be heterogenous(any datatype) array.

/* 
let ename="Kavin"
let eId=345
let eAge=45 
*/

/* let eArray=["Kavin",345,45,true,undefined]  //heterogenous array

   //index     0,       1,  2,  3 ,   4
   //length    1,       2,  3,  4 ,   5 
   //length=[index+1]

//length specifies the number of elements present in the array
let arrlen=eArray.length
console.log(arrlen);//5  (print length from the stored variable)
console.log(eArray.length);//5 (direct printing)


//print the array
console.log(eArray);//["Kavin",345,45,true,undefined]

//print the age alone, retrieve it using index
console.log(eArray[2]);//45

//change the array element age from 45 to 25
//= Assignment operator
//=== or == comparision operator
eArray[2]=25
console.log(eArray)//[ 'Kavin', 345, 25, true, undefined ]

//pop()-> delete one element at the end of array.
console.log(eArray.pop())//undefined
console.log(eArray);//[ 'Kavin', 345, 25, true ]//4

//push() -> add 1 or more elements at the end of array
console.log(eArray.push("hello",null));//6
console.log(eArray);//[ 'Kavin', 345, 25, true, 'hello', null ]

//shift() -> removes one element at the start of the array
console.log(eArray.shift());//Kavin
console.log(eArray);//[ 345, 25, true, 'hello', null ] //len=5

//unshift() -> adds one or more elements to the start of the array
console.log(eArray.unshift(12, 45,"good"));//new len=8
console.log(eArray);//[ 12,45,'good',345, 25, true, 'hello', null ]
                    //  0 , 1,  2,    3,   4,  5 ,   6,      7

//splice() -> deletes and adds element at the mid of the array.
//1st index= start index
//2nd index= delete count

console.log(eArray.splice(1,2,"welcome")); //[ 45, 'good' ]
console.log(eArray);//[ 12, 'welcome', 345, 25, true, 'hello', null ]

console.log(eArray.splice(1,0,"Hello","all","is"))//[]
console.log(eArray);//[12,'Hello','all','is','welcome', 345, 25,true,'hello',null]


//slice() -> extracts portion of the array.
console.log(eArray.slice(2,4));//[ 'all', 'is' ]
console.log(eArray.slice(8));//[ 'hello', null ]
console.log(eArray)//[12,'Hello','all','is','welcome', 345, 25,true,'hello',null]

//reverse() -> reverse the array elements
console.log(eArray.reverse());[ null,'hello',true,25, 345,'welcome','is','all', 'Hello', 12]

//sort() -> Based on ascii value it will sort.(0-9, A-Z, a-z)
console.log(eArray.sort());//[12,25,345,'Hello','all','hello','is', null,true,'welcome'] */

//Number sorting- sort in ascending or descending order using arrow functions.
let numArray=[23,6,98,14,54]

//Ascending order
console.log(numArray.sort((a,b)=>a-b));
//[6,14,23,54,98]

//descending order
console.log(numArray.sort((a,b)=>(b-a)))//[ 98, 54, 23, 14, 6 ]

/*  

How it works:

- Positive result: Swap/reorder elements.
- Negative result: Retain the order of elements.
- Zero: Both elements are equal.

Example (Ascending):
- 23 - 6 = 17 → Positive → 6 comes before 23.
- 23 - 98 = -75 → Negative → 23 comes before 98.

Note:
1. a - b → Ascending order.
2. b - a → Descending order.
3. sort() modifies the original array.

*/



















