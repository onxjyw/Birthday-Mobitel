// --- SQUAD LETTER DATA SETUP ---
// Customize with your friends' letters, secret hints, and passwords!
const squadLetters = [
    {
        id: 0,
        friendName: "Loku akki",
        hint: "Oyata danna akka kenek katha karana widiya",
        password: "Chuti Nangi", // Case insensitive
        letter: "Happy birthday chuti nangii ♥️ hamadama kiyanawa wage godaaaak adareii .... Mage nngi wage thama kiyanna one nah neh . Wenada wage laga nah 🥺 miss wenawa godaaak .  Family wala aya karana napuru wada ekka oya puduma hodaaaiii hamadama apiwa lasaana karanawaa godaaakk thankuuu e dena adaretaa . Mehema wachanen kiyanna baa thiyena adaree mathak wena wara ananthaii ♥️ e welawta parana tik tok balanawaa . Danata loku akki gawa salli na eth next year weddi aniwaren loku loku gift ekak aran denawaa . Thankuu hamoma mata anam manam kiyaddi mawa trust krata ♥️ AL hodata karala doctor kenek wennam labenna onehh . Dura hitiyata amathaka karanna epaaa ♥️😘 adareiiii godaaakkk . ",
        unlocked: false
    },
    {
        id: 1,
        friendName: "Dinaliii",
        hint: "Maluwekkk",
        password: "Thora", // Case insensitive
        letter: "Happy Birthday Thanukiii!!!Many happy returns of the day bro✨️🥳🎂AL bio recs tika dan aath blnna ptn ganin😭🙏",
        unlocked: false
    },
    {
        id: 2,
        friendName: "Sethuni",
        hint: "Size eken loku teddyek",
        password: "Aryan", // Case insensitive
        letter: "Many Happy returns of the day Thanukiyoooo🥳🥳🥳May all your dreams come true🍀🍀Good luck podi ekoo☺️☺️Cake deepaannn hodeee🍰🍰🍰 ",
        unlocked: false
    },
    {
        id: 3,
        friendName: "Lasen",
        hint: "Combination of ur little and older brother…",
        password: "Sasenya", // Case insensitive
        letter: "To my one and only sister: Having you in my life is the greatest gift I could ever ask for. You know me better than anyone, and I love you more than words can express.Happy birthday nangi❤️",
        unlocked: false
    },
     
    {
        id: 4,
        friendName: "Piusha",
        hint: "Nickname eka.",
        password: "uri", // Case insensitive
        letter: "Happy Birthday thanuki duwa 😁 hodt igena gnn mage secret arksha krnna thw thwth haiya labenna one😂😂 Happy Birthday Thanukii!!😁❤️‍🔥❤️‍🔥",
        unlocked: false
    },
    {
        id: 5,
        friendName: "Sithmi",
        hint: "Fav Animal + life😂💀(Gyma gahanna suddha)😂",
        password: "Pandi thama jeewithe", // Case insensitive
        letter: "Finally the the little princess is turning 17 and getting big ❤️🥹 Im proud of you suddha ❤️😘 Anyways Happy Birthday and enjoy the gifts❤️🥳",
        unlocked: false
    },
   {
        id: ,
        friendName: "",
        hint: "",
        password: "", // Case insensitive
        letter: "",
        unlocked: false
    },
    
];

let activeLetterId = null;

// Render Envelopes Grid
function renderEnvelopes() {
    const container = document.getElementById("envelopes-container");
    container.innerHTML = "";

    squadLetters.forEach(item => {
        const card = document.createElement("div");
        card.className = `envelope-card ${item.unlocked ? 'unlocked' : 'locked'}`;
        card.onclick = () => openEnvelopeModal(item.id);

        card.innerHTML = `
            <div class="env-icon">${item.unlocked ? '✉️' : '🔒'}</div>
            <div class="env-name">From ${item.friendName}</div>
            <div class="env-status" style="color: ${item.unlocked ? '#00aa44' : '#d4af37'}">
                ${item.unlocked ? 'UNLOCKED / READ' : 'LOCKED'}
            </div>
        `;
        container.appendChild(card);
    });
}

function openEnvelopeModal(id) {
    activeLetterId = id;
    const item = squadLetters[id];
    
    document.getElementById("modal-friend-name").textContent = `Message From ${item.friendName}`;
    document.getElementById("modal-hint").textContent = `Hint: ${item.hint}`;
    document.getElementById("vault-password-input").value = "";
    document.getElementById("modal-error").textContent = "";
    
    const authArea = document.getElementById("password-auth-area");
    const contentArea = document.getElementById("letter-content-area");
    
    if (item.unlocked) {
        authArea.style.display = "none";
        contentArea.style.display = "block";
        document.getElementById("actual-letter-text").textContent = item.letter;
    } else {
        authArea.style.display = "block";
        contentArea.style.display = "none";
    }
    
    document.getElementById("letter-modal").style.display = "flex";
}

function checkVaultPassword() {
    const inputVal = document.getElementById("vault-password-input").value.trim().toLowerCase();
    const item = squadLetters[activeLetterId];
    const errorText = document.getElementById("modal-error");
    
    if (inputVal === item.password.toLowerCase()) {
        item.unlocked = true;
        renderEnvelopes();
        openEnvelopeModal(activeLetterId); // Reload layout state to show the text
    } else {
        errorText.textContent = "❌ Access Denied. That is incorrect!";
    }
}

function closeModal() {
    document.getElementById("letter-modal").style.display = "none";
}

// --- CONFETTI PARTICLE SYSTEM ENGINE ---
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let confettiArr = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 8 + 6;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 + 2;
        this.color = `hsl(${Math.random() * 360}, 100%, 65%)`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y > canvas.height) {
            this.y = -20;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

function initConfetti() {
    for (let i = 0; i < 100; i++) {
        confettiArr.push(new ConfettiParticle());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiArr.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateConfetti);
}

window.onload = () => {
    renderEnvelopes();
    initConfetti();
    animateConfetti();
};
