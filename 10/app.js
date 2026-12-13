function toCel(fah) {
  return (fah - 32) * (5 / 9);
}

function toFah(cel) {
  return (cel * 9) / 5 + 32;
}

function displayToFah(value) {
  alert(toFah(value));
}

function displayToCel(value) {
  alert(toCel(value));
}



