let qrt = parseInt(prompt("Enter a number of qrt"));

var result = 0;
for (var count = 0; count < qrt; count++) {
    var price = parseInt(prompt("Enter the price of qrt number" + (count + 1)));
    result += price;
    document.getElementById("price_list").innerHTML += "The price list is: " + (count + 1) + " qrt is: " + price + "<br>";
}
document.getElementById("result").innerHTML = "The total price of " + qrt + " qrt is: " + result;
