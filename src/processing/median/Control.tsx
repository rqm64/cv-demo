import { useState } from 'react'
import type { ImageFnControlProps } from '../types'
import { medianFilterImage } from '.'

export function MedianControl({ source, onResult }: ImageFnControlProps) {
  const [amount, setAmount] = useState(0)

  return (
    <div className="fn-control">
      <label className="fn-control__row">
        Медианная фильтрация
        <input
          type="range"
          min={0}
          max={100}
          value={amount}
          onChange={(e) => {
            const value = Number(e.target.value)
            setAmount(value)
            onResult(medianFilterImage(source, value))
          }}
        />
      </label>
    </div>
  )
}
