'use client'

import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react'
import {
  EMGData,
  DEFAULT_EMG_DATA,
  DEFAULT_TEMP,
  simulateEMGTick,
  constrain,
} from '@/lib/emg/calculations'

interface EMGContextValue {
  emgData: EMGData
  temperature: number
  isMonitoring: boolean
  sessionTime: number // seconds
  toggleMonitoring: () => void
}

const EMGContext = createContext<EMGContextValue | null>(null)

export function EMGProvider({ children }: { children: ReactNode }) {
  const [emgData, setEmgData] = useState<EMGData>(DEFAULT_EMG_DATA)
  const [temperature, setTemperature] = useState(DEFAULT_TEMP)
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [sessionTime, setSessionTime] = useState(0)

  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null)
  const emgTimerRef = useRef<NodeJS.Timeout | null>(null)

  const startSession = useCallback(() => {
    setSessionTime(0)

    // Session clock (1 Hz)
    sessionTimerRef.current = setInterval(() => {
      setSessionTime((t) => t + 1)
    }, 1000)

    // EMG update (20 Hz = 50ms, same as C++ loop)
    emgTimerRef.current = setInterval(() => {
      setEmgData((prev) => simulateEMGTick(prev))
      setTemperature((prev) => constrain(prev + (Math.random() * 0.2 - 0.1), 31.0, 34.0))
    }, 50)
  }, [])

  const stopSession = useCallback(() => {
    if (sessionTimerRef.current) clearInterval(sessionTimerRef.current)
    if (emgTimerRef.current) clearInterval(emgTimerRef.current)
  }, [])

  const toggleMonitoring = useCallback(() => {
    setIsMonitoring((prev) => {
      if (!prev) startSession()
      else stopSession()
      return !prev
    })
  }, [startSession, stopSession])

  // Cleanup on unmount
  useEffect(() => () => stopSession(), [stopSession])

  return (
    <EMGContext.Provider value={{ emgData, temperature, isMonitoring, sessionTime, toggleMonitoring }}>
      {children}
    </EMGContext.Provider>
  )
}

export function useEMG(): EMGContextValue {
  const ctx = useContext(EMGContext)
  if (!ctx) throw new Error('useEMG must be used inside <EMGProvider>')
  return ctx
}
