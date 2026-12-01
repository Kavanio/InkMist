<div align="center">

# InkMist Theme

**English** | [简体中文](README.zh-CN.md)

> **Ink (Hand-drawn Line Art) × Mist (Soft Eye-Care Dark)** — A cozy JetBrains-inspired VS Code / Cursor theme pack combining eye-friendly pastel syntax, hand-drawn sketch file icons, and 6-level rainbow indent guides.

[![Latest Release](https://img.shields.io/github/v/release/Kavanio/InkMist?style=flat-square&color=6cb6ff)](https://github.com/Kavanio/InkMist/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-a5d678.svg?style=flat-square)](LICENSE)

</div>

![InkMist Overview](assets/preview-template.jpg)

## ✨ Highlights

- 🎨 **Two Eye-Care Dark Color Themes**: **InkMist Dark** (inspired by JetBrains New UI × One Dark) and **InkMist Darcula** (classic warm Darcula), tuned for Vue, React, TypeScript, Java, Python, CSS/SCSS, and Terminal.
- ✏️ **Original Hand-Drawn File Icons**: Built-in **InkMist Sketch** (soft pastel hand-drawn strokes) and **InkMist Sketch Mono** (pure monochrome line art adapting to dark & light themes), covering 103 languages, configs, and semantic folder corner badges.
- 🌈 **Deep Tree & Code Navigation**: Active-level explorer vertical indent highlight, sticky parent folder headers, 6-level rainbow bracket pair guides, and one-click built-in configuration commands.
- ⚡ **All-in-One Extension**: Color themes, file icon themes, and helper commands bundled in a single lightweight extension for VS Code and Cursor.

## 📸 Preview

### 1. Vue `<template>` & Hand-Drawn File Icons
- **Instant Tag Distinction**: Native HTML tags (`<section>`, `<header>`, `<button>`) appear in **coral**, Vue component tags (`<InkBadge>`, `<SketchCard>`, `<Transition>`) in **mint teal**, and directives (`v-model.trim`, `v-if`, `v-for`, `@click.stop.prevent`, `#header`) in **warm apricot / cyan**.
- **Hand-Drawn Explorer Icons**: Organic sketchy folder outlines with soft category tints and masked corner badges (`api`, `assets`, `components`, `router`, `store`, `views`, etc.).

![Vue Template and Hand-Drawn Icons](assets/preview-template.jpg)

### 2. TypeScript Types & JSDoc Comments
- `type`, `interface`, `defineProps`, `defineEmits`, and `defineModel` pair misty purple keywords with warm amber type identifiers, while JSDoc blocks glow in restful **sage green**.

![TypeScript Types and JSDoc](assets/preview-script-ts.jpg)

### 3. Reactive Logic, RegExp & Semantic Highlighting
- `ref`, `reactive`, and `computed` calls stand out in **sky blue**, object keys/properties in **coral**, strings & template literals in **matcha green**, and regex/operators in **clear cyan**.

![Script Logic Highlighting](assets/preview-script-logic.jpg)

### 4. 6-Level Rainbow Guides & SCSS Styling
- Deeply nested brackets render **6-level rainbow vertical guides** with active-scope emphasis, alongside crisp SCSS `$variables`, `@mixin`, `v-bind()`, and inline color swatches.

![Rainbow Guides and SCSS](assets/preview-scss.jpg)

## 🎨 Included Color Themes

| Theme Name | Inspiration | Palette Summary |
| --- | --- | --- |
| **InkMist Dark** | JetBrains Islands × One Dark | Deep slate frame `#22252d` + soft dark editor `#292d36`, mint-teal Vue tags, coral properties & HTML tags, warm orange directives, matcha strings, misty purple keywords, sky-blue functions |
| **InkMist Darcula** | Classic IntelliJ Darcula | Warm gray editor `#2b2b2b` + panels `#3c3f41`, classic orange keywords, golden functions, steel-blue numbers, purple fields |

## ✏️ Included File Icon Themes

| Icon Theme Name | Style | Best For |
| --- | --- | --- |
| **InkMist Sketch** | Hand-drawn ink lines + soft pastel accents | Pairing with InkMist dark themes for quick file & folder scanning |
| **InkMist Sketch Mono** | Pure monochrome hand-drawn line art (auto dark/light) | Minimalist uniform ink aesthetic on both dark and light UIs |

### Activate File Icons
1. Press `Cmd + Shift + P` (`Ctrl + Shift + P` on Windows/Linux) and run **Preferences: File Icon Theme**.
2. Select **InkMist Sketch** or **InkMist Sketch Mono**.
3. To customize colors or mappings, edit [build-icons.mjs](scripts/build-icons.mjs) and run `pnpm run build:icons`.

## 📦 Installation

### Option 1: Download VSIX from GitHub Releases (Recommended)
1. Go to the [**GitHub Releases**](https://github.com/Kavanio/InkMist/releases) page (or click **Releases** on the right/sidebar of this repository) and download the latest `inkmist-theme-*.vsix` asset.
2. In VS Code / Cursor, open the **Extensions** view, click `...` in the top-right corner -> **Install from VSIX...**, and select the downloaded `.vsix` file.

### Option 2: Build VSIX Locally
```bash
pnpm run package
```
Then install the generated `inkmist-theme-0.1.0.vsix` via **Install from VSIX...**.

## 🌈 Enable Rainbow Brackets & Tree Guides

### Method 1: Manual Setup in `settings.json` (Essential 5 Lines)
Press `Cmd + Shift + P` (`Ctrl + Shift + P` on Windows/Linux), open **Preferences: Open User Settings (JSON)**, and add these 5 lines to enable 6-level rainbow brackets and vertical guides:

```json
{
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": true,
  "editor.guides.bracketPairsHorizontal": false,
  "editor.guides.highlightActiveBracketPair": true,
  "editor.guides.indentation": false
}
```

> Optional Explorer tree layout settings (recommended for deep folder structures):
> ```json
> {
>   "workbench.tree.indent": 14,
>   "workbench.tree.renderIndentGuides": "always",
>   "workbench.tree.enableStickyScroll": true,
>   "explorer.compactFolders": false
> }
> ```

### Method 2: One-Click Built-In Command
Press `Cmd + Shift + P` (`Ctrl + Shift + P` on Windows/Linux) and run **InkMist: 一键应用文件树与彩虹引导配置**, then pick:
- **Native Optimization (Zero Extra Extensions)**: Writes all 9 recommended settings above automatically.
- **Full Rainbow Explorer Guides**: Also merges 6-level rainbow Explorer vertical guide CSS and rounded selection rows into `custom-ui-style.stylesheet` (requires **Custom UI Style** `subframe7536.custom-ui-style`). Run **InkMist: 恢复默认文件树与样式配置** anytime to revert.

## 🛠️ Local Development & Preview

```bash
# Open a stable standalone preview window
pnpm run preview

# Clean mode (disable other third-party extensions)
pnpm run preview:clean

# Symlink into ~/.vscode/extensions for daily live editing
pnpm run link:local

# Validate all themes, icons, and extension entry point
pnpm run validate
```

For palette customization and publishing details, see [docs/CUSTOMIZE.md](docs/CUSTOMIZE.md).

## 📄 License

Licensed under the [MIT License](LICENSE).
