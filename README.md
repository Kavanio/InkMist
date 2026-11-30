# Mist Dark Theme

一款柔和、低饱和、长时间编码也不刺眼的深色 VS Code 主题，同时支持 **VS Code**、**Cursor** 等兼容编辑器。

> 💡 提示：发布到插件市场前，建议将预览截图保存到 `assets/preview.png` 并在此处插入 `![Mist Dark Preview](assets/preview.png)`。

## 配色特点

- **柔和冷灰蓝基底**：主编辑区 `#1e222b`，侧边栏 `#181b22`，层次分明且避免纯黑高反差带来的视觉疲劳。
- **低饱和粉彩语法色**：关键字雾紫、函数柔蓝、字符串鼠尾草绿、数字暖杏橙，阅读代码时一眼区分结构。
- **完整生态覆盖**：支持语义高亮（`semanticHighlighting`）、彩虹括号、Git 变更标记与终端 ANSI 16 色。

## 安装方式

### 方式 1：插件市场安装（发布后可用）
1. 打开 VS Code / Cursor 左侧 **扩展（Extensions）** 面板。
2. 搜索 `Mist Dark Theme` 并点击 **安装**。
3. 按 `Cmd + K` 再按 `Cmd + T`（Windows/Linux 为 `Ctrl + K` `Ctrl + T`），选择 **Mist Dark**。

### 方式 2：使用 `.vsix` 安装包安装（本地自用 / GitHub Releases）
1. 在项目根目录执行打包命令生成 `.vsix` 文件：
   ```bash
   pnpm run package
   ```
2. 在 VS Code 扩展面板右上角点击 `...` -> **从 VSIX 安装...**，选中生成的 `mist-dark-theme-0.1.0.vsix`。

## 本地开发与实时预览

1. 用 VS Code 打开本项目文件夹。
2. 直接按 **`F5`**，会弹出一个「扩展开发宿主」新窗口并自动打开 `preview/` 预览目录。
3. 在原窗口修改 `themes/mist-dark-color-theme.json` 并保存，新窗口颜色会**实时更新**。
4. 修改完成后运行格式校验：
   ```bash
   pnpm run validate
   ```

更多自定义调色与改名说明，请查看 [自定义调色指南](docs/CUSTOMIZE.md)。

## 开源协议

基于 [MIT License](LICENSE) 开源，欢迎 Fork、二次修改或提交 PR。
