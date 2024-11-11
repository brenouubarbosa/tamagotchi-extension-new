let perguntas = [
    { pergunta: "Qual é a cor do céu em um dia ensolarado?", resposta: "Azul", opcoes: ["Azul", "Vermelho", "Verde", "Preto"] },
    { pergunta: "Quantos lados tem um triângulo?", resposta: "3", opcoes: ["2", "3", "4", "5"] },
    { pergunta: "Qual é o planeta onde vivemos?", resposta: "Terra", opcoes: ["Marte", "Terra", "Júpiter", "Vênus"] },
    { pergunta: "Quem descobriu o Brasil?", resposta: "Pedro Alvares Cabral", opcoes: ["Cristóvão Colombo", "Pedro Alvares Cabral", "Vasco da Gama", "Fernão de Magalhães"] },
    { pergunta: "Quantas letras tem a palavra 'sol'?", resposta: "3", opcoes: ["2", "3", "4", "5"] },
    { pergunta: "O que as plantas precisam para fazer fotossíntese?", resposta: "Luz do Sol", opcoes: ["Oxigênio", "Luz do Sol", "Água", "Vento"] },
    { pergunta: "Quantos segundos tem um minuto?", resposta: "60", opcoes: ["30", "45", "60", "120"] },
    { pergunta: "Qual é o maior órgão do corpo humano?", resposta: "Pele", opcoes: ["Coração", "Pulmão", "Pele", "Fígado"] },
    { pergunta: "Qual é o maior animal terrestre?", resposta: "Elefante", opcoes: ["Girafa", "Elefante", "Rinoceronte", "Urso"] },
    { pergunta: "Qual planeta é conhecido por ter anéis ao seu redor?", resposta: "Saturno", opcoes: ["Marte", "Júpiter", "Saturno", "Urano"] },
    { pergunta: "Que bebida é feita com grãos de cacau?", resposta: "Chocolate", opcoes: ["Café", "Chocolate", "Chá", "Refrigerante"] },
    { pergunta: "Qual é o animal que faz 'au au'?", resposta: "Cachorro", opcoes: ["Gato", "Pássaro", "Cachorro", "Rato"] },
    { pergunta: "Qual é o nome do lugar onde moram os peixes?", resposta: "Aquário", opcoes: ["Gaiola", "Ninho", "Aquário", "Floresta"] },
    { pergunta: "Quantas patas tem um cachorro?", resposta: "4", opcoes: ["2", "3", "4", "5"] },
    { pergunta: "Qual é a cor da grama?", resposta: "Verde", opcoes: ["Vermelho", "Azul", "Verde", "Amarelo"] },
    { pergunta: "Quem foi o inventor da lâmpada elétrica?", resposta: "Thomas Edison", opcoes: ["Alexander Graham Bell", "Nikola Tesla", "Thomas Edison", "Marie Curie"] },
    { pergunta: "Qual fruta é conhecida por ser azeda e amarela?", resposta: "Limão", opcoes: ["Maçã", "Laranja", "Banana", "Limão"] },
    { pergunta: "Qual é o nome do satélite natural da Terra?", resposta: "Lua", opcoes: ["Marte", "Sol", "Lua", "Terra"] },
    { pergunta: "O que usamos para escovar os dentes?", resposta: "Escova de Dentes", opcoes: ["Pente", "Escova de Dentes", "Toalha", "Sabonete"] },
    { pergunta: "Qual parte do corpo usamos para ver?", resposta: "Olhos", opcoes: ["Mãos", "Ouvidos", "Olhos", "Nariz"] },
    { pergunta: "Em que mês comemoramos o Natal?", resposta: "Dezembro", opcoes: ["Janeiro", "Outubro", "Novembro", "Dezembro"] },
    { pergunta: "Quantos dias tem uma semana?", resposta: "7", opcoes: ["5", "6", "7", "8"] },
    { pergunta: "Qual é a cor das zebras?", resposta: "Preto e Branco", opcoes: ["Preto e Branco", "Marrom e Branco", "Preto e Cinza", "Branco e Cinza"] },
    { pergunta: "Qual inseto faz mel?", resposta: "Abelha", opcoes: ["Formiga", "Borboleta", "Abelha", "Mosca"] },
    { pergunta: "Qual animal é conhecido por ser muito lento?", resposta: "Bicho-Preguiça", opcoes: ["Gato", "Cachorro", "Bicho-Preguiça", "Tartaruga"] },
    { pergunta: "Qual é a primeira letra do alfabeto?", resposta: "A", opcoes: ["A", "B", "C", "D"] },
    { pergunta: "Quantas patas tem uma borboleta?", resposta: "6", opcoes: ["4", "6", "8", "10"] }
];


let perguntaAtual = 0;

function mostrarPergunta() {
    let perguntaElem = document.getElementById("pergunta");
    let opcoesElem = document.getElementById("opcoes");
    perguntaElem.innerHTML = perguntas[perguntaAtual].pergunta;
    opcoesElem.innerHTML = "";

    perguntas[perguntaAtual].opcoes.forEach(opcao => {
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
