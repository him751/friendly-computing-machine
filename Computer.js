<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Web Desktop</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    body {
      overflow: hidden;
      background: radial-gradient(circle at top, #3b82f6, #0f172a);
      height: 100vh;
      color: #e5e7eb;
    }

    #desktop {
      position: absolute;
      inset: 0 0 40px 0;
      padding: 16px;
    }

    .icon {
      width: 72px;
      text-align: center;
      cursor: pointer;
      margin-bottom: 16px;
      user-select: none;
    }

    .icon .icon-box {
      width: 48px;
      height: 48px;
      margin: 0 auto 4px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }

    .icon span {
      font-size: 12px;
      text-shadow: 0 1px 2px rgba(0,0,0,0.7);
    }

    #taskbar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 40px;
      background: rgba(15, 23, 42, 0.95);
      border-top: 1px solid rgba(148, 163, 184, 0.3);
      display: flex;
      align-items: center;
      padding: 0 8px;
      gap: 8px;
    }

    #start {
      width: 80px;
      height: 28px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.5);
      background: linear-gradient(to bottom, #1f2937, #020617);
      color: #e5e7eb;
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    #taskbar-windows {
      flex: 1;
      display: flex;
      gap: 4px;
      overflow-x: auto;
    }

    .task-button {
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: transparent;
      color: #e5e7eb;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }

    .task-button.active {
      background: rgba(37, 99, 235, 0.3);
      border-color: rgba(59, 130, 246, 0.8);
    }

    #clock {
      font-size: 12px;
      min-width: 70px;
      text-align: right;
      color: #cbd5f5;
    }

    .window {
      position: absolute;
      width: 420px;
      min-height: 220px;
      background: rgba(15, 23, 42, 0.98);
      border-radius: 10px;
      border: 1px solid rgba(148, 163, 184, 0.6);
      box-shadow: 0 18px 40px rgba(0,0,0,0.6);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .window-header {
      height: 32px;
      display: flex;
      align-items: center;
      padding: 0 8px;
      background: linear-gradient(to right, #020617, #111827);
      cursor: move;
    }

    .window-title {
      flex: 1;
      font-size: 13px;
      color: #e5e7eb;
    }

    .window-buttons {
      display: flex;
      gap: 6px;
    }

    .win-btn {
      width: 12px;
      height: 12px;
      border-radius: 999px;
      border: none;
      cursor: pointer;
    }

    .win-close { background: #ef4444; }
    .win-min { background: #facc15; }
    .win-max { background: #22c55e; }

    .window-content {
      padding: 10px;
      font-size: 13px;
      color: #e5e7eb;
      background: radial-gradient(circle at top left, #1f2937, #020617);
      flex: 1;
      overflow: auto;
    }

    textarea {
      width: 100%;
      height: 100%;
      background: rgba(15, 23, 42, 0.9);
      border-radius: 6px;
      border: 1px solid rgba(148, 163, 184, 0.6);
      color: #e5e7eb;
      padding: 8px;
      resize: none;
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size: 13px;
    }

    .terminal {
      background: #020617;
      border-radius: 6px;
      border: 1px solid rgba(148, 163, 184, 0.6);
      padding: 8px;
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size: 13px;
      color: #22c55e;
      height: 100%;
      overflow-y: auto;
      white-space: pre-wrap;
    }

    .terminal-input {
      outline: none;
      border: none;
      background: transparent;
      color: #e5e7eb;
      font: inherit;
      width: 80%;
    }

    .file-list {
      list-style: none;
      margin-top: 4px;
    }

    .file-list li {
      padding: 4px 0;
      border-bottom: 1px solid rgba(55, 65, 81, 0.7);
      font-size: 13px;
      display: flex;
      justify-content: space-between;
      color: #e5e7eb;
    }

    .file-list span {
      opacity: 0.8;
    }
  </style>
</head>
<body>
  <div id="desktop">
    <div class="icon" data-app="notes">
      <div class="icon-box">📝</div>
      <span>Notes</span>
    </div>
    <div class="icon" data-app="terminal">
      <div class="icon-box">>_</div>
      <span>Terminal</span>
    </div>
    <div class="icon" data-app="files">
      <div class="icon-box">📁</div>
      <span>Files</span>
    </div>
    <div class="icon" data-app="about">
      <div class="icon-box">💻</div>
      <span>About</span>
    </div>
  </div>

  <div id="taskbar">
    <div id="start">Start</div>
    <div id="taskbar-windows"></div>
    <div id="clock"></div>
  </div>

  <script>
    const desktop = document.getElementById("desktop");
    const taskbarWindows = document.getElementById("taskbar-windows");
    const clockEl = document.getElementById("clock");

    let zIndexCounter = 10;
    let windowIdCounter = 0;
    const windows = new Map();

    function updateClock() {
      const now = new Date();
      const h = now.getHours().toString().padStart(2, "0");
      const m = now.getMinutes().toString().padStart(2, "0");
      clockEl.textContent = `${h}:${m}`;
    }
    setInterval(updateClock, 1000);
    updateClock();

    function createWindow(title, appType) {
      const id = `win-${++windowIdCounter}`;

      const win = document.createElement("div");
      win.className = "window";
      win.dataset.id = id;
      win.style.left = 80 + (windowIdCounter * 20) + "px";
      win.style.top = 60 + (windowIdCounter * 20) + "px";
      win.style.zIndex = ++zIndexCounter;

      win.innerHTML = `
        <div class="window-header">
          <div class="window-title">${title}</div>
          <div class="window-buttons">
            <button class="win-btn win-min" title="Minimize"></button>
            <button class="win-btn win-max" title="Maximize"></button>
            <button class="win-btn win-close" title="Close"></button>
          </div>
        </div>
        <div class="window-content"></div>
      `;

      desktop.appendChild(win);

      const content = win.querySelector(".window-content");
      setupAppContent(content, appType);
      makeDraggable(win);
      setupWindowButtons(win);

      const taskBtn = document.createElement("button");
      taskBtn.className = "task-button active";
      taskBtn.textContent = title;
      taskBtn.dataset.id = id;
      taskbarWindows.appendChild(taskBtn);

      taskBtn.addEventListener("click", () => {
        if (win.style.display === "none") {
          win.style.display = "flex";
        }
        focusWindow(win);
      });

      windows.set(id, { win, taskBtn, appType });
      focusWindow(win);
    }

    function setupAppContent(container, appType) {
      if (appType === "notes") {
        container.innerHTML = `
          <p style="margin-bottom:6px; opacity:0.8;">Notes (stored in memory only)</p>
          <textarea placeholder="Type your notes here..."></textarea>
        `;
      } else if (appType === "about") {
        container.innerHTML = `
          <h3 style="margin-bottom:6px;">Web Desktop</h3>
          <p style="opacity:0.85; margin-bottom:8px;">
            A mini virtual desktop built with HTML, CSS, and JavaScript.
          </p>
          <ul style="opacity:0.85; margin-left:16px; font-size:13px;">
            <li>Draggable windows</li>
            <li>Taskbar with running apps</li>
            <li>Notes, fake Files, and a toy Terminal</li>
          </ul>
        `;
      } else if (appType === "files") {
        container.innerHTML = `
          <p style="margin-bottom:6px; opacity:0.8;">Files (fake in-memory view)</p>
          <ul class="file-list">
            <li><span>notes.txt</span><span>2 KB</span></li>
            <li><span>project.js</span><span>4 KB</span></li>
            <li><span>readme.md</span><span>1 KB</span></li>
          </ul>
        `;
      } else if (appType === "terminal") {
        container.innerHTML = `
          <div class="terminal" id="term">
            <div>web-desktop$ <input class="terminal-input" autofocus /></div>
          </div>
        `;
        setupTerminal(container.querySelector(".terminal"));
      }
    }

    function setupTerminal(terminalEl) {
      const input = terminalEl.querySelector(".terminal-input");

      function print(line = "") {
        const div = document.createElement("div");
        div.textContent = line;
        terminalEl.insertBefore(div, terminalEl.lastElementChild);
        terminalEl.scrollTop = terminalEl.scrollHeight;
      }

      function handleCommand(cmd) {
        const trimmed = cmd.trim();
        if (!trimmed) return;

        if (trimmed === "help") {
          print("Commands: help, echo <text>, clear, about");
        } else if (trimmed.startsWith("echo ")) {
          print(trimmed.slice(5));
        } else if (trimmed === "clear") {
          const children = Array.from(terminalEl.children);
          children.slice(0, -1).forEach(c => c.remove());
        } else if (trimmed === "about") {
          print("This is a toy terminal inside a JS web desktop.");
        } else {
          print(`Unknown command: ${trimmed}`);
        }
      }

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const cmd = input.value;
          const line = document.createElement("div");
          line.textContent = `web-desktop$ ${cmd}`;
          terminalEl.insertBefore(line, terminalEl.lastElementChild);
          handleCommand(cmd);
          input.value = "";
          terminalEl.scrollTop = terminalEl.scrollHeight;
        }
      });

      terminalEl.addEventListener("click", () => input.focus());
    }

    function focusWindow(win) {
      zIndexCounter++;
      win.style.zIndex = zIndexCounter;
      document.querySelectorAll(".task-button").forEach(btn => btn.classList.remove("active"));
      const id = win.dataset.id;
      const meta = windows.get(id);
      if (meta) meta.taskBtn.classList.add("active");
    }

    function setupWindowButtons(win) {
      const id = win.dataset.id;
      const meta = windows.get(id);

      const btnClose = win.querySelector(".win-close");
      const btnMin = win.querySelector(".win-min");
      const btnMax = win.querySelector(".win-max");

      btnClose.addEventListener("click", () => {
        win.remove();
        if (meta) meta.taskBtn.remove();
        windows.delete(id);
      });

      btnMin.addEventListener("click", () => {
        win.style.display = "none";
        if (meta) meta.taskBtn.classList.remove("active");
      });

      let maximized = false;
      let prevRect = null;

      btnMax.addEventListener("click", () => {
        if (!maximized) {
          prevRect = {
            left: win.style.left,
            top: win.style.top,
            width: win.style.width,
            height: win.style.height
          };
          win.style.left = "8px";
          win.style.top = "8px";
          win.style.width = "calc(100% - 16px)";
          win.style.height = "calc(100% - 56px)";
          maximized = true;
        } else {
          if (prevRect) {
            win.style.left = prevRect.left;
            win.style.top = prevRect.top;
            win.style.width = prevRect.width || "420px";
            win.style.height = prevRect.height || "auto";
          }
          maximized = false;
        }
      });

      win.addEventListener("mousedown", () => focusWindow(win));
    }

    function makeDraggable(win) {
      const header = win.querySelector(".window-header");
      let offsetX = 0;
      let offsetY = 0;
      let dragging = false;

      header.addEventListener("mousedown", (e) => {
        dragging = true;
        const rect = win.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        focusWindow(win);
      });

      document.addEventListener("mousemove", (e) => {
        if (!dragging) return;
        win.style.left = e.clientX - offsetX + "px";
        win.style.top = e.clientY - offsetY + "px";
      });

      document.addEventListener("mouseup", () => {
        dragging = false;
      });
    }

    document.querySelectorAll(".icon").forEach(icon => {
      icon.addEventListener("dblclick", () => {
        const app = icon.dataset.app;
        const title = app.charAt(0).toUpperCase() + app.slice(1);
        createWindow(title, app);
      });
    });

    document.getElementById("start").addEventListener("click", () => {
      createWindow("About", "about");
    });
  </script>
</body>
</html>

