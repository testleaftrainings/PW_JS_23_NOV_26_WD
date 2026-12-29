import { EmpDetails } from "../Day2/01-accessModifersTypeScript";

class EmpRavi extends EmpDetails{ // Child class

   constructor(){
    super() // super() keyword helps to initiliaze the values inside the special method called constructor within the chils class
    this.empName = "Ravi"
   }


   empCreate(){

        console.log(this.empPhone);
        this.empPhone=1231321
        console.log(this.empPhone);

        
    }

    showDetails(){
        
        console.log(`This a child class with emp name ${this.empName} `);
        super.showDetails()    
        
    }
    

}

const empRav = new EmpRavi()
empRav.empCreate()
empRav.showDetails()

/* Polymorphism:

Method Overriding :

Here when we have common mehtod name in parent and child class the child method overides the parent class and this behaviour in OOPS 
is called as Method Overriding */