const allQuestions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "CSS"
  },
  {
    question: "Which is used for web app logic?",
    options: ["CSS", "HTML", "JavaScript", "Bootstrap"],
    answer: "JavaScript"
  },
  {
    question: "Which method shows output in console?",
    options: ["print()", "console.log()", "alert()", "document.write()"],
    answer: "console.log()"
  },
  {
    question: "Which tag is used for JavaScript?",
    options: ["<script>", "<js>", "<javascript>", "<code>"],
    answer: "<script>"
  },
  {
    question: "What is localStorage?",
    options: [
      "Browser Storage",
      "Server Storage",
      "Cloud Storage",
      "CSS Storage"
    ],
    answer: "Browser Storage"
  },
  {
    question: "Which symbol is used for comments in JS?",
    options: ["//", "#", "<!-- -->", "**"],
    answer: "//"
  }
];

let selectedQuestions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";
let currentMobile = "";
let timer;
let timeLeft = 20;

function getAllUsersData() {
  return JSON.parse(localStorage.getItem("quizUsers")) || {};
}

function saveAllUsersData(data) {
  localStorage.setItem("quizUsers", JSON.stringify(data));
}

function loginUser() {
  const mobile = document.getElementById("mobileNumber").value.trim();

  if (mobile.length !== 10 || isNaN(mobile)) {
    alert("Please enter valid 10 digit mobile number");
    return;
  }

  currentMobile = mobile;
  showHistory();
}

function showHistory() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("resultBox").classList.add("hidden");
  document.getElementById("historyBox").classList.remove("hidden");

  const allData = getAllUsersData();
  const history = allData[currentMobile] || [];

  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML = "<p>No previous quiz history found</p>";
    return;
  }

  history.reverse().forEach(item => {
    historyList.innerHTML += `
            <div class="history-item">
                <p><strong>Score:</strong> ${item.score}/5</p>
                <p><strong>Date:</strong> ${item.date}</p>
            </div>
        `;
  });
}

function startNewQuiz() {
  selectedQuestions = [...allQuestions]
    .sort(() => 0.5 - Math.random())
    .slice(0, 5);

  currentQuestion = 0;
  score = 0;

  document.getElementById("historyBox").classList.add("hidden");
  document.getElementById("resultBox").classList.add("hidden");
  document.getElementById("quizBox").classList.remove("hidden");

  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 20;
  startTimer();

  selectedAnswer = "";

  document.getElementById("questionCount").innerText =
    `Question ${currentQuestion + 1} / 5`;

  document.getElementById("questionText").innerText =
    selectedQuestions[currentQuestion].question;

  const optionsBox = document.getElementById("optionsBox");
  optionsBox.innerHTML = "";

  selectedQuestions[currentQuestion].options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.innerText = option;

    btn.onclick = () => {
      document.querySelectorAll(".option-btn")
        .forEach(btn => btn.classList.remove("selected"));

      btn.classList.add("selected");
      selectedAnswer = option;
    };

    optionsBox.appendChild(btn);
  });
}

function nextQuestion() {
  if (selectedAnswer === selectedQuestions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < 5) {
    loadQuestion();
  } else {
    finishQuiz();
  }
}

function startTimer() {
  document.getElementById("timer").innerText = `⏰ ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;

    document.getElementById("timer").innerText = `⏰ ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function finishQuiz() {
  clearInterval(timer);

  document.getElementById("quizBox").classList.add("hidden");
  document.getElementById("resultBox").classList.remove("hidden");

  document.getElementById("finalScore").innerText = `${score} / 5`;

  const allData = getAllUsersData();

  if (!allData[currentMobile]) {
    allData[currentMobile] = [];
  }

  allData[currentMobile].push({
    score: score,
    date: new Date().toLocaleString()
  });

  saveAllUsersData(allData);
}

function logoutUser() {
  currentMobile = "";
  document.getElementById("historyBox").classList.add("hidden");
  document.getElementById("loginBox").classList.remove("hidden");
}