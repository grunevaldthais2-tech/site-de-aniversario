const dataInicio = new Date("2023-09-22")

function atualizarContador(){

let hoje = new Date()

let diff = hoje - dataInicio

let dias = Math.floor(diff / (1000*60*60*24))

document.getElementById("contador").innerText =
"Já estamos juntos há " + dias + " dias ❤️"

}

setInterval(atualizarContador,1000)

function mostrarMensagem(){

let mensagem = document.getElementById("mensagem");
mensagem.style.display = "block";

let musica = document.getElementById("musica");
musica.play();

let botao = document.getElementById("botaoSurpresa");
botao.style.display = "none";

}

function criarCoracao(){

const coracao = document.createElement("div");

coracao.classList.add("coracao");

coracao.innerHTML = "❤️";

coracao.style.left = Math.random()*100 + "vw";

coracao.style.fontSize = (Math.random()*20+15)+"px";

coracao.style.animationDuration = (Math.random()*3+3)+"s";

document.querySelector(".coracoes").appendChild(coracao);

setTimeout(()=>{
coracao.remove();
},6000);

}

setInterval(criarCoracao,300);
function criarEstrela(){

const estrela = document.createElement("div");

estrela.classList.add("estrela");

estrela.style.left = Math.random()*100 + "vw";
estrela.style.top = Math.random()*100 + "vh";

document.querySelector(".estrelas").appendChild(estrela);

}

for(let i=0;i<100;i++){

criarEstrela();

}
