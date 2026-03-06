'use client'

import { motion } from 'framer-motion'

interface MonitorButtonProps {
  isMonitoring: boolean
  onToggle: () => void
}

export function MonitorButton({ isMonitoring, onToggle }: MonitorButtonProps) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.97 }}
      className="w-full h-12 rounded-2xl font-semibold text-sm tracking-wide transition-all duration-200 relative overflow-hidden"
      style={{
        backgroundColor: isMonitoring ? '#EF444420' : '#FC655820',
        border: `1px solid ${isMonitoring ? '#EF4444' : '#FC6558'}60`,
        color: isMonitoring ? '#EF4444' : '#FC6558',
      }}
    >
      {isMonitoring ? 'PAUSE MONITORING' : 'START MONITORING'}
      {isMonitoring && (
        <motion.span
          className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-balance-optimal"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </motion.button>
  )
}
