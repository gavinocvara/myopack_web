'use client'

import { motion } from 'framer-motion'
import { getBalanceStatus, getStatusColor, getStatusLabel } from '@/lib/emg/calculations'

interface BalanceScoreRingProps {
  score: number // 0–100
  size?: number
}

export function BalanceScoreRing({ score, size = 130 }: BalanceScoreRingProps) {
  const status = getBalanceStatus(score)
  const color = getStatusColor(status)
  const label = getStatusLabel(status)

  const radius = size / 2 - 12
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={10}
          />
          {/* Progress */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            key={Math.round(score)}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-3xl font-bold font-mono text-white leading-none"
            style={{ color }}
          >
            {Math.round(score)}
          </motion.span>
          <span className="text-xs text-oura-skin/60 mt-0.5">balance</span>
        </div>
      </div>

      {/* Label badge */}
      <span
        className="text-[11px] font-bold tracking-widest px-3 py-1 rounded-full"
        style={{ color, backgroundColor: color + '20', border: `1px solid ${color}40` }}
      >
        {label}
      </span>
    </div>
  )
}
