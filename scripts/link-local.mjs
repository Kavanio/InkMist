import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const rootDir = process.cwd();
const action = process.argv[2] || 'link';
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));

if (!pkg.publisher || !pkg.name) {
  console.error('[失败] package.json 缺少 publisher 或 name 字段。');
  process.exit(1);
}

const extensionsDir = path.join(os.homedir(), '.vscode', 'extensions');
const targetPath = path.join(extensionsDir, `${pkg.publisher}.${pkg.name}-dev`);

if (action === 'unlink') {
  if (!fs.existsSync(targetPath)) {
    console.log(`[提示] 未找到本地开发链接：${targetPath}`);
    process.exit(0);
  }
  const stat = fs.lstatSync(targetPath);
  if (!stat.isSymbolicLink()) {
    console.error(`[安全中止] ${targetPath} 不是软链接，为避免误删已中止操作，请手动确认。`);
    process.exit(1);
  }
  fs.unlinkSync(targetPath);
  console.log(`[已移除] 本地开发主题链接已删除：${targetPath}`);
  console.log('重启或重载 VS Code 窗口即可生效。');
  process.exit(0);
}

if (action === 'link') {
  fs.mkdirSync(extensionsDir, { recursive: true });
  if (fs.existsSync(targetPath)) {
    const stat = fs.lstatSync(targetPath);
    if (stat.isSymbolicLink()) {
      const currentTarget = fs.readlinkSync(targetPath);
      if (currentTarget === rootDir) {
        console.log(`[已就绪] 本地开发主题已链接：${targetPath} -> ${rootDir}`);
        process.exit(0);
      }
      fs.unlinkSync(targetPath);
    } else {
      console.error(`[安全中止] 目标路径已存在且不是软链接：${targetPath}`);
      process.exit(1);
    }
  }

  fs.symlinkSync(rootDir, targetPath, 'dir');
  console.log(`[链接成功] ${targetPath} -> ${rootDir}`);
  console.log('接下来在任意 VS Code 窗口按 Cmd+Shift+P 执行 "Developer: Reload Window"，再按 Cmd+K Cmd+T 选择 "JetMist New Dark" 即可日常自用与实时调色。');
  process.exit(0);
}

console.error(`[参数错误] 不支持的操作 "${action}"，请使用 link 或 unlink。`);
process.exit(1);
