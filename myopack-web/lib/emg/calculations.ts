// lib/emg/calculations.ts
// Ported directly from MyoPack main.cpp and display_ui.cpp

export interface EMGData {
  leftQuad: number
  rightQuad: number
  leftHam: number
  rightHam: number
  balance: number
  timestamp?: Date
}

export type BalanceStatus = 'optimal' | 'caution' | 'alert'

/**
 * Calculate muscle balance from EMG readings
 * Mirrors C++ logic in main.cpp: updateSimulatedData()
 */
export function calculateBalance(emgData: Omit<EMGData, 'balance'>): number {
  const leftAvg = (emgData.leftQuad + emgData.leftHam) / 2.0
  const rightAvg = (emgData.rightQuad + emgData.rightHam) / 2.0
  const diff = Math.abs(leftAvg - rightAvg)
  return 100.0 - Math.min(diff, 100)
}

/**
 * Maps balance % to a status — mirrors C++ getBalanceColor()
 */
export function getBalanceStatus(balance: number): BalanceStatus {
  if (balance >= 85) return 'optimal'
  if (balance >= 70) return 'caution'
  return 'alert'
}

export function getStatusLabel(status: BalanceStatus): string {
  switch (status) {
    case 'optimal': return 'THRIVING'
    case 'caution': return 'GOOD'
    case 'alert': return 'NEEDS CARE'
  }
}

export function getStatusColor(status: BalanceStatus): string {
  switch (status) {
    case 'optimal': return '#10B981'
    case 'caution': return '#F59E0B'
    case 'alert': return '#EF4444'
  }
}

/**
 * Constrain value to range — mirrors C++ constrain()
 */
export function constrain(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

/**
 * Simulate one update tick of EMG data — mirrors updateSimulatedData() in main.cpp
 */
export function simulateEMGTick(current: EMGData): EMGData {
  const vary = (v: number) => constrain(v + (Math.random() * 10 - 5), 0, 100)

  const leftQuad = vary(current.leftQuad)
  const rightQuad = vary(current.rightQuad)
  const leftHam = vary(current.leftHam)
  const rightHam = vary(current.rightHam)
  const balance = calculateBalance({ leftQuad, rightQuad, leftHam, rightHam })

  return { leftQuad, rightQuad, leftHam, rightHam, balance, timestamp: new Date() }
}

/**
 * Default initial EMG state (matches C++ initial values)
 */
export const DEFAULT_EMG_DATA: EMGData = {
  leftQuad: 65.0,
  rightQuad: 58.0,
  leftHam: 72.0,
  rightHam: 70.0,
  balance: 88.0,
}

export const DEFAULT_TEMP = 32.4
