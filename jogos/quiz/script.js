let perguntas = [
    { pergunta: "Quem foi o autor do famoso romance 'Dom Quixote'?", resposta: "Miguel de Cervantes", opcoes: ["Gabriel Garcia Marquez", "Jorge Luis Borges", "Miguel de Cervantes", "Mario Vargas Llosa"] },
    { pergunta: "Qual elemento químico tem o símbolo 'Hg'?", resposta: "Mercúrio", opcoes: ["Hidrogênio", "Mercúrio", "Hélio", "Manganês"] },
    { pergunta: "Em que ano a Revolução Francesa começou?", resposta: "1789", opcoes: ["1776", "1799", "1789", "1804"] },
    { pergunta: "Qual é o número atômico do Oxigênio?", resposta: "8", opcoes: ["16", "8", "2", "12"] },
    { pergunta: "Qual é o segundo maior oceano da Terra?", resposta: "Oceano Atlântico", opcoes: ["Oceano Pacífico", "Oceano Índico", "Oceano Atlântico", "Oceano Ártico"] },
    { pergunta: "Qual dos seguintes filósofos foi mentor de Alexandre, o Grande?", resposta: "Aristóteles", opcoes: ["Platão", "Sócrates", "Aristóteles", "Pitágoras"] },
    { pergunta: "Qual é a capital da Austrália?", resposta: "Canberra", opcoes: ["Sydney", "Melbourne", "Canberra", "Brisbane"] },
    { pergunta: "Qual é o melhor prof de informática do IF?", resposta: ["Luis", "Michelle", "Ismael"], opcoes: ["Luis", "Michelle", "Fieno", "Ismael"] },
    { pergunta: "Quem pintou a obra 'A Última Ceia'?", resposta: "Leonardo da Vinci", opcoes: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Vincent van Gogh"] },
    { pergunta: "Qual é o maior planeta do sistema solar?", resposta: "Júpiter", opcoes: ["Saturno", "Júpiter", "Urano", "Netuno"] },
    { pergunta: "Em que ano o homem pisou na Lua pela primeira vez?", resposta: "1969", opcoes: ["1965", "1969", "1972", "1963"] },
    { pergunta: "Qual é o símbolo químico do Ouro?", resposta: "Au", opcoes: ["Ag", "Au", "Cu", "Fe"] },
    { pergunta: "Quem escreveu o romance '1984'?", resposta: "George Orwell", opcoes: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "J.R.R. Tolkien"] },
    { pergunta: "Em qual continente está localizada a nação de Egito?", resposta: "África", opcoes: ["Ásia", "África", "América", "Europa"] },
    { pergunta: "Qual é a capital do Japão?", resposta: "Tóquio", opcoes: ["Seul", "Tóquio", "Pequim", "Bangcoc"] },
    { pergunta: "Quem foi o criador da teoria da relatividade?", resposta: "Albert Einstein", opcoes: ["Isaac Newton", "Galileu Galilei", "Albert Einstein", "Nikola Tesla"] },
    { pergunta: "Qual é o maior rio do mundo em volume de água?", resposta: "Amazônia", opcoes: ["Nilo", "Amazônia", "Yangtsé", "Mississipi"] },
    { pergunta: "Qual é o nome da maior floresta tropical do mundo?", resposta: "Amazônica", opcoes: ["Congo", "Amazônica", "Taiga", "Boreal"] }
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
    const respostasCorretas = perguntas[perguntaAtual].resposta;
    const opcoesElem = document.getElementById("opcoes");

    // Altera as cores das opções
    Array.from(opcoesElem.children).forEach(botao => {
        if (respostasCorretas.includes(botao.innerHTML)) {
            botao.style.backgroundColor = "green";  // Respostas corretas em verde
        } else if (botao === botaoSelecionado && !respostasCorretas.includes(opcaoSelecionada)) {
            botao.style.backgroundColor = "red";  // Resposta incorreta em vermelho
        }
    });

    // Avança para a próxima pergunta após um tempo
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