const startButton = document.getElementById("startgame_button");
const mainScreen = document.getElementById("main_screen");
const gameScreen = document.getElementById("game_screen");

startButton.addEventListener("click", function() {
    mainScreen.style.display = "none";
    gameScreen.style.display = "flex";
});



const passlength = document.getElementById("password_length");
const slider = document.getElementById("length_slider");
const combinations = document.getElementById("combinations");
const combination_bar = document.getElementById("combination_bar");

slider.addEventListener("input", function() {
    passlength.textContent = slider.value;

    combinations.textContent =
        (10 ** slider.value).toLocaleString("en-US");

    combination_bar.style.width =
        (slider.value / 12) * 100 + "%";
});
const secure_risk = document.getElementById("secure_risk")

const reuse_button = document.getElementById("reuse_button");
const unique_button = document.getElementById("unique_button");
const exposure_button = document.getElementById("exposure_button");
const reload_button = document.getElementById("reset");

const email_text = document.getElementById("passw_email");
const game_text = document.getElementById("gaming_passw");
const serv_passw = document.getElementById("serv_passw");

const account_card = document.getElementsByClassName("account_card");

// Reset exposure

function resetExposure() {
    for (let i = 0; i < account_card.length; i++) {

        account_card[i].classList.remove("at_risk", "unaffected");

        const status =
            account_card[i].querySelector(".account_status");

        status.textContent = "Ready";
    }
}

// Unique passwords

unique_button.addEventListener("click", function() {
    resetExposure();

    game_text.textContent = "B";
    serv_passw.textContent = "C";
});

// Reused passwords

reuse_button.addEventListener("click", function() {
    resetExposure();

    game_text.textContent = "A";
    serv_passw.textContent = "A";
});

// Simulate fictional exposure

exposure_button.addEventListener("click", function() {

    resetExposure();

    for (let i = 0; i < account_card.length; i++) {

        const password =
            account_card[i].querySelector(".password_value");

        const status =
            account_card[i].querySelector(".account_status");

        if (password.textContent === email_text.textContent) {

            account_card[i].classList.add("at_risk");
            status.textContent = "At risk";
            secure_risk.textContent = "3 accounts are at risk. Reusing passwords puts multiple accounts at risk."

        } else {
            secure_risk.textContent =  "1 account is at risk. Unique passwords limit the impact of this exposure."
            account_card[i].classList.add("unaffected");
            status.textContent = "Unaffected";

        }
    }
});

// Reset button

reload_button.addEventListener("click", function() {
    resetExposure();
});