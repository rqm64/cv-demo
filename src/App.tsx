import { useRef, useState } from 'react'
import './App.css'
import { imageFunctions } from './processing'
import { formatSize } from './utils/formatSize'
import { imageDataToUrl, loadImageData } from './utils/imageData'

function App() {
  const inputRef = useRef<HTMLInputElement>(null)
  const previewUrlRef = useRef<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [source, setSource] = useState<ImageData | null>(null)
  const [resolution, setResolution] = useState<{ width: number; height: number } | null>(null)
  const [result, setResult] = useState<ImageData | null>(null)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }

    const nextFile = event.target.files?.[0] ?? null
    setFile(nextFile)
    setResolution(null)
    setResult(null)
    setSource(null)

    if (nextFile?.type.startsWith('image/')) {
      const url = URL.createObjectURL(nextFile)
      previewUrlRef.current = url
      setPreviewUrl(url)
      loadImageData(url).then(setSource)
    } else {
      setPreviewUrl(null)
    }
  }

  return (
    <main className="app">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleChange}
      />

      {!file && (
        <button type="button" className="upload-btn" onClick={() => inputRef.current?.click()}>
          Загрузить файл
        </button>
      )}

      {file && (
        <div className="workspace">
          <div className="file-info">
            <div className="preview-box">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={file.name}
                  className="preview"
                  onLoad={(event) => {
                    const { naturalWidth, naturalHeight } = event.currentTarget
                    setResolution({ width: naturalWidth, height: naturalHeight })
                  }}
                />
              ) : (
                <div className="preview--placeholder">Нет превью</div>
              )}
            </div>
            <p className="file-name">{file.name}</p>
            <p className="file-meta">{formatSize(file.size)}</p>
            {resolution && (
              <p className="file-meta">
                {resolution.width} × {resolution.height} px
              </p>
            )}
          </div>

          {source && (
            <nav className="fn-list">
              {imageFunctions.map(({ id, Control }) => (
                <Control key={id} source={source} onResult={setResult} />
              ))}
            </nav>
          )}

          <div className="result">
            <div className="preview-box">
              {result ? (
                <img src={imageDataToUrl(result)} alt="" className="preview" />
              ) : (
                <div className="preview--placeholder">Результат</div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
