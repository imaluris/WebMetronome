import { useRef } from 'react'
import useMetronomeStore from '../store/metronomeStore'

const MAX_TAP_INTERVAL = 2000

export default function useTapTempo() {
  const { setBpm } = useMetronomeStore()
  const tapsRef = useRef([])

  const tap = () => {
    const now = Date.now()

    // Reset se è passato troppo tempo dall'ultimo tap
    if (tapsRef.current.length > 0) {
      const lastTap = tapsRef.current[tapsRef.current.length - 1]
      if (now - lastTap > MAX_TAP_INTERVAL) {
        tapsRef.current = []
      }
    }

    tapsRef.current.push(now)

    if (tapsRef.current.length > 8) {
      tapsRef.current = tapsRef.current.slice(-8)
    }

    if (tapsRef.current.length < 4) return

    const intervals = []
    for (let i = 1; i < tapsRef.current.length; i++) {
      intervals.push(tapsRef.current[i] - tapsRef.current[i - 1])
    }

    const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length
    const newBpm = Math.round(60000 / avgInterval)

    if (newBpm >= 40 && newBpm <= 240) {
      setBpm(newBpm)
    }
  }

  return { tap }
}