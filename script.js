window.onload = () => {
  for (let i = 0; i < 30; i++) {
    let confetti = document.createElement("div");
    confetti.innerHTML = "🎊";
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-20px";
    confetti.style.fontSize = "20px";
    confetti.style.animation = "confettiFall 4s linear";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
};

function playMusic() {
  document.getElementById("bgm").play();
}

// Slideshow
let photos = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
let i = 0;
setInterval(() => {
  i = (i + 1) % photos.length;
  document.getElementById("slide").src = photos[i];
}, 2500);
