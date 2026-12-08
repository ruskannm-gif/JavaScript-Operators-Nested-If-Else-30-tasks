
let yearsOfExperience = 4;
let performanceScore = 92;
let attendancePercentage = 95;
let completedProjects = 7;

if (yearsOfExperience >= 2) {

    if (performanceScore >= 75) {

        if (attendancePercentage >= 90) {

            if (completedProjects >= 5) {

                console.log("Employee is eligible for promotion");

                if (performanceScore > 90) {
                    console.log("Senior Promotion");
                }
                else if (performanceScore > 80) {
                    console.log("Team Leader Promotion");
                }
                else {
                    console.log("Junior Promotion Eligible");
                }

            }
            else {
                console.log("Not Eligible: Complete at least 5 projects");
            }

        }
        else {
            console.log("Not Eligible: Attendance must be at least 90%");
        }

    }
    else {
        console.log("Not Eligible: Performance score must be at least 75");
    }

}
else {
    console.log("Not Eligible: Experience must be at least 2 years");
}
