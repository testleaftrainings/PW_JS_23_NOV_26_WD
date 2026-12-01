
/* A Promise is a JavaScript object used to handle asynchronous operations.

A Promise has 3 states:
Pending	 => Operation is still in progress
Resolved / Fulfilled => Operation completed successfully
Rejected => Operation failed
*/


//promise with .then and.catch

// let marks=25
// let studentRecord=new Promise((resolve, reject)=>{

// if(marks>30){
//     resolve("passed")
// }else{
//     reject("falied")
// }

// })

//console.log(studentRecord);//Promise { <pending> }

// studentRecord
// .then((result)=>console.log(result)) //positive result
// .catch((error)=>console.log(error)) //negative result


//promise with async and  await
let marks=20
function record(){

return new Promise((resolve, reject)=>{

if(marks>30){
    resolve("passed")
}else{
    reject("falied")
}

})
}


async function showResult(){

    try{

      let result =await record()
      console.log(result);
      
    }catch(error){
        console.log(error);
          
    }

}

showResult()