export interface RBIRegulations{

    //unimplemented properties
    AccountType:string
    bankBranch:string
    IFSC_Code: string
    AccountNumber:number

    //unimplemented methods
    interestRatePolicy():number
    openAccount():void
    withdrawMoney():void
    auditTranx():void

}

export interface RBIPolicy{
activateDebitCard():void
}