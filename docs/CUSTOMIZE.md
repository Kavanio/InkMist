# 自定义调色与发布指南（小白手册）

这份手册帮助你快速把 **Mist Dark** 改成完全属于你自己的主题，并顺利发布给别人使用。

---

## 1. 色板速查表

当前主题的核心颜色如下，想整体换风格时，在 `themes/mist-dark-color-theme.json` 里按十六进制色值全局查找替换最快：

| 用途 | 当前色值 | 视觉印象 |
| --- | --- | --- |
| 标题栏 / 状态栏背景 | `#151820` | 最深冷灰蓝 |
| 侧边栏 / 活动栏 / 终端背景 | `#181b22` | 深冷灰蓝 |
| 主编辑区背景 | `#1e222b` | 柔和深灰蓝 |
| 浮层 / 当前行 / 悬停背景 | `#242936` | 浅一层灰蓝 |
| 边框 / 分隔线 | `#2d3343` | 柔和边界 |
| 主文字 | `#d8dee9` | 柔和雾白 |
| 次要文字 | `#9aa5b8` | 浅灰蓝 |
| 注释 / 行号 | `#677287` | 低调灰蓝 |
| 主强调色（光标 / 链接 / 激活线） | `#7aa2f7` | 雾蓝 |
| 关键字（`const` / `return` / `if`） | `#b497e7` | 雾紫 |
| 函数与方法 | `#7dc4e4` | 柔青蓝 |
| 字符串 | `#98c9a3` | 鼠尾草绿 |
| 数字与常量 | `#e5b586` | 暖杏橙 |
| 类型 / 类 / 接口 | `#e0c98d` | 柔鹅黄 |
| 标签 / `this` / 特殊标识 | `#e28f98` | 柔珊瑚粉 |
| 错误提示 | `#e07a85` | 柔红 |

---

## 2. 想精准修改某个代码词的颜色怎么做？

1. 在原窗口按 `F5` 打开预览窗口，打开 `preview/sample.ts` 或你自己的代码文件。
2. 把光标停在你想改色的那个词上。
3. 按 `Cmd + Shift + P`（Windows 为 `Ctrl + Shift + P`），输入并执行：
   **`Developer: Inspect Editor Tokens and Scopes`**。
4. 弹窗里会看到：
   - **`semantic token type`**：如果有这一项，优先在 `semanticTokenColors` 里改对应键名。
   - **`textmate scopes`**：在 `tokenColors` 里找对应的 `scope` 修改 `foreground` 即可。

---

## 3. 改成你自己的主题名称

发布前，把以下几处改成你自己的名字和仓库地址即可：

1. `package.json`：
   - `name`：全小写+连字符（插件唯一 ID，例如 `kavan-mist-theme`）
   - `displayName`：商店展示名（例如 `Kavan Mist Theme`）
   - `publisher`：你在插件市场注册的发布者 ID
   - `repository` / `bugs` / `homepage`：改成你的 GitHub 仓库地址
   - `contributes.themes[0].label`：在 VS Code 主题切换列表里显示的名字
2. `themes/mist-dark-color-theme.json`：
   - `name`：与上面的 `label` 保持一致。
3. （可选）添加插件图标：
   - 准备一张 `128x128` 或 `256x256` 的 PNG 图片放到 `assets/icon.png`（不支持 SVG）。
   - 在 `package.json` 顶层加上 `"icon": "assets/icon.png"`。

---

## 4. 打包自用与开源发布清单

### A. 自己本地安装使用
```bash
pnpm run package
```
会在当前目录生成 `*.vsix` 文件，在 VS Code / Cursor 扩展面板点击右上角 `...` -> **从 VSIX 安装** 即可长期使用。

### B. 开源到 GitHub
1. 在 GitHub 新建一个公开仓库（如 `mist-dark-theme`）。
2. 关联远程仓库并推送代码：
   ```bash
   git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
   git push -u origin main
   ```
3. 可以在 GitHub Releases 里顺手上传打包好的 `.vsix`，方便不想通过商店安装的用户直接下载。

### C. 发布到 VS Code 官方插件市场（Visual Studio Marketplace）
1. 登录 [Visual Studio Marketplace 管理后台](https://marketplace.visualstudio.com/manage) 创建一个 `Publisher`（其 ID 填入 `package.json` 的 `publisher`）。
2. 在 Azure DevOps 中生成一个 Personal Access Token（Scope 选择 `Marketplace -> Manage`）。
3. 在终端执行登录与发布：
   ```bash
   pnpm dlx @vscode/vsce login <你的publisher>
   pnpm run publish:vscode
   ```

### D. 发布到 Open VSX（让 Cursor / Windsurf / VSCodium 等也能搜到）
1. 用 GitHub 账号登录 [Open VSX Registry](https://open-vsx.org/)，创建与 `publisher` 同名的 Namespace，并生成 Access Token。
2. 在终端执行：
   ```bash
   pnpm dlx ovsx publish -p <你的OpenVSXToken>
   ```
