
let customerPackage = "Premium";
let dataUsage = 120;
let packageLimit = 100;

let usagePercentage = 0;
let extraUsage = 0;
let extraCharge = 0;
let remainingData = 0;

if (dataUsage > 0 && packageLimit >= 0) {
    usagePercentage = (dataUsage / packageLimit) * 100;

    console.log("Customer Package:", customerPackage);
    console.log("Data Usage:", dataUsage, "GB");
    console.log("Package Limit:", packageLimit, "GB");


    if (usagePercentage < 50) {
        console.log("Usage Status: Normal");
    }
    else if (usagePercentage <= 80) {
        console.log("Usage Status: Warning");
    }
    else {
        console.log("Usage Status: Critical Warning");
    }


    if (dataUsage > packageLimit) {

        extraUsage = dataUsage - packageLimit;

        extraCharge = extraUsage * 100;

        console.log("Extra Usage:", extraUsage, "GB");
        console.log("Extra Charge: LKR", extraCharge);

    }
    else {

        remainingData = packageLimit - dataUsage;

        console.log("Remaining Data:", remainingData, "GB");
        console.log("No Extra Charge");
    }

    console.log("Usage Percentage:", usagePercentage.toFixed(2) + "%");
}
else {

    
    console.log("Invalid Input");
}
