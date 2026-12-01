import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const iconsDir = path.join(rootDir, 'icons');

/**
 * 调色板：
 * - color: 微彩手绘风（柔和低饱和色相，保持 1.28 轻盈手绘描边与留白）
 * - monoDark: 纯单色手绘风（深色背景柔白墨线）
 * - monoLight: 纯单色手绘风（浅色背景墨黑墨线）
 */
const PALETTES = {
  color: {
    isColor: true,
    ink: '#dce3f0',
    muted: '#8691a8',
    folder: '#c4b18e',
    accentBlue: '#6cb6ff',
    accentIndigo: '#8fa8ff',
    accentGreen: '#8fd973',
    accentTeal: '#5fd4b3',
    accentOrange: '#f0ab67',
    accentYellow: '#f2cd7e',
    accentCoral: '#f07178',
    accentPink: '#f08da8',
    accentPurple: '#c792ff',
    accentCyan: '#73d6e6',
  },
  monoDark: {
    isColor: false,
    ink: '#dce3ef',
    muted: '#9ba6bc',
    folder: '#cbd4e6',
    accentBlue: '#dce3ef',
    accentIndigo: '#dce3ef',
    accentGreen: '#dce3ef',
    accentTeal: '#dce3ef',
    accentOrange: '#dce3ef',
    accentYellow: '#dce3ef',
    accentCoral: '#dce3ef',
    accentPink: '#dce3ef',
    accentPurple: '#dce3ef',
    accentCyan: '#dce3ef',
  },
  monoLight: {
    isColor: false,
    ink: '#1e2128',
    muted: '#525a6b',
    folder: '#1e2128',
    accentBlue: '#1e2128',
    accentIndigo: '#1e2128',
    accentGreen: '#1e2128',
    accentTeal: '#1e2128',
    accentOrange: '#1e2128',
    accentYellow: '#1e2128',
    accentCoral: '#1e2128',
    accentPink: '#1e2128',
    accentPurple: '#1e2128',
    accentCyan: '#1e2128',
  },
};

function svgWrap(body) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">',
    body.trim(),
    '</svg>',
    '',
  ].join('\n');
}

/**
 * 基础手绘文档纸张（24x24 舒展比例、有机微弧、无多余填色）
 */
function sketchPage(stroke, inner = '') {
  return `
  <path d="M5.2 2.4C8.9 2.1 12.1 2.2 14.5 2.5C15.1 2.6 18.8 6.4 19 7C19.4 11.4 19.3 17.8 18.8 20.6C18.6 21.6 17.7 21.8 16.5 21.9C12.8 22.2 7.8 22.1 5.4 21.7C4.5 21.5 4.4 20.4 4.3 19.2C4.1 13.7 4.2 6.8 4.4 3.5C4.5 2.7 4.7 2.4 5.2 2.4Z" stroke="${stroke}" stroke-width="1.28"/>
  <path d="M14.3 2.6C14.1 4.7 14.2 6.4 14.6 7C15.4 7.3 17.2 7.3 18.8 7.1" stroke="${stroke}" stroke-width="1.18"/>
  ${inner}`;
}

/**
 * 基于参考 SVG 的手绘文件夹（关闭态 / 展开叠层态）
 * 带有类型徽标时，通过 SVG mask 在右下角留出自然断口，并配柔和淡彩填充增强分类辨识度
 */
function sketchFolder(stroke, { open = false, badge = '', fill = 'none' } = {}) {
  const folderPath = open
    ? 'M22.9108 8.0727C22.8975 7.7095 22.8878 7.427 22.8878 7.1849C22.8878 5.0463 22.0396 4.1989 19.4946 4.1989C16.9497 4.1989 11.0119 5.8937 10.5878 2.8673C10.4285 1.7375 6.9417 2.0199 6.3465 2.0199C4.3108 2.0199 4.226 3.755 4.226 4.6024C4.1853 5.4095 4.1397 6.4586 4.1042 7.6288C4.015 10.5341 3.9843 14.085 4.226 15.8202C4.6501 18.8465 17.7983 17.9588 20.7673 17.5553C23.4204 17.1518 23.025 10.9376 22.9108 8.0727ZM4.1042 7.6288C10.2392 7.6288 22.59 7.7095 22.9108 8.0727M17.7732 21.5501C14.8042 21.9939 1.656 22.8413 1.2319 19.815C0.9902 18.0798 0.9559 10.4131 1.0447 7.5077'
    : 'M22.8967 9.8179C22.8809 9.4548 22.8696 9.0916 22.8696 8.8495C22.8696 6.4284 21.8855 5.46 18.9329 5.46C15.98 5.46 9.0908 7.3969 8.5985 4.0073C8.4137 2.7161 4.3685 3.0389 3.6776 3.0389C1.3159 3.0389 1.2174 4.9758 1.2174 5.9442C1.1702 6.8319 1.1173 8.0021 1.0758 9.3337C0.9729 12.6022 0.937 16.597 1.2174 18.5339C1.7093 21.9234 16.9646 20.955 20.4094 20.4708C23.4878 20.0672 23.029 13.0461 22.8967 9.8179ZM1.0758 9.3337C8.1942 9.3337 22.5242 9.4144 22.8967 9.8179';

  if (!badge) {
    return `<path d="${folderPath}" stroke="${stroke}" stroke-width="1.32" fill="${fill}"/>`;
  }

  return `
  <defs>
    <mask id="m">
      <rect width="24" height="24" fill="white"/>
      <circle cx="17.1" cy="16.7" r="6.75" fill="black"/>
    </mask>
  </defs>
  <path mask="url(#m)" d="${folderPath}" stroke="${stroke}" stroke-width="1.32" fill="${fill}"/>
  ${badge}`;
}

/**
 * 参考图1布局：右下角放大加粗的手绘风格类型徽标（配淡彩微填充增强辨识度）
 */
function folderCornerBadge(type, p) {
  const tint = (c) => (p.isColor ? `${c}2e` : 'none');
  const ink = p.ink;

  switch (type) {
    case 'src':
      return `<path d="M14.7 13.7L11.4 16.8L14.7 19.9M19.5 13.7L22.8 16.8L19.5 19.9" stroke="${p.accentTeal}" stroke-width="1.5"/>`;
    case 'html':
      return `<path d="M14.2 14L11.3 16.8L14.2 19.6M20 14L22.9 16.8L20 19.6M18 13.1L16.2 20.5" stroke="${p.accentCoral}" stroke-width="1.45"/>`;
    case 'components':
      return `<path d="M12.1 12.6C14 12.4 15.4 12.5 16.2 12.7C16.4 14.3 16.3 15.6 16.1 16.6C14.2 16.8 12.9 16.7 12.1 16.5C11.9 14.9 12 13.6 12.1 12.6Z" stroke="${p.accentYellow}" stroke-width="1.38" fill="${tint(p.accentYellow)}"/><path d="M17.7 16.9C19.6 16.7 21 16.8 21.8 17C22 18.6 21.9 19.9 21.7 20.9C19.8 21.1 18.5 21 17.7 20.8C17.5 19.2 17.6 17.9 17.7 16.9Z" stroke="${p.accentYellow}" stroke-width="1.38" fill="${tint(p.accentYellow)}"/><path d="M18.1 12.2L21.7 12.2L21.6 15.6L18 15.6Z" stroke="${p.accentOrange}" stroke-width="1.38" fill="${tint(p.accentOrange)}"/>`;
    case 'views':
      return `<path d="M11.6 12.7C15.2 12.3 19.2 12.4 22.3 12.8C22.6 15.6 22.5 18.8 22.2 21.1C18.8 21.4 15 21.4 11.7 21.1C11.4 18.6 11.4 15.4 11.6 12.7Z" stroke="${p.accentCoral}" stroke-width="1.4" fill="${tint(p.accentCoral)}"/><path d="M11.8 15.3L22.1 15.3" stroke="${p.accentCoral}" stroke-width="1.35"/><circle cx="17" cy="18.2" r="1.2" stroke="${ink}" stroke-width="1.25"/>`;
    case 'layout':
      return `<path d="M11.6 12.7C15.2 12.3 19.2 12.4 22.3 12.8C22.6 15.6 22.5 18.8 22.2 21.1C18.8 21.4 15 21.4 11.7 21.1C11.4 18.6 11.4 15.4 11.6 12.7Z" stroke="${p.accentOrange}" stroke-width="1.4" fill="${tint(p.accentOrange)}"/><path d="M11.8 15.3L22.1 15.3M15.6 15.4L15.6 21.1" stroke="${p.accentOrange}" stroke-width="1.35"/>`;
    case 'api':
      return `<circle cx="13.2" cy="16.9" r="1.5" stroke="${p.accentGreen}" stroke-width="1.4" fill="${tint(p.accentGreen)}"/><circle cx="20.6" cy="13.4" r="1.5" stroke="${p.accentGreen}" stroke-width="1.4" fill="${tint(p.accentGreen)}"/><circle cx="20.6" cy="20.4" r="1.5" stroke="${p.accentGreen}" stroke-width="1.4" fill="${tint(p.accentGreen)}"/><path d="M14.6 16.2L19.1 14.1M14.6 17.6L19.1 19.7" stroke="${p.accentGreen}" stroke-width="1.38"/>`;
    case 'public':
      return `<circle cx="17.1" cy="14.9" r="1.7" stroke="${p.accentGreen}" stroke-width="1.38" fill="${tint(p.accentGreen)}"/><path d="M14 21.2C14 19 15.4 18 17.1 18C18.8 18 20.2 19 20.2 21.2" stroke="${p.accentGreen}" stroke-width="1.4"/><circle cx="12.9" cy="13.9" r="1.2" stroke="${p.accentTeal}" stroke-width="1.28"/><path d="M10.9 18.2C11 16.8 11.9 16.2 13 16.2" stroke="${p.accentTeal}" stroke-width="1.28"/><circle cx="21.3" cy="13.9" r="1.2" stroke="${p.accentTeal}" stroke-width="1.28"/><path d="M23.3 18.2C23.2 16.8 22.3 16.2 21.2 16.2" stroke="${p.accentTeal}" stroke-width="1.28"/>`;
    case 'utils':
      return `<path d="M12.6 20.9L18.5 14.9M17.7 14.4C18.3 12.5 20.6 11.9 22.1 13.1L20.3 14.9L21.5 16.1L23.3 14.3C23.7 16.2 22.2 17.9 20.3 17.4" stroke="${p.accentOrange}" stroke-width="1.45"/>`;
    case 'lib':
      return `<path d="M12.5 12.8L14.8 12.8L14.8 21.1L12.5 21.1Z" stroke="${p.accentPurple}" stroke-width="1.32" fill="${tint(p.accentPurple)}"/><path d="M16 12.8L18.3 12.8L18.3 21.1L16 21.1Z" stroke="${p.accentPink}" stroke-width="1.32" fill="${tint(p.accentPink)}"/><path d="M19.3 13.4L21.5 12.9L23 20.8L20.8 21.3Z" stroke="${p.accentBlue}" stroke-width="1.32" fill="${tint(p.accentBlue)}"/>`;
    case 'plugins':
      return `<path d="M12.5 14.1L15.6 14.1C15.7 12.5 17.7 12.1 18.5 13.3C18.8 13.7 18.7 14.1 18.7 14.1L21.4 14.1L21.4 16.9C22.8 17 23.1 19 22 19.8C21.5 20.1 21.4 20 21.4 20L21.4 21.5L12.5 21.5Z" stroke="${p.accentOrange}" stroke-width="1.4" fill="${tint(p.accentOrange)}"/>`;
    case 'assets':
      return `<path d="M11.6 12.7C15.2 12.3 19.2 12.4 22.3 12.8C22.6 15.6 22.5 18.8 22.2 21.1C18.8 21.4 15 21.4 11.7 21.1C11.4 18.6 11.4 15.4 11.6 12.7Z" stroke="${p.accentPink}" stroke-width="1.4" fill="${tint(p.accentPink)}"/><path d="M12.7 19.9L15.7 16.6L17.9 18.6L19.6 16.7L21.6 19.8" stroke="${p.accentPink}" stroke-width="1.38"/><circle cx="14.9" cy="15" r="0.95" stroke="${p.accentYellow}" stroke-width="1.25"/>`;
    case 'styles':
      return `<path d="M11.8 19.3C13.7 13.6 15.9 13.6 16.8 17C17.8 20.5 20 20.5 22.5 14.6" stroke="${p.accentBlue}" stroke-width="1.52"/>`;
    case 'hooks':
      return `<path d="M19.5 12.2C20.7 17.3 18.3 21.1 14.9 20.5C12.5 20 12.1 16.9 14.3 16.1" stroke="${p.accentCyan}" stroke-width="1.5"/>`;
    case 'store':
      return `<path d="M12.1 13.2C12.1 12 14 11.8 17.1 11.8C20.2 11.8 22.1 12 22.1 13.2L22 15.1C22 16.2 20.2 16.4 17.1 16.4C14 16.4 12.2 16.2 12.1 15.1Z" stroke="${p.accentYellow}" stroke-width="1.38" fill="${tint(p.accentYellow)}"/><path d="M12.1 18.2C12.1 17 14 16.8 17.1 16.8C20.2 16.8 22.1 17 22.1 18.2L22 20.1C22 21.2 20.2 21.4 17.1 21.4C14 21.4 12.2 21.2 12.1 20.1Z" stroke="${p.accentYellow}" stroke-width="1.38" fill="${tint(p.accentYellow)}"/>`;
    case 'router':
      return `<circle cx="13" cy="19.8" r="1.5" stroke="${p.accentTeal}" stroke-width="1.4" fill="${tint(p.accentTeal)}"/><circle cx="21" cy="13.8" r="1.5" stroke="${p.accentCoral}" stroke-width="1.4" fill="${tint(p.accentCoral)}"/><path d="M14.3 18.5C15.6 16.1 17.1 14.5 19.5 14" stroke="${p.accentTeal}" stroke-width="1.42"/>`;
    case 'test':
      return `<path d="M14.8 12.4L19.6 12.4M15.9 12.6L13 19.9C15.1 21.1 19.3 21.1 21.4 19.9L18.5 12.6" stroke="${p.accentGreen}" stroke-width="1.42" fill="${tint(p.accentGreen)}"/>`;
    case 'docs':
      return `<path d="M11.6 16.1C11.6 12.9 13.5 12.3 17.1 12.3C20.7 12.3 22.6 12.9 22.6 16.1C22.6 19.1 20.7 19.8 16.8 19.8L14 22L14.2 19.7C12.3 19.3 11.6 18.3 11.6 16.1Z" stroke="${p.accentBlue}" stroke-width="1.4" fill="${tint(p.accentBlue)}"/><path d="M15.1 15.2L19.1 15.2M15.1 17.4L17.9 17.4" stroke="${ink}" stroke-width="1.25"/>`;
    case 'bin':
      return `<path d="M11.6 12.9C15.2 12.5 19.2 12.6 22.3 13C22.6 15.7 22.5 18.7 22.2 20.9C18.8 21.2 15 21.2 11.7 20.9C11.4 18.6 11.4 15.5 11.6 12.9Z" stroke="${p.accentCoral}" stroke-width="1.4" fill="${tint(p.accentCoral)}"/><ellipse cx="15.1" cy="16.9" rx="1.2" ry="1.8" stroke="${ink}" stroke-width="1.25"/><path d="M18.9 15.2L18.9 18.7" stroke="${ink}" stroke-width="1.3"/>`;
    case 'scripts':
      return `<path d="M11.6 12.9C15.2 12.5 19.2 12.6 22.3 13C22.6 15.7 22.5 18.7 22.2 20.9C18.8 21.2 15 21.2 11.7 20.9C11.4 18.6 11.4 15.5 11.6 12.9Z" stroke="${p.accentOrange}" stroke-width="1.4" fill="${tint(p.accentOrange)}"/><path d="M13.8 15.1L16 16.9L13.8 18.7M17.3 18.9L20.1 18.9" stroke="${ink}" stroke-width="1.35"/>`;
    case 'config':
      return `<circle cx="17.1" cy="16.9" r="2.35" stroke="${p.accentBlue}" stroke-width="1.42" fill="${tint(p.accentBlue)}"/><path d="M17.1 12.2L17.1 14.2M17.1 19.6L17.1 21.6M12.4 16.9L14.4 16.9M19.8 16.9L21.8 16.9M13.8 13.6L15.2 15M19 18.8L20.4 20.2M20.4 13.6L19 15M15.2 18.8L13.8 20.2" stroke="${p.accentBlue}" stroke-width="1.38"/>`;
    case 'ide':
      return `<path d="M11.6 12.7C15.2 12.3 19.2 12.4 22.3 12.8C22.6 15.6 22.5 18.8 22.2 21.1C18.8 21.4 15 21.4 11.7 21.1C11.4 18.6 11.4 15.4 11.6 12.7Z" stroke="${p.accentIndigo}" stroke-width="1.4" fill="${tint(p.accentIndigo)}"/><path d="M14.2 15.4L16.2 17L14.2 18.6M17.5 18.8L20 18.8" stroke="${ink}" stroke-width="1.3"/>`;
    case 'github':
      return `<circle cx="17.1" cy="16.9" r="4.6" stroke="${p.accentPurple}" stroke-width="1.4" fill="${tint(p.accentPurple)}"/><path d="M15.1 13.1L15.9 14.7C16.7 14.5 17.5 14.5 18.3 14.7L19.1 13.1" stroke="${p.accentPurple}" stroke-width="1.25"/><path d="M15.3 18.2C16.2 19.2 18 19.2 18.9 18.2" stroke="${ink}" stroke-width="1.25"/>`;
    case 'dist':
      return `<path d="M12.5 14.6L17.1 12.2L21.7 14.6L21.6 19.6L17.1 22L12.6 19.6Z" stroke="${p.muted}" stroke-width="1.38" fill="${tint(p.muted)}"/><path d="M12.7 14.7L17.1 17L21.5 14.7M17.1 17.1L17.1 21.9" stroke="${p.muted}" stroke-width="1.32"/>`;
    case 'node':
      return `<path d="M17.1 12L21.6 14.5L21.5 19.5L17.1 22L12.7 19.5L12.6 14.5Z" stroke="${p.accentGreen}" stroke-width="1.42" fill="${tint(p.accentGreen)}"/><circle cx="17.1" cy="17" r="1.4" stroke="${p.accentGreen}" stroke-width="1.3"/>`;
    case 'git':
      return `<circle cx="14.3" cy="13.7" r="1.35" stroke="${p.accentCoral}" stroke-width="1.38" fill="${tint(p.accentCoral)}"/><circle cx="14.3" cy="20.1" r="1.35" stroke="${p.accentCoral}" stroke-width="1.38" fill="${tint(p.accentCoral)}"/><circle cx="20.5" cy="16.2" r="1.35" stroke="${p.accentCoral}" stroke-width="1.38" fill="${tint(p.accentCoral)}"/><path d="M14.3 15.1L14.3 18.7M15.7 14C17.8 14.3 18.8 14.9 19.5 15.5" stroke="${p.accentCoral}" stroke-width="1.35"/>`;
    default:
      return '';
  }
}

/**
 * 全部手绘极简线条图标定义（24x24 舒展画布，stroke-width 1.25~1.35，纯线条 fill="none"）
 */
function buildIconSvgs(p) {
  const icons = {
    // 基础文档
    file: sketchPage(
      p.ink,
      `<path d="M7.6 11.4C10.3 11.2 13.4 11.3 15.6 11.5M7.6 14.6C9.9 14.5 11.8 14.5 13.6 14.6M7.6 17.8L11.2 17.7" stroke="${p.muted}" stroke-width="1.2"/>`
    ),
    text: sketchPage(
      p.ink,
      `<path d="M7.6 11.2C10.5 11 13.7 11.1 15.8 11.2M7.6 14.2C10.4 14 13.6 14.1 15.6 14.2M7.6 17.2C9.8 17.1 11.8 17.1 13.4 17.2" stroke="${p.ink}" stroke-width="1.2"/>`
    ),
    log: sketchPage(
      p.muted,
      `<path d="M7.6 11.4L9.2 11.4M11.1 11.4L15.6 11.4M7.6 14.5L9.2 14.5M11.1 14.5L14.8 14.5M7.6 17.6L9.2 17.6M11.1 17.6L15.3 17.6" stroke="${p.accentOrange}" stroke-width="1.2"/>`
    ),

    // 基础文件夹 & 根文件夹统一使用两款参考基础文件夹
    folder: sketchFolder(p.folder, {
      open: false,
      fill: p.isColor ? `${p.folder}20` : 'none',
    }),
    'folder-open': sketchFolder(p.folder, {
      open: true,
      fill: p.isColor ? `${p.folder}20` : 'none',
    }),
    'folder-root': sketchFolder(p.ink, {
      open: false,
      fill: p.isColor ? `${p.ink}18` : 'none',
    }),
    'folder-root-open': sketchFolder(p.ink, {
      open: true,
      fill: p.isColor ? `${p.ink}18` : 'none',
    }),

    // 前端 & Web（基于第 3 个参考 SVG 的舒展曲线笔触）
    html: `
  <path d="M7.1093 16.9997L1.7829 13.707C0.7055 13.0452 0.7459 11.3949 1.8555 10.7936L8.8242 6.9965M16.8905 6.9965L22.2169 10.2892C23.2943 10.955 23.2499 12.6014 22.1443 13.2066L15.1715 16.9997" stroke="${p.accentOrange}" stroke-width="1.32"/>`,
    xml: `
  <path d="M6.8 16.6L1.9 13.6C0.9 13 0.9 11.4 2 10.8L8.1 7.4M17.2 7.4L22.1 10.4C23.1 11 23.1 12.6 22 13.2L15.9 16.6M13.9 5.3L10.1 18.7" stroke="${p.accentOrange}" stroke-width="1.28"/>`,
    vue: `
  <path d="M2.2 4.6C4.4 4.3 6.2 4.4 7.7 4.6C9.3 7.6 10.7 10.1 12 12.4C13.4 10.1 14.8 7.5 16.3 4.6C17.9 4.4 19.8 4.3 21.8 4.6C18.5 10.8 15.2 16.4 12 21.2C8.7 16.3 5.5 10.8 2.2 4.6Z" stroke="${p.accentTeal}" stroke-width="1.3"/>
  <path d="M7.2 4.9C8.9 8.1 10.5 10.8 12 13.5C13.6 10.8 15.2 8 16.8 4.9" stroke="${p.accentGreen}" stroke-width="1.24"/>`,
    react: `
  <circle cx="12" cy="12" r="1.25" stroke="${p.accentCyan}" stroke-width="1.25"/>
  <ellipse cx="12" cy="12" rx="9.8" ry="3.7" stroke="${p.accentCyan}" stroke-width="1.22"/>
  <ellipse cx="12" cy="12" rx="9.8" ry="3.7" transform="rotate(60 12 12)" stroke="${p.accentCyan}" stroke-width="1.22"/>
  <ellipse cx="12" cy="12" rx="9.8" ry="3.7" transform="rotate(120 12 12)" stroke="${p.accentCyan}" stroke-width="1.22"/>`,
    js: `
  <path d="M9.6 5.8C9.4 9.7 9.5 13.7 9.4 16.4C9.3 18.6 7.5 19.6 5.5 19.1C4.1 18.7 3.3 17.5 3.3 16.2" stroke="${p.accentYellow}" stroke-width="1.38"/>
  <path d="M19.8 8.3C18.4 6.1 15.2 5.9 13.7 7.6C12.3 9.2 13.5 10.9 15.8 11.9L17.9 12.8C20.2 13.9 20.6 16.4 18.7 18.1C16.7 19.8 13.2 19.1 12.1 17" stroke="${p.accentYellow}" stroke-width="1.38"/>
  <path d="M2.5 21.3C7.2 21.6 14.5 21.5 21.4 21" stroke="${p.muted}" stroke-width="1.1"/>`,
    ts: `
  <path d="M3.2 6.8C6.2 6.5 9.6 6.5 12.4 6.8M7.8 6.8C7.6 10.8 7.7 15.1 7.9 18.8" stroke="${p.accentBlue}" stroke-width="1.38"/>
  <path d="M20.4 8.5C19 6.4 15.9 6.2 14.5 7.8C13.1 9.4 14.3 11 16.5 12L18.5 12.9C20.7 14 21.1 16.4 19.3 18C17.4 19.6 14.1 19 13 17" stroke="${p.accentBlue}" stroke-width="1.38"/>
  <path d="M2.5 21.3C7.2 21.6 14.5 21.5 21.4 21" stroke="${p.muted}" stroke-width="1.1"/>`,
    dts: `
  <path d="M3.2 6.8C6.2 6.5 9.6 6.5 12.4 6.8M7.8 6.8C7.6 10.8 7.7 15.1 7.9 18.8" stroke="${p.accentCyan}" stroke-width="1.32"/>
  <path d="M20.4 8.5C19 6.4 15.9 6.2 14.5 7.8C13.1 9.4 14.3 11 16.5 12L18.5 12.9C20.7 14 21.1 16.4 19.3 18C17.4 19.6 14.1 19 13 17" stroke="${p.accentCyan}" stroke-width="1.32"/>
  <path d="M2.5 21.3L8.2 21.4M11.2 21.4L16.2 21.3M18.9 21.2L21.5 21.1" stroke="${p.accentBlue}" stroke-width="1.2"/>`,
    css: `
  <path d="M8.7 4.2C7.8 9.2 7 14.5 6.3 19.8M17.5 4.2C16.6 9.2 15.8 14.5 15.1 19.8" stroke="${p.accentBlue}" stroke-width="1.35"/>
  <path d="M3.5 9.2C8.9 8.8 15 8.8 20.6 9.1M2.7 15C8.2 14.7 14.4 14.7 19.9 15" stroke="${p.accentBlue}" stroke-width="1.35"/>`,
    scss: `
  <path d="M18.6 6.6C16.1 4.1 10.8 4.1 8.4 6.3C6.1 8.4 7.7 10.6 11.4 11.7C15.6 12.9 18.2 14.6 16.3 17.5C14.1 20.4 7.5 20.2 4.8 17.1" stroke="${p.accentPink}" stroke-width="1.35"/>
  <path d="M19.8 17.6C18.2 18.4 16.8 19.1 15.4 19.4" stroke="${p.muted}" stroke-width="1.15"/>`,
    vite: `
  <path d="M3.1 4.8C9.2 6.8 15.1 6.7 20.9 4.7C18.2 10.8 15.1 16.4 12.1 21.3C8.8 16.2 5.8 10.7 3.1 4.8Z" stroke="${p.accentPurple}" stroke-width="1.28"/>
  <path d="M13.5 4.4L9.8 10.5L13 10.1L11 15.7L16.1 9L12.8 9.3Z" stroke="${p.accentYellow}" stroke-width="1.2"/>`,
    tailwind: `
  <path d="M2.6 10.2C4.9 5.5 8.9 5.3 11.7 8.4C14.1 11.2 18.1 11.4 21.4 7.3" stroke="${p.accentCyan}" stroke-width="1.35"/>
  <path d="M2.6 16.5C4.9 11.8 8.9 11.6 11.7 14.7C14.1 17.5 18.1 17.7 21.4 13.6" stroke="${p.accentCyan}" stroke-width="1.35"/>`,

    // 后端 & 编程语言
    java: `
  <path d="M5.6 10.5C10.1 10.1 13.7 10.1 17.1 10.5C17.2 13.6 16.7 16.4 15.4 17.9C13.6 19.4 9.1 19.4 7.3 17.9C6 16.4 5.5 13.6 5.6 10.5Z" stroke="${p.accentOrange}" stroke-width="1.3"/>
  <path d="M17.2 11.5C20.2 11.2 20.5 15.6 16.9 15.8" stroke="${p.accentOrange}" stroke-width="1.25"/>
  <path d="M3.8 20.9C8.9 21.5 14.4 21.5 19.3 20.8" stroke="${p.accentCoral}" stroke-width="1.25"/>
  <path d="M9.1 8.1C8.1 6.1 9.9 4.5 9.8 2.6M13.2 8C12.3 6.1 14 4.5 13.8 2.7" stroke="${p.accentBlue}" stroke-width="1.18"/>`,
    kotlin: `
  <path d="M4.2 3.8C9.8 3.6 15.1 3.7 19.8 3.9L11.8 12L19.9 20.1C14.9 20.3 9.4 20.4 4.2 20.1C3.9 14.8 3.9 9.1 4.2 3.8Z" stroke="${p.accentPurple}" stroke-width="1.3"/>
  <path d="M4.4 14.2L14.5 4.1M4.5 19.8L11.8 12.1" stroke="${p.accentOrange}" stroke-width="1.2"/>`,
    python: `
  <path d="M12.1 2.8C15.9 2.7 16.5 4.4 16.5 7.4C16.5 10.1 16.3 11.6 13.6 11.7L9.3 11.8C7.1 11.8 6.8 13.4 6.8 15.5L4.5 15.5C2.7 15.4 2.6 11.5 3.1 9.2C3.6 7.4 5.6 7.4 11.5 7.5" stroke="${p.accentBlue}" stroke-width="1.28"/>
  <path d="M11.9 21.2C8.1 21.3 7.5 19.6 7.5 16.6C7.5 13.9 7.7 12.4 10.4 12.3L14.7 12.2C16.9 12.2 17.2 10.6 17.2 8.5L19.5 8.5C21.3 8.6 21.4 12.5 20.9 14.8C20.4 16.6 18.4 16.6 12.5 16.5" stroke="${p.accentYellow}" stroke-width="1.28"/>
  <circle cx="9.6" cy="5.2" r="0.7" stroke="${p.accentBlue}" stroke-width="1.15"/>
  <circle cx="14.4" cy="18.8" r="0.7" stroke="${p.accentYellow}" stroke-width="1.15"/>`,
    go: `
  <path d="M2.2 9.2L5.9 9.2M1.4 12.1L5.1 12.1M2.8 15L5.7 15" stroke="${p.accentCyan}" stroke-width="1.2"/>
  <path d="M12.4 8.5C10.1 7.7 7.8 9.1 7.4 11.9C7 14.8 9.2 16.5 11.6 15.4C12.7 14.9 13 13.8 13 12.4L10.6 12.4" stroke="${p.accentCyan}" stroke-width="1.32"/>
  <path d="M18.6 8.3C16.3 8.3 15.1 10.1 15.1 12.2C15.1 14.5 16.4 16 18.7 15.9C21 15.8 22.1 14.1 22.1 12C22.1 9.9 20.8 8.3 18.6 8.3Z" stroke="${p.accentCyan}" stroke-width="1.32"/>`,
    rust: `
  <circle cx="12" cy="12" r="8.2" stroke="${p.accentOrange}" stroke-width="1.28" stroke-dasharray="3.1 2.2"/>
  <path d="M9.6 15.6L9.6 8.4L12.9 8.4C14.7 8.4 14.8 11.8 12.8 11.9L9.8 11.9M12.6 12L15 15.6" stroke="${p.ink}" stroke-width="1.28"/>`,
    c: `
  <path d="M16.8 6.8C14.3 4.3 9.7 4.4 7.3 7.3C5.2 9.9 5.3 14.5 7.7 17.1C10.1 19.6 14.5 19.5 16.9 16.9" stroke="${p.accentBlue}" stroke-width="1.4"/>`,
    cpp: `
  <path d="M11.6 7.1C9.5 4.8 5.6 5 3.8 7.7C2.1 10.2 2.2 14.3 4.1 16.7C6.1 19 9.7 18.8 11.6 16.5" stroke="${p.accentBlue}" stroke-width="1.35"/>
  <path d="M15.1 9.8L15.1 14.2M12.9 12L17.3 12M20.1 9.8L20.1 14.2M17.9 12L22.3 12" stroke="${p.accentCyan}" stroke-width="1.25"/>`,
    php: `
  <ellipse cx="12" cy="12" rx="9.8" ry="6.2" stroke="${p.accentPurple}" stroke-width="1.28"/>
  <path d="M6.2 14.7L6.9 9.8L8.6 9.8C9.8 9.8 9.8 12.4 8.3 12.4L6.7 12.4M11.5 9.2L10.8 14.7M11.2 11.8L13.3 11.8L13 14.7M15.4 14.7L16.1 9.8L17.8 9.8C19 9.8 19 12.4 17.5 12.4L15.9 12.4" stroke="${p.accentPurple}" stroke-width="1.15"/>`,
    ruby: `
  <path d="M6.6 4.4C10.2 4.1 14.1 4.1 17.4 4.4L21.4 9.7C18.3 13.7 15.1 17.2 12 20.2C8.8 17.1 5.6 13.6 2.6 9.7Z" stroke="${p.accentCoral}" stroke-width="1.3"/>
  <path d="M3 9.7C9.1 9.4 15.2 9.4 21 9.7M8.2 4.6L12 9.7L15.8 4.6M12 9.8L12 19.9" stroke="${p.accentCoral}" stroke-width="1.15"/>`,
    // 参考图第 2 行最右侧的双层服务器/数据库条（舒展全宽）
    database: `
  <path d="M2.6 6.2C2.6 4.3 4.1 4 6 4L18 4C19.9 4 21.4 4.4 21.4 6.2L21.3 8.4C21.3 10.2 19.9 10.5 18 10.5L6 10.5C4.1 10.5 2.7 10.1 2.6 8.4Z" stroke="${p.accentYellow}" stroke-width="1.28"/>
  <path d="M2.6 15.4C2.6 13.5 4.1 13.2 6 13.2L18 13.2C19.9 13.2 21.4 13.6 21.4 15.4L21.3 17.6C21.3 19.4 19.9 19.7 18 19.7L6 19.7C4.1 19.7 2.7 19.3 2.6 17.6Z" stroke="${p.accentYellow}" stroke-width="1.28"/>
  <circle cx="17.8" cy="7.3" r="1.15" stroke="${p.accentBlue}" stroke-width="1.2"/>
  <circle cx="17.8" cy="16.5" r="1.15" stroke="${p.accentBlue}" stroke-width="1.2"/>`,

    // 数据 & 配置 & 文档
    json: `
  <path d="M9.4 3.6C6.4 3.7 6.3 5.7 6.5 8.4C6.6 10.3 6.2 11.6 3.7 12C6.2 12.4 6.6 13.7 6.5 15.6C6.3 18.3 6.4 20.3 9.4 20.4" stroke="${p.accentYellow}" stroke-width="1.35"/>
  <path d="M14.6 3.6C17.6 3.7 17.7 5.7 17.5 8.4C17.4 10.3 17.8 11.6 20.3 12C17.8 12.4 17.4 13.7 17.5 15.6C17.7 18.3 17.6 20.3 14.6 20.4" stroke="${p.accentYellow}" stroke-width="1.35"/>
  <circle cx="12" cy="9.4" r="0.85" stroke="${p.accentOrange}" stroke-width="1.2"/>
  <circle cx="12" cy="14.6" r="0.85" stroke="${p.accentOrange}" stroke-width="1.2"/>`,
    yaml: `
  <circle cx="4.2" cy="5.8" r="1.05" stroke="${p.accentCoral}" stroke-width="1.2"/>
  <circle cx="4.2" cy="12" r="1.05" stroke="${p.accentCoral}" stroke-width="1.2"/>
  <circle cx="4.2" cy="18.2" r="1.05" stroke="${p.accentCoral}" stroke-width="1.2"/>
  <path d="M7.6 5.8C10.9 5.6 14.5 5.6 18.8 5.9M7.6 12C11.4 11.8 15.9 11.8 20.6 12.1M7.6 18.2C10.4 18 13.1 18 16.5 18.2" stroke="${p.ink}" stroke-width="1.28"/>`,
    config: `
  <circle cx="12" cy="12" r="3.6" stroke="${p.accentPurple}" stroke-width="1.28"/>
  <path d="M12 3.1L12 6.2M12 17.8L12 20.9M3.1 12L6.2 12M17.8 12L20.9 12M5.7 5.7L7.9 7.9M16.1 16.1L18.3 18.3M18.3 5.7L16.1 7.9M7.9 16.1L5.7 18.3" stroke="${p.ink}" stroke-width="1.28"/>`,
    env: `
  <circle cx="7.4" cy="16.4" r="3.9" stroke="${p.accentYellow}" stroke-width="1.3"/>
  <path d="M10.4 13.5L19.6 4.2C20.2 4.7 20.8 5.4 21.1 6.1M16.7 7.2L19 9.5M14.3 9.6L16.1 11.4" stroke="${p.accentYellow}" stroke-width="1.3"/>`,
    markdown: `
  <path d="M2.6 6.2C8.8 5.7 15.4 5.8 21.4 6.2C21.8 10.1 21.7 14.4 21.3 17.8C15.2 18.3 8.6 18.2 2.7 17.8C2.3 14.2 2.3 9.9 2.6 6.2Z" stroke="${p.accentBlue}" stroke-width="1.28"/>
  <path d="M6.1 14.9L6.2 9.1L8.9 12.2L11.6 9.1L11.7 14.9M16.3 9.1L16.3 14.8M14.1 12.8L16.3 15L18.5 12.8" stroke="${p.accentBlue}" stroke-width="1.25"/>`,
    // 参考图右上角星标奖章
    license: `
  <circle cx="12" cy="9.2" r="5.9" stroke="${p.accentYellow}" stroke-width="1.28"/>
  <path d="M12 5.9L13 8.1L15.4 8.4L13.6 10L14.1 12.4L12 11.2L9.9 12.4L10.4 10L8.6 8.4L11 8.1Z" stroke="${p.accentYellow}" stroke-width="1.15"/>
  <path d="M9.1 14.6L8 21.1L12 18.8L16 21.1L14.9 14.6" stroke="${p.accentYellow}" stroke-width="1.25"/>
  <path d="M19.1 4.4L21.1 3.1M19.9 7.3L22 7.1" stroke="${p.accentOrange}" stroke-width="1.2"/>`,
    // 参考图日历 21
    changelog: `
  <path d="M3.2 6.5C8.8 6 15.2 6 20.8 6.5C21.2 11.4 21.1 16.5 20.7 19.9C15.2 20.4 8.8 20.4 3.3 19.9C2.9 16.4 2.9 11.3 3.2 6.5Z" stroke="${p.accentTeal}" stroke-width="1.28"/>
  <path d="M3.4 10.4C9.2 10.1 15 10.1 20.6 10.4" stroke="${p.accentTeal}" stroke-width="1.2"/>
  <circle cx="7.9" cy="5.6" r="1.4" stroke="${p.ink}" stroke-width="1.25"/>
  <circle cx="16.1" cy="5.6" r="1.4" stroke="${p.ink}" stroke-width="1.25"/>
  <path d="M8 13.7C9.4 12.6 10.6 13.4 10.3 14.6C9.9 15.7 8.4 16.5 7.9 17.3L10.9 17.3M14.2 13.6L15.4 13L15.4 17.3" stroke="${p.ink}" stroke-width="1.2"/>`,
    // 参考图气泡
    readme: `
  <path d="M2.6 10.8C2.6 5.6 5.2 4.7 12 4.7C18.8 4.7 21.4 5.6 21.4 10.8C21.4 15.9 18.8 16.8 11.8 16.9L7.4 20.4L7.7 16.8C4 16.4 2.6 14.8 2.6 10.8Z" stroke="${p.accentBlue}" stroke-width="1.28"/>
  <path d="M12 8.7L12 12.1" stroke="${p.accentBlue}" stroke-width="1.3"/>
  <circle cx="12" cy="14.1" r="0.7" stroke="${p.accentBlue}" stroke-width="1.2"/>`,

    // 工程工具 & 包管理 & 版本控制
    package: `
  <path d="M3.6 7.8L12 3.4L20.4 7.8C20.6 11.4 20.6 14.9 20.3 16.6L12 21L3.7 16.6C3.4 14.9 3.4 11.4 3.6 7.8Z" stroke="${p.accentGreen}" stroke-width="1.28"/>
  <path d="M3.9 8L12 12.2L20.1 8M12 12.3L12 20.8M7.8 5.6L16 10" stroke="${p.accentGreen}" stroke-width="1.18"/>`,
    lock: `
  <path d="M5.1 10.8C9.8 10.3 14.4 10.3 18.9 10.8C19.3 14.5 19.2 18 18.8 20.3C14.3 20.8 9.6 20.8 5.2 20.3C4.8 18 4.8 14.5 5.1 10.8Z" stroke="${p.muted}" stroke-width="1.28"/>
  <path d="M7.8 10.7L7.8 7.5C7.8 4.3 9.7 3.1 12 3.1C14.3 3.1 16.2 4.3 16.2 7.5L16.2 10.7" stroke="${p.muted}" stroke-width="1.28"/>
  <path d="M12 14.6L12 16.7" stroke="${p.accentOrange}" stroke-width="1.35"/>`,
    git: `
  <circle cx="6.8" cy="5.5" r="2.1" stroke="${p.accentCoral}" stroke-width="1.28"/>
  <circle cx="6.8" cy="18.5" r="2.1" stroke="${p.accentCoral}" stroke-width="1.28"/>
  <circle cx="17.5" cy="9.8" r="2.1" stroke="${p.accentCoral}" stroke-width="1.28"/>
  <path d="M6.8 7.7L6.8 16.3M8.9 5.9C13.5 6.3 15.1 7.1 16.2 8.1" stroke="${p.accentCoral}" stroke-width="1.28"/>`,
    docker: `
  <path d="M2.2 13.4C8.9 13.2 15.1 13 20.5 12.5C21.6 12.3 22 10.8 21.1 10C20.2 10.4 19.6 11.2 19.4 12.1C18.5 17.5 12.2 18.9 7.2 18.2C3.8 17.7 2.4 15.8 2.2 13.4Z" stroke="${p.accentBlue}" stroke-width="1.28"/>
  <path d="M5.7 10.3L8.2 10.3L8.2 12.6M9.5 10.3L12 10.3L12 12.6M13.3 10.3L15.8 10.3L15.8 12.6M9.5 7.4L12 7.4L12 9.7M13.3 7.4L15.8 7.4L15.8 9.7" stroke="${p.accentCyan}" stroke-width="1.18"/>`,
    shell: `
  <path d="M2.8 4.8C8.9 4.3 15.3 4.3 21.2 4.8C21.6 9.8 21.5 15.2 21.1 19.2C15.1 19.7 8.8 19.7 2.9 19.2C2.5 15.1 2.5 9.8 2.8 4.8Z" stroke="${p.accentGreen}" stroke-width="1.28"/>
  <path d="M6.9 9.2L10.6 12L6.9 14.8M12.5 15L17.1 15" stroke="${p.ink}" stroke-width="1.3"/>`,
    eslint: `
  <path d="M12 2.9L20.1 7.5L20 16.5L12 21.1L4 16.5L3.9 7.5Z" stroke="${p.accentPurple}" stroke-width="1.28"/>
  <path d="M12 7.5L15.9 9.7L15.9 14.3L12 16.5L8.1 14.3L8.1 9.7Z" stroke="${p.accentBlue}" stroke-width="1.2"/>`,
    prettier: `
  <path d="M4.2 5.6L15.6 5.6M4.2 9.8L12.1 9.8M4.2 14L17.9 14M4.2 18.2L10.2 18.2" stroke="${p.accentTeal}" stroke-width="1.35"/>
  <path d="M15.1 9.8L19.6 9.8M13.4 18.2L17.3 18.2" stroke="${p.accentPink}" stroke-width="1.35"/>`,
    // 参考图第 1 行第 3 个铅笔
    pencil: `
  <path d="M15.7 3.7C17 3.2 18.2 3.8 19.2 4.8C20.2 5.8 20.8 7 20.3 8.3L9.5 19.1L3.9 20.4L5.2 14.8Z" stroke="${p.accentOrange}" stroke-width="1.28"/>
  <path d="M13.6 5.9L18.1 10.4M5.6 15L9.1 18.5" stroke="${p.ink}" stroke-width="1.15"/>`,
    tsconfig: `
  <path d="M2.8 6.8C5.6 6.5 8.8 6.5 11.4 6.8M7.1 6.8C6.9 10.6 7 14.6 7.2 18.2" stroke="${p.accentBlue}" stroke-width="1.32"/>
  <circle cx="16.4" cy="14" r="3" stroke="${p.accentCyan}" stroke-width="1.22"/>
  <path d="M16.4 9.5L16.4 10.9M16.4 17.1L16.4 18.5M11.9 14L13.3 14M19.5 14L20.9 14" stroke="${p.accentCyan}" stroke-width="1.2"/>`,
    // 参考图第 2 行第 1 个纸飞机
    http: `
  <path d="M2.4 11.9C8.6 9.1 15.1 6.4 21.4 4.1C19.5 9.8 17.7 15.1 16 19.9L11.5 14.5Z" stroke="${p.accentTeal}" stroke-width="1.28"/>
  <path d="M21 4.4L10 13.9L10.6 18.5L13.1 15.8" stroke="${p.accentBlue}" stroke-width="1.18"/>`,

    // 媒体 & 资源
    image: `
  <path d="M2.8 4.8C8.9 4.3 15.3 4.3 21.2 4.8C21.6 9.8 21.5 15.2 21.1 19.2C15.1 19.7 8.8 19.7 2.9 19.2C2.5 15.1 2.5 9.8 2.8 4.8Z" stroke="${p.accentPink}" stroke-width="1.28"/>
  <circle cx="8.6" cy="9.1" r="1.55" stroke="${p.accentYellow}" stroke-width="1.2"/>
  <path d="M4.2 17.4L9.2 12.2L12.7 15.4L15.6 12L19.6 17.2" stroke="${p.accentPink}" stroke-width="1.25"/>`,
    svg: `
  <path d="M4.1 18.4C6.2 7 11.4 6.1 12 6.1C12.6 6.1 17.8 7 19.9 18.4M5.4 6.1L18.6 6.1" stroke="${p.accentYellow}" stroke-width="1.28"/>
  <circle cx="12" cy="6.1" r="1.5" stroke="${p.accentOrange}" stroke-width="1.25"/>
  <circle cx="4.1" cy="18.4" r="1.4" stroke="${p.accentYellow}" stroke-width="1.2"/>
  <circle cx="19.9" cy="18.4" r="1.4" stroke="${p.accentYellow}" stroke-width="1.2"/>`,
    font: `
  <path d="M3.6 18.8L8.4 5.2L13.2 18.8M5.4 14.2L11.4 14.2" stroke="${p.accentCoral}" stroke-width="1.32"/>
  <path d="M15.4 12.2C17.2 10.7 19.4 11.3 19.6 13.6L19.6 18.8M19.5 15.2C15.8 14.8 14.8 16.5 15.2 18C15.6 19.2 17.8 19.1 19.5 17.7" stroke="${p.ink}" stroke-width="1.25"/>`,
    // 参考图第 2 行第 2 个麦克风
    audio: `
  <path d="M9.1 6.7C9.1 3.7 10.3 2.9 12 2.9C13.7 2.9 14.9 3.7 14.9 6.7L14.9 11.8C14.9 14.5 13.7 15.3 12 15.3C10.3 15.3 9.1 14.5 9.1 11.8Z" stroke="${p.accentPurple}" stroke-width="1.28"/>
  <path d="M6.3 11.4C6.5 16.8 9.2 18 12 18C14.8 18 17.5 16.8 17.7 11.4M12 18.1L12 21.1M8.6 21.2L15.4 21.2" stroke="${p.accentPurple}" stroke-width="1.28"/>`,
    video: `
  <path d="M2.8 5.2C8.9 4.7 15.3 4.7 21.2 5.2C21.6 10 21.5 14.8 21.1 18.8C15.1 19.3 8.8 19.3 2.9 18.8C2.5 14.8 2.5 10 2.8 5.2Z" stroke="${p.accentCoral}" stroke-width="1.28"/>
  <path d="M9.6 8.6L16.3 12L9.6 15.4Z" stroke="${p.accentCoral}" stroke-width="1.25"/>`,
    archive: `
  <path d="M4.2 3.8C9.3 3.4 14.7 3.4 19.8 3.8C20.2 9.2 20.1 15 19.7 20.1C14.6 20.6 9.3 20.6 4.3 20.1C3.9 15 3.9 9.2 4.2 3.8Z" stroke="${p.accentOrange}" stroke-width="1.28"/>
  <path d="M12 4L12 14.2" stroke="${p.accentYellow}" stroke-width="1.3" stroke-dasharray="1.6 2"/>
  <path d="M10.1 14.1C11.4 13.9 12.6 13.9 13.9 14.1L13.8 17.4C12.6 17.6 11.4 17.6 10.2 17.4Z" stroke="${p.ink}" stroke-width="1.2"/>`,
    pdf: sketchPage(
      p.accentCoral,
      `<path d="M8.4 14.9C11.4 10.6 14.1 11.1 14.8 14.6C13.1 16.5 9.8 16.3 8.4 14.9Z" stroke="${p.accentCoral}" stroke-width="1.2"/>`
    ),
  };

  // 语义化文件夹：按类别赋予柔和色相与淡彩填充 + 右下角大号手绘徽标，一眼区分各类目录
  const folderTypes = [
    ['src', p.accentTeal],
    ['html', p.accentCoral],
    ['components', p.accentYellow],
    ['views', p.accentCoral],
    ['layout', p.accentOrange],
    ['api', p.accentGreen],
    ['public', p.accentGreen],
    ['utils', p.accentOrange],
    ['lib', p.accentPurple],
    ['plugins', p.accentOrange],
    ['assets', p.accentPink],
    ['styles', p.accentBlue],
    ['hooks', p.accentCyan],
    ['store', p.accentYellow],
    ['router', p.accentTeal],
    ['test', p.accentGreen],
    ['docs', p.accentBlue],
    ['bin', p.accentCoral],
    ['scripts', p.accentOrange],
    ['config', p.accentBlue],
    ['ide', p.accentIndigo],
    ['github', p.accentPurple],
    ['dist', p.muted],
    ['node', p.accentGreen],
    ['git', p.accentCoral],
  ];

  for (const [name, stroke] of folderTypes) {
    const fill = p.isColor ? `${stroke}22` : 'none';
    icons[`folder-${name}`] = sketchFolder(stroke, {
      open: false,
      fill,
      badge: folderCornerBadge(name, p),
    });
    icons[`folder-${name}-open`] = sketchFolder(stroke, {
      open: true,
      fill,
      badge: folderCornerBadge(name, p),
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
    'folder-html', 'folder-html-open',
    'folder-components', 'folder-components-open',
    'folder-views', 'folder-views-open',
    'folder-layout', 'folder-layout-open',
    'folder-api', 'folder-api-open',
    'folder-public', 'folder-public-open',
    'folder-utils', 'folder-utils-open',
    'folder-lib', 'folder-lib-open',
    'folder-plugins', 'folder-plugins-open',
    'folder-assets', 'folder-assets-open',
    'folder-styles', 'folder-styles-open',
    'folder-hooks', 'folder-hooks-open',
    'folder-store', 'folder-store-open',
    'folder-router', 'folder-router-open',
    'folder-test', 'folder-test-open',
    'folder-docs', 'folder-docs-open',
    'folder-bin', 'folder-bin-open',
    'folder-scripts', 'folder-scripts-open',
    'folder-config', 'folder-config-open',
    'folder-ide', 'folder-ide-open',
    'folder-github', 'folder-github-open',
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
      html: `folder-html${suffix}`,
      components: `folder-components${suffix}`,
      component: `folder-components${suffix}`,
      ui: `folder-components${suffix}`,
      widgets: `folder-components${suffix}`,
      views: `folder-views${suffix}`,
      view: `folder-views${suffix}`,
      pages: `folder-views${suffix}`,
      layout: `folder-layout${suffix}`,
      layouts: `folder-layout${suffix}`,
      api: `folder-api${suffix}`,
      apis: `folder-api${suffix}`,
      service: `folder-api${suffix}`,
      services: `folder-api${suffix}`,
      controller: `folder-api${suffix}`,
      controllers: `folder-api${suffix}`,
      utils: `folder-utils${suffix}`,
      util: `folder-utils${suffix}`,
      helpers: `folder-utils${suffix}`,
      common: `folder-utils${suffix}`,
      shared: `folder-utils${suffix}`,
      lib: `folder-lib${suffix}`,
      libs: `folder-lib${suffix}`,
      plugins: `folder-plugins${suffix}`,
      plugin: `folder-plugins${suffix}`,
      assets: `folder-assets${suffix}`,
      static: `folder-assets${suffix}`,
      media: `folder-assets${suffix}`,
      images: `folder-assets${suffix}`,
      img: `folder-assets${suffix}`,
      icons: `folder-assets${suffix}`,
      public: `folder-public${suffix}`,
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
      bin: `folder-bin${suffix}`,
      tools: `folder-scripts${suffix}`,
      config: `folder-config${suffix}`,
      configs: `folder-config${suffix}`,
      '.vscode': `folder-ide${suffix}`,
      '.idea': `folder-ide${suffix}`,
      '.github': `folder-github${suffix}`,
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
      html: `folder-html-open${suffix}`,
      components: `folder-components-open${suffix}`,
      component: `folder-components-open${suffix}`,
      ui: `folder-components-open${suffix}`,
      widgets: `folder-components-open${suffix}`,
      views: `folder-views-open${suffix}`,
      view: `folder-views-open${suffix}`,
      pages: `folder-views-open${suffix}`,
      layout: `folder-layout-open${suffix}`,
      layouts: `folder-layout-open${suffix}`,
      api: `folder-api-open${suffix}`,
      apis: `folder-api-open${suffix}`,
      service: `folder-api-open${suffix}`,
      services: `folder-api-open${suffix}`,
      controller: `folder-api-open${suffix}`,
      controllers: `folder-api-open${suffix}`,
      utils: `folder-utils-open${suffix}`,
      util: `folder-utils-open${suffix}`,
      helpers: `folder-utils-open${suffix}`,
      common: `folder-utils-open${suffix}`,
      shared: `folder-utils-open${suffix}`,
      lib: `folder-lib-open${suffix}`,
      libs: `folder-lib-open${suffix}`,
      plugins: `folder-plugins-open${suffix}`,
      plugin: `folder-plugins-open${suffix}`,
      assets: `folder-assets-open${suffix}`,
      static: `folder-assets-open${suffix}`,
      media: `folder-assets-open${suffix}`,
      images: `folder-assets-open${suffix}`,
      img: `folder-assets-open${suffix}`,
      icons: `folder-assets-open${suffix}`,
      public: `folder-public-open${suffix}`,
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
      bin: `folder-bin-open${suffix}`,
      tools: `folder-scripts-open${suffix}`,
      config: `folder-config-open${suffix}`,
      configs: `folder-config-open${suffix}`,
      '.vscode': `folder-ide-open${suffix}`,
      '.idea': `folder-ide-open${suffix}`,
      '.github': `folder-github-open${suffix}`,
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
      '.env.staging': `env${suffix}`,
      '.env.test': `env${suffix}`,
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
    `[图标重构完成] 微彩手绘 (${colorCount} 枚 SVG), 单色手绘 Dark (${monoDarkCount} 枚 SVG) + Light (${monoLightCount} 枚 SVG)`
  );
}

main();
