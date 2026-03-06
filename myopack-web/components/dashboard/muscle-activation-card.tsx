'use client'

import { motion } from 'framer-motion'

interface MuscleBarProps {
  label: string
  value: number  // 0–100
  color: string
}

function MuscleBar({ label, value, color }: MuscleBarProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-oura-skin/60 w-20 shrink-0">{label}</span>
      <div className="flex-1 h-2 rounded-full bg-white/8 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
      <span className="text-xs font-mono text-oura-skin/80 w-9 text-right">
        {Math.round(value)}%
      </span>
    </div>
  )
}

interface MuscleActivationCardProps {
  leftQuad: number
  rightQuad: number
  leftHam: number
  rightHam: number
}

const MUSCLE_COLORS = {
  leftQuad:  '#3B82F6',  // blue
  rightQuad: '#8B5CF6',  // purple
  leftHam:   '#10B981',  // green
  rightHam:  '#F97316',  // orange
}

export function MuscleActivationCard({ leftQuad, rightQuad, leftHam, rightHam }: MuscleActivationCardProps) {
  return (
    <div className="rounded-2xl bg-helsinki/40 border border-helsinki-light/20 p-4">
      <h3 className="text-xs text-oura-skin/50 uppercase tracking-widest font-semibold mb-3">
        Muscle Activity
      </h3>
      <div className="flex flex-col gap-3">
        <MuscleBar label="Left Quad"  value={leftQuad}  color={MUSCLE_COLORS.leftQuad} />
        <MuscleBar label="Right Quad" value={rightQuad} color={MUSCLE_COLORS.rightQuad} />
        <MuscleBar label="Left Ham"   value={leftHam}   color={MUSCLE_COLORS.leftHam} />
        <MuscleBar label="Right Ham"  value={rightHam}  color={MUSCLE_COLORS.rightHam} />
      </div>
    </div>
  )
}
