const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 420,
    height: 620,
    title: "Lofi Player",
    resizable: false,
    icon: path.join(__dirname, "assets/icon.png"),
    webPreferences: {
      preload: path.join(__dirname, "music.js")
    }
  });

  win.loadFile("music.html");
}

app.whenReady().then(createWindow);
