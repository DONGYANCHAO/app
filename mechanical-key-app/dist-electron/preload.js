import { contextBridge, ipcRenderer } from "electron";
contextBridge.exposeInMainWorld("electronAPI", {
  setAlwaysOnTop: (alwaysOnTop) => ipcRenderer.invoke("set-always-on-top", alwaysOnTop),
  minimizeToTray: () => ipcRenderer.invoke("minimize-to-tray"),
  closeApp: () => ipcRenderer.invoke("close-app")
});
//# sourceMappingURL=preload.js.map
 sourceMappingURL=preload.js.map
