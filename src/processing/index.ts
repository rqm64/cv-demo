export type { ImageFn } from './types'
export { toGrayscale } from './grayscale'
export { adjustImage } from './adjust'
export { buildHistogram } from './histogram'
export { sharpen } from './sharpen'
export { motionBlur } from './motionBlur'
export { medianFilter } from './median'
export { canny } from './canny'
export { roberts } from './roberts'

import { adjustImage } from './adjust'
import { canny } from './canny'
import { toGrayscale } from './grayscale'
import { buildHistogram } from './histogram'
import { medianFilter } from './median'
import { motionBlur } from './motionBlur'
import { roberts } from './roberts'
import { sharpen } from './sharpen'

export const imageFunctions = [
  { id: 'grayscale', label: 'Оттенки серого', fn: toGrayscale },
  { id: 'adjust', label: 'Яркость / насыщенность / контраст', fn: adjustImage },
  { id: 'histogram', label: 'Гистограмма', fn: buildHistogram },
  { id: 'sharpen', label: 'Повышение резкости', fn: sharpen },
  { id: 'motionBlur', label: 'Размытие в движении', fn: motionBlur },
  { id: 'median', label: 'Медианная фильтрация', fn: medianFilter },
  { id: 'canny', label: 'Canny', fn: canny },
  { id: 'roberts', label: 'Робертс', fn: roberts },
] as const
