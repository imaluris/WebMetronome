import './TimeSigControl.css'
import useMetronomeStore from '../store/metronomeStore'

export default function TimeSigControl() {
  const { timeSignature, setTimeSignature } = useMetronomeStore()

  const options = [2, 3, 4, 5, 6, 7]

  return (
    <div className="time-sig-control">
      <label>Tempo</label>
      <select
        className="time-sig-select"
        value={timeSignature}
        onChange={(e) => setTimeSignature(Number(e.target.value))}
      >
        {options.map(n => (
          <option key={n} value={n}>{n}/4</option>
        ))}
      </select>
    </div>
  )
}