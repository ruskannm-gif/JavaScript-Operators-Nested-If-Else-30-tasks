
let balance = 10000;
let withdrawalAmount = 9500;
let accountStatus = "active";
let dailyLimit = 20000;



if (accountStatus === "active") {
    if (withdrawalAmount > 0) {
        if (withdrawalAmount <= dailyLimit) {

         
            if (withdrawalAmount <= balance) {

        
                let remainingBalance = balance - withdrawalAmount;

                console.log("Withdrawal Successful");
                console.log("Remaining Balance: LKR " + remainingBalance);

        
                if (remainingBalance < 1000) {
                    console.log("Low Balance Warning");
                }

            }
            else {
                console.log("Insufficient Balance");
            }

        }
        else {
            console.log("Your amount is out of daily limit");
        }

    }
    else {
        console.log("Invalid withdrawal amount");
    }

}
else {
    console.log("Your account is Not active");
}
