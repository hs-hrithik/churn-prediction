const demo_div = document.getElementById("demo");
function keydownfunction() {
demo_div.style.backgroundColor = "red";
demo_div.innerHTML = "Key down!";
demo_div.style.color="black";
}
function keyupfunction() {
demo_div.style.backgroundColor = "blue";
demo_div.innerHTML = "Key up!";
demo_div.style.color="white";
}