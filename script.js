// ===============================
// Background Music
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (playing) {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Music";
    } else {
        music.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    }

    playing = !playing;

});

// ===============================
// Open My Heart Button
// ===============================

document.getElementById("startBtn").addEventListener("click", () => {

    music.play();
    playing = true;

    musicBtn.innerHTML = "⏸ Pause Music";

    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });

});

// ===============================
// Floating Hearts
// ===============================

const heartContainer = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (15 + Math.random()*20) + "px";

    heart.style.animationDuration = (5 + Math.random()*5) + "s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },9000);

}

setInterval(createHeart,500);

// ===============================
// Scroll Animation
// ===============================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("fade");
            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.25
});

sections.forEach(section=>observer.observe(section));

// ===============================
// Typing Effect
// ===============================

const message = `

Hi ❤️

I don't know exactly when...

But somewhere between our conversations,

your smile became my favorite.

Your happiness started meaning a lot to me.

Thank you for being you.

No matter what happens...

I'll always respect you.

❤️

`;

let i = 0;

function typing(){

    if(i < message.length){

        document.getElementById("typing").innerHTML += message.charAt(i);

        i++;

        setTimeout(typing,45);

    }

}

setTimeout(typing,2500);

// ===============================
// Popup
// ===============================

const popup = document.getElementById("popup");

document.getElementById("loveBtn").addEventListener("click",()=>{

    popup.style.display="flex";

});

function closePopup(){

    popup.style.display="none";

}