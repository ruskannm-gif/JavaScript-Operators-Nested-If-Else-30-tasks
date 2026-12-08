
let currentBalance = 200;
let rechargeAmount = 1500;
let customerType = "Premium";

let bonusPercentage = 0;
let bonusAmount = 0;
let finalBalance = 0;


if (rechargeAmount >=0 && currentBalance >= 0) {

   
    if (rechargeAmount > 1000) {
        bonusPercentage = bonusPercentage + 10;
    }
    else if (rechargeAmount > 500) {
        bonusPercentage = bonusPercentage + 5;
    }

 
    if (customerType === "Premium") {
        bonusPercentage = bonusPercentage + 5;
    }
  
    bonusAmount = rechargeAmount * bonusPercentage / 100;
 
    finalBalance = currentBalance + rechargeAmount + bonusAmount;

    console.log("Current Balance: LKR", currentBalance);
    console.log("Recharge Amount: LKR", rechargeAmount);
    console.log("Customer Type:", customerType);
    console.log("Bonus Percentage:", bonusPercentage + "%");
    console.log("Bonus Amount: LKR", bonusAmount);
    console.log("Final Balance: LKR", finalBalance);

}
else {

    console.log("Invalid Recharge Amount");
}
