
let currentStock = 80;
let minimumStock = 50;
let sellingPrice = 800;
let purchasePrice = 500;
let availableBudget = 40000;

let requiredQuantity = 0;
let purchaseCost = 0;
let profitPerUnit =0;
let profitMargin = 0;


if (currentStock < minimumStock) {

    if (currentStock < 100) {
        requiredQuantity = 100 - currentStock;
    }


    purchaseCost = requiredQuantity * purchasePrice;

    console.log("Stock Below Minimum Level");
    console.log("Required Quantity:", requiredQuantity);
    console.log("Purchase Cost: LKR", purchaseCost);


    if (availableBudget >= purchaseCost) {
        console.log("Budget Sufficient");
    }
    else {
        console.log("Insufficient Budget");
    }

}
else {
    console.log("Stock Sufficient - No Reorder Needed");
}


profitPerUnit = sellingPrice - purchasePrice;

if (sellingPrice > 0) {

    profitMargin = (profitPerUnit / sellingPrice) * 100;

    console.log("Profit Per Unit: LKR", profitPerUnit);
    console.log("Profit Margin:", profitMargin.toFixed(2) + "%");

    if (profitMargin < 10) {
        console.log("Low Profit Margin");
    }
    else {
        console.log("Good Profit Margin");
    }

}
else {
    console.log("Invalid Selling Price");
}
