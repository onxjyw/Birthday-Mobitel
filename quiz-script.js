// --- YOUR DATA VAULT ---
// Customize the text below with your actual inside joke questions!
const quizDatabase = [
    {
        question: "",
        answers: [
            ".",
            ".",
            "."
        ],
        correctIndex: 0, // 0 = A, 1 = B, 2 = C. (Pick which one forces her to admit it!)
        taunt: "."
    },
    {
        question: "'",
        answers: [
            ".",
            ".",
            "."
        ],
        correctIndex: 0,
        taunt: "."
    },
    {
        question: "",
        answers: [
            ".",
            ".",
            "."
        ],
        correctIndex: 0,
        taunt: "."
    }
];

let currentQuestionIndex = 0;

function loadQuestion() {
    const quizContainer = document.getElementById("quiz-container");
    const questionText = document.getElementById("quiz-question");
    const trackText = document.getElementById("progress-track");
    const choicesGrid = document.getElementById("choices-grid");
    const feedback = document.getElementById("feedback-panel");

    // Clear old state
    quizContainer.classList.remove("system-alarm-flash");
    feedback.textContent = "";
    choicesGrid.innerHTML = "";

    let currentData = quizDatabase[currentQuestionIndex];
    trackText.textContent = `QUESTION: ${currentQuestionIndex + 1} / ${quizDatabase.length}`;
    questionText.textContent = currentData.question;

    // Build choice buttons dynamically
    currentData.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.className = "cyber-btn";
        btn.innerHTML = `<span class="btn-text">${String.fromCharCode(65 + index)}. ${answer}</span><span class="btn-scan-line"></span>`;
        btn.onclick = () => verifyAnswer(index);
        choicesGrid.appendChild(btn);
    });
}

function verifyAnswer(selectedIndex) {
    const currentData = quizDatabase[currentQuestionIndex];
    const feedback = document.getElementById("feedback-panel");
    const quizContainer = document.getElementById("quiz-container");

    if (selectedIndex === currentData.correctIndex) {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizDatabase.length) {
            loadQuestion();
        } else {
            // SUCCESS! Moving to Stage 3 (Group Reveal)
            feedback.style.color = "#00ff66";
            feedback.textContent = "ACCESS GRANTED. ACCESSING VAULT...";
            setTimeout(() => {
                window.location.href = "reveal.html"; // This will be our Stage 3 file!
            }, 1200);
        }
    } else {
        // WRONG ANSWER: Trigger visual alarm and snarky comment
        quizContainer.classList.remove("system-alarm-flash");
        void quizContainer.offsetWidth; // Exploit to force browser to reset animation css
        quizContainer.classList.add("system-alarm-flash");
        
        feedback.style.color = "#ff3344";
        feedback.textContent = `⚠️ ${currentData.taunt}`;
    }
}

// Fire it off when she hits the page
window.onload = loadQuestion;