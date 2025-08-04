// Classe Game é responsável por controlar toda a lógica do jogo
class Game {
  constructor(optionsCount = 4) {
    this.optionsCount = optionsCount; // Quantidade de opções de cor exibidas
    this.colors = []; // Array que armazenará as cores da rodada
    this.correctColor = null; // Cor correta a ser adivinhada
    this.score = 0; // Pontuação do jogador
    this.round = 1; // Número da rodada atual
  }

  // Gera uma cor hexadecimal aleatória (ex: "#1A2B3C")
  generateRandomColor() {
    const hex = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");
    return `#${hex.toUpperCase()}`;
  }

  // Inicia uma nova rodada: reseta as cores e escolhe uma correta
  startNewRound() {
    this.colors = [];
    for (let i = 0; i < this.optionsCount; i++) {
      this.colors.push(this.generateRandomColor());
    }
    const randomIndex = Math.floor(Math.random() * this.colors.length);
    this.correctColor = this.colors[randomIndex];
  }
}

// Instancia global do jogo
const game = new Game();

// Seleção dos elementos HTML
const scoreSpan = document.getElementById("score");
const roundSpan = document.getElementById("round");
const colorCodeDisplay = document.getElementById("color-code");
const optionsContainer = document.getElementById("options-container");
const feedbackMessage = document.getElementById("feedback-message");
const resetButton = document.getElementById("reset-button");

// Atualiza a interface com base nos dados do jogo
function renderGame() {
  scoreSpan.textContent = game.score;
  roundSpan.textContent = game.round;
  colorCodeDisplay.textContent = game.correctColor;
  feedbackMessage.textContent = "";
  optionsContainer.innerHTML = "";

  // Para cada cor, cria um bloco interativo na tela
  game.colors.forEach((color) => {
    const option = document.createElement("div");
    option.classList.add("color-option");
    option.style.backgroundColor = color;
    option.dataset.color = color;
    optionsContainer.appendChild(option);
  });
}

// Função para desativar cliques nas cores após uma jogada
function disableColorOptions() {
  const allOptions = document.querySelectorAll(".color-option");
  allOptions.forEach((option) => {
    option.style.pointerEvents = "none";
  });
}

// Event Listener para clique nas opções de cor
optionsContainer.addEventListener("click", (e) => {
  const clicked = e.target;

  // Verifica se clicou numa opção válida
  if (!clicked.classList.contains("color-option")) return;

  const selectedColor = clicked.dataset.color;
  const allOptions = document.querySelectorAll(".color-option");

  // Verifica se a cor clicada é a correta
  if (selectedColor === game.correctColor) {
    clicked.classList.add("correct");
    feedbackMessage.textContent = "Correto!";
    game.score++;
  } else {
    clicked.classList.add("wrong");
    feedbackMessage.textContent = "Incorreto!";
    // Destaca também qual era a cor correta
    allOptions.forEach((option) => {
      if (option.dataset.color === game.correctColor) {
        option.classList.add("correct");
      }
    });
  }

  disableColorOptions();
  resetButton.classList.add("visible"); // Mostra botão de próxima rodada
});

// Event Listener do botão "Próxima Rodada"
resetButton.addEventListener("click", () => {
  game.round++;
  game.startNewRound();
  renderGame();
  resetButton.classList.remove("visible");
});

// Inicializa o jogo ao carregar a página
game.startNewRound();
renderGame();
