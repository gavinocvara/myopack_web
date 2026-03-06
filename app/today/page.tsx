'use client'

import { useEMG } from '@/lib/emg/context'
import { BalanceScoreRing } from '@/components/dashboard/balance-score-ring'
import { VitalCircle } from '@/components/dashboard/vital-circle'
import { StatusBanner } from '@/components/dashboard/status-banner'
import { MuscleActivationCard } from '@/components/dashboard/muscle-activation-card'
import { MonitorButton } from '@/components/dashboard/monitor-button'

export default function TodayPage() {
  const { emgData, temperature, isMonitoring, toggleMonitoring } = useEMG()

  const avgEMG = (emgData.leftQuad + emgData.rightQuad + emgData.leftHam + emgData.rightHam) / 4
  const tempPercent = ((temperature - 30) / 6) * 100

  return (
    <div className="max-w-md mx-auto px-4 pt-5 pb-6 flex flex-col gap-4 animate-fade-in">

      {/* Top: Balance Ring + Vital Circles */}
      <div className="flex items-center justify-around">
        <BalanceScoreRing score={emgData.balance} />

        <div className="flex flex-col gap-4">
          <VitalCircle
            label="EMG"
            value={avgEMG}
            displayValue={`${Math.round(avgEMG)}%`}
            color="#3B82F6"
          />
          <VitalCircle
            label="Temp"
            value={tempPercent}
            displayValue={`${temperature.toFixed(1)}°`}
            color="#FC6558"
          />
        </div>
      </div>

      {/* Status Banner */}
      <StatusBanner balance={emgData.balance} />

      {/* Start / Pause */}
      <MonitorButton isMonitoring={isMonitoring} onToggle={toggleMonitoring} />

      {/* Muscle Activity Bars */}
      <MuscleActivationCard
        leftQuad={emgData.leftQuad}
        rightQuad={emgData.rightQuad}
        leftHam={emgData.leftHam}
        rightHam={emgData.rightHam}
      />

      {/* Temperature card */}
      <div className="rounded-2xl bg-helsinki/40 border border-helsinki-light/20 p-4">
        <h3 className="text-xs text-oura-skin/50 uppercase tracking-widest font-semibold mb-2">
          Skin Temperature
        </h3>
        <div className="flex items-end justify-between">
          <div>
            <span className="text-3xl font-bold font-mono text-coral">{temperature.toFixed(1)}</span>
            <span className="text-base text-oura-skin/60 ml-1">°C</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-oura-skin/50">Normal range</p>
            <p className="text-xs font-mono text-oura-skin/30">31.0 – 34.0°C</p>
          </div>
        </div>
        {/* Mini temp bar */}
        <div className="mt-3 h-1.5 rounded-full bg-white/8 overflow-hidden">
          <div
            className="h-full rounded-full bg-coral transition-all duration-700"
            style={{ width: `${Math.min(100, Math.max(0, ((temperature - 31) / 3) * 100))}%` }}
          />
        </div>
      </div>

    </div>
  )
}
