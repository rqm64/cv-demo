// Вычисляет медианное значение из массива чисел
function median(values: number[], count: number): number {
  const slice = values.slice(0, count) // Копируем только нужное количество элементов
  slice.sort((a, b) => a - b) // Сортируем числа по возрастанию
  return slice[Math.floor(count / 2)] // Возвращаем элемент, который оказался ровно посередине
}

export function medianFilterImage(source: ImageData, amount: number): ImageData {
  const { width, height } = source
  const src = source.data
  const output = new ImageData(width, height)
  const dst = output.data

  // Если интенсивность фильтра равна 0, возвращаем исходное изображение
  if (amount === 0) {
    dst.set(src)
    return output
  }

  // Вычисляем радиус захвата пикселей (от 1 до 4) на основе интенсивности
  const radius = Math.max(1, Math.round((amount / 100) * 4))
  // Общее количество пикселей в квадратном окне фильтра
  const windowSize = (2 * radius + 1) ** 2

  // Временные массивы для хранения цветовых каналов из окна фильтра
  const r = new Array<number>(windowSize)
  const g = new Array<number>(windowSize)
  const b = new Array<number>(windowSize)

  // Проходим по каждому пикселю изображения по вертикали и горизонтали
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      let n = 0

      // Собираем цвета всех соседних пикселей в рамках радиуса
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          // Ограничиваем координаты, чтобы не выйти за края картинки
          const nx = Math.min(width - 1, Math.max(0, x + dx))
          const ny = Math.min(height - 1, Math.max(0, y + dy))
          const j = (ny * width + nx) * 4
          // Записываем значения каналов (красный, зеленый, синий)
          r[n] = src[j]
          g[n] = src[j + 1]
          b[n] = src[j + 2]
          n++
        }
      }
      // Находим медиану для каждого канала и записываем в итоговый пиксель
      dst[i] = median(r, n)
      dst[i + 1] = median(g, n)
      dst[i + 2] = median(b, n)
      dst[i + 3] = src[i + 3] // Копируем альфа-канал без изменений
    }
  }

  return output
}
