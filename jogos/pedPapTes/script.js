function jogar(escolhaJogador) {
    let opcoes = ['pedra', 'papel', 'tesoura'];
    let escolhaComputador = opcoes[Math.floor(Math.random() * 3)];

    let resultado = '';
    if (escolhaJogador === escolhaComputador) {
        resultado = "Empate!";
    } else if (
        (escolhaJogador === 'pedra' && escolhaComputador === 'tesoura') ||
        (escolhaJogador === 'papel' && escolhaComputador === 'pedra') ||
        (escolhaJogador === 'tesoura' && escolhaComputador === 'papel')
    ) {
        resultado = "Você venceu!";
    } else {
        resultado = "Você perdeu!";
    }

    document.getElementById("resultado").innerHTML = "Computador escolheu " + escolhaComputador + ". " + resultado;
}

// Adiciona os event listeners aos botões
document.getElementById("btnPedra").addEventListener("click", () => jogar('pedra'));
document.getElementById("btnPapel").addEventListener("click", () => jogar('papel'));
document.getElementById("btnTesoura").addEventListener("click", () => jogar('tesoura'));
