/* =========================================
   NEW YEAR 2027 GREETING CARD
   Trainer: Pavitra MS Ma'am
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Background music and spoken greeting controls
    const backgroundMusic = document.getElementById("backgroundMusic");
    const spokenGreeting = document.getElementById("spokenGreeting");
    const musicToggle = document.getElementById("musicToggle");

    if (backgroundMusic && spokenGreeting && musicToggle) {

        backgroundMusic.volume = 0.35;
        backgroundMusic.loop = true;
        spokenGreeting.volume = 1;

        function updateMusicButton() {

            if (backgroundMusic.paused && spokenGreeting.paused) {
                musicToggle.textContent = "♫ Play New Year Music & Voice";
                musicToggle.setAttribute(
                    "aria-label",
                    "Play New Year music and spoken greeting"
                );
            } else {
                musicToggle.textContent = "Ⅱ Pause Music & Voice";
                musicToggle.setAttribute(
                    "aria-label",
                    "Pause New Year music and spoken greeting"
                );
            }

        }

        // Play or pause both audio files
        musicToggle.addEventListener("click", function () {

            if (backgroundMusic.paused && spokenGreeting.paused) {

                spokenGreeting.currentTime = 0;

                const musicPromise = backgroundMusic.play();
                const greetingPromise = spokenGreeting.play();

                Promise.all([musicPromise, greetingPromise])
                    .then(function () {
                        updateMusicButton();
                    })
                    .catch(function (error) {
                        console.log("Audio playback error:", error);
                        updateMusicButton();
                    });

            } else {

                backgroundMusic.pause();
                spokenGreeting.pause();

                spokenGreeting.currentTime = 0;

                updateMusicButton();

            }

        });

        // Keep button text synchronized with audio state
        backgroundMusic.addEventListener("play", updateMusicButton);
        backgroundMusic.addEventListener("pause", updateMusicButton);

        spokenGreeting.addEventListener("play", updateMusicButton);
        spokenGreeting.addEventListener("pause", updateMusicButton);

        // Continue background music after the spoken greeting ends
        spokenGreeting.addEventListener("ended", function () {
            updateMusicButton();
        });

        updateMusicButton();

    }

    // Floating decorative elements
    function createFloatingDecoration() {

        const decoration = document.createElement("div");

        const symbols = ["✿", "✦", "❀", "✧", "✺"];

        decoration.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        decoration.style.position = "fixed";
        decoration.style.left = Math.random() * 100 + "vw";
        decoration.style.top = "-30px";
        decoration.style.fontSize = (Math.random() * 15 + 12) + "px";

        decoration.style.color =
            ["#d97735", "#e8ad35", "#a94e38", "#fff0c2"]
            [Math.floor(Math.random() * 4)];

        decoration.style.pointerEvents = "none";
        decoration.style.zIndex = "10";
        decoration.style.opacity = "0.85";

        document.body.appendChild(decoration);

        const duration = Math.random() * 4000 + 4000;

        const horizontalMovement =
            (Math.random() - 0.5) * 180;

        const animation = decoration.animate(
            [
                {
                    transform: "translate(0, 0) rotate(0deg)",
                    opacity: 0.9
                },
                {
                    transform:
                        `translate(${horizontalMovement}px, 110vh) rotate(360deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        animation.onfinish = function () {
            decoration.remove();
        };

    }

    // Start floating decorations
    setInterval(createFloatingDecoration, 350);

    // Initial celebration
    for (let i = 0; i < 25; i++) {
        setTimeout(createFloatingDecoration, i * 100);
    }

});
