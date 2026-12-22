const questions = [
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Venus", "Mars", "Jupiter", "Mercury"],
        correct: 1
    },
    {
        question: "What is the biggest planet in our solar system?",
        answers: ["Earth", "Saturn", "Jupiter", "Neptune"],
        correct: 2
    },
    {
        question: "What is the name of the galaxy where we live?",
        answers: ["The Milky Way", "Andromeda", "Whirlpool", "Sombrero"],
        correct: 0
    },
    {
        question: "How long does Earth take to orbit the Sun?",
        answers: ["One day", "One month", "One year", "One week"],
        correct: 2
    },
    {
        question: "Which object gives Earth its heat and light?",
        answers: ["The Moon", "The Sun", "Mars", "A comet"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const quizCard = document.getElementById("quiz-card");
const resultsCard = document.getElementById("results-card");
const questionCount = document.getElementById("question-count");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.getElementById("progress-bar");
const questionLabel = document.getElementById("question-label");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const nextButton = document.getElementById("next-button");
const scoreDisplay = document.getElementById("score");

function showQuestion() {
    answered = false;
    nextButton.disabled = true;

    const progress = ((currentQuestion + 1) / questions.length) * 100;
    const item = questions[currentQuestion];

    questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    progressPercent.textContent = `${progress}%`;
    progressBar.style.width = `${progress}%`;
    questionLabel.textContent = currentQuestion === 0 ? "Ready for launch?" : "Keep exploring!";
    questionText.textContent = item.question;
    answersContainer.innerHTML = "";

    item.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.type = "button";
        button.textContent = answer;
        button.addEventListener("click", () => chooseAnswer(index));
        answersContainer.appendChild(button);
    });
}

function chooseAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    const buttons = [...answersContainer.children];
    const correctIndex = questions[currentQuestion].correct;

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score += 10;
        scoreDisplay.textContent = score;
    }

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    quizCard.classList.add("hidden");
    resultsCard.classList.remove("hidden");

    document.getElementById("final-score").textContent = score;

    const message = document.getElementById("result-message");
    if (score === 50) {
        document.getElementById("result-title").textContent = "Perfect!";
        message.textContent = "You are a true space expert!";
    } else if (score >= 30) {
        document.getElementById("result-title").textContent = "Great job!";
        message.textContent = "You know your way around the solar system!";
    } else {
        document.getElementById("result-title").textContent = "Good try!";
        message.textContent = "Keep exploring and try again!";
    }
}

document.getElementById("restart-button").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    scoreDisplay.textContent = "0";
    resultsCard.classList.add("hidden");
    quizCard.classList.remove("hidden");
    showQuestion();
});

const homeScreen = document.getElementById("home-screen");
const gameScreen = document.getElementById("game-screen");

document.getElementById("start-button").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    scoreDisplay.textContent = "0";
    homeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    showQuestion();
});

// Portfolio navigation: toggle the mobile menu and close it after a link is chosen.
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.textContent = "☰";
        });
    });
}

// Step 3: add subtle portfolio animations and navigation interactions.
const revealItems = document.querySelectorAll(
    ".hero-copy, .hero-art, .section-label, .section-title, .about-grid, .skill-card, .project-card, .timeline article, .service-grid article, .contact-section"
);

revealItems.forEach((item) => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("revealed"));
}

// Highlight the navigation link for the section closest to the top.
const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-links a")];

function updateActiveNavigation() {
    let activeId = "hero";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
            activeId = section.id;
        }
    });

    navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
updateActiveNavigation();

// Gentle portrait and floating-tag parallax on desktop.
const heroArt = document.querySelector(".hero-art");

if (heroArt && window.matchMedia("(pointer: fine)").matches) {
    heroArt.addEventListener("pointermove", (event) => {
        const rect = heroArt.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        heroArt.style.setProperty("--parallax-x", `${x * 10}px`);
        heroArt.style.setProperty("--parallax-y", `${y * 10}px`);
    });

    heroArt.addEventListener("pointerleave", () => {
        heroArt.style.setProperty("--parallax-x", "0px");
        heroArt.style.setProperty("--parallax-y", "0px");
    });
}

// Step 4: handle the portfolio contact form locally.
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const status = document.getElementById("form-status");
        if (status) {
            status.textContent = "Thanks! Your message is ready for Alex.";
        }

        contactForm.reset();
    });
}
