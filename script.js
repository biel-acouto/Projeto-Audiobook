const nomeCapitulo = document.getElementById("faixa");
const audio = document.getElementById("audio-faixa");
const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");

const barraProgresso = document.getElementById("barra-progresso");

const nomesFaixas = [
  "Crack com Mussilon",
  "Imagina esse Cenário",
  "Isso é Sério",
  "1993",
  "4Tal",
  "O Som",
  "04AM",
  "Castlevania",
  "V de Vilão",
  "Maria",
  "333",
  "Like This!"
];

const quantidadeCapitulos = nomesFaixas.length;

let taTocando = false;
let capitulo = 1;

function tocarFaixa() {
  audio.play();
  taTocando = true;
  botaoPlayPause.classList.add("tocando");
}

function pausarFaixa() {
  audio.pause();
  taTocando = false;
  botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausarFaixa() {
  if (taTocando === true) {
    pausarFaixa();
  } else {
    tocarFaixa();
  }
}

function carregarFaixa() {
    audio.src = "/audios/" + capitulo + ".mp3";
    nomeCapitulo.innerText = nomesFaixas[capitulo - 1]; 
    barraProgresso.value = 0;
}

function capituloAnterior() {
  if (capitulo === 1) {
    capitulo = quantidadeCapitulos;
  } else {
    capitulo -= 1;
  }

  carregarFaixa();
  tocarFaixa();
}

function proximoCapitulo() {
  if (capitulo < quantidadeCapitulos) {
    capitulo += 1;
  } else {
    capitulo = 1;
  }

  carregarFaixa();
  tocarFaixa();
}

function atualizarBarraProgresso() {
  barraProgresso.value = audio.currentTime;
}

function definirDuracaoFaixa() {
  barraProgresso.max = audio.duration;
}

function pularPara() {
  audio.currentTime = barraProgresso.value;
}


botaoPlayPause.addEventListener("click", tocarOuPausarFaixa);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);


audio.addEventListener("ended", proximoCapitulo);
audio.addEventListener("timeupdate", atualizarBarraProgresso); 
audio.addEventListener("loadedmetadata", definirDuracaoFaixa); 

barraProgresso.addEventListener("input", pularPara);     


carregarFaixa();
