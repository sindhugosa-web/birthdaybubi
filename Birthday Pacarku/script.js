/* =========================
   ELEMENTS
========================= */

const openGift = document.getElementById("openGift");
const openGiftButton = document.getElementById("openGiftButton");

const opening = document.getElementById("opening");
const birthdayPage = document.getElementById("birthdayPage");

const nextButton = document.getElementById("nextButton");
const memoryPage = document.getElementById("memoryPage");

const memoryNext = document.getElementById("memoryNext");
const letterPage = document.getElementById("letterPage");

const openLetter = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");

const letterPaper = document.getElementById("letterPaper");
const letterText = document.getElementById("letterText");

const finalPage = document.getElementById("finalPage");
const finalButton = document.getElementById("finalButton");
const finalMessage = document.getElementById("finalMessage");

const birthdayMusic = document.getElementById("birthdayMusic");


/* =========================
   AMBIENT EFFECT
========================= */

let ambientEffectStarted = false;

function startAmbientEffect() {

    if (ambientEffectStarted) return;

    ambientEffectStarted = true;

    setInterval(() => {

        createAmbientHeart();

    }, 1800);

    setInterval(() => {

        createSparkle();

    }, 1200);
}


/* =========================
   OPENING → BIRTHDAY
========================= */

function goToBirthday() {

    /* MUSIC */

    birthdayMusic.volume = 0.5;

    birthdayMusic.play().catch(() => {

        console.log(
            "Music membutuhkan interaksi pengguna."
        );

    });


    /* AMBIENT EFFECT */

    startAmbientEffect();


    /* PAGE TRANSITION */

    opening.style.opacity = "0";
    opening.style.transform = "scale(0.95)";

    setTimeout(() => {

        opening.style.visibility = "hidden";

        birthdayPage.style.visibility = "visible";
        birthdayPage.style.opacity = "1";
        birthdayPage.style.transform = "scale(1)";

    }, 700);
}


openGift.addEventListener(
    "click",
    goToBirthday
);

openGiftButton.addEventListener(
    "click",
    goToBirthday
);


/* =========================
   BIRTHDAY → MEMORY
========================= */

nextButton.addEventListener("click", () => {

    birthdayPage.style.opacity = "0";

    birthdayPage.style.transform =
        "translateX(-50px)";

    setTimeout(() => {

        birthdayPage.style.visibility = "hidden";

        memoryPage.style.visibility = "visible";
        memoryPage.style.opacity = "1";
        memoryPage.style.transform =
            "translateX(0)";

    }, 600);

});


/* =========================
   MEMORY → LOVE LETTER
========================= */

memoryNext.addEventListener("click", () => {

    memoryPage.style.opacity = "0";

    memoryPage.style.transform =
        "translateX(-50px)";

    setTimeout(() => {

        memoryPage.style.visibility = "hidden";

        letterPage.style.visibility = "visible";
        letterPage.style.opacity = "1";
        letterPage.style.transform =
            "translateX(0)";

    }, 600);

});


/* =========================
   LOVE LETTER TEXT
========================= */

const message = `Bubi sayang,

happy birthday yaa sayang.

jujur aku kadang bingung mau ngomong apa, karena kalau ditulis semuanya kayaknya ga bakal selesai hihihi.

timaaci ya udah jadi bagian dari hari-hari aku. timaaci buat semua cerita, ketawa, ngobrol random, dan hal-hal kecil yang mungkin menurut kamu biasa aja, tapi buat aku berarti.

aku seneng banget bisa kenal kamu, bisa deket sama kamu, dan bisa punya banyak cerita sama kamu sampai sekarang.

di umur 20 ini aku cuma pengen kamu selalu dikelilingi hal-hal baik. semoga apa yang kamu pengenin satu-satu bisa tercapai, semoga kamu selalu sehat, dan semoga kamu ga lupa kalau ada aku yang selalu dukung kamu.

semoga tahun depan kita masih bisa ngerayain bareng. terus tahun depannya lagi. dan seterusnya.

happy birthday bubi cantik. ❤️

love you.`;


/* =========================
   OPEN ENVELOPE
========================= */

openLetter.addEventListener("click", () => {

    envelope.classList.add("open");

    openLetter.style.opacity = "0";
    openLetter.style.pointerEvents = "none";

    setTimeout(() => {

        letterPaper.classList.add("show");

        typeWriter();

    }, 800);

});


/* =========================
   FINAL BUTTON FROM LETTER
========================= */

const finalButtonFromLetter =
    document.createElement("button");

finalButtonFromLetter.textContent =
    "one more thing... ♡";

finalButtonFromLetter.className =
    "final-letter-button";

finalButtonFromLetter.style.display =
    "none";

letterPaper.appendChild(
    finalButtonFromLetter
);


finalButtonFromLetter.addEventListener(
    "click",
    () => {

        letterPage.style.opacity = "0";

        letterPage.style.transform =
            "translateX(-50px)";

        setTimeout(() => {

            letterPage.style.visibility =
                "hidden";

            finalPage.style.visibility =
                "visible";

            finalPage.style.opacity = "1";

            finalPage.style.transform =
                "scale(1)";

        }, 700);

    }
);


/* =========================
   TYPEWRITER
========================= */

let index = 0;

function typeWriter() {

    if (index < message.length) {

        letterText.textContent +=
            message.charAt(index);

        index++;

        setTimeout(
            typeWriter,
            35
        );

    } else {

        finalButtonFromLetter.style.display =
            "block";

    }

}


/* =========================
   FINAL MESSAGE
========================= */

finalButton.addEventListener(
    "click",
    () => {

        finalButton.style.display =
            "none";

        finalMessage.classList.add(
            "show"
        );

        createHearts();

    }
);


/* =========================
   FINAL HEARTS
========================= */

function createHearts() {

    for (let i = 0; i < 25; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML = "♥";

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom =
            "-30px";

        heart.style.fontSize =
            (12 + Math.random() * 20) +
            "px";

        heart.style.color =
            "#d16b88";

        heart.style.pointerEvents =
            "none";

        heart.style.zIndex =
            "9999";

        heart.style.transition =
            "transform 3s ease, opacity 3s ease";

        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.style.transform =
                `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;

            heart.style.opacity = "0";

        }, 50);


        setTimeout(() => {

            heart.remove();

        }, 3200);

    }

}


/* =========================
   AMBIENT FLOATING HEART
========================= */

function createAmbientHeart() {

    const heart =
        document.createElement("div");

    heart.className =
        "floating-heart";

    heart.innerHTML =
        Math.random() > 0.5
            ? "♡"
            : "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom =
        "-30px";

    heart.style.fontSize =
        (10 + Math.random() * 14) +
        "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) +
        "s";

    document.body.appendChild(
        heart
    );


    setTimeout(() => {

        heart.remove();

    }, 8000);

}


/* =========================
   SPARKLES
========================= */

function createSparkle() {

    const sparkle =
        document.createElement("div");

    sparkle.className =
        "sparkle";

    sparkle.innerHTML =
        Math.random() > 0.5
            ? "✦"
            : "✧";

    sparkle.style.left =
        Math.random() * 100 + "vw";

    sparkle.style.top =
        (20 + Math.random() * 60) +
        "vh";

    document.body.appendChild(
        sparkle
    );


    setTimeout(() => {

        sparkle.remove();

    }, 3000);

}