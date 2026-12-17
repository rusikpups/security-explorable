const how_it_work = document.getElementById("howitworks_button")
const startButton = document.getElementById("startgame_button")
const mainScreen = document.getElementById("main_screen");
const gameScreen = document.getElementById("game_screen");
startButton.addEventListener("click", function() {
    console.log("Game started!");
    mainScreen.style.display = "none";
    gameScreen.style.display = "flex";
});
const brute_force = document.getElementById("bruteforce")

const passlength = document.getElementById("password_length");
const slider = document.getElementById("length_slider");
const combinations = document.getElementById("combinations");
const combination_bar = document.getElementById("combination_bar");

slider.addEventListener("input", function() {
    passlength.textContent = slider.value;
    combinations.textContent = (10 ** slider.value).toLocaleString("en-US");
    combination_bar.style.width = (slider.value / 12) * 100 + "%";
});