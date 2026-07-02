import { useEffect, useState } from 'react'
import Icon from './Icon'
import TitleBar from './TitleBar'
import Leaderboard from './Leaderboard'

function verdict(pct) {
  if (pct >= 90) return { title: 'outstanding.', sub: "you're clearly on top of your IT game.", status: 'NOMINAL', tone: 'good' }
  if (pct >= 70) return { title: 'solid run.', sub: 'good IT knowledge — a few gaps to patch.', status: 'NOMINAL', tone: 'good' }
  if (pct >= 50) return { title: 'decent foundation.', sub: "you've got the basics. keep studying.", status: 'DEGRADED', tone: 'warn' }
  return { title: 'keep learning.', sub: 'every missed question is a learning opportunity.', status: 'CRITICAL', tone: 'bad' }
}

export default function ResultScreen({ results, onRetry, sound, soundOn, onToggleSound, leaderboard }) {
  const { score, wrong, total, answerTimes, bestStreak } = results
  const pct = Math.round((score / total) * 100)
  const avg = answerTimes.length ? Math.round(answerTimes.reduce((a, b) => a + b, 0) / answerTimes.length) : 0
  const v = verdict(pct)

  const [name, setName] = useState('')
  const [savedId, setSavedId] = useState(null)
  const [shareState, setShareState] = useState('idle') // idle | copied | error

  useEffect(() => {
    sound.finish()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const save = (e) => {
    e.preventDefault()
    const trimmed = name.trim().slice(0, 18) || 'anonymous'
    const id = leaderboard.addEntry({ name: trimmed, score, total, avgTime: avg, streak: bestStreak })
    setSavedId(id)
    sound.click()
  }

  const share = async () => {
    sound.click()
    const text = `I scored ${score}/${total} (${pct}%) on the IT Professional Trivia Quiz!`
    const url = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({ title: 'IT Trivia // quiz-engine', text, url })
        return
      } catch {
        // user cancelled the native share sheet — fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${text} ${url}`)
      setShareState('copied')
      setTimeout(() => setShareState('idle'), 2000)
    } catch {
      setShareState('error')
      setTimeout(() => setShareState('idle'), 2000)
    }
  }

  return (
    <div className="term-window" style={{ animation: 'fade-up 0.4s ease' }}>
      <TitleBar path="~/quiz/result" soundOn={soundOn} onToggleSound={onToggleSound} />
      <div className="term-body">
        <div className="result-status-line">
          <span className={`dot`} style={{ background: `var(--status-${v.tone})`, color: `var(--status-${v.tone})` }} />
          <span style={{ color: `var(--status-${v.tone})` }}>system status: {v.status}</span>
        </div>

        <div className="score-block">
          <div className="score-readout">{score}<span className="slash">/</span>{total}</div>
          <div className="score-of">{pct}% correct</div>
        </div>

        <p className="result-title">{v.title}</p>
        <p className="result-sub">{v.sub}</p>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-num" style={{ color: 'var(--status-good)' }}>{score}</div>
            <div className="stat-lbl">correct</div>
          </div>
          <div className="stat-card">
            <div className="stat-num" style={{ color: 'var(--status-bad)' }}>{wrong}</div>
            <div className="stat-lbl">wrong</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{avg}s</div>
            <div className="stat-lbl">avg time</div>
          </div>
        </div>

        <div className="result-actions">
          <button className="btn" onClick={onRetry}><Icon name="refresh" size={14} /> try again</button>
          <button className="btn" onClick={share}>
            <Icon name={shareState === 'copied' ? 'check' : 'share'} size={14} />
            {shareState === 'copied' ? 'copied!' : shareState === 'error' ? 'copy failed' : 'share result'}
          </button>
        </div>

        {savedId == null ? (
          <form className="save-score-form" onSubmit={save}>
            <input
              type="text"
              maxLength={18}
              placeholder="enter name for leaderboard…"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="Your name for the leaderboard"
            />
            <button type="submit" className="btn btn-primary">save</button>
          </form>
        ) : (
          <p className="saved-note"><Icon name="check" size={14} /> logged to leaderboard.log</p>
        )}

        <div className="leaderboard-head">
          <span className="eyebrow"><Icon name="trophy" size={12} /> leaderboard — top {Math.min(leaderboard.entries.length, 10) || 0}</span>
        </div>
        <Leaderboard entries={leaderboard.entries} highlightId={savedId} />
      </div>
    </div>
  )
}
