const { app, BrowserWindow, ipcMain, Menu, shell, dialog } = require("electron");
const fs = require("fs");
const path = require("path");

const DATA_FILE = () => path.join(app.getPath("userData"), "veri.json");

// v1.0.0 veri klasörü "Urun Kimde" idi; ada geçişte kayıtları taşı
const OLD_DATA_FILE = path.join(app.getPath("appData"), "Urun Kimde", "veri.json");
if (!fs.existsSync(DATA_FILE()) && fs.existsSync(OLD_DATA_FILE)) {
  fs.mkdirSync(path.dirname(DATA_FILE()), { recursive: true });
  fs.copyFileSync(OLD_DATA_FILE, DATA_FILE());
}

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 480,
    minHeight: 600,
    title: "Ürün Kimde?",
    backgroundColor: "#f4f6fa",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, "index.html"));
  win.on("page-title-updated", (e) => e.preventDefault());
  win.setTitle("Ürün Kimde?");
  win.on("closed", () => { win = null; });
}

ipcMain.on("store-load", (e) => {
  try {
    e.returnValue = fs.existsSync(DATA_FILE()) ? fs.readFileSync(DATA_FILE(), "utf8") : null;
  } catch (err) {
    e.returnValue = null;
  }
});

ipcMain.on("store-save", (e, raw) => {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE()), { recursive: true });
    fs.writeFileSync(DATA_FILE(), raw, "utf8");
    e.returnValue = true;
  } catch (err) {
    e.returnValue = false;
  }
});

ipcMain.on("open-data-folder", () => {
  fs.mkdirSync(path.dirname(DATA_FILE()), { recursive: true });
  shell.openPath(path.dirname(DATA_FILE()));
});

function buildMenu() {
  const menu = Menu.buildFromTemplate([
    {
      label: "Dosya",
      submenu: [
        { label: "Veri klasörünü aç (kendi bulutun)", click: () => ipcMain.emit("open-data-folder") },
        { type: "separator" },
        { label: "Çıkış", role: "quit" }
      ]
    },
    {
      label: "Görünüm",
      submenu: [
        { label: "Yeniden yükle", role: "reload" },
        { label: "Tam ekran", role: "togglefullscreen" },
        { type: "separator" },
        { label: "Yakınlaştır", role: "zoomIn" },
        { label: "Uzaklaştır", role: "zoomOut" },
        { label: "Varsayılan boyut", role: "resetZoom" }
      ]
    },
    {
      label: "Yardım",
      submenu: [
        {
          label: "Hakkında",
          click: () => {
            dialog.showMessageBox(win, {
              type: "info",
              title: "Ürün Kimde?",
              message: "Ürün Kimde? — Konsinye ve Emanet Ürün Takip",
              detail: "Sürüm 1.0.0\nVeriler bu PC'de saklanır: " + DATA_FILE() + "\nMIT Lisansı — özgürce kullanın ve dağıtın.\nhttps://retronyym.github.io/urun-kimde/"
            });
          }
        },
        { label: "Web sitesi", click: () => shell.openExternal("https://retronyym.github.io/urun-kimde/") }
      ]
    }
  ]);
  Menu.setApplicationMenu(menu);
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.whenReady().then(() => {
    buildMenu();
    createWindow();
    app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
}