
let basicSalary = 50000;
let yearsOfService = 12;
let rating = 5;
let attendance = 98;

let bonusPercentage = 0;
let totalBonus = 0;
let finalSalary = 0;


if (
    rating >= 1 && rating <= 5 && attendance >= 0 && attendance <= 100 && yearsOfService > 0 && basicSalary > 0) {

    if (attendance >= 80) {

        if (yearsOfService > 10) {
            bonusPercentage += 20;
        } else if (yearsOfService > 5) {
            bonusPercentage += 10;
        }

       
        if (rating === 5) {
            bonusPercentage += 10;
        }

        if (attendance > 95 && rating === 5) {
            bonusPercentage += 5;
        }

   
        totalBonus = basicSalary * bonusPercentage / 100;

        finalSalary = basicSalary + totalBonus;

    } else {

        console.log("No Bonus - Low Attendance");

        finalSalary = basicSalary;
    }

    console.log("Bonus Percentage:", bonusPercentage + "%");
    console.log("Total Bonus: LKR", totalBonus);
    console.log("Final Salary: LKR", finalSalary);

} else {

    console.log("Invalid Input");

}

