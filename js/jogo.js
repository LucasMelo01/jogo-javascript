// Seleção dos elementos do HTML
const tabuleiro = document.querySelector('#tabuleiro');
const textoTentativas = document.querySelector('#tentativas');
const textoPares = document.querySelector('#pares');
const textoTempo = document.querySelector('#tempo');
const textoMensagem = document.querySelector('#mensagem');

const btnIniciar = document.querySelector('#btn-iniciar');
const btnReiniciar = document.querySelector('#btn-reiniciar');

// Lista dos 8 símbolos dos pares
const simbolos = ['🚀', '💻', '🎮', '⚡', '🔥', '🎯', '🧩', '👾'];

// Objeto que guarda o estado atual da partida
const estado = {
    jogoAtivo: false,
    bloqueado: false,
    primeiraCarta: null,
    segundaCarta: null,
    tentativas: 0,
    paresEncontrados: 0,
    segundos: 0,
    intervaloTempo: null
};

// Formata os segundos para MM:SS
function formatarTempo(totalSegundos) {
    const min = String(Math.floor(totalSegundos / 60)).padStart(2, '0');
    const seg = String(totalSegundos % 60).padStart(2, '0');
    return min + ':' + seg;
}

// Inicia o cronômetro
function iniciarTempo() {
    pararTempo();
    estado.intervaloTempo = setInterval(function () {
        estado.segundos++;
        textoTempo.textContent = formatarTempo(estado.segundos);
    }, 1000);
}

// Para o cronômetro
function pararTempo() {
    if (estado.intervaloTempo !== null) {
        clearInterval(estado.intervaloTempo);
        estado.intervaloTempo = null;
    }
}

// Monta as 16 cartas fechadas com '?' na tela
function montarTabuleiro() {
    tabuleiro.innerHTML = '';

    // Duplica os símbolos e embaralha
    const cartas = [...simbolos, ...simbolos];
    cartas.sort(function () {
        return Math.random() - 0.5;
    });

    for (let i = 0; i < cartas.length; i++) {
        const carta = document.createElement('div');
        carta.classList.add('carta');
        carta.dataset.simbolo = cartas[i];
        carta.textContent = '?';

        carta.addEventListener('click', clicarCarta);
        tabuleiro.appendChild(carta);
    }
}

// Começa ou reinicia a partida sem recarregar a página
function iniciarPartida() {
    estado.jogoAtivo = true;
    estado.bloqueado = false;
    estado.primeiraCarta = null;
    estado.segundaCarta = null;
    estado.tentativas = 0;
    estado.paresEncontrados = 0;
    estado.segundos = 0;

    textoTentativas.textContent = '0';
    textoPares.textContent = '0/8';
    textoTempo.textContent = '00:00';
    textoMensagem.textContent = 'Encontre os 8 pares para vencer!';

    // Troca o botão Iniciar pelo Reiniciar
    btnIniciar.classList.add('oculto');
    btnReiniciar.classList.remove('oculto');

    montarTabuleiro();
    iniciarTempo();
}

// Lógica ao clicar em uma carta
function clicarCarta(evento) {
    const carta = evento.currentTarget;

    // Só deixa clicar se o jogo já começou e a carta ainda não foi aberta
    if (!estado.jogoAtivo || estado.bloqueado || carta === estado.primeiraCarta || carta.classList.contains('encontrada')) {
        return;
    }

    carta.classList.add('revelada');
    carta.textContent = carta.dataset.simbolo;

    if (estado.primeiraCarta === null) {
        estado.primeiraCarta = carta;
        return;
    }

    estado.segundaCarta = carta;
    estado.tentativas++;
    textoTentativas.textContent = estado.tentativas;

    verificarPar();
}

// Compara as duas cartas abertas
function verificarPar() {
    const iguais = estado.primeiraCarta.dataset.simbolo === estado.segundaCarta.dataset.simbolo;

    if (iguais) {
        estado.primeiraCarta.classList.add('encontrada');
        estado.segundaCarta.classList.add('encontrada');
        estado.paresEncontrados++;
        textoPares.textContent = estado.paresEncontrados + '/8';

        estado.primeiraCarta = null;
        estado.segundaCarta = null;

        // Verifica se achou todos os 8 pares
        if (estado.paresEncontrados === simbolos.length) {
            finalizarPartida();
        }
    } else {
        // Espera 0.8s para o jogador memorizar antes de fechar de novo
        estado.bloqueado = true;
        setTimeout(function () {
            estado.primeiraCarta.classList.remove('revelada');
            estado.segundaCarta.classList.remove('revelada');
            estado.primeiraCarta.textContent = '?';
            estado.segundaCarta.textContent = '?';

            estado.primeiraCarta = null;
            estado.segundaCarta = null;
            estado.bloqueado = false;
        }, 800);
    }
}

// Encerra o jogo quando completa todos os pares
function finalizarPartida() {
    estado.jogoAtivo = false;
    pararTempo();
    textoMensagem.textContent = 'Parabéns! Você venceu em ' + estado.tentativas + ' tentativas e ' + formatarTempo(estado.segundos) + '!';
}

// Eventos dos botões
btnIniciar.addEventListener('click', iniciarPartida);
btnReiniciar.addEventListener('click', iniciarPartida);

// Cria o tabuleiro visual inicial (bloqueado até clicar em Iniciar)
montarTabuleiro();