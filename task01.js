let science = 90;
let english = 30;
let maths = 30;

let total = science + english + maths;
let average = total / 3;

console.log("Total:", total);
console.log("Average:", average);

if (science < 35 || english < 35 || maths < 35) {
    console.log("Result: Fail");


} else if (science >= 90 && english >= 90 && maths >= 90) {
    console.log("Result: Excellent Performance");

} 
else if (average >= 75) {
    console.log("Result: Distinction");
} 
else if (average >= 65) {
    console.log("Result: Credit");
}
 else if (average >= 50) {
    console.log("Result: Pass");
}
 else {
    console.log("Result: Fail2");
}