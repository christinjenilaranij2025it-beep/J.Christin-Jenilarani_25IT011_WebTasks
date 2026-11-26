const questions = [
    {
        question: "Which HTML attribute is used to provide alternative text for an image?",
        options: ["src", "alt", "href", "title"],
       answer: "alt"
    },
    {
        question: "Which JavaScript method is used to select an HTML element by its ID?",
options: ["getElementById()", "querySelectorAll()", "getElementsByClassName()", "createElement()"],
answer: "getElementById()"
    },
    {
        question: "Which CSS property is used to make an element flexible using Flexbox?",
options: ["position", "display", "float", "overflow"],
answer: "display"
    },
    {
        question: "Which React hook is used to manage state in a functional component?",
options: ["useEffect", "useRef", "useState", "useMemo"],
answer: "useState"
    },
    {
        question: "Which HTTP status code indicates that a requested resource was not found?",
options: ["200", "201", "404", "500"],
answer: "404"
    }
];

let currentIndex = 0;
let score = 0;
let hasAnswered = false;

const quiz = document.getElementById("quiz");
const progress = document.getElementById("progress");
const questionHeading = document.getElementById("question");
const optionsDiv = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score-text");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");

function loadQuestion(index) {
    const currentQuestion = questions[index];
    progress.textContent = `Question ${index + 1} of ${questions.length}`;
    questionHeading.textContent = currentQuestion.question;
    optionsDiv.innerHTML = "";
    hasAnswered = false;
    nextButton.disabled = true;
    nextButton.textContent = index === questions.length - 1 ? "See Result" : "Next";

    currentQuestion.options.forEach((option) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = option;
        button.classList.add("option-btn");
        button.addEventListener("click", () => checkAnswer(button, currentQuestion.answer));
        optionsDiv.appendChild(button);
    });
}

function checkAnswer(selectedButton, correctAnswer) {
    if (hasAnswered) return;
    hasAnswered = true;

    if (selectedButton.textContent === correctAnswer) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
        document.querySelectorAll(".option-btn").forEach((button) => {
            if (button.textContent === correctAnswer) {
                button.classList.add("correct");
            }
        });
    }

    document.querySelectorAll(".option-btn").forEach((button) => {
        button.disabled = true;
    });

    nextButton.disabled = false;
}

function showResult() {
    quiz.hidden = true;
    resultBox.hidden = false;
    scoreText.textContent = `You scored ${score} / ${questions.length}`;

    if (score === questions.length) {
        resultMessage.textContent = "Excellent! You got every answer right.";
    } else if (score >= 3) {
        resultMessage.textContent = "Good job! Keep practising.";
    } else {
        resultMessage.textContent = "Keep practising. You will improve!";
    }
}

function restartQuiz() {
    currentIndex = 0;
    score = 0;
    resultBox.hidden = true;
    quiz.hidden = false;
    loadQuestion(0);
}

nextButton.addEventListener("click", () => {
    if (currentIndex < questions.length - 1) {
        currentIndex++;
        loadQuestion(currentIndex);
    } else {
        showResult();
    }
});

restartButton.addEventListener("click", restartQuiz);

loadQuestion(0);
