const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


// PLAY NOW BUTTON

document.getElementById("playNowBtn").addEventListener("click", function() {

    alert("Welcome to ChessHub! Let's play chess.");

});


// ONLINE PLAY BUTTON

document.getElementById("onlineBtn").addEventListener("click", function() {

    alert("Get ready to start an online chess game!");

});


// SIGN UP BUTTON

document.getElementById("signupBtn").addEventListener("click", function(event) {

    event.preventDefault();

    alert("Thank you for choosing ChessHub!");

});


// LOGIN BUTTON

document.getElementById("loginBtn").addEventListener("click", function(event) {

    event.preventDefault();

    alert("Login feature is coming soon!");

});


// PUZZLE BUTTON

document.getElementById("puzzleBtn").addEventListener("click", function() {

    alert("Try solving today's chess puzzle!");

});


// LESSON BUTTON

document.getElementById("lessonBtn").addEventListener("click", function() {

    alert("Welcome to ChessHub chess lessons!");

});


// TOURNAMENT BUTTON

document.getElementById("tournamentBtn").addEventListener("click", function() {

    alert("No tournaments are scheduled yet!");

});


// CREATE ACCOUNT BUTTON

document.getElementById("createAccountBtn").addEventListener("click", function() {

    alert("Thank you for joining ChessHub!");

});

