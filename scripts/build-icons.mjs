import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const iconsDir = path.join(rootDir, 'icons');

/**
 * 主题调色板：
 * - color: 微彩手绘风（主线采用手绘柔白/主题低饱和亮色，兼顾手绘质感与类型辨识度）
 * - monoDark: 纯单色手绘风（适配深色背景的温润手绘线稿）
 * - monoLight: 纯单色手绘风（适配浅色背景的墨黑手绘线稿，还原参考图质感）
 */
const PALETTES = {
  color: {
    ink: '#dce3f0',
    muted: '#99a4ba',
    folder: '#94a8cc',
    folderFill: '#94a8cc16',
    accentBlue: '#6cb6ff',
    accentGreen: '#a5d678',
    accentTeal: '#5fd4b3',
    accentOrange: '#f0ab67',
    accentYellow: '#f2cd7e',
    accentCoral: '#f07178',
    accentPink: '#f08da8',
    accentPurple: '#d48cff',
    accentCyan: '#73d6e6',
    shadow: '#dce3f026',
  },
  monoDark: {
    ink: '#dbe2ee',
    muted: '#98a3b8',
    folder: '#b7c2d6',
    folderFill: '#dbe2ee12',
    accentBlue: '#dbe2ee',
    accentGreen: '#dbe2ee',
    accentTeal: '#dbe2ee',
    accentOrange: '#dbe2ee',
    accentYellow: '#dbe2ee',
    accentCoral: '#dbe2ee',
    accentPink: '#dbe2ee',
    accentPurple: '#dbe2ee',
    accentCyan: '#dbe2ee',
    shadow: '#dbe2ee24',
  },
  monoLight: {
    ink: '#1d2026',
    muted: '#555d6e',
    folder: '#262a33',
    folderFill: '#1d202610',
    accentBlue: '#1d2026',
    accentGreen: '#1d2026',
    accentTeal: '#1d2026',
    accentOrange: '#1d2026',
    accentYellow: '#1d2026',
    accentCoral: '#1d2026',
    accentPink: '#1d2026',
    accentPurple: '#1d2026',
    accentCyan: '#1d2026',
    shadow: '#1d202626',
  },
};

function svgWrap(body) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke-linecap="round" stroke-linejoin="round">',
    body,
    '</svg>',
    '',
  ].join('\n');
}

/**
 * 基础手绘纸张轮廓（带微小手绘弧度、右上折角与断点细节）
 */
function sketchPageBase(p, color = p.ink, extra = '') {
  return `
  <path d="M6.2 3.6 Q10.2 3.3 13.7 3.7 L17.9 7.8 Q18.2 13.5 17.8 19.8 Q17.7 20.6 16.9 20.7 Q11.5 21 6.4 20.6 Q5.6 20.5 5.6 19.6 Q5.4 11.8 5.7 4.4 Q5.7 3.6 6.2 3.6 Z" stroke="${color}" stroke-width="1.65" fill="${p.folderFill}"/>
  <path d="M13.5 3.8 Q13.4 6.2 13.7 7.7 Q15.3 8 17.8 7.9" stroke="${color}" stroke-width="1.5"/>
  ${extra}`;
}

/**
 * 参考图左上角同款手绘文件夹轮廓（圆润有机曲线 + 顶部横折线）
 */
function sketchFolderBase(p, { open = false, badge = '', stroke = p.folder } = {}) {
  if (!open) {
    return `
    <path d="M3.4 7.4 Q3.4 5.3 5.5 5.3 L8.7 5.3 Q9.9 5.3 10.6 6.4 L11.1 7.1 Q11.5 7.6 12.4 7.6 L18.4 7.5 Q20.5 7.5 20.6 9.8 Q20.8 13.8 20.4 17.3 Q20.2 19.2 18.1 19.3 Q11.8 19.6 5.6 19.3 Q3.5 19.2 3.4 17.1 Q3.2 12.2 3.4 7.4 Z" stroke="${stroke}" stroke-width="1.65" fill="${p.folderFill}"/>
    <path d="M3.6 10.2 Q11.8 9.9 20.4 10.1" stroke="${stroke}" stroke-width="1.45"/>
    ${badge}`;
  }
  return `
  <path d="M3.4 7.4 Q3.4 5.4 5.4 5.4 L8.6 5.4 Q9.8 5.4 10.5 6.4 L11.1 7.2 L17.9 7.2 Q19.7 7.2 19.8 9.1 L19.8 10.5" stroke="${stroke}" stroke-width="1.6"/>
  <path d="M3.5 17.5 Q3.3 12.8 3.4 7.5" stroke="${stroke}" stroke-width="1.6"/>
  <path d="M4.6 11.4 Q12.8 11 21.1 11.3 Q21.5 11.4 21.3 12.3 L19.9 18.1 Q19.5 19.3 18 19.3 Q11.4 19.6 5.2 19.3 Q3.8 19.2 3.7 17.8 L4.1 12.5" stroke="${stroke}" stroke-width="1.65" fill="${p.folderFill}"/>
  ${badge}`;
}

/**
 * 手绘徽标圆点 / 小标签辅助
 */
function folderBadgeIcon(type, p) {
  switch (type) {
    case 'src':
      return `<path d="M10.4 13.5 L8.6 15.1 L10.4 16.7 M14.2 13.5 L16 15.1 L14.2 16.7" stroke="${p.accentBlue}" stroke-width="1.55"/>`;
    case 'components':
      return `<path d="M10 13.2 Q11.4 12.9 12.3 13.4 Q12.5 14.5 12.2 15.5 Q10.9 15.7 10 15.4 Q9.8 14.2 10 13.2 Z M13.7 14.5 Q15 14.3 15.9 14.6 Q16.1 15.8 15.8 16.8 Q14.6 17 13.7 16.7 Z" stroke="${p.accentTeal}" stroke-width="1.4"/>`;
    case 'views':
      return `<path d="M8.9 13.3 Q12.4 13 15.8 13.3 Q16.1 15.1 15.8 16.9 Q12.3 17.2 8.9 16.9 Q8.6 15.1 8.9 13.3 Z M9.1 14.5 L15.6 14.5" stroke="${p.accentPurple}" stroke-width="1.4"/>`;
    case 'api':
      return `<path d="M8.8 15.4 L16 12.9 L13.4 17.2 L12.3 15.3 Z" stroke="${p.accentGreen}" stroke-width="1.45"/>`;
    case 'utils':
      return `<path d="M9.4 16.8 L14.5 12.9 M13.8 12.6 Q15.3 12.3 15.7 13.4 Q15.1 14.4 13.9 13.8" stroke="${p.accentOrange}" stroke-width="1.5"/>`;
    case 'assets':
      return `<path d="M9.1 16.7 L11.4 14.2 L13.1 15.7 L14.5 14.4 L15.8 16.7 Z" stroke="${p.accentPink}" stroke-width="1.45"/><circle cx="14.3" cy="13" r="0.8" fill="${p.accentYellow}"/>`;
    case 'styles':
      return `<path d="M9.3 15.5 Q10.8 12.7 12.5 15.2 Q14.1 17.3 15.6 14.2" stroke="${p.accentBlue}" stroke-width="1.55"/>`;
    case 'hooks':
      return `<path d="M13.6 12.7 Q14.5 15.8 12.2 16.9 Q9.9 17.3 9.7 15.2 Q9.8 14 11 13.9" stroke="${p.accentCyan}" stroke-width="1.5"/>`;
    case 'store':
      return `<ellipse cx="12.4" cy="13.5" rx="3" ry="1.1" stroke="${p.accentYellow}" stroke-width="1.4"/><path d="M9.4 13.7 L9.5 16.3 Q12.4 17.4 15.3 16.3 L15.4 13.7" stroke="${p.accentYellow}" stroke-width="1.4"/>`;
    case 'router':
      return `<path d="M9.2 16.4 L11.8 13.6 L15.5 13.6 M14 12.4 L15.6 13.6 L14 14.9" stroke="${p.accentTeal}" stroke-width="1.45"/>`;
    case 'test':
      return `<path d="M11.2 12.6 L13.8 12.6 M11.8 12.7 L10.2 16.6 Q12.5 17.2 14.8 16.6 L13.2 12.7" stroke="${p.accentGreen}" stroke-width="1.45"/>`;
    case 'docs':
      return `<path d="M9.5 13.4 Q11.5 13.1 12.4 13.7 Q13.5 13.1 15.4 13.4 L15.4 16.7 Q13.5 16.4 12.4 17 Q11.4 16.4 9.5 16.7 Z M12.4 13.8 L12.4 16.9" stroke="${p.accentBlue}" stroke-width="1.4"/>`;
    case 'scripts':
      return `<path d="M9.5 13.6 L11.5 15 L9.5 16.4 M12.4 16.5 L15.2 16.5" stroke="${p.accentOrange}" stroke-width="1.5"/>`;
    case 'config':
      return `<circle cx="12.4" cy="14.9" r="1.6" stroke="${p.muted}" stroke-width="1.45"/><path d="M12.4 12.5 L12.4 13.2 M12.4 16.6 L12.4 17.3 M10 14.9 L10.7 14.9 M14.1 14.9 L14.8 14.9" stroke="${p.muted}" stroke-width="1.4"/>`;
    case 'dist':
      return `<path d="M9.5 14 L12.4 12.7 L15.3 14 L15.3 16.4 L12.4 17.4 L9.5 16.4 Z M9.7 14.1 L12.4 15.2 L15.1 14.1 M12.4 15.2 L12.4 17.3" stroke="${p.muted}" stroke-width="1.35"/>`;
    case 'node':
      return `<path d="M12.4 12.5 L15.1 13.9 L15.1 16.3 L12.4 17.5 L9.7 16.3 L9.7 13.9 Z" stroke="${p.accentGreen}" stroke-width="1.45"/>`;
    case 'git':
      return `<circle cx="10.4" cy="13.5" r="0.9" stroke="${p.accentCoral}" stroke-width="1.4"/><circle cx="10.4" cy="16.6" r="0.9" stroke="${p.accentCoral}" stroke-width="1.4"/><circle cx="14.5" cy="15" r="0.9" stroke="${p.accentCoral}" stroke-width="1.4"/><path d="M10.4 14.4 L10.4 15.7 M11.2 13.9 Q13.1 14.1 13.7 14.8" stroke="${p.accentCoral}" stroke-width="1.35"/>`;
    default:
      return '';
  }
}

/**
 * 全部 SVG 图标构建表
 */
function buildIconSvgs(p) {
  const icons = {
    // 默认文件 & 文档
    file: sketchPageBase(
      p,
      p.ink,
      `<path d="M8.5 11.4 Q11.8 11.2 15.1 11.5 M8.5 14.3 Q11.2 14.2 13.8 14.3 M8.5 17.1 L11.8 17.1" stroke="${p.muted}" stroke-width="1.5"/>`
    ),
    text: sketchPageBase(
      p,
      p.ink,
      `<path d="M8.4 11.2 L15.2 11.2 M8.4 13.8 L15.2 13.8 M8.4 16.4 L13.4 16.4" stroke="${p.ink}" stroke-width="1.5"/>`
    ),
    log: sketchPageBase(
      p,
      p.muted,
      `<path d="M8.4 11.4 L10 11.4 M11.5 11.4 L15.2 11.4 M8.4 14.1 L10 14.1 M11.5 14.1 L14.6 14.1 M8.4 16.8 L10 16.8 M11.5 16.8 L15.1 16.8" stroke="${p.accentOrange}" stroke-width="1.45"/>`
    ),

    // 默认文件夹 & 根文件夹（参考图同款手绘房子）
    folder: sketchFolderBase(p, { open: false }),
    'folder-open': sketchFolderBase(p, { open: true }),
    'folder-root': `
      <path d="M5.4 10.8 L11.8 4.4 L18.5 10.6 L18.4 18.8 Q12 19.2 5.5 18.8 Z" stroke="${p.ink}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M5.5 10.7 L11.8 4.4 L15.2 7.8 L15.2 18.8 L18.4 18.8 L18.5 10.6 Z" fill="${p.shadow}"/>
      <path d="M11.8 4.4 L18.5 10.6 L15.2 10.7 Z" fill="${p.accentBlue}"/>
      <path d="M15.3 18.9 Q18.8 19.1 20.6 18.4" stroke="${p.ink}" stroke-width="1.5"/>`,
    'folder-root-open': `
      <path d="M5.4 10.8 L11.8 4.4 L18.5 10.6 L18.4 18.8 Q12 19.2 5.5 18.8 Z" stroke="${p.accentBlue}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M10.1 18.8 L10.1 14 Q11.8 13.6 13.5 14 L13.5 18.8" stroke="${p.accentBlue}" stroke-width="1.5"/>`,

    // 前端 & Web
    vue: `
      <path d="M3.4 5.5 Q6 5.3 8.1 5.6 L12 12.3 L15.8 5.6 Q18 5.3 20.6 5.5 Q16.6 13.1 12 20.3 Q7.4 13.1 3.4 5.5 Z" stroke="${p.accentTeal}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M7.6 5.8 L12 13.2 L16.4 5.8" stroke="${p.accentGreen}" stroke-width="1.6"/>`,
    react: `
      <circle cx="12" cy="12" r="1.55" fill="${p.accentCyan}"/>
      <ellipse cx="12" cy="12" rx="8.6" ry="3.3" stroke="${p.accentCyan}" stroke-width="1.55"/>
      <ellipse cx="12" cy="12" rx="8.6" ry="3.3" transform="rotate(60 12 12)" stroke="${p.accentCyan}" stroke-width="1.55"/>
      <ellipse cx="12" cy="12" rx="8.6" ry="3.3" transform="rotate(120 12 12)" stroke="${p.accentCyan}" stroke-width="1.55"/>`,
    js: `
      <path d="M4.6 4.7 Q12 4.3 19.4 4.7 Q19.7 12 19.4 19.3 Q12 19.7 4.6 19.3 Q4.3 12 4.6 4.7 Z" stroke="${p.accentYellow}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M10.8 10.6 L10.8 15.2 Q10.8 16.9 9 16.8 Q7.8 16.7 7.6 15.7" stroke="${p.accentYellow}" stroke-width="1.65"/>
      <path d="M16.7 11.4 Q15.4 10.4 14 11.1 Q13.1 11.8 14.3 12.8 L15.9 13.7 Q17.1 14.6 16.2 15.9 Q14.8 17 13.1 16" stroke="${p.accentYellow}" stroke-width="1.65"/>`,
    ts: `
      <path d="M4.6 4.7 Q12 4.3 19.4 4.7 Q19.7 12 19.4 19.3 Q12 19.7 4.6 19.3 Q4.3 12 4.6 4.7 Z" stroke="${p.accentBlue}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M7.3 10.8 L11.9 10.8 M9.6 10.9 L9.6 16.5" stroke="${p.accentBlue}" stroke-width="1.65"/>
      <path d="M16.9 11.5 Q15.6 10.5 14.2 11.2 Q13.3 11.9 14.5 12.8 L16.1 13.7 Q17.3 14.6 16.4 15.9 Q15 17 13.3 16" stroke="${p.accentBlue}" stroke-width="1.65"/>`,
    dts: `
      <path d="M4.6 4.7 Q12 4.3 19.4 4.7 Q19.7 12 19.4 19.3 Q12 19.7 4.6 19.3 Q4.3 12 4.6 4.7 Z" stroke="${p.accentBlue}" stroke-width="1.55" stroke-dasharray="14 2.5 18 2"/>
      <path d="M7.8 10.8 L11.8 10.8 M9.8 10.9 L9.8 16.3 M16.6 11.6 Q15.3 10.7 14.1 11.4 Q13.4 12.2 14.6 13 L15.9 13.8 Q16.9 14.7 16 15.9 Q14.7 16.7 13.3 15.9" stroke="${p.accentCyan}" stroke-width="1.55"/>`,
    html: `
      <path d="M4.7 4.4 Q12 4.1 19.3 4.4 L18 17.5 L12 19.9 L6 17.5 Z" stroke="${p.accentOrange}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M9.3 9.7 L7.1 12 L9.3 14.3 M14.7 9.7 L16.9 12 L14.7 14.3 M12.8 8.9 L11.1 15.1" stroke="${p.accentOrange}" stroke-width="1.55"/>`,
    css: `
      <path d="M4.7 4.4 Q12 4.1 19.3 4.4 L18 17.5 L12 19.9 L6 17.5 Z" stroke="${p.accentBlue}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M8.6 9.5 L15.4 9.5 L14.8 14.8 L12 15.9 L9.2 14.8 L9 13.2 M9 12 L15 12" stroke="${p.accentBlue}" stroke-width="1.55"/>`,
    scss: `
      <path d="M4.6 5.6 Q12 5.2 19.4 5.6 Q19.7 12 19.4 18.4 Q12 18.8 4.6 18.4 Q4.3 12 4.6 5.6 Z" stroke="${p.accentPink}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M14.8 9.2 Q12.8 7.8 10.5 8.8 Q8.7 9.7 9.9 11.4 Q11.4 12.5 13.8 13.2 Q15.4 13.9 14.1 15.5 Q12.2 16.8 9.2 15.4" stroke="${p.accentPink}" stroke-width="1.65"/>`,
    vite: `
      <path d="M4.2 5.4 Q12 7.2 19.8 5.4 L12.3 19.7 Z" stroke="${p.accentPurple}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M13.2 5.2 L10.2 10.4 L12.9 10.1 L11.3 14.6 L15.4 9.1 L12.7 9.4 Z" stroke="${p.accentYellow}" stroke-width="1.45"/>`,
    tailwind: `
      <path d="M4.3 10.6 Q6.4 6.6 10.1 8.4 Q12 9.4 13.2 10.8 Q15.3 12.7 17.8 11.2 Q18.8 10.5 19.5 9.2" stroke="${p.accentCyan}" stroke-width="1.7"/>
      <path d="M4.5 15.7 Q6.6 11.7 10.3 13.5 Q12.2 14.5 13.4 15.9 Q15.5 17.8 18 16.3 Q19 15.6 19.7 14.3" stroke="${p.accentCyan}" stroke-width="1.7"/>`,

    // 后端 & 编程语言
    java: `
      <path d="M6.8 11.2 Q11.6 10.8 16.2 11.2 L15.6 16.3 Q15.2 18.6 11.5 18.7 Q7.8 18.6 7.4 16.3 Z" stroke="${p.accentOrange}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M16.2 12 Q18.8 11.8 18.8 13.8 Q18.8 15.6 16 15.6" stroke="${p.accentOrange}" stroke-width="1.55"/>
      <path d="M5.6 20.4 Q11.6 20.9 17.5 20.4" stroke="${p.accentCoral}" stroke-width="1.55"/>
      <path d="M9.6 8.5 Q8.7 6.8 10.1 5.4 Q11 4.4 10.4 3.4 M13.2 8.4 Q12.4 6.8 13.7 5.5 Q14.5 4.5 13.9 3.6" stroke="${p.accentBlue}" stroke-width="1.45"/>`,
    kotlin: `
      <path d="M5 4.8 L18.8 4.8 L11.7 12 L18.9 19.2 L5 19.2 Q4.7 12 5 4.8 Z" stroke="${p.accentPurple}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M5.2 13.4 L13.4 5 M5.4 19 L11.8 12.1" stroke="${p.accentOrange}" stroke-width="1.5"/>`,
    python: `
      <path d="M11.9 4.2 Q15.6 4.2 15.6 7 L15.6 10.5 Q15.6 11.8 14.1 11.8 L9.6 11.8 Q7.8 11.8 7.8 13.5 L7.8 15.6 L5.6 15.6 Q4.2 15.6 4.2 12.1 Q4.2 8.4 6.8 8.4 L11.5 8.4 L11.5 7.4 L7.7 7.4 Q7.7 4.2 11.9 4.2 Z" stroke="${p.accentBlue}" stroke-width="1.55"/>
      <path d="M12.1 19.8 Q8.4 19.8 8.4 17 L8.4 13.5 Q8.4 12.2 9.9 12.2 L14.4 12.2 Q16.2 12.2 16.2 10.5 L16.2 8.4 L18.4 8.4 Q19.8 8.4 19.8 11.9 Q19.8 15.6 17.2 15.6 L12.5 15.6 L12.5 16.6 L16.3 16.6 Q16.3 19.8 12.1 19.8 Z" stroke="${p.accentYellow}" stroke-width="1.55"/>
      <circle cx="9.8" cy="6.1" r="0.8" fill="${p.accentBlue}"/>
      <circle cx="14.2" cy="17.9" r="0.8" fill="${p.accentYellow}"/>`,
    go: `
      <path d="M3.6 9.5 L6.7 9.5 M2.8 12.1 L5.9 12.1 M4.1 14.7 L6.5 14.7" stroke="${p.accentCyan}" stroke-width="1.5"/>
      <path d="M11.6 9.2 Q9.5 8.8 8.4 10.7 Q7.6 12.8 8.8 14.4 Q10.4 15.6 12 14.1 L12 12.3 L10.4 12.3" stroke="${p.accentCyan}" stroke-width="1.6"/>
      <ellipse cx="17.2" cy="12" rx="2.9" ry="2.8" stroke="${p.accentCyan}" stroke-width="1.6"/>`,
    rust: `
      <circle cx="12" cy="12" r="6.4" stroke="${p.accentOrange}" stroke-width="1.65" stroke-dasharray="3.2 2.1"/>
      <circle cx="12" cy="12" r="3.4" stroke="${p.ink}" stroke-width="1.5"/>
      <path d="M10.4 14.2 L10.4 9.7 L12.5 9.7 Q13.8 9.7 13.8 11 Q13.8 12.1 12.3 12.2 L10.6 12.2 M12.2 12.2 L13.9 14.2" stroke="${p.accentOrange}" stroke-width="1.4"/>`,
    c: `
      <path d="M12 4.2 L18.7 8 L18.7 16 L12 19.8 L5.3 16 L5.3 8 Z" stroke="${p.accentBlue}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M14.7 9.7 Q12.8 8.1 10.5 9.2 Q8.8 10.3 8.9 12.3 Q9.1 14.5 11.2 15.1 Q13.2 15.5 14.7 14.1" stroke="${p.accentBlue}" stroke-width="1.65"/>`,
    cpp: `
      <path d="M12 4.2 L18.7 8 L18.7 16 L12 19.8 L5.3 16 L5.3 8 Z" stroke="${p.accentBlue}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M12.3 9.7 Q10.6 8.3 8.9 9.5 Q7.6 10.8 7.9 12.7 Q8.4 14.7 10.4 14.9 Q11.6 14.9 12.4 14" stroke="${p.accentBlue}" stroke-width="1.55"/>
      <path d="M14.3 11 L14.3 13.2 M13.2 12.1 L15.4 12.1 M16.7 11 L16.7 13.2 M15.6 12.1 L17.8 12.1" stroke="${p.accentCyan}" stroke-width="1.35"/>`,
    php: `
      <ellipse cx="12" cy="12" rx="8.8" ry="5.6" stroke="${p.accentPurple}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M6.6 14.4 L7.2 10.1 L8.8 10.1 Q9.8 10.1 9.7 11.3 Q9.5 12.4 8.3 12.4 L7 12.4 M11.3 9.5 L10.7 14.3 M11.1 11.7 L12.9 11.7 L12.6 14.3 M14.8 14.4 L15.4 10.1 L17 10.1 Q18 10.1 17.9 11.3 Q17.7 12.4 16.5 12.4 L15.2 12.4" stroke="${p.accentPurple}" stroke-width="1.35"/>`,
    ruby: `
      <path d="M7.2 5.4 L16.8 5.4 L20.1 9.7 L12 19.3 L3.9 9.7 Z" stroke="${p.accentCoral}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M4.2 9.7 L19.8 9.7 M8.5 5.6 L12 9.7 L15.5 5.6 M12 9.7 L12 19" stroke="${p.accentCoral}" stroke-width="1.35"/>`,
    // 参考图第2行最右边的双层服务器/数据库条
    database: `
      <path d="M4.2 6.8 Q4.2 5.1 6 5.1 L18 5.1 Q19.8 5.1 19.8 6.8 L19.8 8.8 Q19.8 10.4 18 10.4 L6 10.4 Q4.2 10.4 4.2 8.8 Z" stroke="${p.accentYellow}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M4.2 14.8 Q4.2 13.1 6 13.1 L18 13.1 Q19.8 13.1 19.8 14.8 L19.8 16.8 Q19.8 18.4 18 18.4 L6 18.4 Q4.2 18.4 4.2 16.8 Z" stroke="${p.accentYellow}" stroke-width="1.6" fill="${p.folderFill}"/>
      <circle cx="16.8" cy="7.8" r="1" stroke="${p.accentBlue}" stroke-width="1.35"/>
      <circle cx="16.8" cy="15.8" r="1" stroke="${p.accentBlue}" stroke-width="1.35"/>
      <path d="M7.2 7.8 L10.2 7.8 M7.2 15.8 L10.2 15.8" stroke="${p.muted}" stroke-width="1.4"/>`,

    // 数据 & 配置 & 文档
    json: `
      <path d="M9.1 5.4 Q6.7 5.5 6.8 8.3 L6.8 10.1 Q6.8 11.7 4.9 12 Q6.8 12.4 6.8 14 L6.8 15.9 Q6.7 18.5 9.1 18.6" stroke="${p.accentYellow}" stroke-width="1.7"/>
      <path d="M14.9 5.4 Q17.3 5.5 17.2 8.3 L17.2 10.1 Q17.2 11.7 19.1 12 Q17.2 12.4 17.2 14 L17.2 15.9 Q17.3 18.5 14.9 18.6" stroke="${p.accentYellow}" stroke-width="1.7"/>
      <circle cx="10.2" cy="12" r="0.9" fill="${p.accentOrange}"/>
      <circle cx="13.8" cy="12" r="0.9" fill="${p.accentOrange}"/>`,
    yaml: `
      <path d="M6.2 6.2 L10.6 6.2 M6.2 12 L13.8 12 M6.2 17.8 L17.4 17.8" stroke="${p.accentCoral}" stroke-width="1.75"/>
      <path d="M13.5 6.2 L17.6 6.2 M16.4 12 L17.6 12" stroke="${p.muted}" stroke-width="1.6"/>
      <circle cx="4.5" cy="6.2" r="0.9" fill="${p.accentCoral}"/>
      <circle cx="4.5" cy="12" r="0.9" fill="${p.accentCoral}"/>
      <circle cx="4.5" cy="17.8" r="0.9" fill="${p.accentCoral}"/>`,
    xml: `
      <path d="M8.1 7.6 L4.1 12 L8.1 16.4 M15.9 7.6 L19.9 12 L15.9 16.4 M13.4 6.3 L10.6 17.7" stroke="${p.accentOrange}" stroke-width="1.65"/>`,
    config: `
      <circle cx="12" cy="12" r="3.1" stroke="${p.accentPurple}" stroke-width="1.6"/>
      <path d="M12 4.4 L12 6.7 M12 17.3 L12 19.6 M4.4 12 L6.7 12 M17.3 12 L19.6 12 M6.7 6.7 L8.3 8.3 M15.7 15.7 L17.3 17.3 M17.3 6.7 L15.7 8.3 M8.3 15.7 L6.7 17.3" stroke="${p.ink}" stroke-width="1.65"/>`,
    env: `
      <circle cx="9" cy="14.5" r="3.4" stroke="${p.accentYellow}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M11.6 12.2 L18.5 5.4 L19.6 6.7 M15.9 8.1 L17.7 9.9" stroke="${p.accentYellow}" stroke-width="1.65"/>`,
    markdown: `
      <path d="M4.1 6.5 Q12 6.1 19.9 6.5 Q20.2 12 19.9 17.5 Q12 17.9 4.1 17.5 Q3.8 12 4.1 6.5 Z" stroke="${p.accentBlue}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M7 14.5 L7 9.4 L9.3 12.1 L11.6 9.4 L11.6 14.5 M15.6 9.4 L15.6 14.4 M13.8 12.6 L15.6 14.6 L17.4 12.6" stroke="${p.accentBlue}" stroke-width="1.55"/>`,
    // 参考图右上角的星标奖章 -> LICENSE
    license: `
      <circle cx="12" cy="9.7" r="5.3" stroke="${p.accentYellow}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M12 6.9 L12.9 8.8 L14.9 9 L13.4 10.4 L13.8 12.4 L12 11.4 L10.2 12.4 L10.6 10.4 L9.1 9 L11.1 8.8 Z" stroke="${p.accentYellow}" stroke-width="1.35"/>
      <path d="M9.5 14.5 L8.6 19.9 L12 18 L15.4 19.9 L14.5 14.5" stroke="${p.accentYellow}" stroke-width="1.55"/>
      <path d="M18.3 5.2 L19.9 4.2 M19 7.8 L20.7 7.6" stroke="${p.accentOrange}" stroke-width="1.4"/>`,
    // 参考图日历 21 -> CHANGELOG
    changelog: `
      <path d="M4.6 6.8 Q12 6.4 19.4 6.8 Q19.7 13 19.4 19.2 Q12 19.6 4.6 19.2 Q4.3 13 4.6 6.8 Z" stroke="${p.accentTeal}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M4.8 10.2 L19.2 10.2" stroke="${p.accentTeal}" stroke-width="1.45"/>
      <circle cx="8.5" cy="6.1" r="1.3" stroke="${p.ink}" stroke-width="1.5"/>
      <circle cx="15.5" cy="6.1" r="1.3" stroke="${p.ink}" stroke-width="1.5"/>
      <path d="M8.7 13.4 Q10 12.4 10.7 13.5 Q11.1 14.5 8.8 16.5 L11.2 16.5 M13.9 13.2 L14.9 12.7 L14.9 16.6" stroke="${p.ink}" stroke-width="1.45"/>`,
    readme: `
      <path d="M4.2 11.2 Q4.2 6.8 6.8 6.4 Q12 5.9 17.2 6.4 Q19.8 6.8 19.8 11.2 Q19.8 15.6 17.2 16 L11.5 16.2 L8.1 19 L8.4 16 Q4.2 15.6 4.2 11.2 Z" stroke="${p.accentBlue}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M12 9.4 L12 12.4" stroke="${p.accentBlue}" stroke-width="1.6"/>
      <circle cx="12" cy="14.2" r="0.8" fill="${p.accentBlue}"/>`,

    // 工程工具 & 包管理 & 版本控制
    package: `
      <path d="M4.8 8.3 L12 4.6 L19.2 8.3 L19.2 15.8 L12 19.5 L4.8 15.8 Z" stroke="${p.accentGreen}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M5 8.5 L12 12 L19 8.5 M12 12 L12 19.3" stroke="${p.accentGreen}" stroke-width="1.5"/>
      <path d="M8.5 6.4 L15.4 10.1" stroke="${p.accentOrange}" stroke-width="1.4"/>`,
    lock: `
      <path d="M6.4 11 Q12 10.6 17.6 11 Q17.9 15.2 17.6 19.3 Q12 19.7 6.4 19.3 Q6.1 15.2 6.4 11 Z" stroke="${p.muted}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M8.5 10.9 L8.5 8.1 Q8.5 4.8 12 4.8 Q15.5 4.8 15.5 8.1 L15.5 10.9" stroke="${p.muted}" stroke-width="1.65"/>
      <circle cx="12" cy="15" r="1.2" fill="${p.accentOrange}"/>`,
    git: `
      <circle cx="7.5" cy="6.6" r="1.8" stroke="${p.accentCoral}" stroke-width="1.6"/>
      <circle cx="7.5" cy="17.4" r="1.8" stroke="${p.accentCoral}" stroke-width="1.6"/>
      <circle cx="16.5" cy="10.4" r="1.8" stroke="${p.accentCoral}" stroke-width="1.6"/>
      <path d="M7.5 8.5 L7.5 15.5 M9.3 6.9 Q13.8 7.3 15.4 9" stroke="${p.accentCoral}" stroke-width="1.6"/>`,
    docker: `
      <path d="M3.6 13.3 Q11.8 13.1 19.5 12.8 Q20.4 12.7 20.6 11.4 Q19.2 11.1 18.6 11.8 Q17.5 16.9 11.2 17.5 Q4.7 17.8 3.6 13.3 Z" stroke="${p.accentBlue}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M6.6 10.8 L8.7 10.8 L8.7 12.8 M9.7 10.8 L11.8 10.8 L11.8 12.8 M12.8 10.8 L14.9 10.8 L14.9 12.8 M9.7 8.4 L11.8 8.4 L11.8 10.4 M12.8 8.4 L14.9 8.4 L14.9 10.4" stroke="${p.accentCyan}" stroke-width="1.4"/>`,
    shell: `
      <path d="M4.2 5.4 Q12 5 19.8 5.4 Q20.1 12 19.8 18.6 Q12 19 4.2 18.6 Q3.9 12 4.2 5.4 Z" stroke="${p.accentGreen}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M7.6 9.5 L10.7 12 L7.6 14.5 M12.2 14.6 L16.2 14.6" stroke="${p.ink}" stroke-width="1.6"/>`,
    eslint: `
      <path d="M12 4.3 L18.6 8.1 L18.6 15.9 L12 19.7 L5.4 15.9 L5.4 8.1 Z" stroke="${p.accentPurple}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M12 8.2 L15.2 10 L15.2 14 L12 15.8 L8.8 14 L8.8 10 Z" stroke="${p.accentBlue}" stroke-width="1.45"/>`,
    prettier: `
      <path d="M5.5 6.4 L15.5 6.4 M5.5 9.8 L12.5 9.8 M5.5 13.2 L17.2 13.2 M5.5 16.6 L10.8 16.6" stroke="${p.accentTeal}" stroke-width="1.75"/>
      <path d="M15.1 9.8 L18.4 9.8 M13.4 16.6 L16.4 16.6" stroke="${p.accentPink}" stroke-width="1.75"/>`,
    // 参考图第1行第3个手绘铅笔 -> stylelint / editor / draft
    pencil: `
      <path d="M15.4 4.6 Q16.8 4.4 17.9 5.5 L19.1 6.7 Q19.9 7.8 19.1 8.8 L10 17.9 L5.2 19.2 L6.5 14.4 Z" stroke="${p.accentOrange}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M13.5 6.6 L17.3 10.4 M6.7 14.5 L9.8 17.6" stroke="${p.ink}" stroke-width="1.4"/>`,
    tsconfig: `
      <path d="M4.6 4.7 Q12 4.3 19.4 4.7 Q19.7 12 19.4 19.3 Q12 19.7 4.6 19.3 Q4.3 12 4.6 4.7 Z" stroke="${p.accentBlue}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M7.3 10.8 L11.5 10.8 M9.4 10.9 L9.4 16.2" stroke="${p.accentBlue}" stroke-width="1.55"/>
      <circle cx="15.1" cy="14" r="1.9" stroke="${p.accentCyan}" stroke-width="1.45"/>`,
    // 参考图第2行第1个手绘纸飞机 -> http / request / api
    http: `
      <path d="M3.8 12.1 L19.9 5.3 L15.7 18.6 L11.7 14.3 Z" stroke="${p.accentTeal}" stroke-width="1.65" fill="${p.folderFill}"/>
      <path d="M19.6 5.6 L10.3 13.7 L10.8 17.5 L12.9 15.2" stroke="${p.accentBlue}" stroke-width="1.45"/>`,

    // 媒体 & 资源
    image: `
      <path d="M4.2 5.4 Q12 5 19.8 5.4 Q20.1 12 19.8 18.6 Q12 19 4.2 18.6 Q3.9 12 4.2 5.4 Z" stroke="${p.accentPink}" stroke-width="1.6" fill="${p.folderFill}"/>
      <circle cx="9.1" cy="9.5" r="1.4" stroke="${p.accentYellow}" stroke-width="1.45"/>
      <path d="M5.6 17 L9.8 12.6 L12.9 15.3 L15.4 12.4 L18.5 16.9" stroke="${p.accentPink}" stroke-width="1.55"/>`,
    svg: `
      <path d="M5.4 17.5 Q7.2 7.2 12 6.7 Q16.8 7.2 18.6 17.5" stroke="${p.accentYellow}" stroke-width="1.6"/>
      <path d="M6.4 6.7 L17.6 6.7" stroke="${p.muted}" stroke-width="1.4"/>
      <circle cx="12" cy="6.7" r="1.4" fill="${p.accentOrange}"/>
      <circle cx="5.4" cy="17.5" r="1.3" stroke="${p.accentYellow}" stroke-width="1.4"/>
      <circle cx="18.6" cy="17.5" r="1.3" stroke="${p.accentYellow}" stroke-width="1.4"/>`,
    font: `
      <path d="M5.2 17.8 L9.1 6.4 L13 17.8 M6.6 14 L11.6 14" stroke="${p.accentCoral}" stroke-width="1.65"/>
      <path d="M15.1 12.6 Q16.8 11.4 18.3 12.6 L18.3 17.7 M18.3 14.9 Q15.3 14.6 15 16.4 Q15 17.9 16.9 17.7 Q17.9 17.6 18.3 16.8" stroke="${p.ink}" stroke-width="1.55"/>`,
    // 参考图第2行第2个手绘麦克风 -> audio
    audio: `
      <path d="M9.6 7 Q9.6 4.3 12 4.3 Q14.4 4.3 14.4 7 L14.4 11.8 Q14.4 14.4 12 14.4 Q9.6 14.4 9.6 11.8 Z" stroke="${p.accentPurple}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M7.2 11.6 Q7.4 16.7 12 16.7 Q16.6 16.7 16.8 11.6 M12 16.8 L12 19.7 M9.2 19.8 L14.8 19.8" stroke="${p.accentPurple}" stroke-width="1.6"/>`,
    video: `
      <path d="M4.2 6.1 Q12 5.7 19.8 6.1 Q20.1 12 19.8 17.9 Q12 18.3 4.2 17.9 Q3.9 12 4.2 6.1 Z" stroke="${p.accentCoral}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M10.1 9.2 L15.5 12 L10.1 14.8 Z" stroke="${p.accentCoral}" stroke-width="1.55"/>`,
    archive: `
      <path d="M5.4 5.2 Q12 4.8 18.6 5.2 Q18.9 12 18.6 18.8 Q12 19.2 5.4 18.8 Q5.1 12 5.4 5.2 Z" stroke="${p.accentOrange}" stroke-width="1.6" fill="${p.folderFill}"/>
      <path d="M12 5.4 L12 14.6" stroke="${p.accentYellow}" stroke-width="1.6" stroke-dasharray="1.6 1.8"/>
      <rect x="10.4" y="13.8" width="3.2" height="2.8" rx="0.8" stroke="${p.ink}" stroke-width="1.4"/>`,
    pdf: sketchPageBase(
      p,
      p.accentCoral,
      `<path d="M9 14.4 Q12.3 11.1 14.8 14.4 Q12.5 16.4 9.4 15.3" stroke="${p.accentCoral}" stroke-width="1.5"/>`
    ),
  };

  // 语义化文件夹图标（闭合 + 展开）
  const folderTypes = [
    ['src', p.accentBlue],
    ['components', p.accentTeal],
    ['views', p.accentPurple],
    ['api', p.accentGreen],
    ['utils', p.accentOrange],
    ['assets', p.accentPink],
    ['styles', p.accentBlue],
    ['hooks', p.accentCyan],
    ['store', p.accentYellow],
    ['router', p.accentTeal],
    ['test', p.accentGreen],
    ['docs', p.accentBlue],
    ['scripts', p.accentOrange],
    ['config', p.muted],
    ['dist', p.muted],
    ['node', p.accentGreen],
    ['git', p.accentCoral],
  ];

  for (const [name, stroke] of folderTypes) {
    icons[`folder-${name}`] = sketchFolderBase(p, {
      open: false,
      stroke,
      badge: folderBadgeIcon(name, p),
    });
    icons[`folder-${name}-open`] = sketchFolderBase(p, {
      open: true,
      stroke,
      badge: folderBadgeIcon(name, p),
    });
  }

  return icons;
}

/**
 * 构建 VS Code File Icon Theme JSON 映射表
 */
function buildThemeManifest(svgPrefix, lightSvgPrefix = null) {
  const iconIds = [
    'file', 'text', 'log',
    'folder', 'folder-open', 'folder-root', 'folder-root-open',
    'folder-src', 'folder-src-open',
    'folder-components', 'folder-components-open',
    'folder-views', 'folder-views-open',
    'folder-api', 'folder-api-open',
    'folder-utils', 'folder-utils-open',
    'folder-assets', 'folder-assets-open',
    'folder-styles', 'folder-styles-open',
    'folder-hooks', 'folder-hooks-open',
    'folder-store', 'folder-store-open',
    'folder-router', 'folder-router-open',
    'folder-test', 'folder-test-open',
    'folder-docs', 'folder-docs-open',
    'folder-scripts', 'folder-scripts-open',
    'folder-config', 'folder-config-open',
    'folder-dist', 'folder-dist-open',
    'folder-node', 'folder-node-open',
    'folder-git', 'folder-git-open',
    'vue', 'react', 'js', 'ts', 'dts', 'html', 'css', 'scss', 'vite', 'tailwind',
    'java', 'kotlin', 'python', 'go', 'rust', 'c', 'cpp', 'php', 'ruby', 'database',
    'json', 'yaml', 'xml', 'config', 'env', 'markdown', 'license', 'changelog', 'readme',
    'package', 'lock', 'git', 'docker', 'shell', 'eslint', 'prettier', 'pencil', 'tsconfig', 'http',
    'image', 'svg', 'font', 'audio', 'video', 'archive', 'pdf',
  ];

  const iconDefinitions = {};
  for (const id of iconIds) {
    iconDefinitions[id] = { iconPath: `./${svgPrefix}/${id}.svg` };
    if (lightSvgPrefix) {
      iconDefinitions[`${id}-light`] = { iconPath: `./${lightSvgPrefix}/${id}.svg` };
    }
  }

  const suffixMap = (suffix = '') => ({
    file: `file${suffix}`,
    folder: `folder${suffix}`,
    folderExpanded: `folder-open${suffix}`,
    rootFolder: `folder-root${suffix}`,
    rootFolderExpanded: `folder-root-open${suffix}`,
    folderNames: {
      src: `folder-src${suffix}`,
      source: `folder-src${suffix}`,
      app: `folder-src${suffix}`,
      components: `folder-components${suffix}`,
      component: `folder-components${suffix}`,
      ui: `folder-components${suffix}`,
      widgets: `folder-components${suffix}`,
      views: `folder-views${suffix}`,
      view: `folder-views${suffix}`,
      pages: `folder-views${suffix}`,
      layouts: `folder-views${suffix}`,
      api: `folder-api${suffix}`,
      apis: `folder-api${suffix}`,
      service: `folder-api${suffix}`,
      services: `folder-api${suffix}`,
      controller: `folder-api${suffix}`,
      controllers: `folder-api${suffix}`,
      utils: `folder-utils${suffix}`,
      util: `folder-utils${suffix}`,
      helpers: `folder-utils${suffix}`,
      lib: `folder-utils${suffix}`,
      common: `folder-utils${suffix}`,
      shared: `folder-utils${suffix}`,
      assets: `folder-assets${suffix}`,
      static: `folder-assets${suffix}`,
      public: `folder-assets${suffix}`,
      media: `folder-assets${suffix}`,
      images: `folder-assets${suffix}`,
      img: `folder-assets${suffix}`,
      icons: `folder-assets${suffix}`,
      styles: `folder-styles${suffix}`,
      style: `folder-styles${suffix}`,
      css: `folder-styles${suffix}`,
      scss: `folder-styles${suffix}`,
      themes: `folder-styles${suffix}`,
      theme: `folder-styles${suffix}`,
      hooks: `folder-hooks${suffix}`,
      composables: `folder-hooks${suffix}`,
      store: `folder-store${suffix}`,
      stores: `folder-store${suffix}`,
      state: `folder-store${suffix}`,
      pinia: `folder-store${suffix}`,
      redux: `folder-store${suffix}`,
      router: `folder-router${suffix}`,
      routes: `folder-router${suffix}`,
      test: `folder-test${suffix}`,
      tests: `folder-test${suffix}`,
      __tests__: `folder-test${suffix}`,
      spec: `folder-test${suffix}`,
      e2e: `folder-test${suffix}`,
      docs: `folder-docs${suffix}`,
      doc: `folder-docs${suffix}`,
      documentation: `folder-docs${suffix}`,
      scripts: `folder-scripts${suffix}`,
      script: `folder-scripts${suffix}`,
      bin: `folder-scripts${suffix}`,
      tools: `folder-scripts${suffix}`,
      config: `folder-config${suffix}`,
      configs: `folder-config${suffix}`,
      '.vscode': `folder-config${suffix}`,
      '.idea': `folder-config${suffix}`,
      '.github': `folder-config${suffix}`,
      dist: `folder-dist${suffix}`,
      build: `folder-dist${suffix}`,
      out: `folder-dist${suffix}`,
      target: `folder-dist${suffix}`,
      '.next': `folder-dist${suffix}`,
      '.nuxt': `folder-dist${suffix}`,
      '.output': `folder-dist${suffix}`,
      node_modules: `folder-node${suffix}`,
      '.git': `folder-git${suffix}`,
    },
    folderNamesExpanded: {
      src: `folder-src-open${suffix}`,
      source: `folder-src-open${suffix}`,
      app: `folder-src-open${suffix}`,
      components: `folder-components-open${suffix}`,
      component: `folder-components-open${suffix}`,
      ui: `folder-components-open${suffix}`,
      widgets: `folder-components-open${suffix}`,
      views: `folder-views-open${suffix}`,
      view: `folder-views-open${suffix}`,
      pages: `folder-views-open${suffix}`,
      layouts: `folder-views-open${suffix}`,
      api: `folder-api-open${suffix}`,
      apis: `folder-api-open${suffix}`,
      service: `folder-api-open${suffix}`,
      services: `folder-api-open${suffix}`,
      controller: `folder-api-open${suffix}`,
      controllers: `folder-api-open${suffix}`,
      utils: `folder-utils-open${suffix}`,
      util: `folder-utils-open${suffix}`,
      helpers: `folder-utils-open${suffix}`,
      lib: `folder-utils-open${suffix}`,
      common: `folder-utils-open${suffix}`,
      shared: `folder-utils-open${suffix}`,
      assets: `folder-assets-open${suffix}`,
      static: `folder-assets-open${suffix}`,
      public: `folder-assets-open${suffix}`,
      media: `folder-assets-open${suffix}`,
      images: `folder-assets-open${suffix}`,
      img: `folder-assets-open${suffix}`,
      icons: `folder-assets-open${suffix}`,
      styles: `folder-styles-open${suffix}`,
      style: `folder-styles-open${suffix}`,
      css: `folder-styles-open${suffix}`,
      scss: `folder-styles-open${suffix}`,
      themes: `folder-styles-open${suffix}`,
      theme: `folder-styles-open${suffix}`,
      hooks: `folder-hooks-open${suffix}`,
      composables: `folder-hooks-open${suffix}`,
      store: `folder-store-open${suffix}`,
      stores: `folder-store-open${suffix}`,
      state: `folder-store-open${suffix}`,
      pinia: `folder-store-open${suffix}`,
      redux: `folder-store-open${suffix}`,
      router: `folder-router-open${suffix}`,
      routes: `folder-router-open${suffix}`,
      test: `folder-test-open${suffix}`,
      tests: `folder-test-open${suffix}`,
      __tests__: `folder-test-open${suffix}`,
      spec: `folder-test-open${suffix}`,
      e2e: `folder-test-open${suffix}`,
      docs: `folder-docs-open${suffix}`,
      doc: `folder-docs-open${suffix}`,
      documentation: `folder-docs-open${suffix}`,
      scripts: `folder-scripts-open${suffix}`,
      script: `folder-scripts-open${suffix}`,
      bin: `folder-scripts-open${suffix}`,
      tools: `folder-scripts-open${suffix}`,
      config: `folder-config-open${suffix}`,
      configs: `folder-config-open${suffix}`,
      '.vscode': `folder-config-open${suffix}`,
      '.idea': `folder-config-open${suffix}`,
      '.github': `folder-config-open${suffix}`,
      dist: `folder-dist-open${suffix}`,
      build: `folder-dist-open${suffix}`,
      out: `folder-dist-open${suffix}`,
      target: `folder-dist-open${suffix}`,
      '.next': `folder-dist-open${suffix}`,
      '.nuxt': `folder-dist-open${suffix}`,
      '.output': `folder-dist-open${suffix}`,
      node_modules: `folder-node-open${suffix}`,
      '.git': `folder-git-open${suffix}`,
    },
    fileExtensions: {
      vue: `vue${suffix}`,
      jsx: `react${suffix}`,
      tsx: `react${suffix}`,
      js: `js${suffix}`,
      mjs: `js${suffix}`,
      cjs: `js${suffix}`,
      ts: `ts${suffix}`,
      mts: `ts${suffix}`,
      cts: `ts${suffix}`,
      'd.ts': `dts${suffix}`,
      html: `html${suffix}`,
      htm: `html${suffix}`,
      css: `css${suffix}`,
      scss: `scss${suffix}`,
      sass: `scss${suffix}`,
      less: `scss${suffix}`,
      styl: `scss${suffix}`,
      java: `java${suffix}`,
      class: `java${suffix}`,
      jar: `java${suffix}`,
      kt: `kotlin${suffix}`,
      kts: `kotlin${suffix}`,
      py: `python${suffix}`,
      pyw: `python${suffix}`,
      ipynb: `python${suffix}`,
      go: `go${suffix}`,
      rs: `rust${suffix}`,
      c: `c${suffix}`,
      h: `c${suffix}`,
      cpp: `cpp${suffix}`,
      cc: `cpp${suffix}`,
      cxx: `cpp${suffix}`,
      hpp: `cpp${suffix}`,
      php: `php${suffix}`,
      rb: `ruby${suffix}`,
      sql: `database${suffix}`,
      sqlite: `database${suffix}`,
      db: `database${suffix}`,
      prisma: `database${suffix}`,
      json: `json${suffix}`,
      jsonc: `json${suffix}`,
      json5: `json${suffix}`,
      yml: `yaml${suffix}`,
      yaml: `yaml${suffix}`,
      xml: `xml${suffix}`,
      plist: `xml${suffix}`,
      iml: `xml${suffix}`,
      toml: `config${suffix}`,
      ini: `config${suffix}`,
      conf: `config${suffix}`,
      properties: `config${suffix}`,
      env: `env${suffix}`,
      md: `markdown${suffix}`,
      mdx: `markdown${suffix}`,
      txt: `text${suffix}`,
      log: `log${suffix}`,
      sh: `shell${suffix}`,
      bash: `shell${suffix}`,
      zsh: `shell${suffix}`,
      fish: `shell${suffix}`,
      ps1: `shell${suffix}`,
      http: `http${suffix}`,
      rest: `http${suffix}`,
      png: `image${suffix}`,
      jpg: `image${suffix}`,
      jpeg: `image${suffix}`,
      gif: `image${suffix}`,
      webp: `image${suffix}`,
      ico: `image${suffix}`,
      bmp: `image${suffix}`,
      avif: `image${suffix}`,
      svg: `svg${suffix}`,
      woff: `font${suffix}`,
      woff2: `font${suffix}`,
      ttf: `font${suffix}`,
      otf: `font${suffix}`,
      eot: `font${suffix}`,
      mp3: `audio${suffix}`,
      wav: `audio${suffix}`,
      ogg: `audio${suffix}`,
      flac: `audio${suffix}`,
      m4a: `audio${suffix}`,
      mp4: `video${suffix}`,
      mov: `video${suffix}`,
      webm: `video${suffix}`,
      mkv: `video${suffix}`,
      zip: `archive${suffix}`,
      tar: `archive${suffix}`,
      gz: `archive${suffix}`,
      '7z': `archive${suffix}`,
      rar: `archive${suffix}`,
      vsix: `package${suffix}`,
      pdf: `pdf${suffix}`,
    },
    fileNames: {
      'package.json': `package${suffix}`,
      'pnpm-workspace.yaml': `package${suffix}`,
      'pnpm-lock.yaml': `lock${suffix}`,
      'package-lock.json': `lock${suffix}`,
      'yarn.lock': `lock${suffix}`,
      'bun.lockb': `lock${suffix}`,
      'cargo.lock': `lock${suffix}`,
      'go.sum': `lock${suffix}`,
      'go.mod': `go${suffix}`,
      'cargo.toml': `rust${suffix}`,
      'pom.xml': `java${suffix}`,
      'build.gradle': `java${suffix}`,
      'build.gradle.kts': `kotlin${suffix}`,
      'settings.gradle': `java${suffix}`,
      'settings.gradle.kts': `kotlin${suffix}`,
      'tsconfig.json': `tsconfig${suffix}`,
      'tsconfig.app.json': `tsconfig${suffix}`,
      'tsconfig.node.json': `tsconfig${suffix}`,
      'jsconfig.json': `tsconfig${suffix}`,
      'vite.config.ts': `vite${suffix}`,
      'vite.config.js': `vite${suffix}`,
      'vite.config.mts': `vite${suffix}`,
      'tailwind.config.js': `tailwind${suffix}`,
      'tailwind.config.ts': `tailwind${suffix}`,
      'tailwind.config.cjs': `tailwind${suffix}`,
      'tailwind.config.mjs': `tailwind${suffix}`,
      'eslint.config.js': `eslint${suffix}`,
      'eslint.config.mjs': `eslint${suffix}`,
      'eslint.config.ts': `eslint${suffix}`,
      '.eslintrc': `eslint${suffix}`,
      '.eslintrc.js': `eslint${suffix}`,
      '.eslintrc.json': `eslint${suffix}`,
      '.prettierrc': `prettier${suffix}`,
      '.prettierrc.json': `prettier${suffix}`,
      'prettier.config.js': `prettier${suffix}`,
      '.stylelintrc': `pencil${suffix}`,
      '.stylelintrc.json': `pencil${suffix}`,
      'stylelint.config.js': `pencil${suffix}`,
      '.gitignore': `git${suffix}`,
      '.gitattributes': `git${suffix}`,
      '.gitmodules': `git${suffix}`,
      dockerfile: `docker${suffix}`,
      'docker-compose.yml': `docker${suffix}`,
      'docker-compose.yaml': `docker${suffix}`,
      '.dockerignore': `docker${suffix}`,
      '.env': `env${suffix}`,
      '.env.local': `env${suffix}`,
      '.env.development': `env${suffix}`,
      '.env.production': `env${suffix}`,
      '.env.example': `env${suffix}`,
      'readme.md': `readme${suffix}`,
      'readme.txt': `readme${suffix}`,
      readme: `readme${suffix}`,
      'changelog.md': `changelog${suffix}`,
      'changelog.txt': `changelog${suffix}`,
      changelog: `changelog${suffix}`,
      license: `license${suffix}`,
      'license.md': `license${suffix}`,
      'license.txt': `license${suffix}`,
      '.vscodeignore': `config${suffix}`,
      '.editorconfig': `pencil${suffix}`,
      '.npmrc': `config${suffix}`,
      '.nvmrc': `config${suffix}`,
    },
    languageIds: {
      vue: `vue${suffix}`,
      javascript: `js${suffix}`,
      javascriptreact: `react${suffix}`,
      typescript: `ts${suffix}`,
      typescriptreact: `react${suffix}`,
      html: `html${suffix}`,
      css: `css${suffix}`,
      scss: `scss${suffix}`,
      sass: `scss${suffix}`,
      less: `scss${suffix}`,
      java: `java${suffix}`,
      kotlin: `kotlin${suffix}`,
      python: `python${suffix}`,
      go: `go${suffix}`,
      rust: `rust${suffix}`,
      c: `c${suffix}`,
      cpp: `cpp${suffix}`,
      php: `php${suffix}`,
      ruby: `ruby${suffix}`,
      sql: `database${suffix}`,
      json: `json${suffix}`,
      jsonc: `json${suffix}`,
      yaml: `yaml${suffix}`,
      xml: `xml${suffix}`,
      toml: `config${suffix}`,
      ini: `config${suffix}`,
      properties: `config${suffix}`,
      markdown: `markdown${suffix}`,
      plaintext: `text${suffix}`,
      log: `log${suffix}`,
      shellscript: `shell${suffix}`,
      dockerfile: `docker${suffix}`,
      ignore: `git${suffix}`,
    },
  });

  const manifest = {
    hidesExplorerArrows: false,
    iconDefinitions,
    ...suffixMap(''),
  };

  if (lightSvgPrefix) {
    manifest.light = suffixMap('-light');
  }

  return manifest;
}

function writeSvgSet(folderName, palette) {
  const dir = path.join(iconsDir, folderName);
  fs.mkdirSync(dir, { recursive: true });
  const svgs = buildIconSvgs(palette);
  for (const [name, body] of Object.entries(svgs)) {
    fs.writeFileSync(path.join(dir, `${name}.svg`), svgWrap(body), 'utf8');
  }
  return Object.keys(svgs).length;
}

function main() {
  fs.mkdirSync(iconsDir, { recursive: true });

  const colorCount = writeSvgSet('sketch', PALETTES.color);
  const monoDarkCount = writeSvgSet('sketch-mono-dark', PALETTES.monoDark);
  const monoLightCount = writeSvgSet('sketch-mono-light', PALETTES.monoLight);

  const colorManifest = buildThemeManifest('sketch');
  const monoManifest = buildThemeManifest('sketch-mono-dark', 'sketch-mono-light');

  fs.writeFileSync(
    path.join(iconsDir, 'jetmist-sketch-icon-theme.json'),
    `${JSON.stringify(colorManifest, null, 2)}\n`,
    'utf8'
  );
  fs.writeFileSync(
    path.join(iconsDir, 'jetmist-sketch-mono-icon-theme.json'),
    `${JSON.stringify(monoManifest, null, 2)}\n`,
    'utf8'
  );

  console.log(
    `[图标生成完成] 微彩手绘 (${colorCount} 枚 SVG), 单色手绘 Dark (${monoDarkCount} 枚 SVG) + Light (${monoLightCount} 枚 SVG)`
  );
}

main();
