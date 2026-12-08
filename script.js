/* BIRTHDAY SURPRISE WEBSITE */

/* PASSWORD DOTS */
function updatePasswordDots() {
    const input = document.getElementById("password");
    if (!input) return;

    document.querySelectorAll("#passwordDots span").forEach((dot, index) => {
        dot.classList.toggle("filled", index < input.value.length);
    });
}

/* PASSWORD KEYPAD */
function pressNumber(number) {
    const input = document.getElementById("password");
    const error = document.getElementById("error");

    if (!input || input.value.length >= 8) return;

    input.value += number;
    if (error) error.textContent = "";
    updatePasswordDots();
}

function clearPassword() {
    const input = document.getElementById("password");
    const error = document.getElementById("error");

    if (input) input.value = "";
    if (error) error.textContent = "";
    updatePasswordDots();
}

function deleteNumber() {
    const input = document.getElementById("password");
    if (!input) return;

    input.value = input.value.slice(0, -1);
    updatePasswordDots();
}

/* UNLOCK + BACKGROUND MUSIC */
let isUnlocking = false;

function unlock() {
    const correctPassword = "11122002";
    const input = document.getElementById("password");
    const lockScreen = document.getElementById("lockScreen");
    const giftScreen = document.getElementById("giftScreen");
    const error = document.getElementById("error");

    if (!input || !lockScreen || !giftScreen || isUnlocking) return;

    if (input.value === correctPassword) {
        isUnlocking = true;
        if (error) error.textContent = "";

        /* START BIRTHDAY SONG AFTER CORRECT PASSWORD */
        let music = document.getElementById("bgMusic");

        if (!music) {
            music = document.createElement("audio");
            music.id = "bgMusic";
            music.src = "birthday-song.mp3";
            music.loop = true;
            music.preload = "auto";
            document.body.appendChild(music);
        }

        music.volume = 0.5;
        music.currentTime = 0;

        music.play().catch(error => {
            console.log("Music playback error:", error);
        });

        lockScreen.style.transition = "opacity .8s ease";
        lockScreen.style.opacity = "0";

        setTimeout(() => {
            lockScreen.style.display = "none";
            window.scrollTo(0, 0);

            giftScreen.style.display = "flex";
            giftScreen.style.visibility = "visible";
            giftScreen.style.opacity = "0";

            requestAnimationFrame(() => {
                giftScreen.style.transition = "opacity .8s ease";
                giftScreen.style.opacity = "1";
            });

            isUnlocking = false;
        }, 850);

    } else {
        if (error) error.textContent = "Incorrect password! Try again ❤️";
        input.value = "";
        updatePasswordDots();

        const panel = document.querySelector(".vault-content");
        if (panel) {
            panel.classList.remove("wrong-password");
            void panel.offsetWidth;
            panel.classList.add("wrong-password");
        }
    }
}

/* GIFT OPENING */
let giftAlreadyOpened = false;

function openGift() {
    if (giftAlreadyOpened) return;

    const giftScreen = document.getElementById("giftScreen");
    const birthdayPage = document.getElementById("birthdayPage");
    const giftBox = document.querySelector(".gift-screen .gift-box");

    if (!giftScreen || !birthdayPage) return;

    giftAlreadyOpened = true;

    if (giftBox) giftBox.classList.add("gift-opening");
    giftScreen.classList.add("gift-celebrating");

    createCelebrationParticles(45);

    setTimeout(() => {
        giftScreen.style.transition = "opacity .8s ease";
        giftScreen.style.opacity = "0";

        setTimeout(() => {
            giftScreen.style.display = "none";
            birthdayPage.style.display = "block";
            birthdayPage.style.visibility = "visible";
            birthdayPage.style.opacity = "1";

            window.scrollTo({ top: 0, behavior: "instant" });

            showRoyalWelcome();
            celebrateBirthday();
        }, 850);
    }, 1800);
}

/* CELEBRATION PARTICLES */
function createCelebrationParticles(total = 30) {
    const symbols = ["🌹", "💖", "✨", "🌸", "💫", "👑", "💕", "⭐", "🎊"];

    for (let i = 0; i < total; i++) {
        const particle = document.createElement("div");
        particle.className = "gift-burst";
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 300;

        particle.style.setProperty("--x", Math.cos(angle) * distance + "px");
        particle.style.setProperty("--y", Math.sin(angle) * distance + "px");
        particle.style.animationDelay = Math.random() * .4 + "s";
        particle.style.fontSize = (18 + Math.random() * 22) + "px";

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 2500);
    }
}

/* ROYAL WELCOME */
function showRoyalWelcome() {
    const welcome = document.getElementById("royalWelcome");
    if (!welcome) return;

    welcome.style.display = "flex";
    welcome.scrollTop = 0;
    welcome.classList.remove("closing");
    welcome.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeRoyalWelcome() {
    const welcome = document.getElementById("royalWelcome");
    const hero = document.getElementById("homeSection");

    if (!welcome || !hero) return;

    welcome.classList.add("closing");

    setTimeout(() => {
        welcome.classList.remove("active", "closing");
        welcome.style.display = "none";
        document.body.style.overflow = "";
        window.scrollTo(0, 0);

        requestAnimationFrame(() => {
            hero.scrollIntoView({ behavior: "instant", block: "start" });
        });
    }, 900);
}

/* REVEAL SECTIONS */
function revealSection(id) {
    const section = document.getElementById(id);
    if (!section) return;

    section.classList.add("show-section");

    setTimeout(() => {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
}

function discoverSurprise() {
    revealSection("specialMessages");
}

function openBirthdayBanner() {
    revealSection("birthdayBanner");
}

/* OPEN MEMORY GALLERY + CHANGE MUSIC */
function openMemoryGallery() {
    const mainMusic = document.getElementById("bgMusic");
    const memoryMusic = document.getElementById("memoryMusic");

    // Birthday song बंद
    if (mainMusic) {
        mainMusic.pause();
    }

    // Gallery song सुरू
    if (memoryMusic) {
        memoryMusic.pause();
        memoryMusic.currentTime = 0;
        memoryMusic.volume = 0.5;

        memoryMusic.play().catch(error => {
            console.log("Gallery music error:", error);
        });
    }

    revealSection("memoryGallery");
}
    

/* SECRET MESSAGE CARDS */
function toggleMessage(card) {
    if (!card) return;

    const wasOpen = card.classList.contains("is-open");

    document.querySelectorAll(".secret-card").forEach(item => {
        item.classList.remove("is-open");
        item.setAttribute("aria-expanded", "false");
    });

    if (!wasOpen) {
        card.classList.add("is-open");
        card.setAttribute("aria-expanded", "true");
        celebrateBirthday();
        createCardParticles(card);
    }
}

function createCardParticles(card) {
    const symbols = ["✨", "💖", "🌸", "⭐", "💕", "💫"];
    const rect = card.getBoundingClientRect();

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement("div");
        particle.className = "magic-particle";
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.left = rect.left + Math.random() * rect.width + "px";
        particle.style.top = rect.top + Math.random() * rect.height + "px";
        particle.style.fontSize = (15 + Math.random() * 18) + "px";

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1800);
    }
}

/* PHOTO LIGHTBOX */
function openPhoto(src) {
    const lightbox = document.getElementById("photoLightbox");
    const expandedPhoto = document.getElementById("expandedPhoto");

    if (!lightbox || !expandedPhoto || !src) return;

    expandedPhoto.src = src;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closePhoto() {
    const lightbox = document.getElementById("photoLightbox");
    const expandedPhoto = document.getElementById("expandedPhoto");

    if (!lightbox) return;

    lightbox.classList.remove("active");
    if (expandedPhoto) expandedPhoto.removeAttribute("src");
    document.body.style.overflow = "";
}

/* PHOTO CLICK HANDLER */
document.addEventListener("click", function(event) {
    const photo = event.target.closest(".js-open-photo");

    if (photo) {
        openPhoto(photo.currentSrc || photo.src);
        return;
    }

    if (event.target.id === "photoLightbox" || event.target.closest(".close-photo")) {
        closePhoto();
    }
});

/* KEYBOARD SUPPORT */
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") closePhoto();

    if ((event.key === "Enter" || event.key === " ") &&
        event.target.matches(".js-open-photo")) {
        event.preventDefault();
        openPhoto(event.target.currentSrc || event.target.src);
    }

    if (document.getElementById("lockScreen")?.style.display !== "none" &&
        !event.target.closest("button")) {
        if (/^[0-9]$/.test(event.key)) pressNumber(event.key);
        if (event.key === "Backspace") deleteNumber();
        if (event.key === "Enter") unlock();
    }
});

/* AMBIENT EFFECTS (kept subtle so they never cover the content) */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* FALLING HEARTS */
function createHearts() {
    if (reduceMotion) return;
    const symbols = ["💗", "💕", "💖", "✨", "🌸"];

    setInterval(() => {
        if (document.hidden) return;

        const heart = document.createElement("div");
        heart.className = "falling-heart";
        heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (12 + Math.random() * 10) + "px";

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 9000);
    }, 2200);
}

createHearts();

/* MOUSE SPARKLE */
let lastSparkle = 0;
document.addEventListener("mousemove", function(event) {
    const now = Date.now();
    if (reduceMotion || now - lastSparkle < 140) return;
    lastSparkle = now;

    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.textContent = "✨";
    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
});

/* HEART BURST */
document.addEventListener("click", function(event) {
    if (event.target.closest(".vault-keypad")) return;

    const heart = document.createElement("div");
    heart.className = "heart-burst";
    heart.textContent = "💖";
    heart.style.left = event.clientX + "px";
    heart.style.top = event.clientY + "px";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
});

/* BIRTHDAY CONFETTI */
function celebrateBirthday() {
    const pieces = ["🎉", "✨", "💖", "🌸", "🎊"];

    if (reduceMotion) return;

    for (let i = 0; i < 24; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.animationDelay = Math.random() * 1.5 + "s";
        piece.style.fontSize = (15 + Math.random() * 20) + "px";

        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 6000);
    }
}

/* ROYAL GOLDEN PARTICLES */
function createRoyalParticles() {
    if (reduceMotion) return;
    const symbols = ["✦", "✧", "✨", "❋"];

    setInterval(() => {
        if (document.hidden) return;

        const particle = document.createElement("div");
        particle.className = "royal-particle";
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.fontSize = (9 + Math.random() * 10) + "px";
        particle.style.animationDuration = (7 + Math.random() * 6) + "s";

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 13500);
    }, 1800);
}

createRoyalParticles();

/* IMAGE ERROR HANDLING */
document.querySelectorAll(".memory-photo img, .photo-frame img").forEach(img => {
    img.addEventListener("error", function() {
        this.classList.add("image-missing");
        this.alt = "Please add the correct image file";
    });
});

/* WEBSITE READY */
window.addEventListener("load", function() {
    updatePasswordDots();
    console.log("Birthday Surprise Website Ready ❤️");
});

/* REVEAL BIRTHDAY MEMORY */
function revealMemory(gift) {
    const card = gift.closest(".memory-photo");

    if (!card || card.classList.contains("is-revealed")) return;

    card.classList.add("is-revealed");
    createCardParticles(card);

    const allPhotos = document.querySelectorAll(
        "#memoryGallery .memory-photo"
    );

    const revealedPhotos = document.querySelectorAll(
        "#memoryGallery .memory-photo.is-revealed"
    );

    if (allPhotos.length > 0 &&
        allPhotos.length === revealedPhotos.length) {
        setTimeout(showFinalBirthdaySection, 900);
    }
}

/* FINAL BIRTHDAY CELEBRATION CONTROLS */
function showBirthdayFinale() {
    const finale = document.getElementById("birthdayFinale");

    if (!finale) return;

    finale.classList.remove("active");
    void finale.offsetWidth;
    finale.classList.add("active");
    finale.scrollTop = 0;
    document.body.style.overflow = "hidden";
}

function replayBirthdayFinale() {
    showBirthdayFinale();
}

function closeBirthdayFinale() {
    const finale = document.getElementById("birthdayFinale");

    if (!finale) return;

    finale.classList.remove("active");
    document.body.style.overflow = "";
}

/* SHOW FINAL SECTION AFTER GALLERY */
function showFinalBirthdaySection() {
    const finalSection = document.getElementById("finalBirthdaySection");

    if (!finalSection) return;

    // Gallery song बंद
    const memoryMusic = document.getElementById("memoryMusic");
    if (memoryMusic) {
        memoryMusic.pause();
        memoryMusic.currentTime = 0;
    }

    // Birthday song पुन्हा सुरू
    const mainMusic = document.getElementById("bgMusic");
    if (mainMusic) {
        mainMusic.volume = 0.5;
        mainMusic.play().catch(error => {
            console.log("Birthday music error:", error);
        });
    }

    finalSection.classList.add("final-section-visible");

    finalSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* OPEN BIRTHDAY VIDEO */
/* OPEN BIRTHDAY VIDEO */
function openBirthdayVideo() {
    const finale = document.getElementById("birthdayFinale");
    const videoPage = document.getElementById("birthdayVideoSection");
    const video = document.getElementById("specialBirthdayVideo");
    const status = document.getElementById("videoStatus");

    if (!finale || !videoPage) return;

    // Video सुरू होताच birthday song बंद
    const birthdayMusic = document.getElementById("bgMusic");
    if (birthdayMusic) {
        birthdayMusic.pause();
    }

    finale.classList.remove("active");
    videoPage.classList.add("active");
    videoPage.scrollTop = 0;
    document.body.style.overflow = "hidden";

    if (status) {
        status.textContent = "Loading video…";
    }

    if (video) {
        video.pause();
        video.currentTime = 0;
        video.load();
    }
}

/* BACK TO BIRTHDAY FINALE */
function backToBirthdayFinale() {
    const finale = document.getElementById("birthdayFinale");
    const videoPage = document.getElementById("birthdayVideoSection");
    const video = document.getElementById("specialBirthdayVideo");

    if (!finale || !videoPage) return;

    if (video) {
        video.pause();
    }

    videoPage.classList.remove("active");
    finale.classList.add("active");
    finale.scrollTop = 0;
    document.body.style.overflow = "hidden";

    // Back केल्यावर birthday song पुन्हा सुरू
    const birthdayMusic = document.getElementById("bgMusic");

    if (birthdayMusic) {
        birthdayMusic.play().catch(error => {
            console.log("Birthday music resume error:", error);
        });
    }
}

/* VIDEO STATUS */
document.addEventListener("DOMContentLoaded", function() {
    const video = document.getElementById("specialBirthdayVideo");
    const status = document.getElementById("videoStatus");

    if (!video) return;

    video.addEventListener("loadedmetadata", function() {
        if (status) {
            status.textContent =
                "Your special video is ready. Press Play to watch ❤️";
        }
    });

    video.addEventListener("error", function() {
        if (status) {
            status.textContent =
                "Sorry, the video could not be loaded right now. Please try again in a moment.";
        }
    });

    // Video पूर्ण झाल्यावर birthday song पुन्हा सुरू
    video.addEventListener("ended", function() {
        const birthdayMusic = document.getElementById("bgMusic");

        if (birthdayMusic) {
            birthdayMusic.play().catch(error => {
                console.log("Birthday music resume error:", error);
            });
        }
    });
});
/* REPLAY THE BIRTHDAY WEBSITE */
function celebrateAgain() {
    const video = document.getElementById("specialBirthdayVideo");

    if (video) video.pause();

    window.scrollTo(0, 0);
    window.location.reload();
}

function backToMemories() {

    const video = document.getElementById("specialBirthdayVideo");
    const videoSection = document.getElementById("birthdayVideoSection");
    const finale = document.getElementById("birthdayFinale");
    const thankYou = document.getElementById("thankYouSection");

    if (video) video.pause();

    if (finale) finale.classList.remove("active");
    if (videoSection) videoSection.classList.remove("active");
    document.body.style.overflow = "";

    const memoryMusic = document.getElementById("memoryMusic");
    const birthdayMusic = document.getElementById("bgMusic");

    if (memoryMusic) memoryMusic.pause();

    if (birthdayMusic) {
        birthdayMusic.play().catch(error => {
            console.log("Birthday music error:", error);
        });
    }

    if (thankYou) {
        thankYou.classList.add("show-thank-you");

        setTimeout(() => {
            thankYou.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 150);
    }
}