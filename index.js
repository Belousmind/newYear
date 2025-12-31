const duration = 30 * 1000,
  animationEnd = Date.now() + duration,
  defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
  function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

function launchConfetti() {
  const animationEnd = Date.now() + duration;

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) {
      clearInterval(interval);
      return;
    }
    const particleCount = 50 * (timeLeft / duration);
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
    );
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    );
  }, 250); 
}

const soundEffect = document.getElementById('soundEffect');
soundEffect.currentTime = 0; 

setTimeout(() => soundEffect.pause(), 57000);

const confettiButton = document.querySelector('.confetti');
confettiButton.addEventListener('click', () => {
  launchConfetti()
});

const text = document.querySelector('.caption')

function updateClock() {
  let clock = document.getElementById('clock');
  let date = new Date();
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();

  clock.children[0].textContent = hours < 10 ? '0' + hours : hours;
  clock.children[1].textContent = minutes < 10 ? '0' + minutes : minutes;
  clock.children[2].textContent = seconds < 10 ? '0' + seconds : seconds;

  if (hours === 23 && minutes === 59 && seconds === 49) {
    soundEffect.play();
  }
  if (hours === 0 && minutes === 0 && seconds === 0) {
    launchConfetti();
    text.innerHTML = 'Happy New Year!'
  }
}

function startClock() {
  setInterval(updateClock, 1000);
  updateClock();
}

startClock();