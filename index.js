#!/usr/bin/env node
import chalk from "chalk";
import readlineSync from "readline-sync";
import fs from "fs";

// ====== Utility ======
function getRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function getChances(level) {
  switch (level) {
    case "1": return 10; // Easy
    case "2": return 5;  // Medium
    case "3": return 3;  // Hard
    default: return 5;
  }
}

function loadHighScores() {
  if (!fs.existsSync("highscore.json")) return {};
  return JSON.parse(fs.readFileSync("highscore.json"));
}

function saveHighScores(scores) {
  fs.writeFileSync("highscore.json", JSON.stringify(scores, null, 2));
}

// ====== Game Core ======
function playGame() {
  console.clear();
  console.log(chalk.cyanBright("🎮 Welcome to the Number Guessing Game v2!"));
  console.log("I'm thinking of a number between 1 and 100.\n");

  console.log("Select difficulty:");
  console.log("1. Easy (10 chances)");
  console.log("2. Medium (5 chances)");
  console.log("3. Hard (3 chances)");
  const level = readlineSync.question("Enter your choice (1/2/3): ");
  const chances = getChances(level);

  console.log(chalk.yellow(`\nYou selected difficulty ${level}. You have ${chances} chances.\n`));

  const numberToGuess = getRandomNumber();
  const startTime = Date.now();
  let attempts = 0;
  let guessed = false;

  while (attempts < chances && !guessed) {
    const guess = readlineSync.questionInt("Enter your guess: ");
    attempts++;

    const diff = Math.abs(guess - numberToGuess);

    if (guess === numberToGuess) {
      const timeTaken = ((Date.now() - startTime) / 1000).toFixed(2);
      console.log(chalk.greenBright(`\n🎉 Congratulations! You guessed the number in ${attempts} attempts.`));
      console.log(chalk.cyan(`⏱️ Time taken: ${timeTaken} seconds`));
      guessed = true;

      // Update high score
      const scores = loadHighScores();
      if (!scores[level] || attempts < scores[level].attempts) {
        scores[level] = { attempts, time: timeTaken };
        console.log(chalk.yellowBright("🏆 New High Score!"));
        saveHighScores(scores);
      }
      break;
    } else {
      // Hint system
      if (diff <= 10) {
        console.log(chalk.magenta(`⚠️ Hint: You are very close! (diff = ${diff})`));
      }

      if (guess > numberToGuess) {
        console.log(chalk.red("❌ Too high! Try again.\n"));
      } else {
        console.log(chalk.blue("❌ Too low! Try again.\n"));
      }
    }
  }

  if (!guessed) {
    console.log(chalk.redBright(`\n💀 Game Over! The number was ${numberToGuess}.\n`));
  }

  // Display high scores
  const scores = loadHighScores();
  console.log(chalk.bold("\n🏆 Current High Scores:"));
  for (const [lvl, data] of Object.entries(scores)) {
    console.log(`  Level ${lvl}: ${data.attempts} attempts (${data.time}s)`);
  }

  // Play again?
  const playAgain = readlineSync.question("\n🔁 Do you want to play again? (y/n): ");
  if (playAgain.toLowerCase() === "y") {
    playGame();
  } else {
    console.log(chalk.cyan("\n👋 Thanks for playing!"));
  }
}

// ====== Run Game ======
playGame();
