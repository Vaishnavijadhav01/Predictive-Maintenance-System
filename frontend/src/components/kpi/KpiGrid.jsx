import { Cpu, Gauge, HeartPulse, Shield, Siren } from 'lucide-react'

export default function KpiGrid({ machines, alerts }) {
  const total = machines.length
  const healthy = machines.filter((machine) => machine.status === 'Healthy').length
  const atRisk = machines.filter((machine) => machine.risk === 'High' || machine.risk === 'Critical').length
  const critical = alerts.filter((alert) => alert.severity === 'critical' && !alert.acknowledged).length
  const overall = total ? Math.round(machines.reduce((sum, machine) => sum + machine.health, 0) / total) : 0
  const delta = total ? Math.round(machines.reduce((sum, machine) => sum + machine.healthDelta, 0) / total) : 0

  const cards = [
    { label: 'Total machines', value: total, foot: 'In the current plant and search', icon: Cpu, tone: 'info' },
    { label: 'Healthy machines', value: healthy, foot: 'Status is Healthy', icon: HeartPulse, tone: 'good' },
    { label: 'Machines at risk', value: atRisk, foot: 'High or critical failure risk', icon: Shield, tone: 'high' },
    { label: 'Critical alerts', value: critical, foot: 'Unacknowledged critical events', icon: Siren, tone: 'bad' },
    {
      label: 'Overall machine health',
      value: `${overall}`,
      foot: `${delta > 0 ? '+' : ''}${delta} pt vs prior sample`,
      icon: Gauge,
      tone: overall >= 80 ? 'good' : overall >= 60 ? 'warn' : 'bad',
      bar: overall,
    },
  ]

  return (
    <section className="kpi-grid" aria-label="Key performance indicators">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <article key={card.label} className="card kpi">
            <div className="kpi-top">
              <span>{card.label}</span>
              <span className={`kpi-icon tone-${card.tone}`}>
                <Icon size={16} />
              </span>
            </div>
            <strong className="kpi-value">{card.value}</strong>
            {typeof card.bar === 'number' && (
              <span className="bar" aria-hidden="true">
                <span style={{ width: `${card.bar}%` }} />
              </span>
            )}
            <p className="kpi-foot">{card.foot}</p>
          </article>
        )
      })}
    </section>
  )
}
