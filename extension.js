const vscode = require('vscode');

const CUSTOM_UI_EXT_ID = 'subframe7536.custom-ui-style';

const NATIVE_SETTINGS = {
  'editor.bracketPairColorization.enabled': true,
  'editor.guides.bracketPairs': true,
  'editor.guides.bracketPairsHorizontal': false,
  'editor.guides.highlightActiveBracketPair': true,
  'editor.guides.indentation': false,
  'workbench.tree.indent': 14,
  'workbench.tree.renderIndentGuides': 'always',
  'workbench.tree.enableStickyScroll': true,
  'explorer.compactFolders': false,
};

const RAINBOW_TREE_STYLESHEET = {
  '.monaco-workbench .monaco-tl-indent > .indent-guide': {
    opacity: '0.52',
    transition: 'opacity 0.15s ease',
  },
  '.monaco-workbench .monaco-tl-indent > .indent-guide.active': {
    opacity: '1',
  },
  '.monaco-workbench .monaco-tl-indent > .indent-guide:nth-child(6n + 1)': {
    'border-color': '#f2cd7e !important',
  },
  '.monaco-workbench .monaco-tl-indent > .indent-guide:nth-child(6n + 2)': {
    'border-color': '#27bda4 !important',
  },
  '.monaco-workbench .monaco-tl-indent > .indent-guide:nth-child(6n + 3)': {
    'border-color': '#6cb6ff !important',
  },
  '.monaco-workbench .monaco-tl-indent > .indent-guide:nth-child(6n + 4)': {
    'border-color': '#d48cff !important',
  },
  '.monaco-workbench .monaco-tl-indent > .indent-guide:nth-child(6n + 5)': {
    'border-color': '#f0ab67 !important',
  },
  '.monaco-workbench .monaco-tl-indent > .indent-guide:nth-child(6n + 6)': {
    'border-color': '#f07178 !important',
  },
  '.monaco-workbench .explorer-folders-view .monaco-list-row': {
    'border-radius': '6px',
    margin: '0 6px',
    width: 'calc(100% - 12px) !important',
  },
};

async function applySettings({ withRainbowCss }) {
  const config = vscode.workspace.getConfiguration();

  for (const [key, value] of Object.entries(NATIVE_SETTINGS)) {
    await config.update(key, value, vscode.ConfigurationTarget.Global);
  }

  if (!withRainbowCss) {
    vscode.window.showInformationMessage(
      'InkMist: 已写入原生文件树布局（缩进 14px、常驻竖线、父目录吸顶）与 6 级彩虹括号竖线配置。'
    );
    return;
  }

  const currentSheet = config.get('custom-ui-style.stylesheet') || {};
  const mergedSheet = { ...currentSheet, ...RAINBOW_TREE_STYLESHEET };
  await config.update('custom-ui-style.stylesheet', mergedSheet, vscode.ConfigurationTarget.Global);

  const customUiExt = vscode.extensions.getExtension(CUSTOM_UI_EXT_ID);
  if (customUiExt) {
    const action = await vscode.window.showInformationMessage(
      'InkMist: 已写入 6 级彩虹文件树竖线与微圆角选中行样式，重载 Custom UI Style 后立即生效。',
      '立即重载 UI 样式'
    );
    if (action === '立即重载 UI 样式') {
      await vscode.commands.executeCommand('custom-ui-style.reload');
    }
  } else {
    const action = await vscode.window.showInformationMessage(
      'InkMist: 原生配置与彩虹文件树样式已写入 settings.json；要渲染左侧 6 级彩色竖线，需安装扩展 Custom UI Style。',
      '去安装 Custom UI Style'
    );
    if (action === '去安装 Custom UI Style') {
      await vscode.commands.executeCommand('workbench.extensions.search', CUSTOM_UI_EXT_ID);
    }
  }
}

async function resetSettings() {
  const config = vscode.workspace.getConfiguration();

  for (const key of Object.keys(NATIVE_SETTINGS)) {
    await config.update(key, undefined, vscode.ConfigurationTarget.Global);
  }

  const currentSheet = config.get('custom-ui-style.stylesheet');
  if (currentSheet && typeof currentSheet === 'object') {
    const nextSheet = { ...currentSheet };
    for (const selector of Object.keys(RAINBOW_TREE_STYLESHEET)) {
      delete nextSheet[selector];
    }
    const isEmpty = Object.keys(nextSheet).length === 0;
    await config.update(
      'custom-ui-style.stylesheet',
      isEmpty ? undefined : nextSheet,
      vscode.ConfigurationTarget.Global
    );
  }

  vscode.window.showInformationMessage('InkMist: 已清理并恢复默认文件树与样式配置。');
}

function activate(context) {
  const applyCmd = vscode.commands.registerCommand(
    'inkmist.applyRecommendedSettings',
    async () => {
      const choice = await vscode.window.showQuickPick(
        [
          {
            label: '$(list-tree) 原生文件树与彩虹括号优化（零额外扩展）',
            description: '缩进 14px + 常驻竖线 + 父目录吸顶 + 6 级彩虹括号竖线',
            withRainbowCss: false,
          },
          {
            label: '$(sparkle) 完整增强：包含左侧文件树 6 级彩虹竖线与圆角行高亮',
            description: '额外写入 custom-ui-style.stylesheet（需配合 Custom UI Style）',
            withRainbowCss: true,
          },
        ],
        {
          placeHolder: '选择要应用的 InkMist 界面与文件树优化方案',
          ignoreFocusOut: true,
        }
      );

      if (!choice) return;
      try {
        await applySettings({ withRainbowCss: choice.withRainbowCss });
      } catch (error) {
        vscode.window.showErrorMessage(`InkMist 配置写入失败: ${error.message}`);
      }
    }
  );

  const resetCmd = vscode.commands.registerCommand(
    'inkmist.resetRecommendedSettings',
    async () => {
      try {
        await resetSettings();
      } catch (error) {
        vscode.window.showErrorMessage(`InkMist 配置清理失败: ${error.message}`);
      }
    }
  );

  context.subscriptions.push(applyCmd, resetCmd);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
