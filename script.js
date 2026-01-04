const questions = [
    {
        question: "What is the largest internal organ in the human body?",
        answers:[
            { text: "Heart", correct: false},
            { text: "Lungs", correct: false},
            { text: "Liver", correct: true},
            { text: "Kidneys", correct: false},
        ]
    },
    {
        question: "What is the largest ocean on Earth?",
        answers:[
            { text: "Atlantic Ocean", correct: false},
            { text: "Indian Ocean", correct: false},
            { text: "Arctic Ocean", correct: false},
            { text: "Pacific Ocean", correct: true},
        ]
    },
    {
        question: "Which is the largest continent on Earth?",
        answers:[
            { text: "Europe", correct: false},
            { text: "Australia", correct: false},
            { text: "Asia", correct: true},
            { text: "South America", correct: false},
        ]
    },
    {
        question: "Which country has the most time zones?",
        answers:[
            { text: "Russia", correct: false},
            { text: "USA", correct: false},
            { text: "France", correct: true},
            { text: "China", correct: false},
        ]
    },
    {
        question: "Which number has no Roman numeral?",
        answers:[
            { text: "0", correct: true},
            { text: "100", correct: false},
            { text: "500", correct: false},
            { text: "1000", correct: false},
        ]
    },
    {
        question: "Which human sense is most powerful?",
        answers:[
            { text: "Sight", correct: false},
            { text: "Hearing", correct: false},
            { text: "Touch", correct: false},
            { text: "Smell", correct: true},
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers:[
            { text: "Venus", correct: false},
            { text: "Jupiter", correct: false},
            { text: "Mars", correct: true},
            { text: "Saturn", correct: false},
        ]
    },
    {
        question: "Which animal has three hearts?",
        answers:[
            { text: "Octopus", correct: true},
            { text: "Dolphin", correct: false},
            { text: "Crocodile", correct: false},
            { text: "Seahorse", correct: false},
        ]
    },
    {
        question: "What does “404” originally signify on the web?",
        answers:[
            { text: "Server crash", correct: false},
            { text: "Page not found", correct: true},
            { text: "File deleted", correct: false},
            { text: "Permission denied", correct: false},
        ]
    },
    {
        question: "What was the first animated movie ever made?",
        answers:[
            { text: "Snow White", correct: false},
            { text: "Toy Story", correct: false},
            { text: "Mickey Mouse", correct: false},
            { text: "Fantasmagorie", correct: true},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.
    question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);    
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct ==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.
    length}!` ;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})
startQuiz();
