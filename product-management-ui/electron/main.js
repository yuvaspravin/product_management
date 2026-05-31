import { app, BrowserWindow } from "electron";
import path from "path";

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    autoHideMenuBar: true,
  });

  win.loadURL("http://localhost:5173");
};

app.whenReady().then(() => {
  createWindow();
});
