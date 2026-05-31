export type { ImageFn, ImageFnControlProps, ImageFnEntry } from './types'
export { toGrayscale } from './grayscale'
export { adjustImage } from './adjust'
export { buildHistogram } from './histogram'
export { sharpenImage } from './sharpen'
export { motionBlurImage } from './motionBlur'
export { medianFilterImage } from './median'
export { canny } from './canny'
export { roberts } from './roberts'

import { AdjustControl } from './adjust/Control'
import { CannyControl } from './canny/Control'
import { GrayscaleControl } from './grayscale/Control'
import { HistogramControl } from './histogram/Control'
import { MedianControl } from './median/Control'
import { MotionBlurControl } from './motionBlur/Control'
import { RobertsControl } from './roberts/Control'
import { SharpenControl } from './sharpen/Control'
import type { ImageFnEntry } from './types'

export const imageFunctions: ImageFnEntry[] = [
  { id: 'grayscale', Control: GrayscaleControl },
  { id: 'adjust', Control: AdjustControl },
  { id: 'histogram', Control: HistogramControl },
  { id: 'sharpen', Control: SharpenControl },
  { id: 'motionBlur', Control: MotionBlurControl },
  { id: 'median', Control: MedianControl },
  { id: 'canny', Control: CannyControl },
  { id: 'roberts', Control: RobertsControl },
]
