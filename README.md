# InkMist Theme

> **Ink（手绘墨线）× Mist（柔雾护眼）** —— 一款兼具 JetBrains 经典结构感与手绘温度的 VS Code / Cursor 深色主题套装。

**InkMist** 将柔和低饱和的深灰蓝工作台、清透粉彩的语法高亮，以及一套原创**手绘极简线条文件图标**融为一体，在长时间编码中兼顾高辨识度与护眼舒适感。

> 💡 提示：发布到插件市场前，建议将预览截图保存到 `assets/preview.png` 并在此处插入 `![InkMist Preview](assets/preview.png)`。

## ✨ 核心亮点

- 🎨 **双套护眼深色主题**：提供源自 JetBrains New UI 的 **InkMist Dark** 与致敬经典的 **InkMist Darcula**，覆盖编辑器、语义高亮、Vue/React/TS/Java/CSS/SCSS 及终端配色。
- ✏️ **原创手绘风文件图标**：内置 **InkMist Sketch**（柔和淡彩手绘）与 **InkMist Sketch Mono**（纯单色线稿，自适应明暗背景），覆盖 100+ 种语言、配置文件与语义化目录角标。
- 🌈 **深层目录与代码清晰引导**：内置 6 级彩虹括号与层级竖线配色、所在层高亮文件树竖线与父目录吸顶栏，并提供一键命令快速启用完整彩虹文件树引导。
- ⚡ **开箱即用**：同一扩展同时提供颜色主题与文件图标主题，支持 VS Code、Cursor 等兼容编辑器。

## 内置颜色主题变体

| 主题名 | 风格灵感 | 配色特点 |
| --- | --- | --- |
| **InkMist Dark** | JetBrains Islands × One Dark | 深炭外框 `#22252d` + 暗蓝灰编辑区 `#292d36`，青绿 Vue 组件标签、珊瑚红对象属性与 HTML 标签、暖橙指令属性、抹茶绿字符串、雾紫关键字、天蓝函数 |
| **InkMist Darcula** | 经典 IntelliJ Darcula | 暖深灰编辑区 `#2b2b2b` + 面板 `#3c3f41`，经典橙关键字、金黄函数、钢蓝数字、经典紫字段 |

## 内置手绘极简文件图标（File Icon Themes）

插件同时集成手绘极简线条风格的文件图标主题（覆盖 103 种常见文件、开发语言、配置文件与语义文件夹）：

| 图标主题名 | 风格特点 | 适用场景 |
| --- | --- | --- |
| **InkMist Sketch** | 手绘极简线条 + 柔和淡彩点缀 | 配合 InkMist 深色主题，兼顾手绘松弛感与文件类型一眼辨识 |
| **InkMist Sketch Mono** | 纯单色手绘极简线稿（自动适配深/浅背景） | 追求极简纯白/墨黑手绘线稿质感、统一视觉秩序 |

### 启用图标主题
1. 按 `Cmd + Shift + P`（Windows/Linux 为 `Ctrl + Shift + P`），输入并执行 **Preferences: File Icon Theme**。
2. 选择 **InkMist Sketch** 或 **InkMist Sketch Mono** 即可立即生效。
3. 如需二次微调图标颜色或补充文件映射，可编辑 [build-icons.mjs](scripts/build-icons.mjs) 后运行 `pnpm run build:icons`。

## 安装方式

### 方式 1：插件市场安装（发布后可用）
1. 打开 VS Code / Cursor 左侧 **扩展（Extensions）** 面板。
2. 搜索 `InkMist` 并点击 **安装**。
3. 按 `Cmd + K` 再按 `Cmd + T`（Windows/Linux 为 `Ctrl + K` `Ctrl + T`），选择 **InkMist Dark** 或 **InkMist Darcula**。

### 方式 2：使用 `.vsix` 安装包安装（本地自用 / GitHub Releases）
1. 在项目根目录执行打包命令生成 `.vsix` 文件：
   ```bash
   pnpm run package
   ```
2. 在 VS Code 扩展面板右上角点击 `...` -> **从 VSIX 安装...**，选中生成的 `inkmist-theme-0.1.0.vsix`。

## 推荐配合配置（一键应用文件树与 6 级彩虹竖线）

本插件已内置 **文件树所在层级竖线高亮 + 父目录吸顶条配色 + 代码区 6 级彩虹括号竖线**，并提供一键配置命令：

1. 按 `Cmd + Shift + P`（Windows/Linux 为 `Ctrl + Shift + P`）执行 **InkMist: 一键应用文件树与彩虹引导配置**。
2. 在弹窗中选择其一：
   - **原生优化（零额外扩展）**：自动配置 `workbench.tree.indent: 14`、常驻竖线、开启父目录吸顶（`workbench.tree.enableStickyScroll`）、禁用单目录折叠（`explorer.compactFolders: false`）以及 6 级彩虹括号竖线。
   - **完整增强（左侧文件树 6 级彩虹竖线 + 微圆角行高亮）**：除原生配置外，同步写入 `custom-ui-style.stylesheet`，搭配轻量扩展 **Custom UI Style**（`subframe7536.custom-ui-style`）即可让左侧资源管理器每一层竖线呈现 6 色循环彩虹引导线（可随时运行 **InkMist: 恢复默认文件树与样式配置** 一键还原）。

如需手动写入原生配置，也可复制以下片段到 `settings.json`：

```json
{
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": true,
  "editor.guides.bracketPairsHorizontal": false,
  "editor.guides.highlightActiveBracketPair": true,
  "editor.guides.indentation": false,
  "workbench.tree.indent": 14,
  "workbench.tree.renderIndentGuides": "always",
  "workbench.tree.enableStickyScroll": true,
  "explorer.compactFolders": false
}
```

## 本地开发与实时预览

1. **推荐方式（最稳、不会闪退）**：在终端执行非调试预览命令，会自动弹出独立预览窗口并加载当前主题：
   ```bash
   pnpm run preview
   ```
   > 如本机第三方扩展冲突，可改用纯净模式 `pnpm run preview:clean`。
2. **长期自用 + 真实项目预览（一次链接，永久生效）**：
   ```bash
   pnpm run link:local
   ```
   执行后在任意 VS Code 窗口按 `Cmd + Shift + P` 运行 `Developer: Reload Window`，即可在你的真实项目里直接选用 **InkMist Dark**（随时可用 `pnpm run unlink:local` 取消链接）。
3. **如通过 VS Code 菜单预览**：请优先点击顶部菜单 **运行 (Run) -> 以非调试模式运行 (Start Without Debugging)**，避免调试器挂接扩展宿主进程时触发意外断连关窗。
4. 在预览窗口里按 `Cmd + K` 再按 `Cmd + T`，可在 **InkMist Dark** 与 **InkMist Darcula** 之间实时切换对比；修改 `themes/` 下的 JSON 并保存，颜色会**实时更新**。
5. 修改完成后运行格式校验：
   ```bash
   pnpm run validate
   ```

更多自定义调色、改名与开源发布步骤，请查看 [自定义调色指南](docs/CUSTOMIZE.md)。

## 开源协议

基于 [MIT License](LICENSE) 开源，欢迎 Fork、二次修改或提交 PR。
