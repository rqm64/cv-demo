function clamp(value: number): number {
  return Math.max(0, Math.min(255, value))
}

export function sharpenImage(source: ImageData, amount: number): ImageData {
  const { width, height } = source
  const src = source.data
  const output = new ImageData(width, height)
  const dst = output.data

  // Если интенсивность равна 0, просто копируем оригинал и выходим
  if (amount === 0) {
    dst.set(src)
    return output
  }

  const strength = amount / 100
  const rowStride = width * 4

  // Попиксельно обходим всё изображение по вертикали и горизонтали.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Вычисляем индекс текущего пикселя (каждый пиксель занимает 4 байта: R, G, B, A)
      const i = (y * width + x) * 4

      // Пиксели на самых краях кадра оставляем без изменений, так как у них нет всех соседей
      if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
        dst[i] = src[i]
        dst[i + 1] = src[i + 1]
        dst[i + 2] = src[i + 2]
        dst[i + 3] = src[i + 3]
        continue
      }

      // Вычисляем индексы соседних пикселей (сверху, снизу, слева, справа)
      const top = i - rowStride
      const bottom = i + rowStride
      const left = i - 4
      const right = i + 4

      for (let c = 0; c < 3; c++) {
        const center = src[i + c]
        // Вычисляем лапласиан (оператор Лапласа)
        // Считаем разницу между текущим пикселем и его четырьмя соседями.
        // Это позволяет найти резкие переходы цветов (границы объектов).
        const laplacian =
          4 * center - src[top + c] - src[bottom + c] - src[left + c] - src[right + c]
        // Прибавляем найденные границы к оригинальному цвету с учетом силы эффекта.
        // Функция clamp удерживает значение в допустимом диапазоне байта (от 0 до 255).
        dst[i + c] = clamp(center + strength * laplacian)
      }
      // Прозрачность (Альфа-канал) копируем без изменений
      dst[i + 3] = src[i + 3]
    }
  }

  return output
}
