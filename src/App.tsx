import { useEffect, useRef, useState } from 'react'
import './App.css'
import { imageFunctions } from './processing'

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function App() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [resolution, setResolution] = useState<{ width: number; height: number } | null>(null)
  const [activeFn, setActiveFn] = useState<string | null>(null)
  const [resultUrl, setResultUrl] = useState<string | null>(null)

  useEffect(() => {
    setResolution(null)
    setActiveFn(null)
    setResultUrl(null)

    if (!file || !file.type.startsWith('image/')) {
      setPreviewUrl(null)
      return
    }

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFile(event.target.files?.[0] ?? null)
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
              <div className="preview preview--placeholder">Нет превью</div>
            )}
            <p className="file-name">{file.name}</p>
            <p className="file-meta">{formatSize(file.size)}</p>
            {resolution && (
              <p className="file-meta">
                {resolution.width} × {resolution.height} px
              </p>
            )}
          </div>

          <nav className="fn-list">
            {imageFunctions.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`fn-btn${activeFn === id ? ' fn-btn--active' : ''}`}
                onClick={() => {
                  setActiveFn(id)
                  setResultUrl(null)
                }}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="result">
            {resultUrl ? (
              <img src={resultUrl} alt="" className="preview" />
            ) : (
              <div className="preview preview--placeholder">Результат</div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

export default App
