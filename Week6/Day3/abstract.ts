import { RBIPolicy, RBIRegulations } from "./interface";

abstract class baseBank implements RBIRegulations, RBIPolicy{

    AccountType: string ='Saving'
    abstract bankBranch: string
    abstract IFSC_Code: string;
    abstract AccountNumber: number;

    auditTranx(): void {
        console.log('auditing all the account');  
    }
    openAccount(): void {
        console.log('open account for 1000 applicants');
        
    }
    activateDebitCard(): void {
        console.log('Activate your debit card');
        
    }

    abstract withdrawMoney(): void
    abstract interestRatePolicy(): number 
}

export class SBIbank extends baseBank{

    AccountType: string = 'current'

    bankBranch: string = 'Anna Nagar'
    AccountNumber: number = 45678987678990
    IFSC_Code: string = 'SBI4568789'

    withdrawMoney(): void {
        console.log('withdrawal limit is 1000');
        
    }

    interestRatePolicy(): number {
        return 5
    }

}

class HDFC extends baseBank{

    bankBranch: string = 'k k Nagar'
    AccountNumber: number = 9876564567888
    IFSC_Code: string = 'HDFC456765'

    withdrawMoney(): void {
        console.log('withdrawal limit is 10000');
        
    }

    interestRatePolicy(): number {
        return 10
    }

}

class Axis extends baseBank{

    bankBranch: string = 'Avadi'
    AccountNumber: number = 6789875678990
    IFSC_Code: string = 'AXI456987'

    withdrawMoney(): void {
        console.log('withdrawal limit is 15000');
        
    }

    interestRatePolicy(): number {
        return 7
    }

}

/* 
Notes:
interface can have only=> rules unimplemented methods/ method signature
abstract class => can have both implemented and unimplemented methods
class can have only implemented methods */