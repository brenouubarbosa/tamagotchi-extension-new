let palavras = ["joguinhos", "programa", "girafa", "desafio","brasil","vidro","computador","carro"];
let palavra = palavras[Math.floor(Math.random() * palavras.length)];
let letrasDescobertas = Array(palavra.length).fill("_");
let tentativas = 6;
let letrasErradas = [];

document.getElementById("palavra").innerHTML = letrasDescobertas.join(" ");
document.getElementById("tentativas").innerHTML = tentativas;

function adivinharLetra() {
    let letra = document.getElementById("letra").value.toLowerCase();
    document.getElementById("letra").value = "";

    if (letra === "" || letra.length !== 1) return;

    if (palavra.includes(letra)) {
        for (let i = 0; i < palavra.length; i++) {
            if (palavra[i] === letra) {
                letrasDescobertas[i] = letra;
            }
        }
    } else {
        letrasErradas.push(letra);
        tentativas--;
    }

    document.getElementById("palavra").innerHTML = letrasDescobertas.join(" ");
    document.getElementById("tentativas").innerHTML = tentativas;
    document.getElementById("letras-erradas").innerHTML = letrasErradas.join(", ");

    if (tentativas === 0) {
        document.getElementById("mensagem").innerHTML = "Você perdeu! A palavra era: " + palavra;
    } else if (!letrasDescobertas.includes("_")) {
        document.getElementById("mensagem").innerHTML = "Parabéns, você venceu!";
        document.getElementById("btnJogarNovamente").style.display = "inline";
    }
}

function jogarNovamente() {
    // Escolher uma nova palavra
    palavra = palavras[Math.floor(Math.random() * palavras.length)];
    letrasDescobertas = Array(palavra.length).fill("_");
    tentativas = 6;
    letrasErradas = [];

    // Atualizar a interface
    document.getElementById("palavra").innerHTML = letrasDescobertas.join(" ");
    document.getElementById("tentativas").innerHTML = tentativas;
    document.getElementById("letras-erradas").innerHTML = "";
    document.getElementById("mensagem").innerHTML = "";
    document.getElementById("btnJogarNovamente").style.display = "none"; // Esconder o botão de jogar novamente

    // Limpar o campo de letra
    document.getElementById("letra").value = "";
}

document.getElementById("btnAdivinhar").addEventListener("click", adivinharLetra);
document.getElementById("btnJogarNovamente").addEventListener("click", jogarNovamente);
