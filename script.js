const quizData = [
  {
    question: "What is the capital of Bangladesh?",
    a: "Dhaka",
    b: "Chittagong",
    c: "Sylhet",
    d: "Khulna",
    correct: "a"
  },
  {
    question: "Which language is primarily used for web development?",
    a: "Python",
    b: "JavaScript",
    c: "C++",
    d: "Java",
    correct: "b"
  },
  {
    question: "Who invented the light bulb?",
    a: "Tesla",
    b: "Newton",
    c: "Edison",
    d: "Einstein",
    correct: "c"
  },
];

let currentQuiz = 0;
let score = 0;
let selectedAnswer = null;

const questionEl = document.getElementById("question");
const answerBtns = document.querySelectorAll(".answer-btn");
const nextBtn = document.getElementById("next-btn");

function loadQuiz() {
  deselectAnswers();
  nextBtn.classList.remove("show");
  selectedAnswer = null;

  const currentQuizData = quizData[currentQuiz];
  questionEl.textContent = currentQuizData.question;
  answerBtns[0].textContent = currentQuizData.a;
  answerBtns[1].textContent = currentQuizData.b;
  answerBtns[2].textContent = currentQuizData.c;
  answerBtns[3].textContent = currentQuizData.d;
}

function deselectAnswers() {
  answerBtns.forEach(btn => btn.classList.remove("selected"));
}

function selectAnswer(id) {
  deselectAnswers();
  selectedAnswer = id;
  document.getElementById(id).classList.add("selected");
  nextBtn.classList.add("show");
}

function nextQuestion() {
  if (!selectedAnswer) return;

  if (selectedAnswer === quizData[currentQuiz].correct) {
    score++;
  }

  currentQuiz++;

  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    showResults();
  }
}

function showResults() {
  const quiz = document.getElementById("quiz");
  quiz.innerHTML = `<h2>You scored ${score} out of ${quizData.length}!</h2>
                    <button onclick="location.reload()">Restart Quiz</button>`;
}

loadQuiz();
