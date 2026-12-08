let balance = 10000;
let transactionType = "Withdraw";
let amount = 9500;
let accountStatus = "active";
let dailyTransactionCount = 2;

let transactionStatus = "";
let newBalance = balance;

if (accountStatus !== "active") {
    transactionStatus = "Transaction Rejected: Account is Inactive";

} else if (amount <= 0) {
    transactionStatus = "Transaction Rejected: Invalid Amount";

} else if (transactionType === "Deposit") {

    if (amount > 500000) {
        transactionStatus = "Deposit Requires Verification";
    } else {
        newBalance = balance + amount;
        transactionStatus = "Deposit Successful";
    }

} else if (transactionType === "Withdraw") {

    if (dailyTransactionCount >= 5) {
        transactionStatus = "Transaction Rejected: Daily Limit Reached";

    } else if (amount > balance) {
        transactionStatus = "Transaction Rejected: Insufficient Balance";

    } else {
        newBalance = balance - amount;
        transactionStatus = "Withdrawal Successful";

        if (newBalance < 1000) {
            console.log("Warning: Low Balance!");
        }
    }

} else if (transactionType === "Transfer") {

    let transferFee = 100;
    let totalAmount = amount + transferFee;

    if (totalAmount > balance) {
        transactionStatus = "Transaction Rejected: Insufficient Balance";
    } else {
        newBalance = balance - totalAmount;
        transactionStatus = "Transfer Successful";
    }

} else {
    transactionStatus = "Invalid Transaction Type";
}

console.log("Transaction Status:", transactionStatus);
console.log("Previous Balance: LKR", balance);
console.log("Updated Balance: LKR", newBalance);