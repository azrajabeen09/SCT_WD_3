const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "Hyper Text Marketing Language",
            "Hyper Tool Multi Language"
        ],
        answer: "Hyper Text Markup Language"
    },
     {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "JQuery", "XML"],
        answer: "CSS"
    },
     {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        answer: "Django"
    },
     {
        question: "Which is used for database?",
        options: ["MySQL", "HTML", "CSS", "JS"],
        answer: "MySQL"
    },
     {
        question: "Which of the following is correct about JavaScript?",
        options: [
            "JavaScript is an Object-Based language.",
            "JavaScript is Assembly-language.",
            "JavaScript is an Object-Oriented language.",
            "JavaScript is a High-level language."
        ],
        answer: "JavaScript is an Object-Based language.",
     }
];
let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result");
const quizBox = document.getElementById("quiz");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

function loadQuestion() {
    const current = quizData[currentIndex];
    questionEl.innerText = current.question;

    optionsEl.innerHTML = '';
    nextBtn.disabled = true;

    current.options.forEach(option =>{
        const label = document.createElement("label");
        label.classList.add("option");

        label.innerHTML = ` <input type="radio" name="option" value="${option}" > ${option} `;
        optionsEl.appendChild(label);
    });
     const radioButtons = document.querySelectorAll('input[name="option"]');

    radioButtons.forEach(radio => {
        radio.addEventListener("change", () => {
            nextBtn.disabled = false;
        });
    });
    updateProgress();
}
function updateProgress() {
    const progressPercent = ((currentIndex + 0) / quizData.length) * 100;

    progressBar.style.width = `${progressPercent}%`;

    progressText.innerText = `Question ${currentIndex + 1} of ${quizData.length}`;
}
function nextQuestion() {
    const selected = document.querySelector('input[name="option"]:checked');

    if(selected.value === quizData[currentIndex].answer){
        score++;
    }
    currentIndex++;

    if(currentIndex < quizData.length){
        loadQuestion();
    }
    else{
        showResult();
    }
}
function showResult() {
    quizBox.style.display = "none";
    resultBox.style.display = "block";

    progressBar.style.width = "100%";
    progressText.innerText = "completed";

    scoreText.innerText = `You scored ${score} out of ${quizData.length}`;
}
function restartQuiz() {
    currentIndex = 0;
    score = 0;

    resultBox.style.display = "none";
    quizBox.style.display = "block";

    loadQuestion();
}
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

loadQuestion();