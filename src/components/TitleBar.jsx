import Icon from './Icon'

export default function TitleBar({ path, soundOn, onToggleSound }) {
  return (
    <div className="term-titlebar">
      <div className="led-dots" aria-hidden="true">
        <span className="led-dot red" />
        <span className="led-dot amber" />
        <span className="led-dot green" />
      </div>
      <span className="term-path">{path}</span>
      <div className="term-titlebar-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Mute sound effects' : 'Unmute sound effects'}
          title={soundOn ? 'Mute sound' : 'Unmute sound'}
        >
          <Icon name={soundOn ? 'volume' : 'volumeOff'} size={15} />
        </button>
      </div>
    </div>
  )
}
