export function motionBlurImage(source: ImageData, amount: number): ImageData {
  const { width, height } = source
  const src = source.data
  const output = new ImageData(width, height)
  const dst = output.data

  // Если размытие нулевое, просто копируем картинку без изменений
  if (amount === 0) {
    dst.set(src)
    return output
  }

  // Вычисляем радиус размытия (сколько пикселей брать слева и справа)
  const radius = Math.max(1, Math.round((amount / 100) * 30))

  // Проходим по всей сетке пикселей: по вертикали и горизонтали.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Вычисляем индекс текущего пикселя в массиве данных
      const i = (y * width + x) * 4
      // Инициализируем счетчики для суммирования цветов
      let r = 0
      let g = 0
      let b = 0
      let count = 0

      // Собираем цвета соседних пикселей по горизонтали (эффект движения вбок)
      for (let dx = -radius; dx <= radius; dx++) {
        // Вычисляем индекс текущего пикселя
        const nx = x + dx
        // Если пиксель выходит за границы изображения, пропускаем его
        if (nx < 0 || nx >= width) continue
        // Индекс соседнего пикселя
        const j = (y * width + nx) * 4 
        r += src[j] // Суммируем красный цвет
        g += src[j + 1] // Суммируем зеленый цвет
        b += src[j + 2] // Суммируем синий цвет
        count++ // Увеличиваем счетчик
      }

      dst[i] = r / count // Средний красный цвет
      dst[i + 1] = g / count // Средний зеленый цвет
      dst[i + 2] = b / count // Средний синий цвет
      dst[i + 3] = src[i + 3] // Копируем альфа-канал
    }
  }

  return output
}
