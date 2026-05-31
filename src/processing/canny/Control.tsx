import type { ImageFnControlProps } from '../types'
import { canny } from '.'

export function CannyControl({ source, onResult }: ImageFnControlProps) {
  return (
    <button type="button" className="fn-btn" onClick={() => onResult(canny(source))}>
      Кэнни
    </button>
  )
}
