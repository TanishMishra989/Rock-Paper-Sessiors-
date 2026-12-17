// let userScore = 0;
// let computerScore = 0;

// const choices = document.querySelectorAll(".choice");

// choices.forEach((choice) => {
//     console.log(choice);
// });


//     const drawGame = () => {
//         console.log("game was drawn");
//     };

//     const showWinner = (userWin) => {
//         if (userWin) {
//             console.log("you win")
//         } else {
//             console.log("computer wins");
//     };

//     const genCompChoice = () => {
//         const choices = ["rock", "paper", "scissors"];
//         const randomIdx = Math.floor(Math.random() * 3);
//         return choices[randomIdx];
//     }

//     const playGame = (userChoice) => {
//         console.log("user choice =", userChoice);
//         const computerChoice = genCompChoice();
//         console.log("computer choice =", computerChoice);

//         if(userChoice === computerChoice) {
//             drawGame();
//         } else {
//             let userWin = true;
//             if(userChoice === "rock") {
//                 userWin = compChoice === "paper"? false:true;
//             } else if(userChoice === "paper"){
//                 userWin = compChoice === "scissors" ? false:true;
//             } else {
//                 userWin = compChoice === "rock" ? false:true;
//             }
//             showWinner(userWin);
//         }
//     };
//     choice.addEventListener("click", () => {
//         const choiceId = choice.getAttribute("id");
//         console.log("choice was clicked", choiceId);
//         playGame(choiceId);
//     });
// };




let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const choiceId = choice.getAttribute("id");
        console.log("choice was clicked", choiceId);
        playGame(choiceId);
    });
});

const drawGame = () => {
    msg.innerText = "Game was drawn, play again!";
    // console.log("Game was drawn!");
    msg.style.backgroundColor = "navy";
};

const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
        // console.log(`You win! `);
        msg.innerText = `you win! You chose ${userChoice}, computer chose ${computerChoice}`;
        msg.style.backgroundColor = "green";
        userScore++;
        userScorePara.innerText = userScore;
    } else {
        // console.log("Computer wins! ");
        msg.innerText = `Computer wins! You chose ${userChoice}, computer chose ${computerChoice}`;
        msg.style.backgroundColor = "red";
        computerScore++;
        computerScorePara.innerText = computerScore;
    }
};

const genCompChoice = () => {
    const choices = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return choices[randomIdx];
};

const playGame = (userChoice) => {
    console.log("User choice =", userChoice);

    const computerChoice = genCompChoice();
    console.log("Computer choice =", computerChoice);

    if (userChoice === computerChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = computerChoice === "paper" ? false : true;
        } 
        else if (userChoice === "paper") {
            userWin = computerChoice === "scissors" ? false : true;
        } 
        else {
            userWin = computerChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, computerChoice);
    }
};
