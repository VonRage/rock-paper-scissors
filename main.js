let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
	_x = Math.random();

	if (_x <= 0.333) {
		return "rock";
	} else if (_x <= 0.666) {
		return "paper";
	} else {
		return "scissors";
	}
}

function getHumanChoice() {
	_x = prompt("Choose your move!").toLowerCase();
	return _x;
}

function playRound(a = getComputerChoice(), b = getHumanChoice()) {
	if (a === "rock") {
		if (b === "rock") {
			console.log("It's a tie!");
		} else if (b === "paper") {
			console.log("You Win! Paper beats Rock!!");
			humanScore += 1;
		} else if (b === "scissors") {
			console.log("You Lose! Rock beats Scissors!");
			computerScore += 1;
		} else {
			console.log("ummmm. wat happened?");
		}
	} else if (a === "paper") {
		if (b === "rock") {
			console.log("You Lose! Paper beats Rock!");
			computerScore += 1;
		} else if (b === "paper") {
			console.log("It's a tie!");
		} else if (b === "scissors") {
			console.log("You Win! Scissors beats Paper!");
			humanScore += 1;
		} else {
			console.log("ummmm. wat happened?");
		}
	} else if (a === "scissors") {
		if (b === "rock") {
			console.log("You Win! Rock beats Scissors!");
			humanScore += 1;
		} else if (b === "paper") {
			console.log("You Lose! Scissors beats Rock!");
			computerScore += 1;
		} else if (b === "scissors") {
			console.log("It's a tie!");
		}
	} else {
		console.log("ummmmmmm... really tho wat happened?");
	}
}

function playGame() {
	for (let rounds = 0; rounds < 5; rounds++) {
		playRound();
	}

	if (computerScore > humanScore) {
		console.log("COMPUTER WINS!");
	} else if (humanScore > computerScore) {
		console.log("HUMAN WINS!");
	} else {
		console.log("IT'S A TIE!");
	}
}

playGame();
