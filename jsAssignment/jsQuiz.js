// Console Quiz Game
// Array
const quizQues = [
    { question: "What is 2+2?", answer: "4" },
    { question: "Which language runs in the browser console", answer: "javascript" },
    { question: "What is 7 x 8?", answer: "56" },
    { question: "Which planet is called red planet", answer: "mars" },
    { question: "Is python a compiler or interpreter", answer: "interpreter" }
];

function quiz() {
    let score = 0;

    for (let i = 0; i < quizQues.length; i++) {
        const current = quizQues[i];

        let n = prompt(
            "Question " + (i + 1) + " of " + quizQues.length + ":\n" + current.question
        );

        if (n === null) {
            alert("Quiz cancelled.");
            break;
        }

        const cleaned = n.toLowerCase().trim();

        if (cleaned === current.answer.toLowerCase().trim()) {
            score++;
            alert("Correct! 🎉");
        } else {
            alert("Wrong! The correct answer is: " + current.answer);
        }
    }

    alert("Quiz finished! Your score: " + score + " out of " + quizQues.length);
}

runQuiz();
