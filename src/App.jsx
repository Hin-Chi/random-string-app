import React, { useState, useCallback, useEffect } from 'react'

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const NUMBERS = '0123456789'
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>/?'

function buildCharset({ useLower, useUpper, useNumbers, useSymbols }) {
  let set = ''
  if (useLower) set += LOWERCASE
  if (useUpper) set += UPPERCASE
  if (useNumbers) set += NUMBERS
  if (useSymbols) set += SYMBOLS
  return set || LOWERCASE
}

export default function App() {
  const [length, setLength] = useState(12)
  const [useLower, setUseLower] = useState(true)
  const [useUpper, setUseUpper] = useState(true)
  const [useNumbers, setUseNumbers] = useState(true)
  const [useSymbols, setUseSymbols] = useState(false)
  const [result, setResult] = useState('')
  const [autoGenerate, setAutoGenerate] = useState(true)

  // memoized generator so it's stable across renders
  const generate = useCallback(() => {
    const charset = buildCharset({ useLower, useUpper, useNumbers, useSymbols })
    let out = ''
    const max = charset.length
    for (let i = 0; i < Math.max(1, Number(length)); i += 1) {
      const idx = Math.floor(Math.random() * max)
      out += charset[idx]
    }
    setResult(out)
    return out
  }, [length, useLower, useUpper, useNumbers, useSymbols])

  // generate once on mount and optionally when options change
  useEffect(() => {
    if (autoGenerate) {
      generate()
    }
  }, [generate, autoGenerate])

  function handleCopy() {
    if (!result) return
    navigator.clipboard?.writeText(result)
  }

  return (
    <div className="app">
      <h1>Random String Generator</h1>

      <div className="controls">
        <label>
          Length:
          <input
            type="number"
            min="1"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </label>

        <label>
          <input
            type="checkbox"
            checked={useLower}
            onChange={(e) => setUseLower(e.target.checked)}
          />
          Lowercase
        </label>

        <label>
          <input
            type="checkbox"
            checked={useUpper}
            onChange={(e) => setUseUpper(e.target.checked)}
          />
          Uppercase
        </label>

        <label>
          <input
            type="checkbox"
            checked={useNumbers}
            onChange={(e) => setUseNumbers(e.target.checked)}
          />
          Numbers
        </label>

        <label>
          <input
            type="checkbox"
            checked={useSymbols}
            onChange={(e) => setUseSymbols(e.target.checked)}
          />
          Symbols
        </label>

        <label>
          <input
            type="checkbox"
            checked={autoGenerate}
            onChange={(e) => setAutoGenerate(e.target.checked)}
          />
          Auto-generate on change
        </label>

        <div className="buttons">
          <button onClick={generate}>Generate</button>
          <button onClick={handleCopy} disabled={!result}>
            Copy
          </button>
        </div>
      </div>

      <div className="output">
        <textarea readOnly value={result} rows="4" />
      </div>
      <footer className="attribution">
        <small>Uses React hooks: useState, useCallback, useEffect</small>
      </footer>
    </div>
  )
}

