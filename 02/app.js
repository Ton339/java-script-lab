let age = prompt("Enter your age: ");
let result = (age > 13)
  ? `<iframe width="560" height="315" src="https://www.youtube.com/embed/br-s1f-aWgM?si=0ZEQGkmJozKn-STz" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
  : "You cannot see.";
document.getElementById("result").innerHTML = result;