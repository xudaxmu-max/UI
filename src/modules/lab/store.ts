import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type Language = 'html' | 'css' | 'javascript'

export const useLabStore = defineStore('lab', () => {
  const html = ref(`
<div class="container">
  <h1>你好，奶龙！</h1>
  <p>点击运行查看效果 (中文测试)</p>
  <button id="btn">点击我测试 JS</button>
</div>
`)

  const css = ref(`
body {
  font-family: 'Segoe UI', 'Microsoft YaHei', sans-serif;
  background: #f0f2f5;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}
.container {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  text-align: center;
}
h1 { color: #2563eb; }
button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  margin-top: 1rem;
}
button:hover { background: #1d4ed8; }
`)

  const js = ref(`
console.log("🚀 系统启动...");
const btn = document.getElementById('btn');
btn.addEventListener('click', () => {
  console.log("✅ 按钮被点击了！");
  alert("中文弹窗测试成功！");
  btn.innerText = "已点击 ✨";
});
`)

  const activeTab = ref<Language>('html')

  const currentCode = computed({
    get: () => {
      if (activeTab.value === 'html') return html.value
      if (activeTab.value === 'css') return css.value
      return js.value
    },
    set: (val) => {
      if (activeTab.value === 'html') html.value = val
      else if (activeTab.value === 'css') css.value = val
      else js.value = val
    }
  })

  const generateFullCode = () => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          
          <style>
            ${css.value}
            
            #virtual-console {
              position: fixed; bottom: 0; left: 0; width: 100%; height: 150px;
              background: #1e1e1e; color: #00ff00; font-family: monospace; font-size: 12px;
              padding: 10px; box-sizing: border-box; overflow-y: auto;
              border-top: 2px solid #333; z-index: 9999;
            }
            #virtual-console .log-line { border-bottom: 1px solid #333; padding: 2px 0; }
            #virtual-console .log-error { color: #ff4444; }
          </style>
        </head>
        <body>
          ${html.value}

          <div id="virtual-console">
            <div style="color: #888; margin-bottom: 5px;">// 控制台准备就绪...</div>
          </div>

          <script>
            (function() {
              const consoleDiv = document.getElementById('virtual-console');
              const originalLog = console.log;
              const originalError = console.error;

              function appendToScreen(args, type) {
                const line = document.createElement('div');
                line.className = type === 'error' ? 'log-line log-error' : 'log-line';
                const text = args.map(arg => 
                  typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                ).join(' ');
                line.textContent = '> ' + text;
                consoleDiv.appendChild(line);
                consoleDiv.scrollTop = consoleDiv.scrollHeight;
              }

              console.log = function(...args) {
                originalLog.apply(console, args);
                appendToScreen(args, 'log');
              };

              console.error = function(...args) {
                originalError.apply(console, args);
                appendToScreen(args, 'error');
              };
              
              window.onerror = function(msg, url, line) {
                console.error(msg + ' (Line ' + line + ')');
              };
            })();

            try {
              ${js.value}
            } catch (err) {
              console.error(err);
            }
          <\/script>
        </body>
      </html>
    `
  }

  const reset = () => {
    html.value = ''
    css.value = ''
    js.value = ''
  }

  return { html, css, js, activeTab, currentCode, generateFullCode, reset }
})