//optional parameter -An optional parameter is a function parameter that may or may not receive 
// a value during a function call, represented using ? in TypeScript


function login(username:string,password?:string,isLoggedIn?:boolean){

if(password){  

   if(isLoggedIn) {

    console.log("already logged in");
    
   }else{

    console.log("logging in");
    
   }

}else{
    console.log("password is missing");
    
}

}

login("testleaf.com")//password is missing
login("testleaf.com","welcome@123")//logging in
login("testleaf.com","welcome@123",true)//already logged in