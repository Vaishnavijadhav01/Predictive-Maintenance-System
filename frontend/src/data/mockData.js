
export const plants = [
  { id: 'all', name: 'All Plants', code: 'ALL' },
  { id: 'Hall A', name: 'Hall A', code: 'HALL-A' },
  { id: 'Hall B', name: 'Hall B', code: 'HALL-B' },
  { id: 'Hall C', name: 'Hall C', code: 'HALL-C' },
]

export const timeRanges = [
  { id: '1h', label: '1H' },
  { id: '24h', label: '24H' },
  { id: '7d', label: '7D' },
  { id: '30d', label: '30D' },
]

export const RISK_COLORS = {
  Low: '#3ddc97',
  Medium: '#f5b942',
  High: '#ff8a3d',
  Critical: '#ff5d73',
}

export const machines = [
  {
    id: 'CNC-1042',
    name: 'Spindle Mill A',
    type: 'CNC',
    plant: 'Hall A',
    zone: 'Bay 2',
    temperature: 68.2,
    vibration: 2.4,
    rpm: 3200,
    health: 92,
    healthDelta: 1,
    risk: 'Low',
    failureProbability: 8,
    rulHours: 1240,
    status: 'Healthy',
    lastService: '28 Nov 2026',
    recommendation: 'Spindle bearings are inside the wear envelope. Keep the weekly vibration route and the current 1,200-hour lubrication interval.',
  },
  {
    id: 'HYD-2208',
    name: 'Hydraulic Press B',
    type: 'Press',
    plant: 'Hall A',
    zone: 'Bay 4',
    temperature: 81.5,
    vibration: 6.1,
    rpm: 420,
    health: 64,
    healthDelta: -3,
    risk: 'High',
    failureProbability: 61,
    rulHours: 210,
    status: 'At Risk',
    lastService: '19 Nov 2026',
    recommendation: 'Oil temperature and housing vibration are climbing together. Inspect the cooler, replace the return filter, and check the main ram seals before the next heavy shift.',
  },
  {
    id: 'CMP-1180',
    name: 'Air Compressor 2',
    type: 'Compressor',
    plant: 'Hall A',
    zone: 'Utility',
    temperature: 74.1,
    vibration: 3.6,
    rpm: 1480,
    health: 84,
    healthDelta: 0,
    risk: 'Medium',
    failureProbability: 22,
    rulHours: 760,
    status: 'Healthy',
    lastService: '04 Dec 2026',
    recommendation: 'Differential pressure across the inlet filter is approaching the change-out limit. Plan a filter swap at the next scheduled stop.',
  },
  {
    id: 'FAN-6612',
    name: 'Cooling Fan Array',
    type: 'Fan',
    plant: 'Hall C',
    zone: 'Roof',
    temperature: 46.8,
    vibration: 1.8,
    rpm: 980,
    health: 95,
    healthDelta: 2,
    risk: 'Low',
    failureProbability: 5,
    rulHours: 1680,
    status: 'Healthy',
    lastService: '01 Dec 2026',
    recommendation: 'Array balance is stable. Confirm the VFD minimum speed on fan 3, which is running slightly below the rest of the bank.',
  },
  {
    id: 'PMP-3315',
    name: 'Centrifugal Pump C',
    type: 'Pump',
    plant: 'Hall A',
    zone: 'Line 1',
    temperature: 88.4,
    vibration: 7.4,
    rpm: 1760,
    health: 41,
    healthDelta: -6,
    risk: 'Critical',
    failureProbability: 86,
    rulHours: 72,
    status: 'Critical',
    lastService: '22 Nov 2026',
    recommendation: 'Bearing temperature and seal-face vibration indicate possible mechanical-seal failure. Stop and inspect the seal and drive alignment.',
  },
  {
    id: 'MTR-5521',
    name: 'Induction Motor 4',
    type: 'Motor',
    plant: 'Hall B',
    zone: 'Line 2',
    temperature: 77.2,
    vibration: 4.2,
    rpm: 1450,
    health: 73,
    healthDelta: -1,
    risk: 'Medium',
    failureProbability: 34,
    rulHours: 540,
    status: 'Watch',
    lastService: '16 Nov 2026',
    recommendation: 'Current imbalance is drifting above the motor baseline. Inspect terminals, cooling airflow, and the drive-end bearing at the next access window.',
  },
  {
    id: 'CHL-2096',
    name: 'Process Chiller',
    type: 'Chiller',
    plant: 'Hall B',
    zone: 'Utility',
    temperature: 12.4,
    vibration: 1.2,
    rpm: 2900,
    health: 90,
    healthDelta: 1,
    risk: 'Low',
    failureProbability: 9,
    rulHours: 1400,
    status: 'Healthy',
    lastService: '30 Nov 2026',
    recommendation: 'Leaving-water temperature is holding setpoint. Continue the monthly condenser check and keep the current refrigerant-leak inspection cadence.',
  },
  {
    id: 'GBX-8830',
    name: 'Gearbox Drive',
    type: 'Gearbox',
    plant: 'Hall B',
    zone: 'Line 3',
    temperature: 79.6,
    vibration: 5.5,
    rpm: 860,
    health: 58,
    healthDelta: -4,
    risk: 'High',
    failureProbability: 68,
    rulHours: 180,
    status: 'At Risk',
    lastService: '11 Nov 2026',
    recommendation: 'Gear-mesh sidebands are rising. Take an oil sample, check backlash, and schedule a borescope inspection.',
  },
  {
    id: 'CNV-4402',
    name: 'Conveyor Line 3',
    type: 'Conveyor',
    plant: 'Hall B',
    zone: 'Hall B',
    temperature: 52.3,
    vibration: 3.1,
    rpm: 180,
    health: 81,
    healthDelta: 0,
    risk: 'Medium',
    failureProbability: 19,
    rulHours: 890,
    status: 'Healthy',
    lastService: '06 Dec 2026',
    recommendation: 'Belt tension has drifted from the commissioned value. Re-tension the drive belt during the next maintenance window.',
  },
  {
    id: 'ROB-7704',
    name: 'Welding Robot R2',
    type: 'Robot',
    plant: 'Hall C',
    zone: 'Cell 2',
    temperature: 63.7,
    vibration: 2.9,
    rpm: 2100,
    health: 88,
    healthDelta: 1,
    risk: 'Low',
    failureProbability: 11,
    rulHours: 1100,
    status: 'Healthy',
    lastService: '03 Dec 2026',
    recommendation: 'Axis torque signatures match the healthy baseline. Keep the grease cycle and recheck torch alignment at the next tip change.',
  },
  {
    id: 'CNC-5519',
    name: 'Vertical Mill C',
    type: 'CNC',
    plant: 'Hall A',
    zone: 'Hall A',
    temperature: 91.2,
    vibration: 8.1,
    rpm: 2800,
    health: 36,
    healthDelta: -8,
    risk: 'Critical',
    failureProbability: 91,
    rulHours: 48,
    status: 'Critical',
    lastService: '18 Nov 2026',
    recommendation: 'Spindle vibration is past the configured trip threshold. Stop the mill and inspect tool balance and spindle bearings.',
  },
  {
    id: 'PMP-2284',
    name: 'Coolant Pump',
    type: 'Pump',
    plant: 'Hall C',
    zone: 'Hall A',
    temperature: 70.5,
    vibration: 3.9,
    rpm: 1620,
    health: 78,
    healthDelta: -1,
    risk: 'Medium',
    failureProbability: 28,
    rulHours: 610,
    status: 'Watch',
    lastService: '25 Nov 2026',
    recommendation: 'Discharge flow is oscillating. Inspect the impeller for debris and confirm the suction strainer is clear.',
  },
]

export const alerts = [
  {
    id: 'ALT-3188',
    severity: 'critical',
    machineId: 'CNC-5519',
    title: 'Spindle vibration trip',
    description: 'Vertical Mill C reached 8.1 mm/s at the spindle housing while cutting load was steady.',
    timestamp: '2026-12-11T02:41:00+05:30',
    action: 'Stop the mill and inspect tool balance and spindle bearings before the next release.',
  },
  {
    id: 'ALT-3184',
    severity: 'critical',
    machineId: 'PMP-3315',
    title: 'Seal-face temperature excursion',
    description: 'Centrifugal Pump C bearing temperature is 88.4°C with a rising seal-face vibration trend.',
    timestamp: '2026-12-11T02:14:00+05:30',
    action: 'Shut down Pump C, replace the mechanical seal, and realign the drive end.',
  },
  {
    id: 'ALT-3176',
    severity: 'warning',
    machineId: 'HYD-2208',
    title: 'Hydraulic oil running hot',
    description: 'Press B oil temperature has stayed above 80°C for three consecutive samples.',
    timestamp: '2026-12-11T01:05:00+05:30',
    action: 'Inspect the oil cooler and replace the return-line filter.',
  },
  {
    id: 'ALT-3171',
    severity: 'warning',
    machineId: 'GBX-8830',
    title: 'Gear-mesh vibration rising',
    description: 'Gearbox Drive sideband energy is up 18% against the 30-day baseline.',
    timestamp: '2026-12-11T00:22:00+05:30',
    action: 'Collect an oil sample and schedule a backlash check this week.',
  },
  {
    id: 'ALT-3164',
    severity: 'warning',
    machineId: 'MTR-5521',
    title: 'Motor current imbalance',
    description: 'Induction Motor 4 phase imbalance exceeded 4% during the last loaded hour.',
    timestamp: '2026-12-10T22:40:00+05:30',
    action: 'Inspect motor terminals and confirm cooling-fan airflow.',
  },
  {
    id: 'ALT-3158',
    severity: 'warning',
    machineId: 'PMP-2284',
    title: 'Coolant flow oscillation',
    description: 'Coolant Pump discharge pressure is cycling outside the normal band.',
    timestamp: '2026-12-10T21:10:00+05:30',
    action: 'Check the impeller and clean the suction strainer.',
  },
  {
    id: 'ALT-3144',
    severity: 'info',
    machineId: 'CMP-1180',
    title: 'Inlet filter nearing limit',
    description: 'Air Compressor 2 differential pressure is within 8% of the filter change-out limit.',
    timestamp: '2026-12-10T18:05:00+05:30',
    action: 'Stage a replacement filter for the next planned stop.',
  },
  {
    id: 'ALT-3136',
    severity: 'info',
    machineId: 'CNV-4402',
    title: 'Belt tension drift',
    description: 'Conveyor Line 3 drive-belt tension is below the commissioned setpoint.',
    timestamp: '2026-12-10T16:30:00+05:30',
    action: 'Re-tension the belt during the Friday window.',
  },
  {
    id: 'ALT-3122',
    severity: 'info',
    machineId: 'FAN-6612',
    title: 'Fan bank speed mismatch',
    description: 'Cooling fan 3 is holding a lower speed than the rest of the array.',
    timestamp: '2026-12-10T09:12:00+05:30',
    action: 'Confirm the VFD setpoint and look for a slipping belt.',
  },
]

export function plantName(plantId) {
  if (plantId === 'all') return 'All Plants'
  return plants.find((plant) => plant.id === plantId)?.name ?? 'All Plants'
}

export function toneForRisk(risk) {
  if (risk === 'Low') return 'good'
  if (risk === 'Medium') return 'warn'
  if (risk === 'High') return 'high'
  return 'bad'
}

export function toneForStatus(status) {
  if (status === 'Healthy') return 'good'
  if (status === 'Watch') return 'warn'
  if (status === 'At Risk') return 'high'
  return 'bad'
}

export function toneForSeverity(severity) {
  if (severity === 'info') return 'info'
  if (severity === 'warning') return 'warn'
  return 'bad'
}

export function severityLabel(severity) {
  if (severity === 'critical') return 'Critical'
  if (severity === 'warning') return 'Warning'
  return 'Information'
}

export function formatTimestamp(iso) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(iso))
}

function round1(value) {
  return Math.round(value * 10) / 10
}

function axisLabel(range, ago) {
  if (ago === 0) return range === '7d' || range === '30d' ? 'Today' : 'Now'
  if (range === '1h') return `-${ago * 5}m`
  return `-${ago}${range === '24h' ? 'h' : 'd'}`
}

export function buildSeries(machine, range) {
  const count = { '1h': 12, '24h': 24, '7d': 14, '30d': 30 }[range] ?? 24
  const drift = machine.risk === 'Critical' ? 0.22 : machine.risk === 'High' ? 0.1 : machine.risk === 'Medium' ? 0.02 : -0.01
  const tempSwing = machine.type === 'Chiller' ? 0.6 : 2.8

  return Array.from({ length: count }, (_, index) => {
    const ago = count - 1 - index

    if (ago === 0) {
      return {
        label: axisLabel(range, 0),
        temperature: machine.temperature,
        vibration: machine.vibration,
        rpm: machine.rpm,
      }
    }

    const wave = Math.sin(index / 2.4 + (machine.failureProbability || 0) / 40)
    const walk = (index - count / 2) * drift

    return {
      label: axisLabel(range, ago),
      temperature: round1(machine.temperature - walk + wave * tempSwing),
      vibration: round1(Math.max(0.2, machine.vibration - walk * 0.08 + wave * 0.35)),
      rpm: Math.max(0, Math.round(machine.rpm - walk * 4 + wave * (machine.rpm > 800 ? 70 : 12))),
    }
  })
}

export function averageSeries(list, range) {
  if (!list.length) return []

  const series = list.map((machine) => buildSeries(machine, range))

  return series[0].map((point, index) => {
    const column = series.map((item) => item[index])
    const mean = (key) => column.reduce((sum, item) => sum + item[key], 0) / column.length

    return {
      label: point.label,
      temperature: round1(mean('temperature')),
      vibration: round1(mean('vibration')),
      rpm: Math.round(mean('rpm')),
    }
  })
}

export function downloadCsv(filename, rows) {
  const csv = rows
    .map((row) =>
      row.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(',')
    )
    .join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
