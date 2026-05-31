import type { ImageFnControlProps } from '../types'
import { buildHistogram } from '.'

export function HistogramControl({ source, onResult }: ImageFnControlProps) {
  return (
    <button type="button" className="fn-btn" onClick={() => onResult(buildHistogram(source))}>
      Гистограмма
    </button>
  )
}
