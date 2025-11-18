const titleEl = document.getElementById("title");
const genreEl = document.getElementById("genre");
const coverEl = document.getElementById("cover");
const audioEl = document.getElementById("audio");
const playIcon = document.getElementById("playBtn");

const progressBar = document.getElementById("progressBar");
const progressThumb = document.getElementById("progressThumb");

let current = 0;

const songs = [
  {
    title: "Match Lofi",
    genre: "Chill",
    cover: "matcha.png",
    file: "matcha.mp3"
  },
  {
    title: "Sakura Lofi",
    genre: "Chill",
    cover: "sakura.png",
    file: "sakura.mp3"
  },
  {
    title: "Dango Lofi",
    genre: "Chill",
    cover: "dango.png",
    file: "dango.mp3"
  }
];

function loadSong(index) {
  const song = songs[index];
  titleEl.textContent = song.title;
  genreEl.textContent = song.genre;
  coverEl.src = song.cover;
  audioEl.src = song.file;
}

playIcon.addEventListener("click", () => {
  if (audioEl.paused) {
    audioEl.play();
  } else {
    audioEl.pause();
  }
  updatePlayIcon();
});

document.getElementById("back").addEventListener("click", () => {
  current = (current - 1 + songs.length) % songs.length;
  loadSong(current);
  audioEl.play();
  updatePlayIcon();
});

document.getElementById("forward").addEventListener("click", () => {
  current = (current + 1) % songs.length;
  loadSong(current);
  audioEl.play();
  updatePlayIcon();
});

audioEl.addEventListener("timeupdate", () => {
  const percent = (audioEl.currentTime / audioEl.duration) * 100;
  progressBar.style.width = percent + "%";
  progressThumb.style.left = percent + "%";
});

function updatePlayIcon() {
  if (audioEl.paused) {
    playIcon.src = "playbtn.png";
  } else {
    playIcon.src = "pause.png";
  }
}

loadSong(current);


