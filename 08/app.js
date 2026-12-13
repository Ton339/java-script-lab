function toCel(fah) {
  return (fah - 32) * (5 / 9);
}

function toFah(cel) {
  return (cel * 9) / 5 + 32;
}

function display(elementId,value){
    document.getElementById(elementId).innerHTML = value;
}

const input = prompt("Enter Fahrenheit: ");
display("fah", toCel(input));
display("cel", toFah(toCel(input)));