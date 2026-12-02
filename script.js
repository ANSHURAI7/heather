
// ===================================
// 1. SCREEN NAVIGATION
// ===================================

function goTo(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ===================================
// 2. OPEN THE GIFT
// ===================================

function openGift() {
    goTo("screen2");

    // Try to start music after the user's click
    const music = document.getElementById("bgMusic");

    if (music.paused) {
        music.play().then(() => {
            updateMusicButton();
        }).catch(() => {
            console.log("Tap Play Music to start.");
        });
    }
}
// ===================================
// VIRTUAL HOODIE TOGGLE
// ===================================

let isHoodieOn = false;

function toggleHoodie() {
    isHoodieOn = !isHoodieOn;

    const container = document.querySelector(".container");
    const hoodieIcon = document.getElementById("hoodieIcon");
    const hoodieTitle = document.getElementById("hoodieTitle");
    const hoodieHint = document.getElementById("hoodieHint");
    const hoodieTag = document.getElementById("hoodieTag");

    if (isHoodieOn) {
        container.classList.add("cozy-mode");
        hoodieIcon.textContent = "🧣";
        hoodieTitle.textContent = "Cozy mode activated 🧣";
        hoodieHint.textContent = "Warmth level: 100% ✨ (Tap again to take off)";
        hoodieTag.textContent = "COZY MODE ON";
        sendLove();
    } else {
        container.classList.remove("cozy-mode");
        hoodieIcon.textContent = "🧥";
        hoodieTitle.textContent = "Your Virtual Hoodie";
        hoodieHint.textContent = "Tap the hoodie to put it on 👆";
        hoodieTag.textContent = "A LITTLE WARMTH FOR YOU";
    }
}

// ===================================
// 3. BACKGROUND MUSIC
// ===================================

// SEND SOME LOVE INTERACTION

function sendLove() {

    const emojis = ["💗", "💕", "💖", "❤️", "🌸", "✨"];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("span");

        heart.className = "love-burst";

        heart.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

// ===================================
// 4. REASONS WHY THEY ARE SPECIAL
// ===================================

const reasons = [
    "Your smile can make even an ordinary day beautiful. 🌸",

    "Talking to you makes time pass too quickly. 💗",

    "You have a way of making little things feel special. ✨",

    "You deserve all the happiness in this world. 🦋",

    "And honestly, just being YOU is pretty amazing. ❤️"
];

let currentReason = 0;

function nextReason() {

    const reasonText = document.getElementById("reasonText");
    const counter = document.getElementById("counter");

    if (currentReason < reasons.length) {

        reasonText.style.opacity = 0;

        setTimeout(() => {

            reasonText.textContent = reasons[currentReason];

            reasonText.style.opacity = 1;

            currentReason++;

            counter.textContent =
                currentReason + " / " + reasons.length;

            if (currentReason === reasons.length) {
                document.querySelector("#screen4 .primary-btn")
                    .textContent = "Open your final surprise 💌";
            }

        }, 300);

    } else {
        goTo("screen5");
        createHeartBurst();
    }
}


// ===================================
// 5. FLOATING HEARTS
// ===================================

const heartsBg = document.getElementById("heartsBg");

function createHeart() {

    const heart = document.createElement("span");

    const symbols = ["💗", "💕", "💖", "🌸", "✨"];

    heart.className = "floating-heart";

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    const duration = 5 + Math.random() * 5;

    heart.style.animationDuration = duration + "s";

    heartsBg.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Create hearts continuously
setInterval(createHeart, 700);


// ===================================
// 6. FINAL HEART ANIMATION
// ===================================

function createHeartBurst() {

    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 100);
    }
}


// ===================================
// 7. RESTART EXPERIENCE
// ===================================

function restart() {
    currentReason = 0;
    isHoodieOn = false;

    document.querySelector(".container").classList.remove("cozy-mode");
    document.getElementById("hoodieIcon").textContent = "🧥";
    document.getElementById("hoodieTitle").textContent = "Your Virtual Hoodie";
    document.getElementById("hoodieHint").textContent = "Tap the hoodie to put it on 👆";
    document.getElementById("hoodieTag").textContent = "A LITTLE WARMTH FOR YOU";

    document.getElementById("reasonText").textContent =
        "Tap below to discover something...";
    document.getElementById("counter").textContent = "0 / 5";

    document.querySelector("#screen4 .primary-btn")
        .textContent = "Tell me more 💗";

    goTo("screen1");
}