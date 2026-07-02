import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { QUESTION_TIME } from '../data/questions'

const KEYS = ['A', 'B', 'C', 'D']

export default function QuestionCard({ index, total, question: q, isLast, streak, sound, onAnswered, onNext }) {
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const revealedRef = useRef(false)

  // countdown timer — subscribes once per question mount (key={index} on parent)
  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft((t) => {
        const next = t - 1
        if (next <= 5 && next > 0) sound.tick()
        if (next <= 0 && !revealedRef.current) {
          revealedRef.current = true
          setSelected(-1)
          setRevealed(true)
          onAnswered(-1, QUESTION_TIME)
        }
        return Math.max(next, 0)
      })
    }, 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selectAnswer = (idx) => {
    if (revealedRef.current) return
    revealedRef.current = true
    const elapsed = QUESTION_TIME - timeLeft
    setSelected(idx)
    setRevealed(true)
    sound.click()
    onAnswered(idx, elapsed)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (!revealedRef.current) {
        const num = Number(e.key)
        if (num >= 1 && num <= q.options.length) selectAnswer(num - 1)
        const letterIdx = KEYS.indexOf(e.key.toUpperCase())
        if (letterIdx >= 0 && letterIdx < q.options.length) selectAnswer(letterIdx)
      } else if (e.key === 'Enter') {
        onNext()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft])

  const urgent = timeLeft <= 5

  return (
    <>
      <div className="quiz-top-row">
        <span className="q-num">question {index + 1} / {total}</span>
        {streak >= 2 && !revealed && (
          <span className="streak-badge"><Icon name="signal" size={12} /> streak ×{streak}</span>
        )}
        <span className={`timer-badge ${urgent ? 'urgent' : ''}`}>
          <Icon name="clock" size={12} /> <span className="timer-num">{timeLeft}</span>s
        </span>
      </div>

      <span className="pill pill-info" style={{ marginBottom: '0.85rem' }}>{q.cat}</span>
      <p className="question-text">{q.q}</p>

      <div className="options-grid" role="group" aria-label="Answer options">
        {q.options.map((opt, i) => {
          let cls = 'option-btn'
          if (revealed) {
            if (i === q.answer) cls += ' correct'
            else if (i === selected) cls += ' wrong'
          }
          return (
            <button key={i} className={cls} disabled={revealed} onClick={() => selectAnswer(i)}>
              <span className="option-key">{KEYS[i]}</span>
              <span>{opt}</span>
              {revealed && i === q.answer && <Icon name="check" size={16} className="result-icon" />}
              {revealed && i === selected && i !== q.answer && <Icon name="x" size={16} className="result-icon" />}
            </button>
          )
        })}
      </div>

      {revealed && (
        <div className="explanation">
          <span className="exp-label">// explain</span>
          {q.exp}
        </div>
      )}

      {revealed && (
        <button className="btn btn-primary btn-block next-btn" onClick={onNext}>
          {isLast ? 'see results' : 'next question'} <Icon name="arrowRight" size={14} />
        </button>
      )}
    </>
  )
}
