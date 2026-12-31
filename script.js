/* =========================================
   NEW YEAR 2027 GREETING CARD
   Trainer: Pavitra MS Ma'am
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Background music
    const backgroundMusic = document.getElementById("backgroundMusic");

    if (backgroundMusic) {

        backgroundMusic.volume = 0.35;

        function removeMusicListeners() {
            document.removeEventListener("click", startMusic);
            document.removeEventListener("pointerdown", startMusic, true);
            document.removeEventListener("keydown", startMusic);
            document.removeEventListener("touchstart", startMusic);
        }

        function startMusic() {

            if (!backgroundMusic.paused) {
                removeMusicListeners();
                return;
            }

            backgroundMusic.play()
                .then(function () {
                    console.log("Background music started successfully.");
                    removeMusicListeners();
                })
                .catch(function (error) {
                    console.log("Waiting for another interaction:", error);
                });

        }

        // Initial autoplay attempt
        backgroundMusic.play().catch(function () {
            console.log("Autoplay blocked. Waiting for visitor interaction.");
        });

        // Retry until playback succeeds
        document.addEventListener("click", startMusic);
        document.addEventListener("pointerdown", startMusic, true);
        document.addEventListener("keydown", startMusic);
        document.addEventListener("touchstart", startMusic);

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

