

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    answer: 0,
    time: 10
  },
  {
    question: "Which tag is used for a paragraph?",
    options: ["<div>", "<p>", "<span>", "<h1>"],
    answer: 1,
    time: 10
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: 2,
    time: 10
  },
  {
    question: "What is JavaScript?",
    options: ["Programming Language", "Database", "Browser", "Server"],
    answer: 0,
    time: 10
  }
];

function* questionGenerator(data){
    for(let q of data){
        yield q;
    }
}

const iterator = questionGenerator(questions);
let currentQuestion = null;
let score = 0;
let timerId = null;


const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");


function loadNext(){
    try{
        const next = iterator.next();
        if(next.done){
            showFinalScore();
            return;
        }
        currentQuestion = next.value;
        renderQuestion(currentQuestion);
    }catch(err){
        console.error("Error loading question:", err);
    }
}


function renderQuestion(q){

    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";

    let locked = false; // closure 

    q.options.forEach((option, index)=>{
        const li = document.createElement("li");
        li.textContent = option;

        li.addEventListener("click", ()=>{

            if(locked) return;
            locked = true;

            clearInterval(timerId);

            if(index === q.answer){
                li.classList.add("correct");
                score++;
            } else {
                li.classList.add("wrong");
            }

            highlightCorrect(q.answer);
            nextBtn.style.display = "block";
        });

        optionsEl.appendChild(li);
    });

    startTimer(q.time);
}

function startTimer(seconds){

    clearInterval(timerId);

    let timeLeft = seconds;
    timerEl.textContent = `Time Left: ${timeLeft}s`;
    
    

    timerId = setInterval(()=>{
        timeLeft--;
        timerEl.textContent = `Time Left: ${timeLeft}s`;

        if(timeLeft <= 0){
            clearInterval(timerId);
            revealAnswer();
            nextBtn.style.display = "block";
        }

    },1000);
}

function highlightCorrect(answerIndex){
    optionsEl.children[answerIndex].classList.add("correct");
}

function revealAnswer(){
    highlightCorrect(currentQuestion.answer);
}

function showFinalScore(){
    questionEl.textContent = "Quiz Completed!";
    optionsEl.innerHTML = "";
    timerEl.textContent = "";
    scoreEl.textContent = `Your Score: ${score}/${questions.length}`;
    nextBtn.textContent = "Restart";
    nextBtn.style.display = "block";
}


nextBtn.addEventListener("click", ()=>{

    if(nextBtn.textContent === "Restart"){
        location.reload();
    } else {
        loadNext();
    }

});

loadNext();


