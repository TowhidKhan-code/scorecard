let homeScore = document.getElementById("home-score-el");
let guestScore = document.getElementById("guest-score-el");
let freeThrowHome = document.getElementById("freethrow-home-el");
let freeThrowGuest = document.getElementById("freethrow-guest-el");
let midRangeHome = document.getElementById("midrange-home-el");
let midRangeGuest = document.getElementById("midrange-guest-el");
let threePointerHome = document.getElementById("longthree-home-el");
let threePointerGuest = document.getElementById("longthree-guest-el");
let resetHome = document.getElementById("reset-home-el");
let resetGuest = document.getElementById("reset-guest-el");

let homeCount = 0;
let guestCount = 0;

function add1Home() {
  homeCount += 1;
  homeScore.textContent = homeCount;
}

function add2Home() {
  homeCount += 2;
  homeScore.textContent = homeCount;
}

function add3Home() {
  homeCount += 3;
  homeScore.textContent = homeCount;
}

function add1Guest() {
  guestCount += 1;
  guestScore.textContent = guestCount;
}
function add2Guest() {
  guestCount += 2;
  guestScore.textContent = guestCount;
}

function add3Guest() {
  guestCount += 3;
  guestScore.textContent = guestCount;
}

function resetHomeScore() {
  homeCount = 0;
  homeScore.textContent = homeCount;
}

function resetGuestScore() {
  guestCount = 0;
  guestScore.textContent = guestCount;
}