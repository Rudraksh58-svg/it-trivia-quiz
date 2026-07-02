import { useRef, useCallback, useEffect } from 'react'

// Generates short synthesized tones with the Web Audio API so the app
// ships with zero external audio assets. Tones are tuned to feel like a
// terminal / console: clean sine "blips" for ok, a detuned buzz for error.
export function useSound(enabled = true) {
  const ctxRef = useRef(null)

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      ctxRef.current = new AudioCtx()
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume()
    }
    return ctxRef.current
  }, [])

  useEffect(() => () => {
    if (ctxRef.current) ctxRef.current.close()
  }, [])

  const tone = useCallback(({ freq, duration = 0.12, type = 'sine', gain = 0.08, delay = 0, glideTo = null }) => {
    if (!enabled) return
    const ctx = getCtx()
    if (!ctx) return
    const start = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const amp = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, start + duration)
    amp.gain.setValueAtTime(0, start)
    amp.gain.linearRampToValueAtTime(gain, start + 0.012)
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    osc.connect(amp)
    amp.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + duration + 0.02)
  }, [enabled, getCtx])

  const sounds = {
    click: () => tone({ freq: 720, duration: 0.05, type: 'square', gain: 0.05 }),
    correct: () => {
      tone({ freq: 660, duration: 0.09, type: 'sine', gain: 0.09 })
      tone({ freq: 990, duration: 0.14, type: 'sine', gain: 0.08, delay: 0.08 })
    },
    wrong: () => {
      tone({ freq: 180, duration: 0.22, type: 'sawtooth', gain: 0.07, glideTo: 90 })
    },
    tick: () => tone({ freq: 1100, duration: 0.035, type: 'square', gain: 0.035 }),
    start: () => {
      tone({ freq: 440, duration: 0.08, type: 'sine', gain: 0.07 })
      tone({ freq: 587, duration: 0.08, type: 'sine', gain: 0.07, delay: 0.09 })
      tone({ freq: 880, duration: 0.16, type: 'sine', gain: 0.08, delay: 0.18 })
    },
    finish: () => {
      tone({ freq: 523, duration: 0.1, type: 'sine', gain: 0.08 })
      tone({ freq: 659, duration: 0.1, type: 'sine', gain: 0.08, delay: 0.1 })
      tone({ freq: 784, duration: 0.1, type: 'sine', gain: 0.08, delay: 0.2 })
      tone({ freq: 1047, duration: 0.22, type: 'sine', gain: 0.09, delay: 0.3 })
    },
  }

  return sounds
}
