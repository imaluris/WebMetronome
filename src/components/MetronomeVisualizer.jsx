import './MetronomeVisualizer.css'
import { motion, animate, useMotionValue } from 'framer-motion'
import { useEffect } from 'react'
import useMetronomeStore from '../store/metronomeStore'

export default function MetronomeVisualizer() {
  const { isPlaying, currentBeat } = useMetronomeStore()
  const scale = useMotionValue(1)

  useEffect(() => {
    if (!isPlaying) return
    animate(scale, [1, 1.4, 1], { duration: 0.15 })
  }, [currentBeat, isPlaying])

  return (
    <motion.div
      className="visualizer"
      style={{ scale }}
    />
  )
}