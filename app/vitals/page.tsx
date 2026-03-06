'use client'

import { useEMG } from '@/lib/emg/context'
import { getBalanceStatus, getStatusColor } from '@/lib/emg/calculations'

interface MetricCardProps {
  title: string
  value: string
  subtitle: string
  color: string
  note?: string
}

function MetricCard({ title, value, subtitle, color, note }: MetricCardProps) {
  return (
    <div className="rounded-2xl bg-helsinki/40 border border-helsinki-light/20 p-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xs text-oura-skin/50 uppercase tracking-widest font-semibold">{title}</h3>
          <p className="text-xs text-oura-skin/40 mt-0.5">{subtitle}</p>
        </div>
        <span className="text-2xl font-bold font-mono" style={{ color }}>{value}</span>
      </div>
      {note && (
        <p className="text-xs text-oura-skin/30 mt-3 border-t border-white/5 pt-2">{note}</p>
      )}
    </div>
  )
}

interface ChannelRowProps {
  label: string
  value: number
  color: string
}

function ChannelRow({ label, value, color }: ChannelRowProps) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
      <span className="text-sm text-oura-skin/70 flex-1">{label}</span>
      <span className="text-sm font-mono font-semibold" style={{ color }}>
        {Math.round(value)}%
      </span>
    </div>
  )
}

export default function VitalsPage() {
  const { emgData, temperature, sessionTime } = useEMG()

  const status = getBalanceStatus(emgData.balance)
  const color = getStatusColor(status)

  const sessionMins = Math.floor(sessionTime / 60)
  const sessionSecs = sessionTime % 60

  return (
    <div className="max-w-md mx-auto px-4 pt-5 pb-6 flex flex-col gap-4 animate-fade-in">

      <h2 className="text-lg font-semibold text-white">Trends</h2>

      {/* Balance score card */}
      <MetricCard
        title="Muscle Balance"
        value={`${Math.round(emgData.balance)}%`}
        subtitle="Current session"
        color={color}
        note="7-day target: ≥85% for optimal symmetry"
      />

      {/* Session duration */}
      <MetricCard
        title="Session Duration"
        value={sessionTime > 0 ? `${sessionMins}:${sessionSecs.toString().padStart(2, '0')}` : '—'}
        subtitle="Active monitoring time"
        color="#A2D3E8"
        note="Recommended: 20–40 min per session"
      />

      {/* Temperature */}
      <MetricCard
        title="Skin Temperature"
        value={`${temperature.toFixed(1)}°C`}
        subtitle="Thermistor reading"
        color="#FC6558"
        note="Normal range: 31.0 – 34.0°C"
      />

      {/* Per-channel breakdown */}
      <div className="rounded-2xl bg-helsinki/40 border border-helsinki-light/20 p-4">
        <h3 className="text-xs text-oura-skin/50 uppercase tracking-widest font-semibold mb-1">
          Channel Breakdown
        </h3>
        <p className="text-xs text-oura-skin/30 mb-3">Live activation per muscle group</p>
        <ChannelRow label="Left Quadricep"  value={emgData.leftQuad}  color="#3B82F6" />
        <ChannelRow label="Right Quadricep" value={emgData.rightQuad} color="#8B5CF6" />
        <ChannelRow label="Left Hamstring"  value={emgData.leftHam}  color="#10B981" />
        <ChannelRow label="Right Hamstring" value={emgData.rightHam} color="#F97316" />
      </div>

      {/* Symmetry index */}
      <div className="rounded-2xl bg-helsinki/40 border border-helsinki-light/20 p-4">
        <h3 className="text-xs text-oura-skin/50 uppercase tracking-widest font-semibold mb-3">
          Symmetry Index
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            {
              label: 'Quad L/R',
              left: emgData.leftQuad,
              right: emgData.rightQuad,
              colorL: '#3B82F6',
              colorR: '#8B5CF6',
            },
            {
              label: 'Ham L/R',
              left: emgData.leftHam,
              right: emgData.rightHam,
              colorL: '#10B981',
              colorR: '#F97316',
            },
          ].map(({ label, left, right, colorL, colorR }) => {
            const diff = Math.abs(left - right)
            const sym = Math.round(100 - diff)
            return (
              <div key={label} className="bg-white/5 rounded-xl p-3">
                <p className="text-[10px] text-oura-skin/40 uppercase tracking-wide mb-1">{label}</p>
                <p className="text-xl font-bold font-mono text-white">{sym}%</p>
                <p className="text-[10px] text-oura-skin/40 mt-0.5">
                  <span style={{ color: colorL }}>{Math.round(left)}</span>
                  {' vs '}
                  <span style={{ color: colorR }}>{Math.round(right)}</span>
                </p>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
