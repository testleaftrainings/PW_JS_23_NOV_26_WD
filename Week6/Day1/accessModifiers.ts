

class EmpSignUp{

public empName:string // By default the property is in public acces modifier
private empId : string
public empPhone : number

constructor(){
    this.empName = "Hari",
    this.empId="TL005",
    this.empPhone=798798798
}

showDetails(){
    console.log(`The employee details are ${this.empName} : ${this.empId} : ${this.empPhone}`);    
}

get showPrivateProperty(){
    return this.empId // returns a private access modifier property 
}

set modifyPrivateProperty(newId:string){

    this.empId = newId // TL008 will be assigned to old ID which is empId "TL005"
}

}

const empObj = new EmpSignUp()
empObj.showDetails()
//console.log(empObj.empId); // able access global property outside of the class since it is declared as public access modifiers
console.log(empObj.showPrivateProperty) // Now the obj can access the property through a get keyword used in front of a userdefined porpety called 
empObj.modifyPrivateProperty="TL008" 
// Here the value assigned to "modifyPrivateProperty" will be passed to the paramter of modifyPrivateProperty inside the class "newId" 
// this is assigned to the old private property (which is  this.empId="TL005",) 

console.log(empObj.showPrivateProperty) 

console.log(empObj.empName);
console.log(empObj.empPhone);