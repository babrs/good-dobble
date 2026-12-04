#!/usr/bin/env python3
"""
Бесшовный акварельный паттерн для фона страниц «Символы» и «Правила».

Паттерн строится из периодического шума: сетка случайных значений оборачивается
по кругу (mode='grid-wrap'), поэтому левый край тайла стыкуется с правым,
а верхний — с нижним без шва. Пятна краски складываются слоями с разной
прозрачностью, у краёв добавляется лёгкое затемнение — как у настоящей акварели,
где пигмент садится по контуру капли.

Запуск:  python3 scripts/make-watercolor-tile.py
Результат: static/images/dobble/baikal/watercolor-tile.webp (RGBA, кладётся
поверх градиента: прозрачный фон не перекрывает подложку).
"""

from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, sobel

SIZE = 1200
OUT = Path(__file__).resolve().parent.parent / 'static/images/dobble/baikal/watercolor-tile.webp'

# Палитра сайта: байкальский синий, терракота, шалфей и песок.
PALETTE = [
    ((168, 196, 216), 0.34),   # синий
    ((220, 156, 133), 0.26),   # терракота
    ((184, 200, 168), 0.24),   # шалфей
    ((232, 217, 191), 0.30),   # песок
]


def periodic_noise(cells: int, seed: int, sigma: float) -> np.ndarray:
    """Гладкий шум, который замыкается сам на себя по обеим осям."""
    rng = np.random.default_rng(seed)
    grid = rng.random((cells, cells))

    step = cells / SIZE
    y, x = np.mgrid[0:SIZE, 0:SIZE].astype(np.float64) * step
    coords = np.array([np.mod(y, cells), np.mod(x, cells)])

    noise = map_coordinates(grid, coords, order=3, mode='grid-wrap')
    noise = gaussian_filter(noise, sigma=sigma * SIZE, mode='wrap')
    noise -= noise.min()
    return noise / max(noise.max(), 1e-6)


def smoothstep(edge0: float, edge1: float, values: np.ndarray) -> np.ndarray:
    t = np.clip((values - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3 - 2 * t)


def build() -> Image.Image:
    out_a = np.zeros((SIZE, SIZE), dtype=np.float64)
    out_rgb = np.zeros((SIZE, SIZE, 3), dtype=np.float64)

    for index, (color, strength) in enumerate(PALETTE):
        base = periodic_noise(cells=3 + index, seed=11 + index, sigma=0.035)

        # Каждая «капля» — пересечение двух полей: так край получается рваный,
        # как ободок высохшей краски, а не ровный круг.
        edge_field = periodic_noise(cells=6 + index, seed=41 + index, sigma=0.02)
        threshold = 0.52 + 0.03 * index
        mask = smoothstep(threshold, threshold + 0.16, base) * smoothstep(0.35, 0.6, edge_field)
        mask = gaussian_filter(mask, sigma=SIZE * 0.012, mode='wrap')

        # Затемнение по контуру пятна — эффект «пигмент сел на краю».
        rim = np.hypot(sobel(mask, axis=0, mode='wrap'), sobel(mask, axis=1, mode='wrap'))
        rim = np.clip(rim * 3.2, 0, 1) * mask

        alpha = np.clip(mask * strength * (0.85 + 0.15 * base), 0, 1)
        tint = np.array(color, dtype=np.float64) / 255.0
        tint = tint[None, None, :] * (1 - 0.22 * rim[..., None])

        # Обычное «наложение» слоя поверх уже нарисованного.
        out_rgb = tint * alpha[..., None] + out_rgb * (1 - alpha[..., None])
        out_a = alpha + out_a * (1 - alpha)

    # Фактура бумаги: мелкое периодическое зерно в альфе и в цвете.
    grain = periodic_noise(cells=SIZE // 6, seed=7, sigma=0.0015)
    out_a = np.clip(out_a * (0.9 + 0.12 * grain), 0, 1)
    out_rgb = np.clip(out_rgb * (0.985 + 0.03 * grain[..., None]), 0, 1)

    rgba = np.dstack([out_rgb * 255.0, out_a * 255.0]).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')


def seam_error(tile: Image.Image) -> float:
    """Средняя разница пикселей на стыке — проверка бесшовности."""
    arr = np.asarray(tile, dtype=np.float64)
    left_right = np.abs(arr[:, 0, :] - arr[:, -1, :]).mean()
    top_bottom = np.abs(arr[0, :, :] - arr[-1, :, :]).mean()
    return round((left_right + top_bottom) / 2, 3)


def main() -> None:
    tile = build()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    tile.save(OUT, 'WEBP', quality=86, method=6)

    unfolded = np.asarray(tile, dtype=np.float64)
    print(f'saved {OUT.relative_to(OUT.parents[4])}')
    print(f'size {tile.size[0]}x{tile.size[1]}, {OUT.stat().st_size / 1024:.1f} KB')
    print(f'seam error: {seam_error(tile)} (0 = идеальный стык)')
    # Соседние пиксели внутри тайла различаются не сильнее, чем на стыке?
    inner = np.abs(np.diff(unfolded[:, :, 3], axis=1)).mean()
    print(f'средний перепад внутри тайла: {inner:.3f}')


if __name__ == '__main__':
    main()
