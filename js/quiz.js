const BACKEND_URL = "http://localhost:5000/api";

let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = []; 
let selectedCategory = "";

document.addEventListener("DOMContentLoaded", () => {
    // Sahifadagi barcha yo'nalish tugmalarini ushlab olish
    const categoryButtons = document.querySelectorAll(".category-btn, button");
    
    categoryButtons.forEach(button => {
        if (button.innerText.trim().toUpperCase() !== "CHIQISH") {
            button.addEventListener("click", (e) => {
                const buttonText = e.target.innerText.trim();
                // "INGLIZ TILI" -> "ingliz_tili" ko'rinishiga o'tkazish
                const categoryKey = buttonText.toLowerCase().replace(/ /g, "_");
                
                startQuiz(categoryKey);
            });
        }
    });

    const nextButton = document.getElementById("next-btn");
    if (nextButton) {
        nextButton.addEventListener("click", nextQuestion);
    }
});

// Testni boshlash (Backend-dan fetch orqali yuklash)
async function startQuiz(category) {
    selectedCategory = category;
    userAnswers = [];
    currentQuestionIndex = 0;

    try {
        const response = await fetch(`${BACKEND_URL}/questions/${category}`);
        
        if (!response.ok) {
            throw new Error("Bu yo'nalish bo'yicha savollar topilmadi yoki server o'chiq!");
        }
        
        currentQuestions = await response.json();
        shuffleArray(currentQuestions); 

        // Ekranlarni almashtirish
        const selectScreen = document.getElementById("category-screen") || document.querySelector(".selection-screen");
        const quizScreen = document.getElementById("quiz-screen") || document.querySelector(".quiz-screen");
        
        if (selectScreen && quizScreen) {
            selectScreen.style.display = "none";
            quizScreen.style.display = "block";
        }

        showQuestion();
    } catch (error) {
        alert(error.message);
    }
}

// Savolni ekranga chiqarish
function showQuestion() {
    const questionElement = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");
    const nextButton = document.getElementById("next-btn");

    if (nextButton) nextButton.style.display = "none";

    if (currentQuestionIndex >= currentQuestions.length) {
        submitQuizResults();
        return;
    }

    const currentQuestion = currentQuestions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.q; 
    optionsContainer.innerHTML = "";

    let options = [...currentQuestion.o];
    shuffleArray(options);

    options.forEach(option => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        
        button.addEventListener("click", () => selectOption(button, option, currentQuestion.id));
        optionsContainer.appendChild(button);
    });
}

// Variant bosilganda vizual ko'k rang berib turish
function selectOption(selectedButton, option, questionId) {
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(btn => {
        btn.disabled = true; 
        btn.style.opacity = "0.6";
    });

    selectedButton.style.opacity = "1";
    selectedButton.style.backgroundColor = "#007bff"; 
    selectedButton.style.color = "white";

    userAnswers.push({ 
        questionId: questionId, 
        userAnswer: option 
    });

    const nextButton = document.getElementById("next-btn");
    if (nextButton) nextButton.style.display = "block";
}

function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

// Natijalarni backend-ga yuborish va tekshirish
async function submitQuizResults() {
    const questionElement = document.getElementById("question-text");
    if (questionElement) questionElement.innerText = "Natijalar hisoblanmoqda...";

    try {
        const response = await fetch(`${BACKEND_URL}/check-answers`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: localStorage.getItem("username") || "Talaba", 
                category: selectedCategory,
                answers: userAnswers
            })
        });

        const resultData = await response.json(); 

        localStorage.setItem("quizScore", resultData.score);
        localStorage.setItem("totalQuestions", resultData.total);

        window.location.href = "result.html";
    } catch (error) {
        alert("Xatolik yuz berdi: " + error.message);
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[array[j]]] = [array[j], array[array[i]]];
    }
}