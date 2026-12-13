let number = parseInt(prompt("Enter the number of lots"));
let lot_number = Math.floor(Math.random() * 100);
let ans = "";
if (lot_number === number) {
    ans = "You have won the lottery!";
    if (lot_number % 2 === 0) {
        ans += " The winning number is even.";
    } else {
        ans += " The winning number is odd.";
    }
} else {
    ans = "You have lost the lottery!";
    if (lot_number % 2 === 0) {
        ans += " The winning number is even.";
    } else {
        ans += " The winning number is odd.";
    }
}

console.log("Number : " + number);
console.log("lot number : " + lot_number);
console.log(ans );

document.getElementById("input").innerHTML = number;
document.getElementById("result").innerHTML = lot_number;
document.getElementById("ans").innerHTML = ans;

