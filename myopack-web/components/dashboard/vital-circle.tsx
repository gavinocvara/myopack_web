'use client'

import { motion } from 'framer-motion'

interface VitalCircleProps {
  label: string
  value: number   // 0–100 for progress ring
  displayValue: string
  color: string
  icon?: string
}

export function VitalCircle({ label, value, displayValue, color, icon }: VitalCircleProps) {
  const r = 22
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative w-14 h-14">
        <svg width={56} height={56} className="-rotate-90">
          <circle cx={28} cy={28} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={5} />
          <motion.circle
            cx={28} cy={28} r={r}
            fill="none"
            stroke={color}
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.5 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[11px] font-bold font-mono" style={{ color }}>
            {icon ?? displayValue}
          </span>
        </div>
      </div>
      <span className="text-[10px] text-oura-skin/60 font-medium">{label}</span>
      {!icon && (
        <span className="text-[10px] font-mono text-oura-skin/40">{displayValue}</span>
      )}
    </div>
  )
}
