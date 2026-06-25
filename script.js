const openingScreen = document.getElementById("openingScreen");
const openButton = document.getElementById("openSurpriseButton");
const birthdayCard = document.getElementById("birthdayCard");
const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");

const burstColors = ["#ff6fbd", "#ffd86b", "#a9f4d9", "#d9ceff", "#ffffff"];

function setMusicUi(isPlaying, message) {
  musicButton.classList.toggle("is-playing", isPlaying);
  musicButton.setAttribute("aria-pressed", String(isPlaying));
  musicButton.innerHTML = isPlaying
    ? '<span class="button-icon" aria-hidden="true"></span>Pause Music'
    : '<span class="button-icon" aria-hidden="true"></span>Play Music';
  musicStatus.textContent = message;
}

async function startBirthdayMusic() {
  try {
    await music.play();
    setMusicUi(true, "Birthday music is playing");
  } catch (error) {
    setMusicUi(false, "Add happy-birthday.mp3, then tap Play Music");
  }
}

function createBurst() {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let index = 0; index < 34; index += 1) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 34;
    const distance = 110 + Math.random() * 190;

    piece.className = "burst-piece";
    piece.style.left = `${centerX}px`;
    piece.style.top = `${centerY}px`;
    piece.style.background = burstColors[index % burstColors.length];
    piece.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);

    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function openBirthdaySurprise() {
  openingScreen.classList.add("is-hidden");
  birthdayCard.classList.add("is-visible");
  document.body.classList.remove("is-locked");
  createBurst();
  startBirthdayMusic();
}

openButton.addEventListener("click", openBirthdaySurprise);

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    await startBirthdayMusic();
    return;
  }

  music.pause();
  setMusicUi(false, "Music paused. Tap to play again");
});

music.addEventListener("ended", () => {
  setMusicUi(false, "Music finished. Tap to replay");
});

music.addEventListener("error", () => {
  setMusicUi(false, "Place happy-birthday.mp3 beside index.html");
});
