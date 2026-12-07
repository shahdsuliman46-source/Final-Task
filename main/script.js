const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");
const colorBtn = document.getElementById("colorBtn");

welcomeBtn.addEventListener("click", function() {
  welcomeMsg.textContent = "Welcome to my website! I'm so happy you're here 🎉";
});

colorBtn.addEventListener("click", function() {
  const colors = ["#f4f4f4", "#ffe0e0", "#e0ffe0", "#e0f0ff", "#fff3c4"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
});
