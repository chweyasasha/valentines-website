// 1. Open and close the love letter

const openLetter = document.getElementById("openLetter");

const letterContent = document.getElementById("letterContent");

openLetter.addEventListener("click", function() {

    letterContent.classList.toggle("hidden");

    if (letterContent.classList.contains("hidden")) {
        openLetter.textContent = "Open Your Letter";
    } else {
        openLetter.textContent = "Close Your Letter";
    }

});


// 2. Valentine's question

const yesButton = document.getElementById("yesButton");

const noButton = document.getElementById("noButton");

const answer = document.getElementById("answer");

yesButton.addEventListener("click", function() {

    answer.textContent = "Yay! Happy Valentine's Day! ❤️💕";

});

noButton.addEventListener("click", function() {

    answer.textContent = "That's okay! Wishing you a lovely day! 💗";

});


// 3. Create floating hearts

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heartsContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 6000);

}

setInterval(createHeart, 500);
