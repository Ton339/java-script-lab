let round = parseInt(prompt("Enter a number of round"));

var result = 0;
for (let i = 0; i < round; i++) {
    let number = parseInt(prompt("ตาที่ " + (i + 1) + " : 1 คือ หัว / 0 คือ ก้อย"));
    var random = Math.floor(Math.random() * 2);
    if (number === random) {
        result += 1;
        document.getElementById("round_list").innerHTML += "Round " + (i + 1) + ": You win! you<br>ans is " + number + "<br>random is :" + random + "<br>";
    } else {
        document.getElementById("round_list").innerHTML += "Round " + (i + 1) + ": You lose!<br>ans is " + number + "<br>random is :" + random + "<br>";
    }
}
document.getElementById("result").innerHTML += "Total wins: " + result + "<br>";