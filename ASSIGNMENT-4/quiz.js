// Array of anime quiz questions with their correct answers
const quizQuestions = [
    { question: "Chainsaw Man: Makima is secretly which devil? (The ___ Devil)", answer: "Control" },
    { question: "Chainsaw Man: Which cafe girl turns out to be the Bomb Devil hybrid?", answer: "Reze" },
    { question: "One Piece: Which island is Nico Robin from?", answer: "Ohara" },
    { question: "One Piece: What does Nico Robin shout at Enies Lobby? (I want to ___!)", answer: "live" },
    { question: "Attack on Titan: What did Eren wrap around Mikasa when they were kids? (one word)", answer: "scarf" },
    { question: "Attack on Titan: Which last name do Mikasa and Levi share?", answer: "Ackerman" },
    { question: "Naruto: Who does Naruto marry? (first name)", answer: "Hinata" },
    { question: "Who is Neerav's favourite anime waifu?", answer: "Mikasa" }
];


function normalize(text) {
    return text.toLowerCase().trim();
}


function isCorrect(userAnswer, correctAnswer) {
   
    if (userAnswer === null) {
        return false;
    }
    return normalize(userAnswer) === normalize(correctAnswer);
}


function getScoreMessage(score, total) {
    if (score === total) {
        return "Perfect score! Now that's a Weeb!";
    }
    else if (score >= total / 2) {
        return "Good job! You know your anime!";
    }
    else {
        return "Oh My God! Those with no knowledge of anime are the most disgusting creatures on Earth!";
    }
}


function runQuiz() {
    let score = 0;
    const total = quizQuestions.length;

    for (let i = 0; i < total; i++) {
        const current = quizQuestions[i];
        const userAnswer = prompt(`Question ${i + 1} of ${total}:\n${current.question}`);

        if (isCorrect(userAnswer, current.answer)) {
            score++;
            alert("Correct!");
        }
        else {
            alert(`Wrong! The correct answer is: ${current.answer}`);
        }
    }

    alert(`Quiz Over! Your final score is ${score} out of ${total}.\n${getScoreMessage(score, total)}`);
}

// Wait half a second so the heading shows before the first popup
setTimeout(runQuiz, 500);
