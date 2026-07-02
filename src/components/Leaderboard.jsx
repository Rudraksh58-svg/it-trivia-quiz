import Icon from './Icon'

export default function Leaderboard({ entries, highlightId, compact = false, limit }) {
  const rows = limit ? entries.slice(0, limit) : entries

  if (!rows.length) {
    return (
      <p className="lb-empty">
        no scores logged yet — be the first entry in <span className="mono">leaderboard.log</span>
      </p>
    )
  }

  return (
    <table className="leaderboard-table">
      <thead>
        <tr>
          <th style={{ width: 36 }}>#</th>
          <th>name</th>
          <th className="num">score</th>
          {!compact && <th className="num">avg</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map((entry, i) => (
          <tr key={entry.id ?? `${entry.name}-${i}`} className={entry.id === highlightId ? 'is-you' : ''}>
            <td className={`lb-rank ${i === 0 ? 'top' : ''}`}>{i === 0 ? <Icon name="trophy" size={13} /> : `0${i + 1}`.slice(-2)}</td>
            <td className="lb-name">{entry.name}</td>
            <td className="num">{entry.score}/{entry.total}</td>
            {!compact && <td className="num">{entry.avgTime}s</td>}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
