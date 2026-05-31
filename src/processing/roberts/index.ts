import type { ImageFn } from '../types'

// Порог чувствительности для выделения контуров
const THRESHOLD = 30

export const roberts: ImageFn = (source) => {
  const { width: w, height: h, data: src } = source
  const output = new ImageData(w, h)
  const dst = output.data

  // Функция получения яркости пикселя
  const getLum = (x: number, y: number) => {
    // Проверка границ: возвращаем 0, если вышли за пределы изображения
    if (x < 0 || x >= w || y < 0 || y >= h) return 0
    const i = (y * w + x) * 4
    return 0.2126 * src[i] + 0.7152 * src[i + 1] + 0.0722 * src[i + 2]
  }

  // Проходим по пикселям. Цикл идет до w-1 и h-1, 
  // так как оператор Робертса 2х2 заглядывает на 1 пиксель вперед и вниз.
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      
      // Берем текущий пиксель и три его соседа (квадрат 2х2)
      const p00 = getLum(x, y)     // Текущий (центр)
      const p10 = getLum(x + 1, y) // Правый
      const p01 = getLum(x, y + 1) // Нижний
      const p11 = getLum(x + 1, y + 1) // Диагональный нижний-правый

      // Вычисляем перекрестные диагональные градиенты Робертса
      const gx = p00 - p11
      const gy = p10 - p01

      // Находим общую силу градиента и сравниваем с порогом
      const val = Math.hypot(gx, gy) >= THRESHOLD ? 255 : 0
      
      // Записываем результат в выходной массив пикселей
      const idx = (y * w + x) * 4
      dst[idx] = dst[idx + 1] = dst[idx + 2] = val
      dst[idx + 3] = 255 // Альфа-канал (непрозрачный)
    }
  }

  return output
}
