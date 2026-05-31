function clamp(value: number): number {
  return Math.max(0, Math.min(255, value))
}

export function adjustImage(
  source: ImageData,
  brightness: number,
  contrast: number,
  saturation: number,
): ImageData {
  const output = new ImageData(source.width, source.height)
  const src = source.data
  const dst = output.data

  // Переводим инпут (-100...100) в технические коэффициенты
  const brightnessOffset = brightness * 2.55 // Сдвиг цвета (макс. на 255 единиц)
  const contrastFactor = (100 + contrast) / 100 // Множитель контраста (1.0 = без изменений)
  const saturationFactor = (100 + saturation) / 100 // Множитель насыщенности (1.0 = без изменений)

  // Проходим по каждому пикселю изображения (R, G, B, Альфа)
  for (let i = 0; i < src.length; i += 4) {
    // Яркость: прибавляем смещение к каждому цвету
    let r = src[i] + brightnessOffset
    let g = src[i + 1] + brightnessOffset
    let b = src[i + 2] + brightnessOffset

    // Контраст: отдаляем или приближаем цвет к среднему серому (128)
    r = (r - 128) * contrastFactor + 128
    g = (g - 128) * contrastFactor + 128
    b = (b - 128) * contrastFactor + 128

    // Насыщенность: вычисляем серый цвет и смешиваем с исходным цветом
    const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b // Создаем "черно-белую копию" пикселя
    // (r - gray) — это разница между цветным каналом и серым цветом.
    // Если умножить эту разницу на 0 — цвет исчезнет, пиксель станет серым.
    // Если умножить на 2 — разница увеличится, цвет станет в два раза насыщеннее.
    r = gray + (r - gray) * saturationFactor
    g = gray + (g - gray) * saturationFactor
    b = gray + (b - gray) * saturationFactor

    dst[i] = clamp(r)
    dst[i + 1] = clamp(g)
    dst[i + 2] = clamp(b)
    dst[i + 3] = src[i + 3]
  }

  return output
}
