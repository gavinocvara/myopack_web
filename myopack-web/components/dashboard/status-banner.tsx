'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { getBalanceStatus, getStatusColor, getStatusLabel } from '@/lib/emg/calculations'

interface StatusBannerProps {
  balance: number
}

export function StatusBanner({ balance }: StatusBannerProps) {
  const status = getBalanceStatus(balance)
  const color = getStatusColor(status)
  const label = getStatusLabel(status)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={status}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3 }}
        className="rounded-2xl p-4"
        style={{
          backgroundColor: color + '15',
          border: `1px solid ${color}30`,
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-widest" style={{ color: color + 'aa' }}>
              {label}
            </p>
            <p className="text-base font-semibold text-white mt-0.5">Muscle Balance</p>
            <p className="text-xs text-oura-skin/50 mt-0.5">
              {status === 'optimal' && 'Excellent symmetry — keep it up'}
              {status === 'caution' && 'Minor imbalance — monitor closely'}
              {status === 'alert' && 'Significant imbalance detected'}
            </p>
          </div>
          <span
            className="text-4xl font-bold font-mono leading-none"
            style={{ color }}
          >
            {Math.round(balance)}%
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
