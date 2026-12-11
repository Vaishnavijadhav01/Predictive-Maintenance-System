import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { RISK_COLORS } from '../../data/mockData'

const tipStyle = {
  background: '#10233c',
  border: '1px solid rgba(146, 176, 206, 0.28)',
  borderRadius: 10,
  color: '#e7eef8',
  fontSize: 12,
}

function RiskBars({ title, note, machines, dataKey, unit, domain }) {
  const height = Math.max(260, machines.length * 34 + 24)
  return (
    <article className="card chart-card">
      <header className="chart-head">
        <div>
          <h3>{title}</h3>
          <p className="muted">{note}</p>
        </div>
      </header>
      {machines.length === 0 ? (
        <p className="muted chart-empty">No assets match this risk filter.</p>
      ) : (
        <div className="chart-body" style={{ height }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={machines} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
              <CartesianGrid stroke="rgba(146, 176, 206, 0.12)" horizontal={false} />
              <XAxis type="number" domain={domain} tick={{ fill: '#8ea0b8', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="id" width={84} tick={{ fill: '#8ea0b8', fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tipStyle} formatter={(value) => [`${value} ${unit}`, title]} />
              <Bar dataKey={dataKey} barSize={12} radius={[0, 6, 6, 0]}>
                {machines.map((machine) => (
                  <Cell key={machine.id} fill={RISK_COLORS[machine.risk]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </article>
  )
}

export default function RiskCharts({ machines }) {
  const ranked = [...machines].sort((a, b) => b.failureProbability - a.failureProbability)
  const byLife = [...machines].sort((a, b) => a.rulHours - b.rulHours)
  return (
    <div className="split">
      <RiskBars
        title="Failure probability"
        note="Model score for the assets in view"
        machines={ranked}
        dataKey="failureProbability"
        unit="%"
        domain={[0, 100]}
      />
      <RiskBars
        title="Remaining useful life"
        note="Estimated hours before intervention"
        machines={byLife}
        dataKey="rulHours"
        unit="h"
      />
    </div>
  )
}
