// document.querySelector("h1").innerText = "welcome back"

// document.querySelector("#intro").innerHTML = 
// "<strong>New</strong> content";

// === Single Property ===
// document.body.style.background ="#0078D7"

// === Multiple changes ===

// === Event Listner ===
let button = document.querySelector("button");

// button.addEventListener("click", function() {
//  alert("Button was clicked!");
// });

// Modern arrow function syntax:
// button.addEventListener("click", () => {
//  alert("Button was clicked!");
// });

// // === Hover ===
// let box = document.querySelector("button");

// box. addEventListener("mouseover", () => {
//     box.style.backgroundColor = "#0078D7";
// });

// box.addEventListener("mouseout", () => {
//     box.style.backgroundColor = "#f8f9fa";
// });

// === Toggle ===
let toggleButton = document.querySelector("#darkMode");
let isDark = false;

toggleButton.addEventListener("click", () => {
 if (isDark) {
 document.body.style.backgroundColor = "white";
 document.body.style.color = "black";
 isDark = false;
 } else {
 document.body.style.backgroundColor = "#1a1a1a";
 document.body.style.color = "white";
 isDark = true;
 }
});