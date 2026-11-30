import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

const rootDir = process.cwd();
const previewDir = path.join(rootDir, 'preview');
const cleanMode = process.argv.includes('--clean');

function resolveCodeBinary() {
  if (process.env.VSCODE_BIN && fs.existsSync(process.env.VSCODE_BIN)) {
    return process.env.VSCODE_BIN;
  }

  const whichCmd = process.platform === 'win32' ? 'where' : 'which';
  const found = spawnSync(whichCmd, ['code'], { encoding: 'utf8' });
  if (found.status === 0 && found.stdout.trim()) {
    return found.stdout.trim().split(/\r?\n/)[0];
  }

  const candidates = [
    '/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code',
    '/Applications/Visual Studio Code - Insiders.app/Contents/Resources/app/bin/code',
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

const codeBin = resolveCodeBinary();
if (!codeBin) {
  console.error('[启动失败] 未找到 VS Code 命令行程序 `code`。');
  console.error('请在 VS Code 中按 Cmd+Shift+P 运行 "Shell Command: Install \'code\' command in PATH"，或设置环境变量 VSCODE_BIN。');
  process.exit(1);
}

const args = [
  '--new-window',
  `--extensionDevelopmentPath=${rootDir}`,
  previewDir,
];

if (cleanMode) {
  args.unshift('--disable-extensions');
}

console.log(
  `[预览启动] 正在以非调试稳定模式打开预览窗口${cleanMode ? '（已禁用其他第三方扩展）' : ''}...`
);

const child = spawn(codeBin, args, {
  detached: true,
  stdio: 'ignore',
});

child.on('error', (error) => {
  console.error(`[启动失败] ${error.message}`);
  process.exit(1);
});

child.unref();
console.log('[提示] 预览窗口已独立启动，不会因调试会话断开而关闭；修改配色 JSON 保存后仍会实时生效。');
