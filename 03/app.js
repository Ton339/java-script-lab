let score = prompt("Enter the score");
let grade = "";
if (score >= 90) grade = "A";
else if (score >= 80) grade = "B";
else if (score >= 70) grade = "C";
else if (score >= 60) grade = "D";
else if (score >= 50) grade = "E";
else grade = "F";

document.getElementById("input").innerHTML = "your grade is : " + score;
document.getElementById("result").innerHTML = "your grade is :" + grade;