import React, { useCallback, useEffect, useRef, useState } from 'react'
import { SLIDES } from './slides.jsx'
import { Bolt } from './ui.jsx'

const W = 1600
const H = 900

function useStageScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return scale
}

function slideFromHash() {
  const n = parseInt(window.location.hash.replace('#', ''), 10)
  return Number.isFinite(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0
}

export default function App() {
  const [idx, setIdx] = useState(slideFromHash)
  const [notes, setNotes] = useState(false)
  const scale = useStageScale()
  const touch = useRef(null)

  const go = useCallback((n) => {
    setIdx((cur) => {
      const next = Math.max(0, Math.min(SLIDES.length - 1, typeof n === 'function' ? n(cur) : n))
      if (next !== cur) window.history.replaceState(null, '', `#${next + 1}`)
      return next
    })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go((i) => i + 1) }
      if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go((i) => i - 1) }
      if (e.key === 'Home') go(0)
      if (e.key === 'End') go(SLIDES.length - 1)
      if (e.key === 'f' || e.key === 'F') toggleFullscreen()
      if (e.key === 'n' || e.key === 'N') setNotes((v) => !v)
    }
    const onHash = () => setIdx(slideFromHash())
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHash)
    }
  }, [go])

  const Slide = SLIDES[idx].Component
  const dark = SLIDES[idx].dark

  return (
    <div
      className="viewport"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) go((i) => i + (dx < 0 ? 1 : -1))
        touch.current = null
      }}
    >
      <div className={`stage ${dark ? 'dark' : ''}`} style={{ width: W, height: H, transform: `scale(${scale})` }}>
        <div className="slide-anim" key={idx}>
          <Slide />
        </div>
        {notes && (
          <aside className="notes">
            <div className="kicker">Talk track · {SLIDES[idx].title}</div>
            <p>{SLIDES[idx].notes}</p>
          </aside>
        )}
        <footer className="chrome">
          <div className="brand"><Bolt size={22} /> BLU Bolt <span>·</span> Strike Zone</div>
          <div className="dots">
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                className={`dot ${i === idx ? 'on' : ''}`}
                onClick={() => go(i)}
                title={`${i + 1}. ${s.title}`}
                aria-label={`Slide ${i + 1}: ${s.title}`}
              />
            ))}
          </div>
          <div className="nav">
            <button onClick={() => go((i) => i - 1)} disabled={idx === 0} aria-label="Previous">‹</button>
            <span>{idx + 1} / {SLIDES.length}</span>
            <button onClick={() => go((i) => i + 1)} disabled={idx === SLIDES.length - 1} aria-label="Next">›</button>
            <button className={`talk ${notes ? 'on' : ''}`} onClick={() => setNotes((v) => !v)} title="Talk track (N)">Talk track</button>
            <button onClick={toggleFullscreen} aria-label="Full screen" title="Full screen (F)">⛶</button>
          </div>
        </footer>
        <div className="progress" style={{ width: `${((idx + 1) / SLIDES.length) * 100}%` }} />
      </div>
    </div>
  )
}

function toggleFullscreen() {
  if (document.fullscreenElement) document.exitFullscreen()
  else document.documentElement.requestFullscreen?.()
}
