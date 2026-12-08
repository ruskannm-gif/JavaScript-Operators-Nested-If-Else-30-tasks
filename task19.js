let age = 30;
let bodyTemperature = 37;
let heartRate = 80;
let oxygenLevel = 19;

if ( bodyTemperature >= 0 && heartRate >=0 && oxygenLevel > 0 && oxygenLevel < 100) {
    

     if (oxygenLevel < 90 || bodyTemperature >= 40 ||heartRate < 40 || heartRate >= 140) {
        console.log("Emergency");
    }
    else {
   
        if (oxygenLevel < 94 || bodyTemperature >= 39 || heartRate < 50 || heartRate >= 120) {
            console.log("High Priority");
        }
    else {
                console.log("Normal Priority");
         }
        
    }
}
else {
   
   console.log("Please enter valid values.");
}