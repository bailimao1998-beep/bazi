import { app, BrowserWindow, nativeImage } from "electron";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function createStaticServer() {
  const server = http.createServer((req, res) => {
    const requestUrl = decodeURIComponent(req.url || "/");
    const safePath = requestUrl.split("?")[0] === "/" ? "/index.html" : requestUrl.split("?")[0];
    const filePath = path.normalize(path.join(rootDir, safePath));
    const relativePath = path.relative(rootDir, filePath);
    const isInsideRoot = relativePath && !relativePath.startsWith("..") && !path.isAbsolute(relativePath);

    if (!isInsideRoot) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        res.writeHead(404);
        res.end("Not Found");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": mimeTypes[ext] || "application/octet-stream"
      });
      res.end(content);
    });
  });

  /*
   * 固定端口：localStorage 按"地址+端口"隔离，随机端口会导致
   * 激活码与AI设置每次启动丢失。从固定端口起逐个尝试，全被占用才回退随机。
   */
  const preferredPorts = [17893, 17894, 17895, 17896, 0];

  return new Promise((resolve) => {
    const tryListen = (index) => {
      const port = preferredPorts[index];
      server.once("error", (error) => {
        if (error.code === "EADDRINUSE" && index + 1 < preferredPorts.length) {
          tryListen(index + 1);
        } else {
          throw error;
        }
      });
      server.listen(port, "127.0.0.1", () => {
        server.removeAllListeners("error");
        const address = server.address();
        resolve({
          server,
          url: `http://127.0.0.1:${address.port}/index.html`
        });
      });
    };
    tryListen(0);
  });
}

let staticServer = null;

async function createWindow() {
  const { server, url } = await createStaticServer();
  staticServer = server;

  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 1100,
    minHeight: 720,
    title: "问猫",
    icon: path.join(__dirname, "icon.png"),
    backgroundColor: "#fffdf8",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      preload: path.join(__dirname, "preload.cjs")
    }
  });

  await win.loadURL(url);
}

app.whenReady().then(() => {
  // macOS 开发时（npm start）在程序坞显示应用图标
  if (process.platform === "darwin" && app.dock) {
    app.dock.setIcon(nativeImage.createFromPath(path.join(__dirname, "icon.png")));
  }
  return createWindow();
});

app.on("window-all-closed", () => {
  if (staticServer) {
    staticServer.close();
    staticServer = null;
  }

  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
