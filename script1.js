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
}, 4000)

