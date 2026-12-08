
let availableStock = 20;
let requestedQuantity = 10;
let productPrice = 12000;

if (availableStock === 0) {
    console.log("Out of Stock");
}
else if (requestedQuantity <= 0) {
    console.log("Invalid Quantity");
}
else if (requestedQuantity > availableStock) {
    console.log("Insufficient Stock - Order Rejected");
}
else {

    let remainingStock = availableStock - requestedQuantity;

    let totalPrice = requestedQuantity * productPrice;

    console.log("Order Accepted");

    console.log("Remaining Stock:", remainingStock);

    console.log("Total Price: LKR", totalPrice);

    if (remainingStock < 5) {
        console.log("Low Stock Alert");
    }
    else {
        console.log("Stock Available");
    }

    if (totalPrice > 100000) {
        console.log("Manager Approval Required");
    }
    else {
        console.log("No Manager Approval Required");
    }
}
