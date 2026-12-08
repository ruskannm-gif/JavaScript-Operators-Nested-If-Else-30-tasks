let income = 50000;
let maths = 90;
let english = 90;
let science = 90;

let total = maths + english + science;
let average = total / 3;
console.log("Total Marks: " + total);
console.log("Average Marks: " + average);

if(average >= 80 && income < 100000) {
    console.log("You are eligible for 100% scholarship.");
}
 else if(average >= 75 && income < 150000) {
    console.log("You are eligible for 50% scholarship.");
 }
 else{
    console.log("You are not eligible for scholarship.");
 }
