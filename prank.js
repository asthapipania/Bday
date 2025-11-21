const popup = document.getElementById("popup");
const ignoreBtn = document.getElementById("ignoreBtn");
const acceptBtn = document.getElementById("acceptBtn");
const wormsContainer = document.getElementById("wormsContainer");
const heartsRain = document.getElementById("heartsRain");
const specialScreen = document.getElementById("specialScreen");
const bgMusic = document.getElementById("bgMusic");

// FORCE AUTOPLAY MUSIC
function forceAutoplay() {
    bgMusic.muted = true;
    bgMusic.volume = 0.4;

    bgMusic.play().then(() => {
        setTimeout(() => {
            bgMusic.muted = false;
        }, 150);
    }).catch(() => {
        setTimeout(forceAutoplay, 300);
    });
}
forceAutoplay();

// normal worm generation count
let wormCount = 3;

// Spawn worm emoji 🐛
function spawnWorms(amount) {
    for (let i = 0; i < amount; i++) {
        let worm = document.createElement("div");
        worm.innerText = "🐛";
        worm.classList.add("worm");
        worm.style.left = Math.random() * window.innerWidth + "px";
        worm.style.top = Math.random() * window.innerHeight + "px";
        wormsContainer.appendChild(worm);
    }
}

// Start basic worms
spawnWorms(wormCount);

// IGNORE → worms DOUBLE every click
ignoreBtn.addEventListener("click", () => {
    wormCount *= 2;
    spawnWorms(wormCount);
});

// ACCEPT → go to pink special page
acceptBtn.addEventListener("click", () => {
    popup.classList.add("hidden");
    wormsContainer.innerHTML = ""; 
    specialScreen.classList.remove("hidden");

    function spawnFairyEmoji(className, emoji, lifetime = 3000, interval = 80, size = 30) {
        setInterval(() => {
            for (let i = 0; i < 5; i++) {
                let item = document.createElement("div");
                item.classList.add(className);
                item.innerText = emoji;
                item.style.position = "absolute";
                item.style.fontSize = (size + Math.random()*30) + "px";
                item.style.left = Math.random() * window.innerWidth + "px";
                item.style.top = Math.random() * window.innerHeight + "px";
                specialScreen.appendChild(item);

                setTimeout(() => item.remove(), lifetime);
            }
        }, interval);
    }

    // HEART EXPLOSION
    spawnFairyEmoji("heart", "💗", 3500, 50, 40);

    // SPARKLE BOOM
    spawnFairyEmoji("glitter", "✨", 2000, 60, 25);

    // STAR SHOWER
    spawnFairyEmoji("star", "🌟", 2500, 70, 40);

    // UNICORN STORM
    spawnFairyEmoji("unicorn", "🦄", 5000, 200, 50);

    // RAINBOW BLAST
    spawnFairyEmoji("rainbow", "🌈", 4000, 150, 50);

    // DIVA MESSAGE GROW
    setTimeout(() => {
        const diva = document.getElementById("divaMessage");
        diva.style.display = "block";

        setTimeout(() => {
            window.location.href = "nextPrank.html";
        }, 7000);

    }, 5000);

});
