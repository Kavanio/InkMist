# 自定义调色与发布指南（小白手册）

这份手册帮助你快速微调 **JetMist New Dark** 和 **JetMist Darcula**，并改成你自己的名字开源发布。

---

## 1. 两套 JetBrains 风格色板速查表

在对应主题 JSON 里按十六进制色值查找替换，即可成片调整风格：

| 用途 | JetMist New Dark | JetMist Darcula |
| --- | --- | --- |
| 外壳（侧边栏 / 标题栏 / 状态栏） | `#22252d` | `#3c3f41` |
| 主编辑区背景 | `#292d36` | `#2b2b2b` |
| 激活标签页 | `#1e2027` | `#4e5254` |
| 当前行高亮 | `#313643` | `#323232` |
| 代码选中区 | `#3b4f73` | `#214283` |
| 内联提示气泡（Inlay Hint） | `#393e4a` | - |
| 主文字 | `#dce3f0` | `#a9b7c6` |
| 普通注释 | `#788296` | `#808080` |
| 关键字 / 布尔值（`const` / `true`） | `#d48cff` | `#cc7832` |
| 函数 / 方法名（`ref` / `onMounted`） | `#6cb6ff` | `#ffc66d` |
| 字符串 | `#a5d678` | `#6a8759` |
| 数字 / HTML 与 Vue 属性指令 | `#f0ab67` | `#6897bb` |
| 对象键名 / 属性 / 原生 HTML 标签 | `#f07178` | `#9876aa` |
| Vue 组件标签 / `<template>` / `<script>`（含尖括号） | `#27bda4` | `#ffc66d` |
| `const` 变量 / 类型 / 装饰器 | `#f2cd7e` | `#bbb529` |
| 错误提示 | `#f07178` | `#bc3f3c` |

---

## 2. 如何实时预览与精准调色？

1. 在原窗口启动预览：
   - **macOS**：按 **`Fn + F5`**，或点左侧「运行和调试」图标 -> 点击左上角绿色播放按钮 **`预览主题 (Launch Theme)`**。
   - **Windows / Linux**：按 **`F5`**。
2. 在新窗口中按 `Cmd + K` 再按 `Cmd + T`，切换 **JetMist New Dark** 或 **JetMist Darcula** 查看 `preview/` 里的代码效果。
3. 想查某个词对应哪个颜色字段：把光标放到该词上，按 `Cmd + Shift + P` 运行 **`Developer: Inspect Editor Tokens and Scopes`**。
   - 看到 **`semantic token type`** 时，优先在 `semanticTokenColors` 里修改。
   - 看到 **`textmate scopes`** 时，在 `tokenColors` 里找对应 `scope` 修改。

---

## 3. 改成你自己的主题名称

1. `package.json`：
   - `name`：全小写+连字符（插件唯一 ID，避免使用官方受保护商标，例如 `kavan-jet-dark`）
   - `displayName`：插件市场展示名
   - `publisher`：你在插件市场注册的发布者 ID
   - `repository` / `bugs` / `homepage`：改成你的 GitHub 仓库地址
   - `contributes.themes[*].label`：在 VS Code 主题切换列表里显示的名字
2. 同步修改对应主题 JSON 文件里的 `"name"` 字段（与 `label` 保持一致）。
3. （可选）添加插件图标：放一张 `128x128` 或 `256x256` PNG 到 `assets/icon.png`，并在 `package.json` 顶层加上 `"icon": "assets/icon.png"`。

---

## 4. 打包自用与开源发布清单

### A. 自己本地安装使用
```bash
pnpm run package
```
会在当前目录生成 `*.vsix` 文件，在 VS Code / Cursor 扩展面板右上角点击 `...` -> **从 VSIX 安装** 即可长期使用。

### B. 开源到 GitHub
```bash
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git push -u origin main
```

### C. 发布到 VS Code 官方插件市场（Visual Studio Marketplace）
1. 登录 [Visual Studio Marketplace 管理后台](https://marketplace.visualstudio.com/manage) 创建 `Publisher`。
2. 在 Azure DevOps 生成 Personal Access Token（权限选 `Marketplace -> Manage`）。
3. 执行登录与发布：
   ```bash
   pnpm dlx @vscode/vsce login <你的publisher>
   pnpm run publish:vscode
   ```

### D. 发布到 Open VSX（Cursor / Windsurf / VSCodium 通用）
1. 用 GitHub 账号登录 [Open VSX Registry](https://open-vsx.org/)，创建与 `publisher` 同名的 Namespace 并生成 Token。
2. 执行发布：
   ```bash
   pnpm dlx ovsx publish -p <你的OpenVSXToken>
   ```
