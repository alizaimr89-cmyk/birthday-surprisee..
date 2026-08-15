/* =====================================================
   SCREEN NAVIGATION
===================================================== */

function nextScreen(number) {

    // Start music when any navigation button is clicked
    if (!playing) {
        startMusic();
    }

    const currentScreen =
        document.querySelector(".screen.active");

    const nextScreenElement =
        document.getElementById("screen" + number);


    if (!nextScreenElement) {
        return;
    }


    if (currentScreen) {
        currentScreen.classList.remove("active");
    }


    setTimeout(function () {

        nextScreenElement.classList.add("active");

    }, 100);

}



/* =====================================================
   MUSIC
===================================================== */

const music =
    document.getElementById("music");

const musicBtn =
    document.getElementById("musicBtn");


let playing = false;



/* =====================================================
   START MUSIC
===================================================== */

function startMusic() {

    if (!music) {
        return;
    }


    music.play()

        .then(function () {

            playing = true;

            if (musicBtn) {
                musicBtn.innerHTML = "🔊";
            }

        })

        .catch(function () {

            console.log(
                "Autoplay blocked by browser. Waiting for user interaction."
            );

        });

}



/* =====================================================
   TOGGLE MUSIC
===================================================== */

function toggleMusic() {

    if (!music) {
        return;
    }


    if (playing) {

        music.pause();

        if (musicBtn) {
            musicBtn.innerHTML = "🎵";
        }

        playing = false;

    }

    else {

        music.play()

            .then(function () {

                playing = true;

                if (musicBtn) {
                    musicBtn.innerHTML = "🔊";
                }

            })

            .catch(function () {

                console.log(
                    "Music could not start."
                );

            });

    }

}



/* =====================================================
   TRY MUSIC WHEN WEBSITE LOADS
===================================================== */

window.addEventListener(
    "load",
    function () {

        startMusic();

    }
);



/* =====================================================
   MUSIC FALLBACK
===================================================== */

document.addEventListener(

    "pointerdown",

    function (event) {

        /*
           Don't interfere with music button
        */

        if (
            event.target.closest &&
            event.target.closest("#musicBtn")
        ) {
            return;
        }


        if (!playing) {
            startMusic();
        }

    },

    {
        once: true,
        passive: true
    }

);



/* =====================================================
   LETTER AUTO SCROLL VARIABLE
===================================================== */

let letterScrollTimer = null;



/* =====================================================
   OPEN LETTER
===================================================== */

function openLetter() {

    const modal =
        document.getElementById("letterModal");

    const letter =
        document.querySelector(".letter-scroll");


    if (!modal || !letter) {
        return;
    }


    modal.classList.add("show");


    letter.scrollTop = 0;


    setTimeout(function () {

        startLetterScroll();

    }, 700);

}



/* =====================================================
   START LETTER AUTO SCROLL
===================================================== */

function startLetterScroll() {

    const letter =
        document.querySelector(".letter-scroll");


    if (!letter) {
        return;
    }


    if (letterScrollTimer) {

        clearInterval(letterScrollTimer);

    }


    letter.scrollTop = 0;


    letterScrollTimer =
        setInterval(function () {

            const maxScroll =
                letter.scrollHeight -
                letter.clientHeight;


            if (
                letter.scrollTop >=
                maxScroll
            ) {

                clearInterval(
                    letterScrollTimer
                );

                letterScrollTimer = null;

                return;

            }


            /*
               Smooth letter speed
            */

            letter.scrollTop += 1;


        }, 40);

}



/* =====================================================
   CLOSE LETTER
===================================================== */

function closeLetter() {

    const modal =
        document.getElementById("letterModal");

    const letter =
        document.querySelector(".letter-scroll");


    if (modal) {

        modal.classList.remove("show");

    }


    if (letterScrollTimer) {

        clearInterval(
            letterScrollTimer
        );

        letterScrollTimer = null;

    }


    if (letter) {

        letter.scrollTop = 0;

    }

}



/* =====================================================
   FINAL SURPRISE
===================================================== */

function showSurprise() {

    createConfetti();


    setTimeout(function () {

        nextScreen(10);

    }, 500);

}



/* =====================================================
   CONFETTI
===================================================== */

function createConfetti() {

    const emojis = [

        "💗",
        "💖",
        "💕",
        "✨",
        "🎉",
        "🎀",
        "⭐",
        "🌸"

    ];


    for (
        let i = 0;
        i < 120;
        i++
    ) {

        const confetti =
            document.createElement("div");


        confetti.innerHTML =
            emojis[
                Math.floor(
                    Math.random() *
                    emojis.length
                )
            ];


        confetti.style.position =
            "fixed";


        confetti.style.left =
            Math.random() * 100 + "vw";


        confetti.style.top =
            "-40px";


        confetti.style.fontSize =
            (15 +
            Math.random() * 25) +
            "px";


        confetti.style.zIndex =
            "99999";


        confetti.style.pointerEvents =
            "none";


        document.body.appendChild(
            confetti
        );


        const duration =
            2000 +
            Math.random() * 3000;


        confetti.animate(

            [

                {

                    transform:
                        "translateY(0) rotate(0deg)",

                    opacity: 1

                },

                {

                    transform:
                        "translateY(110vh) rotate(720deg)",

                    opacity: 0

                }

            ],

            {

                duration: duration,

                easing: "linear"

            }

        );


        setTimeout(function () {

            confetti.remove();

        }, duration);

    }

}



/* =====================================================
   CLOSE LETTER WHEN CLICKING OUTSIDE
===================================================== */

const letterModal =
    document.getElementById("letterModal");


if (letterModal) {

    letterModal.addEventListener(

        "click",

        function (event) {

            if (
                event.target === this
            ) {

                closeLetter();

            }

        }

    );

}



/* =====================================================
   SPECIAL REASON BOX EFFECT
===================================================== */

function specialBox(box) {

    /*
       Remove effect from other boxes
    */

    document
        .querySelectorAll(".reason-card")
        .forEach(function (card) {

            if (card !== box) {

                card.classList.remove(
                    "special"
                );

            }

        });


    /*
       Toggle clicked box
    */

    box.classList.toggle(
        "special"
    );


    /*
       Create floating heart
    */

    if (
        box.classList.contains(
            "special"
        )
    ) {

        const heart =
            document.createElement(
                "span"
            );


        heart.innerHTML = "💗";


        heart.style.position =
            "absolute";


        heart.style.pointerEvents =
            "none";


        heart.style.fontSize =
            "20px";


        heart.style.zIndex =
            "100";


        heart.style.left =
            (box.offsetWidth / 2) +
            "px";


        heart.style.top =
            (box.offsetHeight / 2) +
            "px";


        box.appendChild(heart);


        heart.animate(

            [

                {

                    transform:
                        "translate(-50%, -50%) scale(.5)",

                    opacity: 1

                },

                {

                    transform:
                        "translate(-50%, -120px) scale(1.5)",

                    opacity: 0

                }

            ],

            {

                duration: 900,

                easing: "ease-out"

            }

        );


        setTimeout(function () {

            heart.remove();

        }, 900);

    }

}



/* =====================================================
   WATCH AGAIN
===================================================== */

function watchAgain() {

    closeLetter();


    const currentScreen =
        document.querySelector(
            ".screen.active"
        );


    const firstScreen =
        document.getElementById(
            "screen1"
        );


    if (currentScreen) {

        currentScreen.classList.remove(
            "active"
        );

    }


    setTimeout(function () {

        if (firstScreen) {

            firstScreen.classList.add(
                "active"
            );

        }


        /*
           Start music again
        */

        startMusic();

    }, 100);

}