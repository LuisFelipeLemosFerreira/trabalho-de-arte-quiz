(() => {
    const quizData = [{
            question: "O que é pintura?",
            options: ["Tipo de comida", "Tipo de arte", "Instrumento musical", "Dança"],
            correct: "B"
        },
        {
            question: "Qual material é usado para desenhar?",
            options: ["Papel", "Prego", "Chave", "Colher"],
            correct: "A"
        },
        {
            question: "Qual é uma cor primária?",
            options: ["Rosa", "Verde", "Azul", "Laranja"],
            correct: "C"
        },
        {
            question: "Para que serve um pincel?",
            options: ["Comer", "Pintar", "Ouvir música", "Nadar"],
            correct: "B"
        },
        {
            question: "O que é uma escultura?",
            options: ["Obra feita com formas", "Um livro", "Uma receita", "Um jogo"],
            correct: "A"
        },
        {
            question: "Onde se pinta um quadro?",
            options: ["No espelho", "Na parede", "Na tela", "No chão"],
            correct: "C"
        },
        {
            question: "Qual é uma cor?",
            options: ["Cadeira", "Amarelo", "Mesa", "Janela"],
            correct: "B"
        },
        {
            question: "O que se faz em uma aula de arte?",
            options: ["Jogar futebol", "Pintar e desenhar", "Cozinhar", "Correr"],
            correct: "B"
        },
        {
            question: "Quem pinta quadros?",
            options: ["Cantor", "Pintor", "Mecânico", "Dançarino"],
            correct: "B"
        },
        {
            question: "Qual é uma arte visual?",
            options: ["Desenho", "Cantar", "Pular", "Cozinhar"],
            correct: "A"
        },
        {
            question: "Qual dessas é uma cor quente?",
            options: ["Azul", "Verde", "Vermelho", "Cinza"],
            correct: "C"
        },
        {
            question: "Qual dessas usamos para pintar?",
            options: ["Martelo", "Pincel", "Faca", "Régua"],
            correct: "B"
        },
        {
            question: "O que se usa para colorir?",
            options: ["Tesoura", "Cola", "Lápis de cor", "Borracha"],
            correct: "C"
        },
        {
            question: "O que é arte?",
            options: ["Jogo de futebol", "Expressar ideias com criatividade", "Matemática", "Computador"],
            correct: "B"
        },
        {
            question: "Qual desses é um lugar onde vemos arte?",
            options: ["Padaria", "Museu", "Farmácia", "Supermercado"],
            correct: "B"
        }
    ];

    let currentIndex = 0;
    let score = 0;
    let awaitingAnswer = true;

    const quiz = document.getElementById('quiz');
    let questionNumber = document.getElementById('questionNumber');
    let questionText = document.getElementById('questionText');
    let optionsContainer = document.getElementById('optionsContainer');
    let feedback = document.getElementById('feedback');
    let actionButton = document.getElementById('actionButton');

    function loadQuestion() {
        const current = quizData[currentIndex];
        awaitingAnswer = true;
        feedback.textContent = "";
        feedback.className = "feedback";
        actionButton.style.display = "none"; // botão oculto porque a confirmação vem no clique do botão da opção

        questionNumber.textContent = `Pergunta ${currentIndex + 1} / ${quizData.length}`;
        questionText.textContent = current.question;

        // limpar opções antigas
        optionsContainer.innerHTML = "";

        // criar botões das opções
        ["A", "B", "C", "D"].forEach((letter, i) => {
            const btn = document.createElement("button");
            btn.textContent = `${letter}) ${current.options[i]}`;
            btn.className = "optionButton";
            btn.dataset.letter = letter;
            btn.disabled = false;

            btn.addEventListener("click", () => {
                if (!awaitingAnswer) return;

                // desabilitar todos os botões após escolha
                Array.from(optionsContainer.children).forEach(b => b.disabled = true);

                const correct = quizData[currentIndex].correct;
                if (letter === correct) {
                    score++;
                    feedback.textContent = "Resposta correta! 🎉";
                    feedback.classList.add("correct");
                    btn.classList.add("correct");
                } else {
                    feedback.textContent = `Resposta incorreta. A correta era "${correct}".`;
                    feedback.classList.add("incorrect");
                    btn.classList.add("incorrect");
                    // marca botão correto
                    const correctBtn = Array.from(optionsContainer.children).find(b => b.dataset.letter === correct);
                    if (correctBtn) correctBtn.classList.add("correct");
                }

                awaitingAnswer = false;
                actionButton.style.display = "inline-block";
                actionButton.textContent = currentIndex === quizData.length - 1 ? "Ver Resultado" : "Próxima";
                actionButton.disabled = false;
            });

            optionsContainer.appendChild(btn);
        });
    }

    function nextOrResult() {
        if (awaitingAnswer) return; // evitar clicar avançar sem responder

        currentIndex++;
        if (currentIndex < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }

    function showResult() {
        const finalScore = ((score / quizData.length) * 10).toFixed(2);
        quiz.innerHTML = `
      <div class="result">
        <h2>Quiz finalizado!</h2>
        <p>Sua pontuação: ${finalScore} / 10</p>
        <button id="restartButton">Recomeçar</button>
      </div>
    `;

        document.getElementById('restartButton').addEventListener('click', () => location.reload());
    }

    actionButton.addEventListener('click', nextOrResult);

    loadQuestion();
})();