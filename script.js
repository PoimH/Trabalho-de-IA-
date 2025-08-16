const numeroPergunta = document.querySelector(".numero-pergunta");
const enunciado = document.querySelector(".enunciado");
const alternativasContainer = document.querySelector(".alternativas");
const areaResultado = document.querySelector(".area-resultado");
const resumoFinal = document.querySelector(".resumo-final");

let indiceAtual = 0;
let historia = "";

const perguntas = [
    {
        enunciado: "Você conhece um novo sistema de IA que responde dúvidas, cria imagens e até sons. Qual sua reação inicial?",
        alternativas: [
            { texto: "Fiquei receoso com as consequências.", afirmacao: "A princípio, houve cautela com as novas possibilidades." },
            { texto: "Fiquei curioso e animado para explorar.", afirmacao: "Mostrou-se aberto a explorar novas tecnologias." }
        ]
    },
    {
        enunciado: "Sua professora propõe um trabalho sobre IA. Como você procede?",
        alternativas: [
            { texto: "Usa IA para facilitar a pesquisa e entender melhor o conteúdo.", afirmacao: "Utilizou a IA como ferramenta de aprendizado." },
            { texto: "Prefere estudar com base em discussões e leitura tradicional.", afirmacao: "Optou por métodos tradicionais, reforçando a autonomia." }
        ]
    },
    {
        enunciado: "Durante um debate, surge a questão: como a IA impacta os empregos?",
        alternativas: [
            { texto: "Acredita que IA abre novas oportunidades.", afirmacao: "Tem uma visão otimista sobre inovação com IA." },
            { texto: "Preocupa-se com a substituição de humanos.", afirmacao: "Demonstra sensibilidade aos impactos sociais da IA." }
        ]
    },
    {
        enunciado: "Você precisa criar uma imagem sobre IA. Como faz?",
        alternativas: [
            { texto: "Usa o Paint ou outro programa tradicional.", afirmacao: "Valoriza habilidades manuais e criatividade clássica." },
            { texto: "Utiliza IA para gerar a imagem com comandos.", afirmacao: "Explora ferramentas modernas para expressar ideias." }
        ]
    },
    {
        enunciado: "Um colega copia o trabalho da IA. Você…",
        alternativas: [
            { texto: "Aceita o texto como está, sem mudanças.", afirmacao: "Confia demais na IA e esquece o senso crítico." },
            { texto: "Revisa e reescreve com base nas ideias.", afirmacao: "Utiliza a IA como apoio, não como solução final." }
        ]
    }
];

function mostrarPergunta() {
    if (indiceAtual >= perguntas.length) {
        mostrarResultado();
        return;
    }

    const pergunta = perguntas[indiceAtual];
    numeroPergunta.textContent = `Pergunta ${indiceAtual + 1} de ${perguntas.length}`;
    enunciado.textContent = pergunta.enunciado;
    alternativasContainer.innerHTML = "";

    pergunta.alternativas.forEach(alternativa => {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.onclick = () => {
            historia += alternativa.afirmacao + " ";
            indiceAtual++;
            mostrarPergunta();
        };
        alternativasContainer.appendChild(botao);
    });
}

function mostrarResultado() {
    document.querySelector(".area-pergunta").classList.add("oculto");
    areaResultado.classList.remove("oculto");
    resumoFinal.textContent = historia.trim();
}

mostrarPergunta();
