// 1. Expanded Question Pool (15 Questions)
const questionPool = [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "High Tech Markup Language"], correct: 0 },
    { question: "Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], correct: 3 },
    { question: "What does CSS stand for?", options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading System Sheets", "Control Style Sheets"], correct: 1 },
    { question: "Which year was JavaScript launched?", options: ["1996", "1995", "1994", "None of the above"], correct: 1 },
    { question: "What is the correct HTML element for the largest heading?", options: ["<heading>", "<h6>", "<h1>", "<head>"], correct: 2 },
    { question: "Which HTML attribute is used to define inline styles?", options: ["font", "styles", "class", "style"], correct: 3 },
    { question: "How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "create myFunction()"], correct: 0 },
    { question: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World')", "alertBox('Hello World')", "alert('Hello World')", "msgBox('Hello World')"], correct: 2 },
    { question: "Which property is used to change the background color in CSS?", options: ["color", "bgcolor", "background-color", "canvas-color"], correct: 2 },
    { question: "How do you write an IF statement in JavaScript?", options: ["if i = 5 then", "if (i == 5)", "if i == 5", "if i = 5"], correct: 1 },
    { question: "Which character is used to indicate an end tag in HTML?", options: ["*", "<", "/", "^"], correct: 2 },
    { question: "How do you add a comment in JavaScript?", options: ["'This is a comment", "", "// This is a comment", "* This is a comment"], correct: 2 },
    { question: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], correct: 2 },
    { question: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], correct: 2 },
    { question: "Is JavaScript case-sensitive?", options: ["No", "Yes", "Only in variables", "Only in functions"], correct: 1 }
];

let activeQuizQuestions = []; // Will hold the 5 random questions
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const startScreen = document.getElementById('start-screen');
const quizContent = document.getElementById('quiz-content');
const resultScreen = document.getElementById('result-screen');
const optionsContainer = document.getElementById('options-container');
const questionText = document.getElementById('question-text');
const questionNumberText = document.getElementById('question-number');

// 2. Randomization Logic (Fisher-Yates Shuffle)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function prepareQuiz() {
    // Shuffle the entire pool and pick the first 5
    const shuffledPool = shuffleArray([...questionPool]);
    activeQuizQuestions = shuffledPool.slice(0, 5);
    
    currentQuestionIndex = 0;
    score = 0;
    
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizContent.classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    selectedOption = null;
    nextBtn.classList.add('hidden');
    
    const currentQuestion = activeQuizQuestions[currentQuestionIndex];
    questionNumberText.innerText = `Question ${currentQuestionIndex + 1} of 5`;
    questionText.innerText = currentQuestion.question;
    
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.onclick = () => selectOption(index, button);
        optionsContainer.appendChild(button);
    });
}

function selectOption(index, button) {
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    selectedOption = index;
    nextBtn.classList.remove('hidden');
}

nextBtn.onclick = () => {
    if (selectedOption === activeQuizQuestions[currentQuestionIndex].correct) {
        score++;
    }
    
    currentQuestionIndex++;
    if (currentQuestionIndex < 5) {
        loadQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    quizContent.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    document.getElementById('score').innerText = score;
    document.getElementById('total').innerText = 5;
}

startBtn.onclick = prepareQuiz;