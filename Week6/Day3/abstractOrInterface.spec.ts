import { test } from "@playwright/test";
import { SBIbank } from "./abstract";

test('Implementation of SBI',async()=>{
    const bank = new SBIbank()
    console.log(bank.AccountNumber);
    console.log(bank.AccountType);
    console.log(bank.IFSC_Code);
    console.log(bank.interestRatePolicy());
    bank.auditTranx()
    bank.withdrawMoney()
    bank.openAccount()
    bank.activateDebitCard()
    
    
})