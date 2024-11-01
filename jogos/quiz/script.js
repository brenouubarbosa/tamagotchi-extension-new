let perguntas = [
    { pergunta: "Qual  é  a  cor  do  céu  em  um  dia  ensolarado?", resposta: "azul" },
    { pergunta: "Quantos lados tem um triângulo?", resposta: "3" },
    { pergunta: "Qual é o planeta onde vivemos?", resposta: "terra" },
    { pergunta: "Quem descobriu o Brasil?", resposta: "pedro alvares cabral" },
    { pergunta: "Quantas letras tem a palavra 'sol'?", resposta: "3" },
    { pergunta: "O que as plantas precisam para fazer fotossíntese?", resposta: "luz do sol" },
    { pergunta: "Quantos segundos tem um minuto?", resposta: "60" },
    { pergunta: "Qual é o maior órgão do corpo humano?", resposta: "pele" },
    { pergunta: "Qual é o maior animal terrestre?", resposta: "elefante" },
    { pergunta: "Qual planeta é conhecido por ter anéis ao seu redor?", resposta: "saturno" },
    { pergunta: "Que bebida é feita com grãos de cacau?", resposta: "chocolate" },
    { pergunta: "Qual é o animal que faz 'au au'?", resposta: "cachorro" },
    { pergunta: "Qual é o nome do lugar onde moram os peixes?", resposta: "aquario" },
    { pergunta: "Quantas patas tem um cachorro?", resposta: "4" },
    { pergunta: "Qual é a cor da grama?", resposta: "verde" },
    { pergunta: "Quem foi o inventor da lâmpada elétrica?", resposta: "thomas edison" },
    { pergunta: "Qual fruta é conhecida por ser azeda e amarela?", resposta: "limao" },
    { pergunta: "Qual é o nome do satélite natural da Terra?", resposta: "lua" },
    { pergunta: "O que usamos para escovar os dentes?", resposta: "escova de dentes" },
    { pergunta: "Qual parte do corpo usamos para ver?", resposta: "olhos" },
    { pergunta: "Em que mês comemoramos o Natal?", resposta: "dezembro" },
    { pergunta: "Quantos dias tem uma semana?", resposta: "7" },
    { pergunta: "Qual é a cor das zebras?", resposta: "preto e branco" },
    { pergunta: "Qual inseto faz mel?", resposta: "abelha" },
    { pergunta: "Qual animal é conhecido por ser muito lento?", resposta: "bicho-preguica" },
    { pergunta: "Qual é a primeira letra do alfabeto?", resposta: "a" },
    { pergunta: "Quantas patas tem uma borboleta?", resposta: "6" }
];

let perguntaAtual = 0;

// Função para exibir a pergunta atual
function mostrarPergunta() {
    document.getElementById("pergunta").innerHTML = perguntas[perguntaAtual].pergunta;
    document.getElementById("resposta").value = ""; // Limpa o campo de resposta
    document.getElementById("mensagem").innerHTML = ""; // Limpa a mensagem
}

// Função para verificar a resposta do usuário
function verificarResposta() {
    let respostaUsuario = document.getElementById("resposta").value.toLowerCase();
    let mensagem = document.getElementById("mensagem");

    // Verifica se a resposta do usuário está correta
    if (respostaUsuario === perguntas[perguntaAtual].resposta) {
        mensagem.innerHTML = "Correto!";
    } else {
        mensagem.innerHTML = "Errado! A resposta correta é " + perguntas[perguntaAtual].resposta + ".";
    }

    // Avança para a próxima pergunta ou finaliza o quiz
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        setTimeout(mostrarPergunta, 1000); // Mostra a próxima pergunta após 1 segundo
    } else {
        finalizarQuiz();
    }
}

// Função para finalizar o quiz
function finalizarQuiz() {
    document.getElementById("pergunta").innerHTML = "Quiz finalizado!";
    document.getElementById("resposta").style.display = "none";
    document.getElementById("btnVerificar").style.display = "none";
    document.getElementById("mensagem").innerHTML = "Parabéns por completar o quiz!";
}

// Inicializa o quiz mostrando a primeira pergunta
document.getElementById("btnVerificar").addEventListener("click", verificarResposta);
mostrarPergunta();