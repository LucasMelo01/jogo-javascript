const tabuleiro = document.querySelector('#tabuleiro');
const textoTentativas = document.querySelector('#tentativas');
const textoPares = document.querySelector('#pares');
const textoTempo = document.querySelector('#tempo');
const textoMensagem = document.querySelector('#mensagem');

const btnIniciar = document.querySelector('#btn-iniciar');
const btnReiniciar = document.querySelector('#btn-reiniciar');

const personalidades = [
    { nome: 'Steve Jobs', imagem: 'imagens/jobs.jpg' },
    { nome: 'Bill Gates', imagem: 'imagens/bill.jpg' },
    { nome: 'Alan Turing', imagem: 'imagens/turing.jpg' },
    { nome: 'Ada Lovelace', imagem: 'imagens/ada.jpg' },
    { nome: 'Linus Torvalds', imagem: 'imagens/linus.jpg' },
    { nome: 'Mark Zuckerberg', imagem: 'imagens/mark.jpg' },
    { nome: 'Jensen Huang', imagem: 'imagens/huang.jpg' },
    { nome: 'Guido van Rossum', imagem: 'imagens/rossum.jpg' }
];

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

// Formata os segundos para MM:SS | etapa feita com auxilio da IA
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

// Mostra carta
function mostrarPersonalidade(carta) {
    const imagem = document.createElement('img');

    imagem.src = carta.dataset.imagem;
    imagem.alt = carta.dataset.nome;

    carta.textContent = '';
    carta.appendChild(imagem);
}

// Monta o tabuleiro com as cartas na tela
function montarTabuleiro() {
    tabuleiro.innerHTML = '';

    // Duplica as cartas e embaralha | etapa feita com auxilio da IA
    const cartas = [...personalidades, ...personalidades];

    cartas.sort(function () {
        return Math.random() - 0.5;
    });

    for (let i = 0; i < cartas.length; i++) {
        const carta = document.createElement('div');

        carta.classList.add('carta');
        carta.dataset.nome = cartas[i].nome;
        carta.dataset.imagem = cartas[i].imagem;
        carta.textContent = '?';

        carta.addEventListener('click', clicarCarta);
        tabuleiro.appendChild(carta);
    }
}

// Começa ou reinicia a partida sem recarregar a página
function iniciarPartida() {
    pararTempo();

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

    // Verifica se a carta pode ser aberta
    if (!estado.jogoAtivo ||
        estado.bloqueado ||
        carta === estado.primeiraCarta ||
        carta.classList.contains('encontrada')) {
        return;
    }

    carta.classList.add('revelada');
    mostrarPersonalidade(carta);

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
    const primeira = estado.primeiraCarta;
    const segunda = estado.segundaCarta;

    const iguais = primeira.dataset.nome === segunda.dataset.nome;

    if (iguais) {
        primeira.classList.add('encontrada');
        segunda.classList.add('encontrada');

        estado.paresEncontrados++;
        textoPares.textContent = estado.paresEncontrados + '/8';

        estado.primeiraCarta = null;
        estado.segundaCarta = null;

        // Verifica se achou todos os 8 pares
        if (estado.paresEncontrados === personalidades.length) {
            finalizarPartida();
        }

    } else {
        // Espera um pouco antes de fechar as cartas novamente | etapa feita com auxilio da IA
        estado.bloqueado = true;

        setTimeout(function () {
            primeira.classList.remove('revelada');
            segunda.classList.remove('revelada');

            primeira.textContent = '?';
            segunda.textContent = '?';

            // Limpa as cartas selecionadas | etapa feita com auxilio da IA
            if (estado.primeiraCarta === primeira &&
                estado.segundaCarta === segunda) {

                estado.primeiraCarta = null;
                estado.segundaCarta = null;
                estado.bloqueado = false;
            }
        }, 800);
    }
}

// Encerra o jogo quando completa todos os pares | etapa feita com auxilio da IA
function finalizarPartida() {
    estado.jogoAtivo = false;
    pararTempo();

    textoMensagem.textContent =
        'Parabéns! Você venceu em ' + estado.tentativas +
        ' tentativas e ' + formatarTempo(estado.segundos) + '!';
}

// Eventos dos botões
btnIniciar.addEventListener('click', iniciarPartida);
btnReiniciar.addEventListener('click', iniciarPartida);

// Cria o tabuleiro visual inicial
montarTabuleiro();
