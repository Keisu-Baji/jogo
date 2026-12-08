// ============================================================
// BioGato: Cuidados Felinos - Lógica do Jogo (Ciências - 8º Ano)
// ============================================================

// Banco de rodadas em ordem crescente de dificuldade
const rodadas = [
{
sentido: "1. Bigodes (Vibrissas)",
situacao: "O gato está comendo em uma tigela funda e estreita, mas parece desconfortável e tira a ração com a pata.",
ambienteEscuro: false,
correta: "prato-largo",
itens: [
{ id: "prato-largo", emoji: "🍽️", nome: "Prato raso e largo" },
{ id: "toca-pequena", emoji: "📦", nome: "Caixa bem apertada" },
{ id: "colher-funda", emoji: "🥄", nome: "Copo fundo de ração" }
],
explicacaoAcerto: "Isso! Os bigodes (vibrissas) são sensores super sensíveis ao toque. Em tigelas fundas, eles encostam nas bordas e causam desconforto ('fadiga dos bigodes').",
explicacaoErro: "Ops! Os bigodes dos gatos são órgãos táteis muito sensíveis. Tigelas fundas ou espaços apertados pressionam as vibrissas e incomodam o animal."
},
{
sentido: "2. Dentes de Carnívoro",
situacao: "Hora da refeição! O gato precisa de energia e nutrientes essenciais para manter os músculos e a visão saudáveis.",
ambienteEscuro: false,
correta: "racao-proteina",
itens: [
{ id: "alface-cenoura", emoji: "🥗", nome: "Salada de folhas" },
{ id: "racao-proteina", emoji: "🥩", nome: "Ração rica em proteínas" },
{ id: "pao-doce", emoji: "🥐", nome: "Pão doce" }
],
explicacaoAcerto: "Perfeito! Gatos são carnívoros estritos: têm dentes pontiagudos para rasgar carne e precisam de proteínas animais (como a taurina) para sobreviver.",
explicacaoErro: "Não é ideal! Diferente dos herbívoros, os gatos não têm dentes moedores para digerir bem vegetais ou massas. Eles são carnívoros estritos."
},
{
sentido: "3. Visão Noturna",
situacao: "Anoiteceu na sala e está quase tudo escuro! O gato quer brincar, mas não quer que acendam luzes fortes nos olhos dele.",
ambienteEscuro: true,
correta: "bolinha-guizo",
itens: [
{ id: "lanterna-forte", emoji: "🔦", nome: "Lanterna nos olhos" },
{ id: "bolinha-guizo", emoji: "🧶", nome: "Brinquedo na penumbra" },
{ id: "oculos-escuros", emoji: "🕶️", nome: "Óculos escuros" }
],
explicacaoAcerto: "Muito bem! Os olhos dos gatos têm uma camada chamada 'tapetum lucidum' e pupilas que dilatam muito, permitindo enxergar com pouquíssima luz.",
explicacaoErro: "Cuidado! No escuro, as pupilas do gato ficam bem abertas para captar luz. Uma luz forte ofusca a visão dele, mas na penumbra ele enxerga super bem!"
},
{
sentido: "4. Audição Aguçada",
situacao: "Começou um barulho alto de obras na rua e o gato colocou as orelhas para trás, assustado com o som.",
ambienteEscuro: false,
correta: "canto-silencioso",
itens: [
{ id: "sino-alto", emoji: "🔔", nome: "Tocar sino perto dele" },
{ id: "radio-alto", emoji: "📻", nome: "Ligar música alta" },
{ id: "canto-silencioso", emoji: "🛋️", nome: "Abrigo calmo e silencioso" }
],
explicacaoAcerto: "Acertou! Gatos ouvem sons muito mais agudos e distantes que os humanos (até 64 kHz) e têm 32 músculos em cada orelha para captar direções.",
explicacaoErro: "Isso assusta ainda mais! Como a audição felina é muito mais sensível que a nossa, barulhos altos causam estresse. O ideal é um local silencioso."
},
{
sentido: "5. Patas e Garras Retráteis",
situacao: "O gato está afiando as unhas no sofá da sala para remover as camadas velhas das garras e alongar os músculos.",
ambienteEscuro: false,
correta: "arranhador",
itens: [
{ id: "arranhador", emoji: "🪵", nome: "Arranhador de sisal" },
{ id: "luvas-la", emoji: "🧤", nome: "Colocar luvas nas patas" },
{ id: "esmalte", emoji: "💅", nome: "Pintar as garras" }
],
explicacaoAcerto: "Excelente! As garras dos gatos são retráteis (ficam guardadas ao andar silenciosamente) e arranhar ajuda a renovar a camada externa e marcar território.",
explicacaoErro: "Não funciona! Arranhar é um comportamento natural e saudável para manter as garras retráteis afiadas e alongar as patas. O arranhador protege o sofá!"
}
];

// Estado atual da partida
const estadoJogo = {
indiceRodada: 0,
pontos: 0,
acertos: 0,
vidas: 3,
pontosMinimos: 300,
maximoPontos: 500,
itemSelecionado: null,
rodadaRespondida: false,
tempoInicio: 0
};

// Elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const indicadorRodada = document.getElementById("indicador-rodada");
const indicadorPontos = document.getElementById("indicador-pontos");
const indicadorVidas = document.getElementById("indicador-vidas");

const cenarioSala = document.getElementById("cenario-sala");
const tagSentido = document.getElementById("tag-sentido");
const textoSituacao = document.getElementById("texto-situacao");
const zonaGato = document.getElementById("zona-gato");
const dicaAlvo = document.getElementById("dica-alvo");
const bocaGato = document.getElementById("boca-gato");
const listaItens = document.getElementById("lista-itens");

const caixaFeedback = document.getElementById("caixa-feedback");
const feedbackTitulo = document.getElementById("feedback-titulo");
const feedbackExplicacao = document.getElementById("feedback-explicacao");
const btnProxima = document.getElementById("btn-proxima");

// ============================================================
// Contrato de comunicação com o portal (postMessage)
// ============================================================
function notificarAlturaPortal() {
const altura = document.documentElement.scrollHeight;
window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

function aplicarTema(tema) {
if (tema === "dark") {
document.documentElement.setAttribute("data-theme", "dark");
} else {
document.documentElement.removeAttribute("data-theme");
}
notificarAlturaPortal();
}

window.addEventListener("message", (evento) => {
const dados = evento.data;
if (!dados || typeof dados !== "object") return;

if (dados.type === "vrgame:theme" && dados.theme) {
aplicarTema(dados.theme);
}

if (dados.type === "vrgame:fullscreen") {
if (document.fullscreenElement) {
document.exitFullscreen().catch(() => {});
} else if (document.documentElement.requestFullscreen) {
document.documentElement.requestFullscreen().catch(() => {});
}
}
});

window.addEventListener("resize", notificarAlturaPortal);

// ============================================================
// Funções principais do jogo
// ============================================================
function atualizarCabecalho() {
const rodadaAtual = Math.min(estadoJogo.indiceRodada + 1, rodadas.length);
indicadorRodada.textContent = `Rodada ${rodadaAtual}/${rodadas.length}`;
indicadorPontos.textContent = `Pontos: ${estadoJogo.pontos}`;

const coracoesCheios = "❤️".repeat(Math.max(0, estadoJogo.vidas));
const coracoesVazios = "🖤".repeat(Math.max(0, 3 - estadoJogo.vidas));
indicadorVidas.textContent = coracoesCheios + coracoesVazios;
}

function iniciarPartida() {
estadoJogo.indiceRodada = 0;
estadoJogo.pontos = 0;
estadoJogo.acertos = 0;
estadoJogo.vidas = 3;
estadoJogo.itemSelecionado = null;
estadoJogo.rodadaRespondida = false;
estadoJogo.tempoInicio = Date.now();

telaInicio.hidden = true;
telaFim.hidden = true;
telaJogo.hidden = false;

carregarRodada();
}

function carregarRodada() {
const dadosRodada = rodadas[estadoJogo.indiceRodada];
estadoJogo.itemSelecionado = null;
estadoJogo.rodadaRespondida = false;

atualizarCabecalho();

// Atualiza cenário (escuro na rodada da visão noturna)
if (dadosRodada.ambienteEscuro) {
cenarioSala.classList.add("ambiente-escuro");
} else {
cenarioSala.classList.remove("ambiente-escuro");
}

// Reseta expressão do gato
bocaGato.setAttribute("d", "M82,81 Q90,87 98,81");
dicaAlvo.textContent = "Arraste o item até aqui";
zonaGato.classList.remove("alvo-ativo");

// Preenche textos da rodada
tagSentido.textContent = dadosRodada.sentido;
textoSituacao.textContent = dadosRodada.situacao;

// Esconde feedback anterior
caixaFeedback.hidden = true;
caixaFeedback.className = "caixa-feedback";

// Cria os botões de itens
listaItens.innerHTML = "";
dadosRodada.itens.forEach((item) => {
const botaoItem = document.createElement("button");
botaoItem.type = "button";
botaoItem.className = "item-cuidado";
botaoItem.draggable = true;
botaoItem.dataset.itemId = item.id;
botaoItem.setAttribute("aria-label", `Item: ${item.nome}`);

botaoItem.innerHTML = `
<span class="item-emoji" aria-hidden="true">${item.emoji}</span>
<span class="item-nome">${item.nome}</span>
`;

// Evento de arrastar (computador)
botaoItem.addEventListener("dragstart", (e) => {
if (estadoJogo.rodadaRespondida) return;
estadoJogo.itemSelecionado = item.id;
e.dataTransfer.setData("text/plain", item.id);
zonaGato.classList.add("alvo-ativo");
});

botaoItem.addEventListener("dragend", () => {
zonaGato.classList.remove("alvo-ativo");
});

// Evento de toque/clique (celular e acessibilidade)
botaoItem.addEventListener("click", () => {
if (estadoJogo.rodadaRespondida) return;
selecionarItemPorClique(item.id, botaoItem);
});

listaItens.appendChild(botaoItem);
});

notificarAlturaPortal();
}

function selecionarItemPorClique(idItem, elementoBotao) {
const todosBotoes = listaItens.querySelectorAll(".item-cuidado");
todosBotoes.forEach((btn) => btn.classList.remove("selecionado"));

estadoJogo.itemSelecionado = idItem;
elementoBotao.classList.add("selecionado");
zonaGato.classList.add("alvo-ativo");
dicaAlvo.textContent = "Agora toque no gato para aplicar!";
}

function processarEscolha(idEscolhido) {
if (estadoJogo.rodadaRespondida || !idEscolhido) return;

estadoJogo.rodadaRespondida = true;
zonaGato.classList.remove("alvo-ativo");

// Desativa os botões de itens
const todosBotoes = listaItens.querySelectorAll(".item-cuidado");
todosBotoes.forEach((btn) => {
btn.disabled = true;
btn.classList.remove("selecionado");
});

const dadosRodada = rodadas[estadoJogo.indiceRodada];
const acertou = idEscolhido === dadosRodada.correta;

if (acertou) {
estadoJogo.pontos += 100;
estadoJogo.acertos += 1;
bocaGato.setAttribute("d", "M80,79 Q90,91 100,79");
dicaAlvo.textContent = "Miau! Adorei o cuidado!";
caixaFeedback.classList.add("acerto");
feedbackTitulo.textContent = "✅ Muito bem! +100 pontos";
feedbackExplicacao.textContent = dadosRodada.explicacaoAcerto;
} else {
estadoJogo.vidas -= 1;
bocaGato.setAttribute("d", "M82,86 Q90,78 98,86");
dicaAlvo.textContent = "Miau... esse item não ajudou!";
caixaFeedback.classList.add("erro");
feedbackTitulo.textContent = "❌ Não foi dessa vez! (-1 coração)";
feedbackExplicacao.textContent = dadosRodada.explicacaoErro;
}

atualizarCabecalho();

// Define texto do botão de avançar
const acabouVidas = estadoJogo.vidas <= 0;
const ultimaRodada = estadoJogo.indiceRodada >= rodadas.length - 1;

if (acabouVidas || ultimaRodada) {
btnProxima.textContent = "Ver Resultado Final";
} else {
btnProxima.textContent = "Próxima Rodada";
}

caixaFeedback.hidden = false;
btnProxima.focus();
notificarAlturaPortal();
}

function avancarRodada() {
const acabouVidas = estadoJogo.vidas <= 0;
const ultimaRodada = estadoJogo.indiceRodada >= rodadas.length - 1;

if (acabouVidas || ultimaRodada) {
encerrarPartida();
} else {
estadoJogo.indiceRodada += 1;
carregarRodada();
}
}

function encerrarPartida() {
telaJogo.hidden = true;
telaFim.hidden = false;

const venceu = estadoJogo.vidas > 0 && estadoJogo.pontos >= estadoJogo.pontosMinimos;
const iconeFinal = document.getElementById("icone-final");
const tituloFinal = document.getElementById("titulo-final");
const mensagemFinal = document.getElementById("mensagem-final");
const placarPontos = document.getElementById("placar-pontos");
const placarAcertos = document.getElementById("placar-acertos");

if (venceu) {
iconeFinal.textContent = "🏆";
tituloFinal.textContent = "Parabéns! Você mandou muito bem!";
mensagemFinal.textContent = "Você aplicou seus conhecimentos de Ciências e deixou o gato laranja feliz e saudável!";
} else if (estadoJogo.vidas <= 0) {
iconeFinal.textContent = "😿";
tituloFinal.textContent = "Os corações de bem-estar acabaram!";
mensagemFinal.textContent = "O gatinho ficou assustado com alguns cuidados. Leia as dicas científicas e tente novamente!";
} else {
iconeFinal.textContent = "🐾";
tituloFinal.textContent = "Quase lá! Continue praticando!";
mensagemFinal.textContent = `Você precisava de ${estadoJogo.pontosMinimos} pontos para vencer. Tente novamente para ajudar ainda melhor o gato!`;
}

placarPontos.textContent = `${estadoJogo.pontos} / ${estadoJogo.maximoPontos}`;
placarAcertos.textContent = `${estadoJogo.acertos} de ${rodadas.length}`;

// Envia resultado para o portal
const tempoEmMs = Date.now() - estadoJogo.tempoInicio;
window.parent.postMessage(
{
type: "vrgame:finish",
score: estadoJogo.pontos,
maxScore: estadoJogo.maximoPontos,
timeMs: tempoEmMs,
detail: { jogo: "biogato-cuidados-felinos" }
},
"*"
);

notificarAlturaPortal();
}

// ============================================================
// Eventos da área do gato (Arrastar e Soltar + Clique)
// ============================================================
zonaGato.addEventListener("dragover", (e) => {
e.preventDefault();
if (!estadoJogo.rodadaRespondida) {
zonaGato.classList.add("alvo-ativo");
}
});

zonaGato.addEventListener("dragleave", () => {
zonaGato.classList.remove("alvo-ativo");
});

zonaGato.addEventListener("drop", (e) => {
e.preventDefault();
const idArrastado = e.dataTransfer.getData("text/plain") || estadoJogo.itemSelecionado;
processarEscolha(idArrastado);
});

zonaGato.addEventListener("click", () => {
if (estadoJogo.itemSelecionado) {
processarEscolha(estadoJogo.itemSelecionado);
} else if (!estadoJogo.rodadaRespondida) {
dicaAlvo.textContent = "Primeiro escolha um item abaixo!";
}
});

// ============================================================
// Eventos dos botões de navegação e tema
// ============================================================
document.getElementById("btn-iniciar").addEventListener("click", iniciarPartida);
btnProxima.addEventListener("click", avancarRodada);
document.getElementById("btn-reiniciar").addEventListener("click", iniciarPartida);

document.getElementById("btn-tema").addEventListener("click", () => {
const escuroAtivo = document.documentElement.getAttribute("data-theme") === "dark";
aplicarTema(escuroAtivo ? "light" : "dark");
});

// Inicializa estado e avisa o portal que o jogo carregou
atualizarCabecalho();
window.addEventListener("load", () => {
window.parent.postMessage({ type: "vrgame:ready" }, "*");
notificarAlturaPortal();
});