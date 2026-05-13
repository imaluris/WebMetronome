import { useEffect, useRef } from 'react'
import useMetronomeStore from '../store/metronomeStore'

export default function useTraining() {
  const {
    currentBeat,
    isPlaying,
    bpm,
    setBpm,
    setVolume,
    trainingMode,
    trainingActive,
    trainingConfig,
    setTrainingActive,
  } = useMetronomeStore()

  const measureCountRef = useRef(0)
  const startBpmRef = useRef(null)
  const directionRef = useRef('up')
  const silentRef = useRef(false)

  // Questo effect deve stare PRIMA di quello su currentBeat
  useEffect(() => {
    if (trainingActive) {
      startBpmRef.current = bpm
      measureCountRef.current = -1  // -1 = aspetta il primo beat 0
      directionRef.current = 'up'
      silentRef.current = false
      setVolume(1)
    } else {
      measureCountRef.current = 0
      directionRef.current = 'up'
      silentRef.current = false
      setVolume(1)
      if (startBpmRef.current !== null) {
        setBpm(startBpmRef.current)
        startBpmRef.current = null
      }
    }
  }, [trainingActive])

  useEffect(() => {
    if (!isPlaying || !trainingActive || !trainingMode) return
    if (currentBeat !== 0) return

    // -1 significa "stiamo aspettando l'inizio della prima misura completa"
    if (measureCountRef.current === -1) {
      measureCountRef.current = 0
      return
    }

    measureCountRef.current += 1

    const { everyMeasures, increaseBy, maxBpm, measures } = trainingConfig

    if (trainingMode === 'progressive') {
      if (measureCountRef.current % everyMeasures === 0) {
        const newBpm = bpm + increaseBy
        if (newBpm <= maxBpm) {
          setBpm(newBpm)
        } else {
          setTrainingActive(false)
        }
      }
    }

    if (trainingMode === 'pyramid') {
      if (measureCountRef.current % everyMeasures === 0) {
        if (directionRef.current === 'up') {
          const newBpm = bpm + increaseBy
          if (newBpm <= maxBpm) {
            setBpm(newBpm)
          } else {
            directionRef.current = 'down'
          }
        } else {
          const newBpm = bpm - increaseBy
          if (newBpm >= startBpmRef.current) {
            setBpm(newBpm)
          } else {
            setTrainingActive(false)
          }
        }
      }
    }

    if (trainingMode === 'blocks') {
      if (measureCountRef.current % measures === 0) {
        silentRef.current = !silentRef.current
        setVolume(silentRef.current ? 0 : 1)
      }
    }
  }, [currentBeat])

  useEffect(() => {
    if (!isPlaying) {
      measureCountRef.current = 0
      setVolume(1)
    }
  }, [isPlaying])
}