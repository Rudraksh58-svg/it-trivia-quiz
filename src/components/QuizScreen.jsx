import { useCallback, useRef, useState } from 'react'
import TitleBar from './TitleBar'
import QuestionCard from './QuestionCard'
import { QUESTIONS } from '../data/questions'

export default function QuizScreen({ onFinish, sound, soundOn, onToggleSound }) {
  const [current, setCurrent] = useState(0)
  const [streak, setStreak] = useState(0)

  const scoreRef = useRef(0)
  const wrongRef = useRef(0)
  const bestStreakRef = useRef(0)
  const answerTimesRef = useRef([])

  const q = QUESTIONS[current]
  const isLast = current === QUESTIONS.length - 1

  const handleAnswered = useCallback((idx, elapsed) => {
    answerTimesRef.current.push(elapsed)
    if (idx === q.answer) {
      scoreRef.current += 1
      setStreak((s) => {
        const next = s + 1
        bestStreakRef.current = Math.max(bestStreakRef.current, next)
        return next
      })
      sound.correct()
    } else {
      wrongRef.current += 1
      setStreak(0)
      sound.wrong()
    }
  }, [q, sound])

  const next = () => {
    if (isLast) {
      onFinish({
        score: scoreRef.current,
        wrong: wrongRef.current,
        total: QUESTIONS.length,
        answerTimes: answerTimesRef.current,
        bestStreak: bestStreakRef.current,
      })
    } else {
      sound.click()
      setCurrent((c) => c + 1)
    }
  }

  return (
    <div className="term-window" style={{ animation: 'fade-up 0.4s ease' }}>
      <TitleBar path={`~/quiz/q${current + 1}`} soundOn={soundOn} onToggleSound={onToggleSound} />
      <div className="term-body">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(current / QUESTIONS.length) * 100}%` }} />
        </div>
        <QuestionCard
          key={current}
          index={current}
          total={QUESTIONS.length}
          question={q}
          isLast={isLast}
          streak={streak}
          sound={sound}
          onAnswered={handleAnswered}
          onNext={next}
        />
      </div>
    </div>
  )
}
