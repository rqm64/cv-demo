import type { ImageFn } from '../types'

// Порог чувствительности
// Пиксели с градиентом выше этого значения станут белыми (границами).
const THRESHOLD = 100

export const canny: ImageFn = (source) => {
  const { width: w, height: h, data: src } = source
  const output = new ImageData(w, h)
  const dst = output.data

  // Получаем яркость пикселя
  const getLum = (x: number, y: number) => {
    const i = (y * w + x) * 4
    return 0.2126 * src[i] + 0.7152 * src[i + 1] + 0.0722 * src[i + 2]
  }

  // Проходим по каждому пикселю изображения по вертикали и горизонтали
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Получаем яркость окружающих пикселей (матрица 3x3 вокруг текущего пикселя)
      // t - top (верх), m - middle (середина), b - bottom (низ)
      // l - left (лево), c - center (центр), r - right (право)      
      const tl = getLum(x - 1, y - 1), tr = getLum(x + 1, y - 1)
      const ml = getLum(x - 1, y),     mr = getLum(x + 1, y)
      const bl = getLum(x - 1, y + 1), br = getLum(x + 1, y + 1)
      const tc = getLum(x, y - 1),     bc = getLum(x, y + 1)

      // Собель: Вычисляем горизонтальный (gx) и вертикальный (gy) градиенты яркости.
      // Эти формулы подсвечивают резкие изменения цвета по осям X и Y.
      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br

      // Находим общую силу градиента (длину вектора) через гипотенузу: Math.sqrt(gx*gx + gy*gy)
      // Если сила изменения цвета больше порога — это граница (255, белый), иначе — фон (0, черный)
      const val = Math.hypot(gx, gy) >= THRESHOLD ? 255 : 0
      
      // Вычисляем индекс текущего пикселя в результирующем массиве RGBA
      const idx = (y * w + x) * 4
      // Записываем одинаковое значение в каналы R, G и B для получения черно-белого эффекта
      dst[idx] = dst[idx + 1] = dst[idx + 2] = val
      dst[idx + 3] = 255 // Альфа-канал (непрозрачный)
    }
  }

  return output
}
