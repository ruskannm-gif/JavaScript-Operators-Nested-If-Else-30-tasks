
let depositAmount = 50000;
let accountType = "Savings";
let depositPeriod = 12;

let interestRate ;
let interest ;
let finalBalance ;


if (depositAmount >= 10000) {


    if (accountType === "Savings") {
        interestRate = 5;
    }

    else if (accountType === "Fixed Deposit") {


        if (depositPeriod >= 24) {
            interestRate = 10;
        }
        else if (depositPeriod >= 12) {
            interestRate = 8;
        }
        else if (depositPeriod >= 6) {
            interestRate = 7;
        }
        else {
            console.log("Fixed Deposit minimum period is 6 months");
        }

    }

    else {
        console.log("Invalid Account Type");
    }


    if (interestRate > 0) {

        interest = (depositAmount * interestRate * depositPeriod) / (100 * 12);

        finalBalance = depositAmount + interest;

        console.log("Deposit Amount: LKR " + depositAmount);
        console.log("Account Type: " + accountType);
        console.log("Deposit Period: " + depositPeriod + " Months");
        console.log("Interest Rate: " + interestRate + "%");
        console.log("Interest Amount: LKR " + interest);
        console.log("Final Balance: LKR " + finalBalance);

    }
    else {
        console.log("Interest Rate is not applicable for the given account type and deposit period.");
    }

}
else {
    console.log("Minimum deposit must be LKR 10,000");
}
