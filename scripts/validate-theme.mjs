import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const hexColorPattern = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

function fail(message) {
  console.error(`[校验失败] ${message}`);
  process.exitCode = 1;
}

function readJson(relativePath) {
  const fullPath = path.join(rootDir, relativePath);
  if (!fs.existsSync(fullPath)) {
    fail(`找不到文件: ${relativePath}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (error) {
    fail(`${relativePath} 不是合法的 JSON: ${error.message}`);
    return null;
  }
}

const pkg = readJson('package.json');
if (!pkg) {
  process.exit(1);
}

for (const field of ['name', 'displayName', 'version', 'publisher', 'engines']) {
  if (!pkg[field]) {
    fail(`package.json 缺少必填字段: ${field}`);
  }
}

const themes = pkg?.contributes?.themes;
if (!Array.isArray(themes) || themes.length === 0) {
  fail('package.json 中 contributes.themes 至少需要包含一个主题定义');
  process.exit(1);
}

for (const themeEntry of themes) {
  if (!themeEntry.label || !themeEntry.uiTheme || !themeEntry.path) {
    fail(`主题条目缺少 label / uiTheme / path: ${JSON.stringify(themeEntry)}`);
    continue;
  }

  const themeJson = readJson(themeEntry.path);
  if (!themeJson) {
    continue;
  }

  if (themeJson.colors && typeof themeJson.colors === 'object') {
    for (const [key, value] of Object.entries(themeJson.colors)) {
      if (typeof value !== 'string' || !hexColorPattern.test(value)) {
        fail(`${themeEntry.path} -> colors["${key}"] 色值格式无效: ${value}`);
      }
    }
  } else {
    fail(`${themeEntry.path} 缺少 colors 对象`);
  }

  if (themeJson.semanticTokenColors && typeof themeJson.semanticTokenColors === 'object') {
    for (const [key, value] of Object.entries(themeJson.semanticTokenColors)) {
      const color = typeof value === 'string' ? value : value?.foreground;
      if (color && !hexColorPattern.test(color)) {
        fail(`${themeEntry.path} -> semanticTokenColors["${key}"] 色值格式无效: ${color}`);
      }
    }
  }

  if (Array.isArray(themeJson.tokenColors)) {
    themeJson.tokenColors.forEach((rule, index) => {
      const fg = rule?.settings?.foreground;
      const bg = rule?.settings?.background;
      if (fg && !hexColorPattern.test(fg)) {
        fail(`${themeEntry.path} -> tokenColors[${index}].settings.foreground 色值格式无效: ${fg}`);
      }
      if (bg && !hexColorPattern.test(bg)) {
        fail(`${themeEntry.path} -> tokenColors[${index}].settings.background 色值格式无效: ${bg}`);
      }
    });
  } else {
    fail(`${themeEntry.path} 缺少 tokenColors 数组`);
  }

  console.log(
    `[校验通过] ${themeEntry.label} (${themeEntry.path}) - colors: ${Object.keys(themeJson.colors).length} 项, tokenColors: ${themeJson.tokenColors.length} 组`
  );
}

const iconThemes = pkg?.contributes?.iconThemes;
if (Array.isArray(iconThemes)) {
  const refKeys = [
    'folderNames',
    'folderNamesExpanded',
    'fileExtensions',
    'fileNames',
    'languageIds',
  ];
  const singleKeys = [
    'file',
    'folder',
    'folderExpanded',
    'rootFolder',
    'rootFolderExpanded',
  ];

  const checkSection = (section, sectionName, iconThemePath, iconDefinitions) => {
    if (!section || typeof section !== 'object') return;
    for (const key of singleKeys) {
      if (section[key] && !iconDefinitions[section[key]]) {
        fail(`${iconThemePath} -> ${sectionName}.${key} 引用了未定义的图标 ID: ${section[key]}`);
      }
    }
    for (const mapKey of refKeys) {
      const mapping = section[mapKey];
      if (!mapping || typeof mapping !== 'object') continue;
      for (const [entryKey, iconId] of Object.entries(mapping)) {
        if (!iconDefinitions[iconId]) {
          fail(`${iconThemePath} -> ${sectionName}.${mapKey}["${entryKey}"] 引用了未定义的图标 ID: ${iconId}`);
        }
      }
    }
  };

  for (const iconEntry of iconThemes) {
    if (!iconEntry.id || !iconEntry.label || !iconEntry.path) {
      fail(`图标主题条目缺少 id / label / path: ${JSON.stringify(iconEntry)}`);
      continue;
    }

    const iconJson = readJson(iconEntry.path);
    if (!iconJson) {
      continue;
    }

    const defs = iconJson.iconDefinitions;
    if (!defs || typeof defs !== 'object' || Object.keys(defs).length === 0) {
      fail(`${iconEntry.path} 缺少 iconDefinitions 定义`);
      continue;
    }

    const themeDir = path.dirname(path.join(rootDir, iconEntry.path));
    for (const [id, def] of Object.entries(defs)) {
      if (!def?.iconPath) {
        fail(`${iconEntry.path} -> iconDefinitions["${id}"] 缺少 iconPath`);
        continue;
      }
      const svgPath = path.resolve(themeDir, def.iconPath);
      if (!fs.existsSync(svgPath)) {
        fail(`${iconEntry.path} -> iconDefinitions["${id}"] 找不到图标文件: ${def.iconPath}`);
      }
    }

    checkSection(iconJson, 'root', iconEntry.path, defs);
    checkSection(iconJson.light, 'light', iconEntry.path, defs);
    checkSection(iconJson.highContrast, 'highContrast', iconEntry.path, defs);

    console.log(
      `[校验通过] ${iconEntry.label} (${iconEntry.path}) - iconDefinitions: ${Object.keys(defs).length} 枚图标`
    );
  }
}

if (pkg.main) {
  const mainPath = path.join(rootDir, pkg.main);
  if (!fs.existsSync(mainPath)) {
    fail(`package.json -> main 入口文件不存在: ${pkg.main}`);
  } else {
    console.log(`[校验通过] 扩展命令入口 (${pkg.main})`);
  }
}

if (!process.exitCode) {
  console.log('所有主题与图标文件校验通过，可以进行本地预览或打包发布。');
}
