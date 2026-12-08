let age = 18;
let maths = 90;
let english = 90;
let science = 90;

let total = maths + english + science;
let average = total / 3;

if (age >= 18) {
    if (maths >= 60) {
        if (science >= 60 && english >= 60) {
            if (average >= 80) {
                console.log(" you are eligible for university admission.");
            }
            else if (average >= 70) {
                console.log(" you are eligible for dirrect admission.");
            }
            else if (average >= 65) {
                console.log(" you are eligible for normal admission.");
            }
            else {
                console.log("You are not eligible for the science and english subjects.");
            }


        }

        else {
            console.log("You are not eligible for the science and english subjects.");
        }

    }
    else {
        console.log("You are not eligible for the maths subject.");
    }

}

else {
    console.log("You are not eligible to take the exam.");
}
