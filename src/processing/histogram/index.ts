import type { ImageFn } from '../types'

const SIZE = 256

export const buildHistogram: ImageFn = (source) => {
  // Инициализация массивов-счетчиков для каждого цветового канала.
  // Размер 256 соответствует количеству возможных уровней яркости (от 0 до 255).
  const red = new Array<number>(256).fill(0)
  const green = new Array<number>(256).fill(0)
  const blue = new Array<number>(256).fill(0)

  const pixels = source.data
  const len = pixels.length

  // Cбор данных 
  for (let i = 0; i < len; i += 4) {
    if (pixels[i + 3] === 0) continue // Пропускаем полностью прозрачные пиксели
    red[pixels[i]]++
    green[pixels[i + 1]]++
    blue[pixels[i + 2]]++
  }

  // Находим максимальное значение в счетчиках для нормализации
  let maxCount = 1
  for (let level = 0; level < 256; level++) {
    maxCount = Math.max(maxCount, red[level], green[level], blue[level])
  }

  const output = new ImageData(SIZE, SIZE)
  const out = output.data

  // Генерация пикселей гистограммы
  for (let x = 0; x < SIZE; x++) {
    // Вычисляем высоту столбиков для текущей координаты X
    // 1. red[x] / maxCount -> Получаем долю от максимума (дробь от 0.0 до 1.0).
    // 2. Math.sqrt(...)    -> Корень. Поднимает вверх слишком низкие столбики, 
    //                        чтобы мелкие детали не превращались в нулевую высоту.
    // 3. * SIZE            -> Переводим относительную долю (0..1) в реальные пиксели экрана.
    // 4. Math.round(...)   -> Округляем до целого числа, так как высота не может быть дробной.
    const rH = Math.round(Math.sqrt(red[x] / maxCount) * SIZE)
    const gH = Math.round(Math.sqrt(green[x] / maxCount) * SIZE)
    const bH = Math.round(Math.sqrt(blue[x] / maxCount) * SIZE)

    // Цикл «y» идет сверху вниз: от 0 (самый верхний пиксель) до SIZE-1 (самый нижний пиксель)
    for (let y = 0; y < SIZE; y++) {
      const fromBottom = SIZE - 1 - y
      const idx = (y * SIZE + x) * 4

      // Делаем темный фон
      let r = 30
      let g = 30
      let b = 30

      // Если текущий 'y' дошел до нижней части, где начинается столбик — красим в 255, иначе 30
      if (fromBottom < rH) r = 255
      if (fromBottom < gH) g = 255
      if (fromBottom < bH) b = 255

      out[idx] = r
      out[idx + 1] = g
      out[idx + 2] = b
      out[idx + 3] = 255 // Альфа-канал непрозрачен
    }
  }

  return output
}