
let basicSalary = 150000;
let overtimeHours = 10;
let employeeCategory = "Permanent";

let overtimePayment ;
let allowance ;
let grossSalary ;
let tax ;
let netSalary ;


overtimePayment = overtimeHours * 500;


if (basicSalary > 100000) {
    allowance = basicSalary * 0.20;
}
else {
   console.log("donthavea allowance")
}

grossSalary = basicSalary + overtimePayment + allowance;


if (grossSalary > 200000) {
    tax = grossSalary * 0.10;
}
else {
    tax = 0;
}


netSalary = grossSalary - tax;


console.log("Employee Category: " + employeeCategory);
console.log("Basic Salary: LKR " + basicSalary);
console.log("Overtime Payment: LKR " + overtimePayment);
console.log("Allowance: LKR " + allowance);
console.log("Gross Salary: LKR " + grossSalary);
console.log("Tax: LKR " + tax);
console.log("Net Salary: LKR " + netSalary);
