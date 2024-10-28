let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

function adivinhar() {
    let palpite = parseInt(document.getElementById("palpite").value);
    tentativas++;
    
    if (palpite < numeroSecreto) {
        document.getElementById("resultado").innerHTML = "Muito baixo!";
    } else if (palpite > numeroSecreto) {
        document.getElementById("resultado").innerHTML = "Muito alto!";
    } else {
        document.getElementById("resultado").innerHTML = "Parabéns! Você acertou em " + tentativas + " tentativas.";
    }
}

document.getElementById("btnAdivinhar").addEventListener("click", adivinhar);