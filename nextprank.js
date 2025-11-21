const popup = document.getElementById("popup");
const startBtn = document.getElementById("startBtn");
const cake = document.getElementById("cake");
const knife = document.getElementById("knife");
const confettiBox = document.getElementById("confetti");

// START BUTTON
startBtn.addEventListener("click", () => {
    popup.style.display = "none";
    cake.style.display = "block";
    knife.style.display = "block";

    burstConfetti(80); // POP when popup closes
});

// KNIFE FOLLOWS MOUSE
document.addEventListener("mousemove", (e) => {
    knife.style.left = (e.pageX - 60) + "px";
    knife.style.top = (e.pageY - 20) + "px";
});

// CUTTING FUNCTION
cake.addEventListener("mousemove", () => {
    screamCake();
    burstConfetti(15);
});

function screamCake() {
    let sounds = [
        "AYYY MY FROSTING!! 🍰😱",
        "NOOOO NOT MY CREAM!",
        "HEY! THAT TICKLES!",
        "STOP CHOPPING ME 😭🍰"
    ];

    let msg = document.createElement("div");
    msg.innerText = sounds[Math.floor(Math.random() * sounds.length)];
    msg.style.position = "absolute";
    msg.style.left = (cake.offsetLeft + 50) + "px";
    msg.style.top = (cake.offsetTop - 50) + "px";
    msg.style.color = "hotpink";
    msg.style.fontSize = "28px";

    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 800);
}

// CONFETTI BURST
function burstConfetti(amount) {
    for (let i = 0; i < amount; i++) {
        let piece = document.createElement("div");
        piece.classList.add("confetti-piece");

        // random emoji confetti
        const emojis = ["🎉", "✨", "💖", "🌈", "⭐", "🎀"];
        piece.innerText = emojis[Math.floor(Math.random() * emojis.length)];

        piece.style.left = (Math.random() * window.innerWidth) + "px";
        piece.style.top = "-20px";

        confettiBox.appendChild(piece);

        setTimeout(() => piece.remove(), 2000);
    }
}
