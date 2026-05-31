import { useState } from 'react'
import type { ImageFnControlProps } from '../types'
import { adjustImage } from '.'

export function AdjustControl({ source, onResult }: ImageFnControlProps) {
  const [brightness, setBrightness] = useState(0)
  const [contrast, setContrast] = useState(0)
  const [saturation, setSaturation] = useState(0)

  const apply = (b: number, c: number, s: number) => {
    onResult(adjustImage(source, b, c, s))
  }

  return (
    <div className="fn-control">
      <label className="fn-control__row">
        Яркость
        <input
          type="range"
          min={-100}
          max={100}
          value={brightness}
          onChange={(e) => {
            const value = Number(e.target.value)
            setBrightness(value)
            apply(value, contrast, saturation)
          }}
        />
      </label>
      <label className="fn-control__row">
        Контраст
        <input
          type="range"
          min={-100}
          max={100}
          value={contrast}
          onChange={(e) => {
            const value = Number(e.target.value)
            setContrast(value)
            apply(brightness, value, saturation)
          }}
        />
      </label>
      <label className="fn-control__row">
        Насыщенность
        <input
          type="range"
          min={-100}
          max={100}
          value={saturation}
          onChange={(e) => {
            const value = Number(e.target.value)
            setSaturation(value)
            apply(brightness, contrast, value)
          }}
        />
      </label>
    </div>
  )
}
