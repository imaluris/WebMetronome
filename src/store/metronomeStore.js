import { create } from 'zustand'

const useMetronomeStore = create((set) => ({
  bpm: 120,
  isPlaying: false,
  timeSignature: 4,
  currentBeat: 0,
  volume: 1,

  trainingMode: null,
  trainingActive: false,
  trainingConfig: {},

  setBpm: (bpm) => set({ bpm }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setTimeSignature: (timeSignature) => set({ timeSignature }),
  setCurrentBeat: (currentBeat) => set({ currentBeat }),
  setVolume: (volume) => set({ volume }),
  setTrainingMode: (trainingMode) => set({ trainingMode }),
  setTrainingActive: (trainingActive) => set({ trainingActive }),
  setTrainingConfig: (trainingConfig) => set({ trainingConfig }),
}))

export default useMetronomeStore