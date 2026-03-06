'use client'

import { useEMG } from '@/lib/emg/context'
import { getBalanceStatus, getStatusColor, getStatusLabel } from '@/lib/emg/calculations'

interface StatTileProps {
  label: string
  value: string
  color: string
}

function StatTile({ label, value, color }: StatTileProps) {
  return (
    <div className="rounded-2xl bg-helsinki/40 border border-helsinki-light/20 p-4">
      <p className="text-[10px] text-oura-skin/50 uppercase tracking-widest font-semibold">{label}</p>
      <p className="text-2xl font-bold font-mono mt-1" style={{ color }}>{value}</p>
    </div>
  )
}

export default function HealthPage() {
  const { emgData, sessionTime } = useEMG()

  const status = getBalanceStatus(emgData.balance)
  const color = getStatusColor(status)
  const label = getStatusLabel(status)

  const sessionMins = (sessionTime / 60).toFixed(1)

  return (
    <div className="max-w-md mx-auto px-4 pt-5 pb-6 flex flex-col gap-4 animate-fade-in">

      <h2 className="text-lg font-semibold text-white">My Health</h2>

      {/* Recovery status hero card */}
      <div
        className="rounded-2xl p-5"
        style={{
          backgroundColor: color + '15',
          border: `1px solid ${color}30`,
        }}
      >
        <p className="text-[10px] font-bold tracking-widest uppercase" style={{ color: color + 'aa' }}>
          RECOVERY STATUS
        </p>
        <p className="text-2xl font-semibold text-white mt-1" style={{ color }}>
          {label.charAt(0) + label.slice(1).toLowerCase()}
        </p>
        <p className="text-xs text-oura-skin/50 mt-1">
          {status === 'optimal' && 'Muscle symmetry is excellent. Continue current protocol.'}
          {status === 'caution' && 'Moderate imbalance detected. Focus on weaker muscle groups.'}
          {status === 'alert' && 'Significant asymmetry. Consult your PT before continuing.'}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatTile label="Sessions" value="47" color="#3B82F6" />
        <StatTile label="Total Time" value="23h" color="#8B5CF6" />
        <StatTile label="Avg Balance" value="84%" color="#10B981" />
        <StatTile label="Streak" value="12d" color="#F97316" />
      </div>

      {/* Current session stats */}
      <div className="rounded-2xl bg-helsinki/40 border border-helsinki-light/20 p-4">
        <h3 className="text-xs text-oura-skin/50 uppercase tracking-widest font-semibold mb-3">
          Current Session
        </h3>
        <div className="flex flex-col gap-2">
          {[
            { label: 'Duration',       value: `${sessionMins} min` },
            { label: 'Balance Score',  value: `${Math.round(emgData.balance)}%` },
            { label: 'Peak Left Quad', value: `${Math.round(emgData.leftQuad)}%` },
            { label: 'Peak Right Quad',value: `${Math.round(emgData.rightQuad)}%` },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
              <span className="text-sm text-oura-skin/60">{label}</span>
              <span className="text-sm font-mono font-semibold text-oura-skin/90">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Clinical context note */}
      <div className="rounded-2xl bg-white/3 border border-white/8 p-4">
        <p className="text-xs text-oura-skin/40 leading-relaxed">
          <span className="text-oura-skin/60 font-semibold">Clinical context: </span>
          EMG biofeedback targets arthrogenic muscle inhibition (AMI) and muscle imbalances
          commonly missed in standard PT assessments. Consistent monitoring can reduce
          reinjury risk by up to 40% per clinical literature.
        </p>
      </div>

    </div>
  )
}
