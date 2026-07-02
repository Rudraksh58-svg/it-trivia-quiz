import { useEffect, useState } from 'react'
import StartScreen from './components/StartScreen'
import QuizScreen from './components/QuizScreen'
import ResultScreen from './components/ResultScreen'
import { useSound } from './hooks/useSound'
import { useLeaderboard } from './hooks/useLeaderboard'

const SOUND_KEY = 'it-trivia-sound-on'

export default function App() {
  const [screen, setScreen] = useState('start')
  const [results, setResults] = useState(null)
  const [soundOn, setSoundOn] = useState(() => {
    const stored = localStorage.getItem(SOUND_KEY)
    return stored === null ? true : stored === '1'
  })

  const sound = useSound(soundOn)
  const leaderboard = useLeaderboard()

  useEffect(() => {
    localStorage.setItem(SOUND_KEY, soundOn ? '1' : '0')
  }, [soundOn])

  const toggleSound = () => setSoundOn((s) => !s)

  const startQuiz = () => {
    sound.start()
    setResults(null)
    setScreen('quiz')
  }

  const finishQuiz = (r) => {
    setResults(r)
    setScreen('result')
  }

  const retry = () => setScreen('start')

  return (
    <div className="console-shell">
      {screen === 'start' && (
        <StartScreen
          onStart={startQuiz}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          leaderboardEntries={leaderboard.entries}
        />
      )}
      {screen === 'quiz' && (
        <QuizScreen
          onFinish={finishQuiz}
          sound={sound}
          soundOn={soundOn}
          onToggleSound={toggleSound}
        />
      )}
      {screen === 'result' && results && (
        <ResultScreen
          results={results}
          onRetry={retry}
          sound={sound}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          leaderboard={leaderboard}
        />
      )}
    </div>
  )
}
