function jogar(escolhaJogador) {
    let opcoes = ['pedra', 'papel', 'tesoura'];
    let escolhaComputador = opcoes[Math.floor(Math.random() * 3)];

    // Define o caminho completo para as imagens
    const caminhoImagem = "../../images/";
    const imagemComputador = document.getElementById("imagemComputador");
    
    imagemComputador.src = caminhoImagem + escolhaComputador + ".png"; // Define o caminho da imagem
    imagemComputador.alt = "Computador  escolheu  " + escolhaComputador;
    imagemComputador.style.display = 'block'; // Exibe a imagem

    // Verificação no console para depuração
    console.log("Escolha do computador:", escolhaComputador);
    console.log("Caminho da imagem:", imagemComputador.src);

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

    document.getElementById("resultado").innerHTML = "Computador  escolheu   " + escolhaComputador + ". " + resultado;
}

// Adiciona os event listeners aos botões
document.getElementById("btnPedra").addEventListener("click", () => jogar('pedra'));
document.getElementById("btnPapel").addEventListener("click", () => jogar('papel'));
document.getElementById("btnTesoura").addEventListener("click", () => jogar('tesoura'));
