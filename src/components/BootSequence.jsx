import { useEffect, useState } from 'react'

export default function BootSequence({ lines, onDone }) {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (visibleCount >= lines.length) {
      onDone?.()
      return
    }
    const delay = visibleCount === 0 ? 120 : 190 + Math.random() * 110
    const t = setTimeout(() => setVisibleCount((c) => c + 1), delay)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleCount])

  const done = visibleCount >= lines.length

  return (
    <div className="boot-log" role="status" aria-label="Loading quiz engine">
      {lines.slice(0, visibleCount).map((line, i) => (
        <div className="boot-line" key={i}>
          {line}
          {done && i === lines.length - 1 && <span className="boot-cursor" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}
