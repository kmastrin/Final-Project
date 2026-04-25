let points = 0;

function update() {
  document.getElementById("points").textContent = points;

  let percent = Math.min(points, 100);
  document.getElementById("progress").style.width = percent + "%";

  let mood = document.getElementById("mood");
  let bar = document.getElementById("progress");

  if (points === 0) {
    mood.textContent = "😿";
    bar.style.background = "#a0c4ff";
  } 
  else if (points < 30) {
    mood.textContent = "😺";
    bar.style.background = "#7cc7ff";
  } 
  else if (points < 70) {
    mood.textContent = "😸";
    bar.style.background = "#ff9ecb";
  } 
  else {
    mood.textContent = "😻";
    bar.style.background = "linear-gradient(90deg, #ff9ecb, #ffd6e8)";
  }
}

function feedCat() {
  points += 10;
  update();
}

function playCat() {
  points += 5;
  update();
}

function resetPoints() {
  points = 0;
  update();
}

function getTip() {
  fetch("tips.txt")
    .then(res => res.text())
    .then(text => {
      let tips = text.trim().split("\n");
      let random = tips[Math.floor(Math.random() * tips.length)];
      document.getElementById("tip").textContent = "Tip: " + random;
    })
    .catch(() => {
      document.getElementById("tip").textContent = "Couldn't load tips";
    });
}