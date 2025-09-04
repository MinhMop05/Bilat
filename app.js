let players = [];
let timer;
let timeLeft = 30;

const playersDiv = document.getElementById("players");
const addPlayerBtn = document.getElementById("addPlayer");
const timeSpan = document.getElementById("time");
const startBtn = document.getElementById("startTimer");
const resetBtn = document.getElementById("resetTimer");

// Thêm người chơi
addPlayerBtn.addEventListener("click", () => {
  const playerName = prompt("Nhập tên người chơi:");
  if (playerName) {
    players.push({ name: playerName, score: 0 });
    renderPlayers();
  }
});

// Render bảng điểm
function renderPlayers() {
  playersDiv.innerHTML = "";
  players.forEach((player, index) => {
    const div = document.createElement("div");
    div.className = "player";
    div.innerHTML = `
      <span>${player.name}: ${player.score}</span>
      <button onclick="updateScore(${index}, 1)">+1</button>
      <button onclick="updateScore(${index}, -1)">-1</button>
    `;
    playersDiv.appendChild(div);
  });
}

// Cập nhật điểm
function updateScore(index, change) {
  players[index].score += change;
  renderPlayers();
}

// Bấm giờ
startBtn.addEventListener("click", () => {
  clearInterval(timer);
  timeLeft = 30;
  timeSpan.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timeSpan.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      alert("⏰ Hết lượt!");
    }
  }, 1000);
});

// Reset giờ
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timeLeft = 30;
  timeSpan.textContent = timeLeft;
});