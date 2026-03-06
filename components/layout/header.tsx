'use client'

import { useEMG } from '@/lib/emg/context'

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function Header() {
  const { isMonitoring, sessionTime } = useEMG()

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 h-12 bg-helsinki border-b border-helsinki-light/30 backdrop-blur-sm">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-coral flex items-center justify-center">
          <span className="text-white font-bold text-sm leading-none">M</span>
        </div>
        <span className="text-white font-semibold text-sm tracking-wide">MyoPack</span>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2">
        {isMonitoring ? (
          <>
            <span className="text-oura-skin text-xs font-mono">{formatTime(sessionTime)}</span>
            <span className="w-2 h-2 rounded-full bg-balance-optimal animate-pulse" />
          </>
        ) : (
          <>
            <span className="text-oura-skin/60 text-xs">Ready</span>
            <span className="w-2 h-2 rounded-full bg-oura-skin/40" />
          </>
        )}
      </div>
    </header>
  )
}
