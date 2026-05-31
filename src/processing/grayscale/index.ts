import type { ImageFn } from '../types'

export const toGrayscale: ImageFn = (source) => {
  const output = new ImageData(source.width, source.height)
  const sourcePixels = source.data
  const outputPixels = output.data

  // Перебираем пиксели, смещаясь на 4 значения за шаг (для каналов R, G, B, A)
  for (let pixelIndex = 0; pixelIndex < sourcePixels.length; pixelIndex += 4) {
    const red = sourcePixels[pixelIndex]
    const green = sourcePixels[pixelIndex + 1]
    const blue = sourcePixels[pixelIndex + 2]
    // Вычисляем серый цвет по стандарту BT.709
    const gray = 0.2126 * red + 0.7152 * green + 0.0722 * blue

    // Записываем вычисленное серое значение в красный, зеленый и синий каналы нового пикселя
    outputPixels[pixelIndex] = outputPixels[pixelIndex + 1] = outputPixels[pixelIndex + 2] = gray
    // Копируем значение прозрачности (альфа-канал) из исходного пикселя без изменений
    outputPixels[pixelIndex + 3] = sourcePixels[pixelIndex + 3]
  }

  return output
}
