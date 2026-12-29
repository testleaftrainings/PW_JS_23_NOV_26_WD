

export class EmpDetails{ // BasePage

protected empName:string // By default the property is in public acces modifier
private empId : string
protected empPhone : number // Here protected accessModifier property is accessible only within the class and the inherited class [EmpRavi]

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

// const empDet = new EmpDetails()
// empDet.showDetails()
// //console.log(empObj.empId); // able access global property outside of the class since it is declared as public access modifiers
// console.log(empObj.showPrivateProperty) // Now the obj can access the property through a get keyword used in front of a userdefined porpety called 
// empDet.modifyPrivateProperty="TL008" 
// // Here the value assigned to "modifyPrivateProperty" will be passed to the paramter of modifyPrivateProperty inside the class "newId" 
// // this is assigned to the old private property (which is  this.empId="TL005",) 

// console.log(empDet.showPrivateProperty) 

// console.log(empDet.empName);
// // console.log(empDet.empPhone);