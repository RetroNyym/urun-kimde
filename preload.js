const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("ukBridge", {
  platform: "desktop",
  load: () => ipcRenderer.sendSync("store-load"),
  save: (raw) => ipcRenderer.sendSync("store-save", raw),
  openDataFolder: () => ipcRenderer.sendSync("open-data-folder")
});