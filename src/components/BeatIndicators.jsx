import './BeatIndicators.css'
import useMetronomeStore from '../store/metronomeStore'

export default function BeatIndicators() {
  const { timeSignature, currentBeat, isPlaying } = useMetronomeStore()

  return (
    <div className="beat-indicators">
      {[...Array(timeSignature)].map((_, i) => {
        const isActive = isPlaying && currentBeat === i
        const isAccent = isActive && i === 0
        return (
          <div
            key={i}
            className={`beat-dot ${isAccent ? 'accent' : isActive ? 'active' : ''}`}
          />
        )
      })}
    </div>
  )
}