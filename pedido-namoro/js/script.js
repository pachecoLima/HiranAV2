const botaoNao = document.getElementById("nao");
const botaoSim = document.getElementById("sim");
const mensagemFinal = document.getElementById("final");

function criarCoracao() {
  const coracao = document.createElement("div");
  coracao.innerHTML = "❤️";
  coracao.style.position = "fixed";
  coracao.style.left = Math.random() * 100 + "vw";
  coracao.style.bottom = "0";
  coracao.style.fontSize = "24px";
  coracao.style.animation = "subir 3s linear forwards";
  document.body.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 3000);
}

botaoNao.addEventListener("mouseover", () => {
  const largura = window.innerWidth - botaoNao.offsetWidth;
  const altura = window.innerHeight - botaoNao.offsetHeight;

  const x = Math.random() * largura;
  const y = Math.random() * altura;

  botaoNao.style.left = x + "px";
  botaoNao.style.top = y + "px";
});

botaoSim.addEventListener("click", () => {
  mensagemFinal.style.display = "block";
  botaoNao.style.display = "none";
  botaoSim.style.display = "none";

  setInterval(criarCoracao, 300);
});
