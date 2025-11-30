// Mensagens educativas que mudam no topo
const mensagens = [
  "Use sempre o cinto de segurança!",
  "Respeite o limite de velocidade.",
  "Nunca dirija após consumir álcool.",
  "Dê passagem à vida — respeite a faixa de pedestres!",
  "Celular e direção não combinam!"
];

let index = 0;
const mensagemEl = document.getElementById("mensagem");

setInterval(() => {
  index = (index + 1) % mensagens.length;
  mensagemEl.textContent = mensagens[index];
}, 4000);

// Efeito de aparição dos elementos ao rolar
const elementos = document.querySelectorAll(".card, .info");

function verificarScroll() {
  const alturaJanela = window.innerHeight;
  elementos.forEach(el => {
    const posicao = el.getBoundingClientRect().top;
    if (posicao < alturaJanela - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", verificarScroll);
verificarScroll(); // Ativa na primeira carga

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide-projeto");
  const nextBtn = document.querySelector(".next-slide");
  const prevBtn = document.querySelector(".prev-slide");
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("visible");
      if(i === index) slide.classList.add("visible");
    });
  }

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });

  // Troca automática a cada 5s
  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 5000);

  // Inicializa
  showSlide(currentIndex);
});
