const cumleler = [
    "bazen insanlar güzeldir ya",
    "sadece görünüşleriyle değil",
    "söyledikleriyle değil",
    "var olduklarıyla",
    "varlığın hayatımıza anlam katıyor"
];

const sequenceContainer = document.getElementById("text-sequence");
const uiContainer = document.getElementById("ui");

let currentIndex = 0;

function showNextSentence() {
    if (currentIndex < cumleler.length) {
        sequenceContainer.innerText = cumleler[currentIndex];
        sequenceContainer.classList.add("show");

        setTimeout(() => {
            sequenceContainer.classList.remove("show");
            currentIndex++;
            setTimeout(showNextSentence, 1000);
        }, 2200);
    } else {
        setTimeout(startHeartAnimation, 800);
    }
}

function startHeartAnimation() {
    sequenceContainer.remove();
    uiContainer.classList.remove("hidden");

    // Kalp formunu oluşturan parametrik denklem katmanları
    const totalDivs = 80;

    for (let i = 0; i < totalDivs; i++) {
        const t = (i / totalDivs) * Math.PI * 2;

        // Kalp denklemi (x ve y koordinatları)
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

        const layer = document.createElement("div");
        layer.className = "love_horizontal";
        
        // CSS değişkenleri ile kalbi konumlandırıyoruz
        layer.style.setProperty("--x", `${x * 15}px`);
        layer.style.setProperty("--y", `${y * 15}px`);
        layer.style.setProperty("--i", i);

        const word = document.createElement("div");
        word.className = "love_word";
        word.innerText = "İyi ki doğdun Ela!";

        layer.appendChild(word);
        uiContainer.appendChild(layer);
    }
}

window.onload = () => {
    showNextSentence();
};