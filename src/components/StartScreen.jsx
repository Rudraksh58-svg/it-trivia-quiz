import { useState } from 'react'
import Icon from './Icon'
import TitleBar from './TitleBar'
import BootSequence from './BootSequence'
import Leaderboard from './Leaderboard'
import { CATEGORIES, QUESTIONS, QUESTION_TIME } from '../data/questions'

const BOOT_LINES = [
  <span key="0"><span className="ok">[ok]</span> mounting quiz_engine v1.0…</span>,
  <span key="1"><span className="ok">[ok]</span> loaded <b style={{ color: 'var(--text-primary)' }}>{QUESTIONS.length}</b> questions across {CATEGORIES.length} domains</span>,
  <span key="2"><span className="ok">[ok]</span> categories: networking, security, db, cloud, os, code</span>,
  <span key="3"><span className="ok">[ok]</span> timer armed — {QUESTION_TIME}s / question</span>,
  <span key="4"><span className="tag">$</span> ready</span>,
]

export default function StartScreen({ onStart, soundOn, onToggleSound, leaderboardEntries }) {
  const [bootDone, setBootDone] = useState(false)

  return (
    <div className="term-window" style={{ animation: 'fade-up 0.4s ease' }}>
      <TitleBar path="~/quiz/start" soundOn={soundOn} onToggleSound={onToggleSound} />
      <div className="term-body">
        <h1 className="sr-only">IT Professional Trivia Quiz — networking, security, databases, cloud, OS &amp; CLI, and programming</h1>

        <div className="start-icon-row">
          <span className="start-icon-badge"><Icon name="terminal" size={26} /></span>
        </div>
        <p className="start-title">IT Professional Quiz</p>
        <p className="start-sub">Test your knowledge across core IT domains.<br />{QUESTIONS.length} questions · {QUESTION_TIME}s each · instant feedback</p>

        <BootSequence lines={BOOT_LINES} onDone={() => setBootDone(true)} />

        <div className="topic-badges" aria-hidden={!bootDone}>
          {CATEGORIES.map((c) => (
            <span className="pill" key={c.key}><Icon name={c.icon} size={12} /> {c.key}</span>
          ))}
        </div>

        <div className="start-meta">
          <span className="meta-item"><Icon name="help" size={13} /> {QUESTIONS.length} questions</span>
          <span className="meta-item"><Icon name="clock" size={13} /> ~3 mins</span>
          <span className="meta-item"><Icon name="chart" size={13} /> scored + ranked</span>
        </div>

        <div className="start-actions">
          <button className="btn btn-primary" onClick={onStart} disabled={!bootDone}>
            <Icon name="play" size={14} /> start quiz
          </button>
        </div>

        {leaderboardEntries.length > 0 && (
          <div className="leaderboard-teaser">
            <div className="leaderboard-head">
              <span className="eyebrow"><Icon name="trophy" size={12} /> top scores</span>
            </div>
            <Leaderboard entries={leaderboardEntries} compact limit={3} />
          </div>
        )}
      </div>
    </div>
  )
}
