import { useEffect, useRef } from 'react'
import * as Tone from 'tone'
import useMetronomeStore from '../store/metronomeStore'

export default function useMetronome() {
  const { bpm, isPlaying, timeSignature, volume, setCurrentBeat } = useMetronomeStore()
  const sequenceRef = useRef(null)
  const volumeRef = useRef(volume)

  useEffect(() => {
    volumeRef.current = volume
  }, [volume])

  useEffect(() => {
    let disposed = false
    const synth = new Tone.Synth().toDestination()
    const beats = [...Array(timeSignature).keys()]

    sequenceRef.current = new Tone.Sequence(
      (time, beat) => {
        if (disposed) return
        if (volumeRef.current > 0) {
          synth.triggerAttackRelease(beat === 0 ? 'C5' : 'C4', '16n', Math.max(0, time))
        }
        setCurrentBeat(beat)
      },
      beats,
      '4n'
    )

    if (isPlaying) {
      Tone.getTransport().bpm.value = bpm
      sequenceRef.current.start(0)
      if (Tone.getTransport().state !== 'started') {
        Tone.getTransport().start()
      }
    } else {
      setCurrentBeat(0)
    }

    return () => {
      disposed = true
      sequenceRef.current?.stop()
      sequenceRef.current?.dispose()
      synth.dispose()
      if (!isPlaying) {
        Tone.getTransport().stop()
      }
    }
  }, [isPlaying, timeSignature])

  useEffect(() => {
    if (isPlaying) {
      Tone.getTransport().bpm.value = bpm
    }
  }, [bpm])
}