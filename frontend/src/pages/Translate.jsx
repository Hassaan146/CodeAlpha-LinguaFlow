import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'

const API_BASE = 'http://localhost:8000'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

/**
 * Translate — Main translation page with source/target panels,
 * language selectors, copy-to-clipboard, and API integration.
 */
function Translate() {
  const [languages, setLanguages] = useState([])
  const [fromLang, setFromLang] = useState('auto')
  const [toLang, setToLang] = useState('es')
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  // Fetch supported languages on mount
  useEffect(() => {
    fetch(`${API_BASE}/api/languages`)
      .then((r) => r.json())
      .then((data) => setLanguages(data.languages || []))
      .catch(() => setLanguages([]))
  }, [])

  // Translate handler
  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) return
    setLoading(true)
    setError('')
    setOutputText('')

    try {
      const res = await fetch(`${API_BASE}/api/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          from_lang: fromLang,
          to_lang: toLang,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.detail || 'Translation failed')
      }

      const data = await res.json()
      setOutputText(data.translated_text)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [inputText, fromLang, toLang])

  // Keyboard shortcut: Ctrl+Enter to translate
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleTranslate()
    }
  }

  // Copy to clipboard
  const handleCopy = async () => {
    if (!outputText) return
    try {
      await navigator.clipboard.writeText(outputText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
      const textarea = document.createElement('textarea')
      textarea.value = outputText
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Swap languages
  const handleSwap = () => {
    if (fromLang === 'auto') return
    setFromLang(toLang)
    setToLang(fromLang)
    setInputText(outputText)
    setOutputText(inputText)
  }

  // Clear input
  const handleClear = () => {
    setInputText('')
    setOutputText('')
    setError('')
  }

  return (
    <motion.div
      className="translate-page page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="translate-header">
        <h1>Translate Text</h1>
        <p>Select languages and enter your text below. Press <kbd style={{
          padding: '2px 6px',
          borderRadius: '4px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.1)',
          fontSize: '0.8rem'
        }}>Ctrl + Enter</kbd> to translate.</p>
      </div>

      {/* Language selection bar */}
      <div className="language-bar">
        <div className="language-select-wrapper">
          <label htmlFor="from-lang">Source Language</label>
          <select
            id="from-lang"
            className="language-select"
            value={fromLang}
            onChange={(e) => setFromLang(e.target.value)}
          >
            <option value="auto">Auto Detect</option>
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <button
          className="swap-btn"
          onClick={handleSwap}
          title="Swap languages"
          id="swap-languages-btn"
          disabled={fromLang === 'auto'}
        >
          ⇄
        </button>

        <div className="language-select-wrapper">
          <label htmlFor="to-lang">Target Language</label>
          <select
            id="to-lang"
            className="language-select"
            value={toLang}
            onChange={(e) => setToLang(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Translation panels */}
      <div className="translate-panels">
        {/* Source panel */}
        <div className="translate-panel" id="source-panel">
          <div className="translate-panel-header">
            <span className="translate-panel-label">Source</span>
            <span className="char-count">{inputText.length} chars</span>
          </div>
          <textarea
            className="translate-textarea"
            id="source-textarea"
            placeholder="Type or paste text here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="translate-panel-footer">
            <button className="icon-btn" onClick={handleClear} title="Clear text" id="clear-btn">
              ✕ Clear
            </button>
          </div>
        </div>

        {/* Target panel */}
        <div className="translate-panel" id="target-panel">
          <div className="translate-panel-header">
            <span className="translate-panel-label">Translation</span>
            {outputText && (
              <span className="char-count">{outputText.length} chars</span>
            )}
          </div>
          <div className={`translate-output ${!outputText && !error ? 'empty' : ''}`} id="translation-output">
            {error ? (
              <span style={{ color: '#ff4a6a' }}>⚠ {error}</span>
            ) : outputText ? (
              outputText
            ) : (
              'Translation will appear here…'
            )}
          </div>
          <div className="translate-panel-footer">
            <button
              className={`icon-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
              disabled={!outputText}
              title="Copy to clipboard"
              id="copy-btn"
            >
              {copied ? '✓ Copied!' : '⧉ Copy'}
            </button>
          </div>
        </div>
      </div>

      {/* Translate button */}
      <button
        className="translate-btn"
        onClick={handleTranslate}
        disabled={loading || !inputText.trim()}
        id="translate-btn"
      >
        {loading ? (
          <>
            <div className="spinner-small" />
            Translating…
          </>
        ) : (
          '🌐 Translate'
        )}
      </button>
    </motion.div>
  )
}

export default Translate
