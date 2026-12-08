let totalWorkingDays = 100;
let attendedDays = 90;
let assignment = 90;

let attendancePercentage = (attendedDays / totalWorkingDays) * 100;

console.log("Attendance Percentage:", attendancePercentage + "%");

if (attendancePercentage >= 90 && assignment >= 80) {
    console.log("You are exxellent in attendance.");

}
else if (attendancePercentage >= 90 ) {
    console.log("You are good in attendance.");
}
else if (attendancePercentage >= 75 ) {
    console.log("You eligible for the exam.");
}
else if (attendancePercentage >= 60) {
    console.log("warning: Your attendance is low. You need to improve your attendance.");
}
else{
    console.log("You are not eligible for the exam due to low attendance.");
}