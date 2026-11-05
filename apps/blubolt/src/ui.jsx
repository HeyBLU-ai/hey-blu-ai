import React, { useEffect, useState } from 'react'

export function Bolt({ size = 40, color = 'var(--bolt)', className = '' }) {
  return (
    <svg className={`bolt ${className}`} width={size} height={size * 1.4} viewBox="0 0 40 56" aria-hidden="true">
      <path d="M24 0 2 32h14l-4 24 26-34H24z" fill={color} />
    </svg>
  )
}

export function useCountUp(target, duration = 1100) {
  const [v, setV] = useState(0)
  useEffect(() => {
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, t - start) / duration)
      setV(target * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return v
}

export const usd = (n) => '$' + Math.round(n).toLocaleString('en-US')

export function money(n) {
  if (n >= 1e6) return `$${(n / 1e6).toFixed(n >= 1e8 ? 0 : 1).replace(/\.0$/, '')}M`
  if (n >= 1e3) return `$${Math.round(n / 1e3)}K`
  return usd(n)
}

export function Count({ to, format = (n) => Math.round(n).toLocaleString('en-US') }) {
  const v = useCountUp(to)
  return <>{format(v)}</>
}

export function Head({ kicker, children }) {
  return (
    <header className="head">
      <div className="kicker">{kicker}</div>
      <h1>{children}</h1>
    </header>
  )
}

export function Step({ n, children }) {
  return (
    <div className="step">
      <span className="num">{n}</span>
      <span>{children}</span>
    </div>
  )
}
