import './BPMControl.css'
import useMetronomeStore from '../store/metronomeStore'

export default function BPMControl() {
  const { bpm, setBpm } = useMetronomeStore()

  const handleSlider = (e) => setBpm(Number(e.target.value))
  const handleInput = (e) => {
    const val = Number(e.target.value)
    if (val >= 40 && val <= 240) setBpm(val)
  }

  return (
    <div className="bpm-control">
      <div className="bpm-display">
        <button className="bpm-btn" onClick={() => setBpm(Math.max(40, bpm - 1))}>−</button>
        <input
          type="number"
          className="bpm-number"
          value={bpm}
          onChange={handleInput}
          min={40}
          max={240}
        />
        <button className="bpm-btn" onClick={() => setBpm(Math.min(240, bpm + 1))}>+</button>
      </div>
      <input
        type="range"
        className="bpm-slider"
        min={40}
        max={240}
        value={bpm}
        onChange={handleSlider}
      />
    </div>
  )
}