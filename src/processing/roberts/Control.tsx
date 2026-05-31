import type { ImageFnControlProps } from '../types'
import { roberts } from '.'

export function RobertsControl({ source, onResult }: ImageFnControlProps) {
  return (
    <button type="button" className="fn-btn" onClick={() => onResult(roberts(source))}>
      Робертс
    </button>
  )
}
