import * as Tone from 'tone'
import './App.css'
import useMetronome from './hooks/useMetronome'
import useTapTempo from './hooks/useTapTempo'
import useMetronomeStore from './store/metronomeStore'
import BPMControl from './components/BPMControl'
import BeatIndicators from './components/BeatIndicators'
import TimeSigControl from './components/TimeSigControl'
import MetronomeVisualizer from './components/MetronomeVisualizer'
import TrainingPanel from './components/TrainingPanel'

function App() {
  useMetronome()
  const { tap } = useTapTempo()
  const { isPlaying, setIsPlaying } = useMetronomeStore()

  const handlePlay = async () => {
    await Tone.start()
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="app">
      <h1>Metronomo</h1>
      <MetronomeVisualizer />
      <BeatIndicators />
      <BPMControl />
      <TimeSigControl />
      <button className="tap-button" onClick={tap}>TAP</button>
      <button className="play-button" onClick={handlePlay}>
        {isPlaying ? 'STOP' : 'PLAY'}
      </button>
      <TrainingPanel />
    </div>
  )
}

export default App