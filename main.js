function getComputerChoice() {
  let randomValue = Math.floor(Math.random() * 3) + 1;

  let computerChoices = ["rock", "paper", "scissor"];

  return computerChoices[randomValue];
}

function getUserChoice() {
  let userChoice = prompt("Enter Rock, Paper or Scissor").toLowerCase().trim();

  if (
    userChoice === "rock" ||
    userChoice === "paper" ||
    userChoice === "scissor"
  ) {
    return userChoice;
  } else if (userChoice === "") {
    alert("empty string!\nPlease type Rock, Paper or Scissor!");
    return getUserChoice();
  } else if (!userChoice) {
    alert("Looks like you changed your mind!\nMaybe next time.");
  } else {
    alert("Please enter Rock, Paper or Scissors!");
    return getUserChoice();
  }
}

function playRound(computerChoice, userChoice) {
  if (userChoice === computerChoice) {
    alert("Draw match!");
  } else if (
    (computerChoice === "rock" && userChoice === "paper") ||
    (computerChoice === "paper" && userChoice === "scissor") ||
    (computerChoice === "scissor" && userChoice === "rock")
  ) {
    alert("You Win!");
  } else {
    alert("Computer Wins!");
  }
}

const askToPlay = confirm("Want to play Rock, Paper, Scissors?");

function playGame() {
  if (askToPlay) {
    let computerChoice = getComputerChoice();
    let userChoice = getUserChoice();

    playRound(computerChoice, userChoice);

    let playAgain = confirm("Want to play again?");
    if (playAgain) playGame();
  } else {
    alert("Maybe next time!");
  }
}

playGame();
