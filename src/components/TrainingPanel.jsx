import { useState } from 'react'
import './TrainingPanel.css'
import useMetronomeStore from '../store/metronomeStore'
import useTraining from '../hooks/useTraining'

export default function TrainingPanel() {
  useTraining()
  const [open, setOpen] = useState(false)
  const {
    trainingMode,
    trainingActive,
    setTrainingMode,
    setTrainingActive,
    setTrainingConfig,
    isPlaying,
  } = useMetronomeStore()

  const [progressiveConfig, setProgressiveConfig] = useState({
    everyMeasures: 2,
    increaseBy: 5,
    maxBpm: 180,
  })

  const [pyramidConfig, setPyramidConfig] = useState({
    everyMeasures: 2,
    increaseBy: 5,
    maxBpm: 180,
  })

  const [blocksConfig, setBlocksConfig] = useState({
    measures: 4,
  })

  const handleStart = () => {
    const config =
      trainingMode === 'progressive' ? progressiveConfig :
      trainingMode === 'pyramid' ? pyramidConfig :
      blocksConfig
    setTrainingConfig(config)
    setTrainingActive(true)
  }

  const handleStop = () => {
    setTrainingActive(false)
  }

  return (
    <div className="training-panel">
      <button className="training-toggle" onClick={() => setOpen(!open)}>
        TRAINING {open ? '▲' : '▼'}
      </button>

      {open && (
        <div className="training-content">
          <div className="training-modes">
            <label className={trainingMode === 'progressive' ? 'active' : ''}>
              <input type="radio" name="mode" value="progressive"
                checked={trainingMode === 'progressive'}
                onChange={() => setTrainingMode('progressive')} />
              Accelerazione Progressiva
            </label>
            <label className={trainingMode === 'pyramid' ? 'active' : ''}>
              <input type="radio" name="mode" value="pyramid"
                checked={trainingMode === 'pyramid'}
                onChange={() => setTrainingMode('pyramid')} />
              Tempi Piramidali
            </label>
            <label className={trainingMode === 'blocks' ? 'active' : ''}>
              <input type="radio" name="mode" value="blocks"
                checked={trainingMode === 'blocks'}
                onChange={() => setTrainingMode('blocks')} />
              Pratica a Blocchi
            </label>
          </div>

          {trainingMode === 'progressive' && (
            <div className="training-config">
              <div className="config-row">
                <label>Aumenta di</label>
                <input type="number" value={progressiveConfig.increaseBy} min={1} max={20}
                  onChange={(e) => setProgressiveConfig({ ...progressiveConfig, increaseBy: Number(e.target.value) })} />
                <span>BPM</span>
              </div>
              <div className="config-row">
                <label>Ogni</label>
                <input type="number" value={progressiveConfig.everyMeasures} min={1} max={16}
                  onChange={(e) => setProgressiveConfig({ ...progressiveConfig, everyMeasures: Number(e.target.value) })} />
                <span>misure</span>
              </div>
              <div className="config-row">
                <label>Fino a</label>
                <input type="number" value={progressiveConfig.maxBpm} min={60} max={240}
                  onChange={(e) => setProgressiveConfig({ ...progressiveConfig, maxBpm: Number(e.target.value) })} />
                <span>BPM</span>
              </div>
            </div>
          )}

          {trainingMode === 'pyramid' && (
            <div className="training-config">
              <div className="config-row">
                <label>Cambia di</label>
                <input type="number" value={pyramidConfig.increaseBy} min={1} max={20}
                  onChange={(e) => setPyramidConfig({ ...pyramidConfig, increaseBy: Number(e.target.value) })} />
                <span>BPM</span>
              </div>
              <div className="config-row">
                <label>Ogni</label>
                <input type="number" value={pyramidConfig.everyMeasures} min={1} max={16}
                  onChange={(e) => setPyramidConfig({ ...pyramidConfig, everyMeasures: Number(e.target.value) })} />
                <span>misure</span>
              </div>
              <div className="config-row">
                <label>Fino a</label>
                <input type="number" value={pyramidConfig.maxBpm} min={60} max={240}
                  onChange={(e) => setPyramidConfig({ ...pyramidConfig, maxBpm: Number(e.target.value) })} />
                <span>BPM</span>
              </div>
            </div>
          )}

          {trainingMode === 'blocks' && (
            <div className="training-config">
              <div className="config-row">
                <label>Misure</label>
                <input type="number" value={blocksConfig.measures} min={1} max={16}
                  onChange={(e) => setBlocksConfig({ measures: Number(e.target.value) })} />
                <span>suono / silenzio</span>
              </div>
            </div>
          )}

          {trainingMode && (
            !trainingActive ? (
              <button className="training-start" onClick={handleStart} disabled={!isPlaying}>
                {isPlaying ? 'AVVIA' : 'Avvia il metronomo prima'}
              </button>
            ) : (
              <button className="training-stop" onClick={handleStop}>
                FERMA TRAINING
              </button>
            )
          )}
        </div>
      )}
    </div>
  )
}