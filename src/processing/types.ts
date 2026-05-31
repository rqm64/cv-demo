import type { ComponentType } from 'react'

export type ImageFn = (source: ImageData) => ImageData

export type ImageFnControlProps = {
  source: ImageData
  onResult: (result: ImageData) => void
}

export type ImageFnEntry = {
  id: string
  Control: ComponentType<ImageFnControlProps>
}
