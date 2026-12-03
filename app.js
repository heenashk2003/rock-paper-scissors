
let userScore = 0;
let compScore = 0;

const msg = document.querySelector("#msg");
const choices = document.querySelectorAll(".choice");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");



// Add click events to all choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});



// Generate computer's choice
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];

    const randIdx = Math.floor(Math.random() * 3);

    return options[randIdx];
};



// Handle a draw
const drawGame = () => {
    msg.innerText = "Game was a draw!";
     msg.style.backgroundColor= "beige";
};



// Play the game
const playGame = (userChoice) => {
    

// Generate computer choice
const compChoice = genCompChoice();

     if (userChoice === compChoice) {
        drawGame();                                   //already defined
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "scissors";
        } else if (userChoice === "paper") {
            userWin = compChoice === "rock";
        } else {
            userWin = compChoice === "paper";
        }

        showWinner(userWin);
    }
};



// Display the winner
const showWinner = (userWin) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = "You won!";
        msg.style.backgroundColor="greenyellow";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = "You lose!";
         msg.style.backgroundColor="red";
    }
};