// Mist Dark 主题预览样例（TypeScript）
interface ThemePalette {
  readonly name: string;
  background: string;
  accent: string;
  isDark: boolean;
}

const DEFAULT_PALETTE: ThemePalette = {
  name: 'Mist Dark',
  background: '#1e222b',
  accent: '#7aa2f7',
  isDark: true,
};

export class ThemePreviewer {
  private readonly items: ThemePalette[] = [DEFAULT_PALETTE];

  constructor(private readonly maxCount: number = 10) {}

  public findByName(keyword: string): ThemePalette | undefined {
    const pattern = new RegExp(`^${keyword}`, 'i');
    return this.items.find((item) => pattern.test(item.name));
  }

  public summary(): string {
    const active = this.items[0];
    return `主题：${active.name}（背景 ${active.background}，上限 ${this.maxCount}）`;
  }
}
