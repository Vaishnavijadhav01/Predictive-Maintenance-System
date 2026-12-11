import { useMemo } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Gauge, Thermometer, Vibrate } from 'lucide-react'
import { averageSeries } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'
import TimeRange from '../common/TimeRange'

const tipStyle = {
  background: '#10233c',
  border: '1px solid rgba(146, 176, 206, 0.28)',
  borderRadius: 10,
  color: '#e7eef8',
  fontSize: 12,
}

export function MetricChart({ title, data, dataKey, color, unit, height = 230, icon: Icon }) {
  const { timeRange } = useDashboard()
  const interval = timeRange === '30d' ? 4 : timeRange === '24h' ? 3 : 0
  const latest = data.at(-1)

  return (
    <article className="card chart-card">
      <header className="chart-head">
        <div>
          {Icon && <Icon size={16} />}
          <h3>{title}</h3>
        </div>
        {latest && (
          <strong className="mono">
            {latest[dataKey]} {unit}
          </strong>
        )}
      </header>
      {data.length === 0 ? (
        <p className="muted chart-empty">No samples in this view.</p>
      ) : (
        <div className="chart-body" style={{ height }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid stroke="rgba(146, 176, 206, 0.12)" vertical={false} />
              <XAxis dataKey="label" interval={interval} tick={{ fill: '#8ea0b8', fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={12} />
              <YAxis tick={{ fill: '#8ea0b8', fontSize: 11 }} tickLine={false} axisLine={false} width={44} />
              <Tooltip
                contentStyle={tipStyle}
                labelStyle={{ color: '#8ea0b8' }}
                formatter={(value) => [`${value} ${unit}`, title]}
              />
              <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2.2} dot={false} activeDot={{ r: 4, fill: color }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </article>
  )
}

export default function SensorCharts({ machines, height = 230, showRange = true, caption }) {
  const { timeRange } = useDashboard()
  const series = useMemo(() => averageSeries(machines, timeRange), [machines, timeRange])
  const summary = caption ?? (machines.length === 1 ? `${machines[0].name}` : machines.length ? `Fleet average · ${machines.length} assets` : 'No assets in this view')

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <p className="eyebrow">Condition</p>
          <h2>Sensor monitoring</h2>
          <p className="muted">{summary}</p>
        </div>
        {showRange && <TimeRange />}
      </div>
      <div className="chart-grid">
        <MetricChart title="Temperature" data={series} dataKey="temperature" color="#2ee6c7" unit="°C" height={height} icon={Thermometer} />
        <MetricChart title="Vibration" data={series} dataKey="vibration" color="#4aa3ff" unit="mm/s" height={height} icon={Vibrate} />
        <MetricChart title="Rotational speed" data={series} dataKey="rpm" color="#f5b942" unit="rpm" height={height} icon={Gauge} />
      </div>
    </section>
  )
}
