// dom elements
const startscr = document.getElementById('startscreen');
const quizscr = document.getElementById('qscreen');
const resultscr = document.getElementById('resultsc;reen')
const startbtn = document.getElementById('startbtn');
const qtext = document.getElementById('qtext');
const anscon = document.getElementById('answercon');
const curqestspan = document.getElementById('currentq');
const totalqesspan = document.getElementById('totalq');
const scorespan = document.getElementById('score');
const finalscorespan = document.getElementById('finalscore');
const maxscorespan = document.getElementById('maxscore');
const resultmsg = document.getElementById('resultmsg');
const restartbtn = document.getElementById('restartbtn');
const progbar = document.getElementById('progress');



const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];



// quiz state vars
let currentqindex = 0;
let score = 0;
let annswerdisabled = false;


totalqesspan.textContent = quizQuestions.length;
maxscorespan.textContent = quizQuestions.length;

startbtn.addEventListener('click', startquiz)
restartbtn.addEventListener('click', restartquiz)



function startquiz(){
    console.log('quiz started')
}



function restartquiz(){
    console.log('quiz restarted')
}


















































