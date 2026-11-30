# Prompt Quizzer - An Anime Quiz Game

This is a simple anime quiz game made using JavaScript. It has questions from Chainsaw Man, One Piece, Attack on Titan and Naruto (spoilers included). It can run completely in the browser console. A basic HTML page is also included to open it directly.

## Files

- `quiz.js` contains the questions and the quiz code.
- `index.html` shows a welcome heading and loads `quiz.js`.
- `README.md` explains the project.

## How to run

### Using the browser console

1. Open any normal web page in a browser.
2. Press `F12` and go to the **Console** tab.
3. Copy all the code from `quiz.js`, paste it in the console and press Enter.
4. If Chrome blocks pasting, type `allow pasting`, press Enter and paste again.
5. Type an answer for each question and check the final score at the end.

### Using the HTML page

Keep `index.html` and `quiz.js` in the same folder and open `index.html` in a browser. The quiz starts automatically.

To play again, type `runQuiz()` in the console and press Enter, or refresh the HTML page.

## How it works

- The questions and answers are stored as objects in the `quizQuestions` array.
- `runQuiz()` sets the score to zero and uses a `for` loop to ask each question with `prompt()`.
- `normalize()` uses `toLowerCase()` and `trim()`, so capital letters and extra spaces do not matter.
- `isCorrect()` compares the two answers. Clicking Cancel counts as a wrong answer.
- `alert()` shows whether each answer is right. If it is wrong, the correct answer is shown.
- `getScoreMessage()` gives a message based on the final score.

## Example

| Question | User types | Result |
| --- | --- | --- |
| One Piece: Which island is Nico Robin from? | `  OHARA ` | Correct! |
| Attack on Titan: Which last name do Mikasa and Levi share? | `Yeager` | Wrong! The correct answer is: Ackerman |

## Concepts used

Arrays, objects, functions, for loop, if-else, string methods, `prompt()` and `alert()`.
