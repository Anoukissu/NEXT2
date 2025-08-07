const startButton = document.getElementById("startButton");
const countdownButton = document.getElementById("countdownButton");
const slideshowContainer = document.getElementById("slideshowContainer");
const clickToContinue = document.getElementById("clickToContinue");
const countdownEl = document.getElementById("countdown");
const videoContainer = document.getElementById("videoContainer");
const video = document.getElementById("video");
const jsConfetti = new JSConfetti();
let confettiInterval; // déclaration globale

startButton.addEventListener("click", () => {
  startButton.style.display = "none";
  slideshowContainer.style.display = "block";
  clickToContinue.style.display = "block";
});

clickToContinue.addEventListener("click", () => {
  slideshowContainer.style.display = "none";
  countdownButton.style.display = "block";
});

countdownButton.addEventListener("click", () => {
  countdownButton.style.display = "none";
  countdownEl.style.display = "block";

  let timeLeft = 10;
  countdownEl.textContent = timeLeft;

  const countdownInterval = setInterval(() => {
    timeLeft--;
    countdownEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(countdownInterval);
      countdownEl.style.display = "none";
      launchVideo();
    }
  }, 1000);
});

function launchVideo() {
  videoContainer.style.display = "block";
 video.src = "https://www.youtube.com/embed/S0mxlU2rV54?autoplay=1&controls=0&mute=0";


  launchConfetti();
}



countdownButton.addEventListener("click", () => {
  countdownButton.style.display = "none";
  countdownEl.style.display = "block";

  let timeLeft = 10;
  countdownEl.textContent = timeLeft;

  // Démarre les confettis ici seulement
  confettiInterval = setInterval(() => {
    jsConfetti.addConfetti({
      emojis: ['💋', '💋', '🔞', '🔞'],
      emojiSize: 100,
      confettiRadius:16,
      confettiNumber: 5,
    });
  }, 700);

  // Stop confettis 10s après avoir démarré le compte à rebours
  setTimeout(() => {
    clearInterval(confettiInterval);
  }, 10000);
});


