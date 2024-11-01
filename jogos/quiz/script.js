let perguntas = [
    { pergunta: "Qual a capital da França?", resposta: "paris" },
    { pergunta: "Qual o maior planeta do sistema solar?", resposta: "jupiter" },
    { pergunta: "Quem pintou a Mona Lisa?", resposta: "leonardo da vinci" }
];

let perguntaAtual = 0;
document.getElementById("pergunta").innerHTML = perguntas[perguntaAtual].pergunta;

function verificarResposta() {
    let respostaUsuario = document.getElementById("resposta").value.toLowerCase();
    let mensagem = document.getElementById("mensagem");

    if (respostaUsuario === perguntas[perguntaAtual].resposta) {
        mensagem.innerHTML = '<span style="color: green;">Correto!</span>';
    } else {
        mensagem.innerHTML = '<span style="color: red;">Errado! A resposta correta é ' + perguntas[perguntaAtual].resposta + '.</span>';
    }

    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        document.getElementById("pergunta").innerHTML = perguntas[perguntaAtual].pergunta;
        document.getElementById("resposta").value = "";
    } else {
        mensagem.innerHTML = '<span style="color: blue;">Quiz finalizado!</span>';
        document.getElementById("pergunta").innerHTML = "";
        document.getElementById("resposta").style.display = "none";
        document.querySelector("button").style.display = "none";
    }
}

document.getElementById("btnVerificar").addEventListener("click", verificarResposta);
