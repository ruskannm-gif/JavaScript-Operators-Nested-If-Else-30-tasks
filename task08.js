
let age = 25;
let salary = 100000;
let existingPayments = 30000;
let requestedLoanAmount = 500000;

if (age >= 21 && age <= 60) {


    if (salary >= 50000) {

    
        if (existingPayments <= salary * 0.40) {

            console.log("Loan Eligibility: Approved");
            console.log("Requested Loan Amount: LKR " + requestedLoanAmount);

           
            if (salary > 150000) {
                console.log("Loan Category: Premium");
            }
            else if (salary > 75000) {
                console.log("Loan Category: Standard");
            }
            else {
                console.log("Loan Category: Basic");
            }

        }
        else {
            console.log("Rejected: Existing loan payments exceed 40% of salary");
        }

    }
    else {
        console.log("Rejected: Salary must be at least LKR 50,000");
    }

}
else {
    console.log("Rejected: Age must be between 21 and 60");
}
