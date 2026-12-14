//type intersection(&)-combines multiple types into a single type that must satisfy all the specified types.

//Intersection using inbuilt types
let ln: string & number

// ln = "12abcd"; // Error
// ln = 12;       // Error
// ln = "Hello";  // Error
// ln = true;     // Error


/* Note: Not all intersections of inbuilt types are possible. The result depends on the types being intersected.
string & number means the value must satisfy both types.
No ordinary value can satisfy both.
Therefore, string & number results in never. */


//using type intersection-combines two or more user-defined types into a single type using the & 
// operator, requiring all properties from the combined types.

type userCredentials={

    username:string
    password:string
}

type browserConfig={

    browserName:string
    browserVersion:number
    headless:boolean
}

//user defined intersection type
type testConfig= userCredentials & browserConfig

const projectConfig1:testConfig={

    username:"democsr",
    password:"crmsfa",
    browserName:"edge",
    browserVersion:120,
    headless:true

}

console.log(projectConfig1)
console.log(projectConfig1.browserVersion);

