const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 600,
    height: 750,
    resizable: false,
    title: 'Tic Tac Toe',
    webPreferences: {
      nodeIntegration: false
    }
  });

  win.loadFile('launcher.html');
  win.setMenuBarVisibility(false);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  app.quit();
});
