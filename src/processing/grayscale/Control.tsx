import type { ImageFnControlProps } from '../types'
import { toGrayscale } from '.'

export function GrayscaleControl({ source, onResult }: ImageFnControlProps) {
  return (
    <button type="button" className="fn-btn" onClick={() => onResult(toGrayscale(source))}>
      Оттенки серого
    </button>
  )
}
