
// =================================
// CYBER SAFETY QUIZ
// =================================

const questions = [
    {
        question: "What should you do if you receive a suspicious link?",
        options: [
            "Open it immediately",
            "Avoid opening it",
            "Share it with friends"
        ],
        answer: 1
    },

    {
        question: "Which is an example of a strong password?",
        options: [
            "123456",
            "password",
            "A long and unique password"
        ],
        answer: 2
    },

    {
        question: "What should you do if someone bullies you online?",
        options: [
            "Reply with rude comments",
            "Report it and tell a trusted adult",
            "Share your password"
        ],
        answer: 1
    }
];

// Quiz elements
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizResult = document.getElementById("quiz-result");
const quizProgress = document.getElementById("quiz-progress");
const nextButton = document.getElementById("next-question");

// Quiz variables
let currentQuestion = 0;
let score = 0;
let answered = false;
let quizFinished = false;

// Display a question
function showQuestion() {

    answered = false;
    quizFinished = false;

    const current = questions[currentQuestion];

    quizQuestion.textContent = current.question;

    quizProgress.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    quizResult.textContent = "";

    nextButton.hidden = true;

    quizOptions.innerHTML = "";

    current.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", function() {
            checkAnswer(index, button);
        });

        quizOptions.appendChild(button);

    });

}

// Check the selected answer
function checkAnswer(selectedIndex, selectedButton) {

    if (answered) {
        return;
    }

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;

    const allOptions =
        quizOptions.querySelectorAll(".quiz-option");

    allOptions.forEach(function(button) {
        button.disabled = true;
    });

    if (selectedIndex === correctAnswer) {

        score++;

        quizResult.textContent =
            "Correct! Great job. You made a safe choice.";

        selectedButton.style.borderColor = "#00ff99";
        selectedButton.style.background = "#10352d";

    } else {

        quizResult.textContent =
            "Not quite! Review the safety advice and try the next question.";

        selectedButton.style.borderColor = "#ff5555";
        selectedButton.style.background = "#351820";

        allOptions[correctAnswer].style.borderColor = "#00ff99";
    }

    if (currentQuestion === questions.length - 1) {

        nextButton.textContent = "See Final Score";

    } else {

        nextButton.textContent = "Next Question →";

    }

    nextButton.hidden = false;

}

// Move to the next question
nextButton.addEventListener("click", function() {

    if (quizFinished) {
        restartQuiz();
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showFinalScore();

    }

});

// Display final score
function showFinalScore() {
    quizFinished = true;

    quizProgress.textContent = "Quiz Completed!";

    quizQuestion.textContent =
        "You have completed the Cyber Safety Quiz!";

    quizOptions.innerHTML = "";

    quizResult.textContent =
        `Your Final Score: ${score} out of ${questions.length}`;

    nextButton.textContent = "Try Again";

    nextButton.hidden = false;

}

// Restart the quiz
function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    quizFinished = false;

    showQuestion();

}

// Start the quiz
showQuestion();

// =================================
// CYBER SAFETY CHAT ASSISTANT
// =================================

const chatPanel = document.getElementById("chat-panel");
const chatLauncher = document.getElementById("chat-launcher");
const chatClose = document.getElementById("chat-close");
const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const chatStatus = document.getElementById("chat-status");
const chatHistory = [];

function addChatMessage(text, sender) {
    const message = document.createElement("p");
    message.className = `chat-message chat-message-${sender}`;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function openChat() {
    chatPanel.hidden = false;
    chatLauncher.setAttribute("aria-expanded", "true");
    chatInput.focus();

    if (chatMessages.childElementCount === 0) {
        addChatMessage(
            "Hi! I can help with phishing, passwords, privacy, scams, and other online safety questions.",
            "assistant"
        );
    }
}

function closeChat() {
    chatPanel.hidden = true;
    chatLauncher.setAttribute("aria-expanded", "false");
    chatLauncher.focus();
}

chatLauncher.addEventListener("click", openChat);
chatClose.addEventListener("click", closeChat);

chatForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message || chatSend.disabled) {
        return;
    }

    addChatMessage(message, "user");
    chatHistory.push({ role: "user", content: message });
    chatInput.value = "";
    chatSend.disabled = true;
    chatStatus.textContent = "Thinking...";

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: chatHistory.slice(-8) })
        });
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "The assistant could not reply.");
        }

        addChatMessage(result.reply, "assistant");
        chatHistory.push({ role: "assistant", content: result.reply });
        chatStatus.textContent = "";
    } catch (error) {
        chatStatus.textContent = error.message;
    } finally {
        chatSend.disabled = false;
        chatInput.focus();
    }
});
