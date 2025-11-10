// 🔊 Âm thanh chiến thắng
const winSound = new Audio("mixkit-cheering-crowd-loud-whistle-610.wav");

const form = document.getElementById("raffleForm");
const input = document.getElementById("name");
const participantsList = document.getElementById("participantsList");
const winnerDisplay = document.getElementById("winnerDisplay");
const drawButton = document.getElementById("drawButton");
const resetButton = document.getElementById("resetButton");

let participants = [];

// ➕ Thêm người vào danh sách
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (name) {
    participants.push(name);
    participantsList.innerHTML += `<p>${name}</p>`;
    input.value = "";
  }
});

// 🎲 Quay thưởng
drawButton.addEventListener("click", () => {
  if (participants.length > 0) {
    const randomIndex = Math.floor(Math.random() * participants.length);
    const winner = participants[randomIndex];
    winnerDisplay.innerHTML = `🎉 Congratulations, ${winner}! You get the cake! 🍰`;

    // 🎆 Gọi hiệu ứng confetti (pháo hoa)
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    // 🔊 Phát âm thanh chiến thắng
    winSound.play();

  } else {
    winnerDisplay.innerHTML = "No participants yet!";
  }
});

// ♻️ Reset danh sách
resetButton.addEventListener("click", () => {
  participants.length = 0;
  participantsList.innerHTML = "";
  winnerDisplay.innerHTML = "";
});
