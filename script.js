const texto =
    "Meu amor, antes mesmo de você clicar no botão, quero que saiba que você é uma das partes mais bonitas da minha vida. Quando o mundo pesar, volta aqui e lembra: tem alguém que ama você de verdade.";

const message = document.getElementById("message");
const surpresa = document.getElementById("surpresa");
const revealButton = document.getElementById("revealButton");
const musicStatus = document.getElementById("musicStatus");
const loveSong = document.getElementById("loveSong");
const musicHint = document.getElementById("musicHint");
const memoryVideos = document.querySelectorAll(".video-grid video");

let i = 0;

function escreverTexto() {
    if (i < texto.length) {
        message.textContent += texto.charAt(i);
        i += 1;
        setTimeout(escreverTexto, 38);
        return;
    }

    message.classList.add("finished");
}

function criarCoracaoFlutuante() {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.45 ? "♥" : "❤️";
    heart.style.setProperty("--left", `${Math.random() * 100}%`);
    heart.style.setProperty("--size", `${18 + Math.random() * 26}px`);
    heart.style.setProperty("--duration", `${4 + Math.random() * 4}s`);

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}

async function tocarMusicaOficial() {
    if (!loveSong) {
        return;
    }

    loveSong.volume = 0.75;
    musicStatus.textContent = "Tocando nossa música";
    musicHint.hidden = true;

    try {
        await loveSong.play();
    } catch (error) {
        musicStatus.textContent = "A música está pronta";
        musicHint.hidden = false;
    }
}

function mostrarSurpresa() {
    surpresa.hidden = false;
    surpresa.classList.add("is-visible");
    revealButton.setAttribute("aria-expanded", "true");
    revealButton.textContent = "Mensagem revelada";
    tocarMusicaOficial();
    memoryVideos.forEach((video) => {
        video.muted = true;
        video.play().catch(() => {});
    });

    for (let count = 0; count < 18; count += 1) {
        setTimeout(criarCoracaoFlutuante, count * 110);
    }

    setTimeout(() => {
        surpresa.scrollIntoView({ behavior: "smooth", block: "start" });
        surpresa.focus({ preventScroll: true });
    }, 250);
}

revealButton.setAttribute("aria-expanded", "false");
revealButton.addEventListener("click", mostrarSurpresa);
escreverTexto();
