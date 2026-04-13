import { ipcMain, app, BrowserWindow, nativeImage, Tray, Menu } from "electron";
import path from "path";
import { fileURLToPath } from "url";
const __filename$1 = fileURLToPath(import.meta.url);
const __dirname$1 = path.dirname(__filename$1);
let mainWindow = null;
let tray = null;
const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 480,
    height: 700,
    minWidth: 400,
    minHeight: 600,
    frame: false,
    transparent: true,
    alwaysOnTop: false,
    resizable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname$1, "preload.js")
    }
  });
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname$1, "../dist/index.html"));
  }
  mainWindow.on("close", (event) => {
    if (!app.isQuiting) {
      event.preventDefault();
      mainWindow == null ? void 0 : mainWindow.hide();
    }
  });
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
};
const createTray = () => {
  const emptyIcon = nativeImage.createEmpty();
  tray = new Tray(emptyIcon);
  const contextMenu = Menu.buildFromTemplate([
    {
      label: "显示应用",
      click: () => {
        mainWindow == null ? void 0 : mainWindow.show();
      }
    },
    {
      label: "窗口置顶",
      type: "checkbox",
      checked: false,
      click: (menuItem) => {
        mainWindow == null ? void 0 : mainWindow.setAlwaysOnTop(menuItem.checked);
      }
    },
    { type: "separator" },
    {
      label: "退出",
      click: () => {
        app.isQuiting = true;
        app.quit();
      }
    }
  ]);
  tray.setToolTip("机械轴体压力释放器");
  tray.setContextMenu(contextMenu);
  tray.on("click", () => {
    if (mainWindow == null ? void 0 : mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow == null ? void 0 : mainWindow.show();
    }
  });
};
ipcMain.handle("set-always-on-top", (_, alwaysOnTop) => {
  mainWindow == null ? void 0 : mainWindow.setAlwaysOnTop(alwaysOnTop);
});
ipcMain.handle("minimize-to-tray", () => {
  mainWindow == null ? void 0 : mainWindow.hide();
});
ipcMain.handle("close-app", () => {
  app.isQuiting = true;
  app.quit();
});
app.whenReady().then(() => {
  createWindow();
  createTray();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    } else {
      mainWindow == null ? void 0 : mainWindow.show();
    }
  });
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
//# sourceMappingURL=main.mjs.map
