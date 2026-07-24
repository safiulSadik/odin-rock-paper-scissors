const askToPlay = confirm("Want to play Rock, Paper, Scissors?");
let playAgain = true;

if (askToPlay) {
  while (playAgain) {
    let userChoice = prompt("Enter Rock, Paper or Scissor")
      .toLowerCase()
      .trim();

    if (
      userChoice === "rock" ||
      userChoice === "paper" ||
      userChoice === "scissor"
    ) {
      let randomValue = Math.floor(Math.random() * 3) + 1;

      let computerChoice;
      if (randomValue === 1) {
        computerChoice = "rock";
      } else if (randomValue === 2) {
        computerChoice = "paper";
      } else {
        computerChoice = "scissor";
      }

      if (userChoice === computerChoice) alert("Draw match!");
      else if (
        (computerChoice === "rock" && userChoice === "paper") ||
        (computerChoice === "paper" && userChoice === "scissor") ||
        (computerChoice === "scissor" && userChoice === "rock")
      ) {
        alert("You Win!");
      } else {
        alert("Computer Wins!");
      }

      playAgain = confirm("Want to play again?");
    } else {
      alert("You didn't type Rock, Paper or Scissor!");
    }
  }
} else {
  alert("Okay, Maybe next time!");
}
