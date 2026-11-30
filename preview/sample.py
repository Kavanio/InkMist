"""Mist Dark 主题预览样例（Python）"""

from dataclasses import dataclass
from typing import Optional


@dataclass(frozen=True)
class ColorToken:
    name: str
    hex_value: str
    contrast_ratio: float = 7.2


def format_token(token: ColorToken, prefix: Optional[str] = None) -> str:
    """格式化颜色信息用于终端输出。"""
    label = f"{prefix}:{token.name}" if prefix else token.name
    if token.contrast_ratio < 4.5:
        return f"[警告] {label} 对比度偏低 ({token.contrast_ratio})"
    return f"[正常] {label} -> {token.hex_value}"


if __name__ == "__main__":
    primary = ColorToken(name="accent", hex_value="#7aa2f7")
    print(format_token(primary, prefix="ui"))
