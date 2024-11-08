let perguntas = [
    { pergunta: "Qual é a cor do céu em um dia ensolarado?", resposta: "azul", opcoes: ["azul", "vermelho", "verde", "preto"] },
    { pergunta: "Quantos lados tem um triângulo?", resposta: "3", opcoes: ["2", "3", "4", "5"] },
    { pergunta: "Qual é o planeta onde vivemos?", resposta: "terra", opcoes: ["marte", "terra", "júpiter", "vênus"] },
    { pergunta: "Quem descobriu o Brasil?", resposta: "pedro alvares cabral", opcoes: ["cristóvão colombo", "pedro alvares cabral", "vasco da gama", "fernão de magalhães"] },
    { pergunta: "Quantas letras tem a palavra 'sol'?", resposta: "3", opcoes: ["2", "3", "4", "5"] },
    { pergunta: "O que as plantas precisam para fazer fotossíntese?", resposta: "luz do sol", opcoes: ["oxigênio", "luz do sol", "água", "vento"] },
    { pergunta: "Quantos segundos tem um minuto?", resposta: "60", opcoes: ["30", "45", "60", "120"] },
    { pergunta: "Qual é o maior órgão do corpo humano?", resposta: "pele", opcoes: ["coração", "pulmão", "pele", "fígado"] },
    { pergunta: "Qual é o maior animal terrestre?", resposta: "elefante", opcoes: ["girafa", "elefante", "rinoceronte", "urso"] },
    { pergunta: "Qual planeta é conhecido por ter anéis ao seu redor?", resposta: "saturno", opcoes: ["marte", "júpiter", "saturno", "urano"] },
    { pergunta: "Que bebida é feita com grãos de cacau?", resposta: "chocolate", opcoes: ["café", "chocolate", "chá", "refrigerante"] },
    { pergunta: "Qual é o animal que faz 'au au'?", resposta: "cachorro", opcoes: ["gato", "pássaro", "cachorro", "rato"] },
    { pergunta: "Qual é o nome do lugar onde moram os peixes?", resposta: "aquário", opcoes: ["gaiola", "ninho", "aquário", "floresta"] },
    { pergunta: "Quantas patas tem um cachorro?", resposta: "4", opcoes: ["2", "3", "4", "5"] },
    { pergunta: "Qual é a cor da grama?", resposta: "verde", opcoes: ["vermelho", "azul", "verde", "amarelo"] },
    { pergunta: "Quem foi o inventor da lâmpada elétrica?", resposta: "thomas edison", opcoes: ["alexander graham bell", "nikola tesla", "thomas edison", "marie curie"] },
    { pergunta: "Qual fruta é conhecida por ser azeda e verde?", resposta: "limão", opcoes: ["maçã", "laranja", "banana", "limão"] },
    { pergunta: "Qual é o nome do satélite natural da Terra?", resposta: "lua", opcoes: ["marte", "sol", "lua", "terra"] },
    { pergunta: "O que usamos para escovar os dentes?", resposta: "escova de dentes", opcoes: ["pente", "escova de dentes", "toalha", "sabonete"] },
    { pergunta: "Qual parte do corpo usamos para ver?", resposta: "olhos", opcoes: ["mãos", "ouvidos", "olhos", "nariz"] },
    { pergunta: "Em que mês comemoramos o Natal?", resposta: "dezembro", opcoes: ["janeiro", "outubro", "novembro", "dezembro"] },
    { pergunta: "Quantos dias tem uma semana?", resposta: "7", opcoes: ["5", "6", "7", "8"] },
    { pergunta: "Qual é a cor das zebras?", resposta: "preto e branco", opcoes: ["preto e branco", "marrom e branco", "preto e cinza", "branco e cinza"] },
    { pergunta: "Qual inseto faz mel?", resposta: "abelha", opcoes: ["formiga", "borboleta", "abelha", "mosca"] },
    { pergunta: "Qual animal é conhecido por ser muito lento?", resposta: "bicho-preguiça", opcoes: ["gato", "cachorro", "bicho-preguiça", "tartaruga"] },
    { pergunta: "Qual é a primeira letra do alfabeto?", resposta: "a", opcoes: ["a", "b", "c", "d"] },
    { pergunta: "Quantas patas tem uma borboleta?", resposta: "6", opcoes: ["4", "6", "8", "10"] }
];

let perguntaAtual = 0;

// Função para embaralhar um array
function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Embaralha as perguntas no início
perguntas = embaralhar(perguntas);

function mostrarPergunta() {
    let perguntaElem = document.getElementById("pergunta");
    let opcoesElem = document.getElementById("opcoes");

    // Exibe a pergunta atual
    perguntaElem.innerHTML = perguntas[perguntaAtual].pergunta;
    opcoesElem.innerHTML = "";

    // Embaralha as opções de resposta
    let opcoesEmbaralhadas = embaralhar([...perguntas[perguntaAtual].opcoes]);

    // Cria os botões das opções
    opcoesEmbaralhadas.forEach(opcao => {
        let btnOpcao = document.createElement("button");
        btnOpcao.innerHTML = opcao;
        btnOpcao.className = "opcao";
        btnOpcao.addEventListener("click", () => selecionarOpcao(btnOpcao, opcao));
        opcoesElem.appendChild(btnOpcao);
    });
}

function selecionarOpcao(botaoSelecionado, opcaoSelecionada) {
    const respostaCorreta = perguntas[perguntaAtual].resposta;
    const opcoesElem = document.getElementById("opcoes");

    // Verifica se a opção selecionada é correta e altera as cores
    if (opcaoSelecionada === respostaCorreta) {
        botaoSelecionado.style.backgroundColor = "green";
    } else {
        botaoSelecionado.style.backgroundColor = "red";
        
        Array.from(opcoesElem.children).forEach(botao => {
            if (botao.innerHTML === respostaCorreta) {
                botao.style.backgroundColor = "green";
            }
        });
    }

    // Passa para a próxima pergunta
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        setTimeout(() => {
            mostrarPergunta();
        }, 2000);
    } else {
        const mensagem = document.getElementById("mensagem");
        mensagem.innerHTML = "Quiz finalizado!";
        document.getElementById("pergunta").innerHTML = "";
        document.getElementById("opcoes").style.display = "none";
    }
}

// Inicializa o quiz mostrando a primeira pergunta
mostrarPergunta();
