// dom elements
const startscr = document.getElementById('startscreen');
const quizscr = document.getElementById('qscreen');
const resultscn = document.getElementById('resultscn')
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
    // console.log('quiz started') 
    // reset vars
    currentqindex = 0;
    score =  0;
    scorespan.textContent = 0;

    startscr.classList.remove('active');
    quizscr.classList.add('active');

    showq()
}

function showq(){
  // reset state
  annswerdisabled = false

  const currentq = quizQuestions[currentqindex]

  curqestspan.textContent = currentqindex + 1

  const progper = (currentqindex / quizQuestions.length) * 100;
  progbar.style.width = progper + "%"
  //  50%
  qtext.textContent = currentq.question

  //  todo: explain this in second
  anscon.innerHTML = "";

  currentq.answers.forEach(answers => {
    const button = document.createElement("button")
    button.textContent = answers.text
    button.classList.add("answerbtn")

    // what is a dataset = poperty of element that 
    // allows you to store custom data
    button.dataset.correct = answers.correct

    button.addEventListener("click" ,selectanswer)

    anscon.appendChild(button)
  })

}


function selectanswer(event){
  // opptimazation check
  if(annswerdisabled) return

  annswerdisabled = true

  const selbtn = event.target;
  const iscor = selbtn.dataset.correct === "true";

  Array.from(anscon.children).forEach((button) => {
    if(button.dataset.correct ==="true"){
      button.classList.add("correct");
    } else if (button === selbtn){
      button.classList.add("incorrect");
    }
  });

  if(iscor) {
    score++;
    scorespan.textContent = score
  }

  setTimeout(() => {
    currentqindex++;
//  check if ther are more questions 
    if(currentqindex < quizQuestions.length){
      showq();
    } else {
      showres;
    }
  },1500);
}


function showres(){
  quizscr.classList.remove("active");
  resultscn.classList.add("active");

  finalscorespan.textContent = score;

  const per = (score/quizQuestions.length) * 100;

   if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}


function restartquiz(){
  
    resultscn.classList.remove("active")

    startquiz()
} 






 












































