
let age = 20;
let ticketClass = "Economy";
let distance = 1200;
let isStudent = true;

let rate = 0;
let ticketPrice = 0;
let discount = 0;
let extraCharge = 0;


if (ticketClass === "Economy") {
    rate = 15;
} else if (ticketClass === "Business") {
    rate = 30;
} else if (ticketClass === "First Class") {
    rate = 50;
} else {
    console.log("Invalid Ticket Class");
}



ticketPrice = distance * rate;

if (age < 12) {
    discount = ticketPrice * 0.20;
} else {
    if (isStudent === true) {
        discount = ticketPrice * 0.10;
    }
}


if (distance > 1000) {
    extraCharge = 2000;


    let finalPrice = ticketPrice - discount + extraCharge;

    console.log("Ticket Price: LKR " + ticketPrice);
    console.log("Discount: LKR " + discount);
    console.log("Extra Charge: LKR " + extraCharge);
    console.log("Final Ticket Price: LKR " + finalPrice);
}



