// 2. Animação de revelação ao rolar
const observerOptions = { threshold: 0.1 }; // Ajustado para 0.1 para facilitar no mobile
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.mystery-card, .glass-box, .location-wrapper').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s ease-out";
    observer.observe(el);
});

// 3. Sistema do Timer (Definições adicionadas para evitar erro)
const timerElement = document.getElementById('timer');
const phrases = ["EM BREVE...", "ECO KIDS 2026", "PREPARE-SE!"];
let i = 0;

setInterval(() => {
    if(timerElement) {
        timerElement.style.opacity = 0;
        setTimeout(() => {
            timerElement.innerText = phrases[i];
            timerElement.style.opacity = 1;
            i = (i + 1) % phrases.length;
        }, 500);
    }
}, 3000);

// 4. Controle do Vídeo
const video = document.getElementById('video2025');
if(video) {
    video.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            video.setAttribute('controls', 'true');
        } else {
            video.pause();
        }
    });
}