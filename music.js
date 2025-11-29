const titleEl = document.getElementById("title");
const genreEl = document.getElementById("genre");
const coverEl = document.getElementById("cover");
const audioEl = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progressBar = document.getElementById("progressBar");
const progressThumb = document.getElementById("progressThumb");
const volumeSlider = document.getElementById("volumeSlider");
const volumeIcon = document.getElementById("volumeIcon");

let current = 0;

const songs = [
  { title: "Raindrop", genre: "Chill", cover: "img/lake.gif", file: "songs/raindrop.mp3" },
  { title: "Koiwave", genre: "Chill", cover: "img/koi.gif", file: "songs/koi.mp3" },
  { title: "Deepflow", genre: "Chill", cover: "img/sea.gif", file: "songs/sea.mp3" }
];

function loadSong(index) {
  const song = songs[index];
  titleEl.textContent = song.title;
  genreEl.textContent = song.genre;
  coverEl.src = song.cover;
  audioEl.src = song.file;
  audioEl.volume = volumeSlider.value;
  updateVolumeIcon();
}

function updatePlayIcon() {
  const icon = playBtn.querySelector("i");
  if (audioEl.paused) {
    icon.className = "fas fa-play";
  } else {
    icon.className = "fas fa-pause";
  }
}

function updateVolumeIcon() {
  if (audioEl.volume == 0) {
    volumeIcon.className = "fas fa-volume-mute";
  } else if (audioEl.volume > 0 && audioEl.volume <= 0.3) {
    volumeIcon.className = "fas fa-volume-down"; 
  } else if (audioEl.volume > 0.3 && audioEl.volume <= 0.7) {
    volumeIcon.className = "fas fa-volume-up"; 
  } else {
    volumeIcon.className = "fas fa-volume-up"; 
  }
}

volumeSlider.addEventListener("input", () => {
  audioEl.volume = volumeSlider.value;
  updateVolumeIcon();
});

playBtn.addEventListener("click", () => {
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

loadSong(current);
