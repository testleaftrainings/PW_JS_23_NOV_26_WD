//Type Assertion in TypeScript is a way to tell the compiler to treat a value as a specific type when 
//the developer knows the type better than the compiler

//ex: api response, it can have status code-> 201 and status text->"created", when we are not sure
//about the type of data we are receiving we can use type assertion

let apiResponse:any="success"
apiResponse=201

//type assertion -> treats the incoming data or varaible holding data as string
//type assertion can be achieved in 3 ways

//1. using angular brackets<>
let response=<string>apiResponse //no type conversion, it just considers the input as a string.
console.log(typeof response)//number

//2. using keyword "as string"

let response1=apiResponse as string
console.log(typeof response1);//number

//3. using symbol "!"

let response2=apiResponse!
console.log(typeof response2);//number


