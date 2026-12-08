
let customerAge = 25;
let numberOfDays = 10;
let roomType = "Deluxe";
let availableRooms = 10;
let membership = "Premium";

let dailyRate = 0;
let basicPayment = 0;
let discountPercentage = 0;
let discountAmount = 0;
let finalPayment = 0;


if (customerAge < 18) {
    console.log("Booking Not Allowed - Age Restriction");
}
else if (numberOfDays <= 0) {
    console.log("Invalid Number of Days");
}
else if (availableRooms <= 0) {
    console.log("No Rooms Available");
}
else {

    if (roomType === "Standard") {
        dailyRate = 5000;
    }
    else if (roomType === "Deluxe") {
        dailyRate = 8000;
    }
    else if (roomType === "Luxury") {
        dailyRate = 15000;
    }
    else {
        console.log("Invalid Room Type");
    }

    if (dailyRate > 0) {

        
        basicPayment = dailyRate * numberOfDays;

        if (membership === "Premium") {
            discountPercentage = discountPercentage + 10;
        }

        if (numberOfDays > 7) {
            discountPercentage = discountPercentage + 5;
        }

        discountAmount = basicPayment * discountPercentage / 100;


        finalPayment = basicPayment - discountAmount;

        console.log("Room Type:", roomType);
        console.log("Daily Rate: LKR", dailyRate);
        console.log("Number of Days:", numberOfDays);
        console.log("Basic Payment: LKR", basicPayment);
        console.log("Discount Percentage:", discountPercentage + "%");
        console.log("Discount Amount: LKR", discountAmount);
        console.log("Final Payment: LKR", finalPayment);

    }
}
