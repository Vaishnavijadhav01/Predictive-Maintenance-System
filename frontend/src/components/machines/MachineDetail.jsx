import { useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { Wrench, X } from 'lucide-react'
import { buildSeries, plantName, RISK_COLORS, toneForRisk, toneForStatus } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'
import { MetricChart } from '../charts/SensorCharts'
import StatusPill from '../common/StatusPill'

export default function MachineDetail({ machine }) {
  const { closeMachine, settings, timeRange, scheduleWorkOrder, workOrders } = useDashboard()
  const closeRef = useRef(null)
  const series = buildSeries(machine, timeRange)
  const order = workOrders.find((item) => item.machineId === machine.id)
  const hot = machine.temperature >= settings.tempThreshold
  const shaking = machine.vibration >= settings.vibrationThreshold

  useEffect(() => {
    closeRef.current?.focus()
  }, [machine.id])

  return (
    <>
      <button type="button" className="drawer-backdrop" aria-label="Close machine details" onClick={closeMachine} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="machine-title">
        <header className="drawer-head">
          <div>
            <p className="eyebrow">{plantName(machine.plant)}</p>
            <h2 id="machine-title">{machine.name}</h2>
            <p className="mono muted">{machine.id}</p>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" aria-label="Close details" onClick={closeMachine}>
            <X size={18} />
          </button>
        </header>

        <div className="drawer-pills">
          <StatusPill tone={toneForStatus(machine.status)}>{machine.status}</StatusPill>
          <StatusPill tone={toneForRisk(machine.risk)}>{machine.risk} risk</StatusPill>
        </div>

        <div className="gauge-row">
          <div className="gauge" style={{ '--p': `${machine.failureProbability}%`, '--tone': RISK_COLORS[machine.risk] }}>
            <div>
              <strong>{machine.failureProbability}%</strong>
              <span>failure probability</span>
            </div>
          </div>
          <div className="gauge-copy">
            <p>
              <span>Remaining useful life</span>
              <strong className="mono">{machine.rulHours} hours</strong>
            </p>
            <p>
              <span>Health score</span>
              <strong className="mono">{machine.health}</strong>
            </p>
            <p>
              <span>Last service</span>
              <strong>{machine.lastService}</strong>
            </p>
          </div>
        </div>

        {(hot || shaking) && (
          <p className="callout">
            {hot && `Temperature ${machine.temperature.toFixed(1)}°C is above the ${settings.tempThreshold}°C threshold. `}
            {shaking && `Vibration ${machine.vibration.toFixed(1)} mm/s is above the ${settings.vibrationThreshold} mm/s threshold.`}
          </p>
        )}
        {!hot && !shaking && <p className="callout ok">Temperature and vibration are inside the active thresholds.</p>}

        <h3>AI recommendation</h3>
        <p className="rec">{machine.recommendation}</p>
        <div className="pred-actions">
          <button
            type="button"
            className="btn btn-primary"
            disabled={Boolean(order)}
            onClick={() => {
              const created = scheduleWorkOrder(machine.id)
              if (created) toast.success(`Work order ${created.id} created for ${machine.id}`)
            }}
          >
            <Wrench size={15} />
            {order ? `${order.id} open` : 'Schedule maintenance'}
          </button>
        </div>

        <dl className="meta-grid">
          <div>
            <dt>Type</dt>
            <dd>{machine.type}</dd>
          </div>
          <div>
            <dt>Zone</dt>
            <dd>{machine.zone}</dd>
          </div>
          <div>
            <dt>Temperature</dt>
            <dd className="mono">{machine.temperature.toFixed(1)} °C</dd>
          </div>
          <div>
            <dt>Vibration</dt>
            <dd className="mono">{machine.vibration.toFixed(1)} mm/s</dd>
          </div>
          <div>
            <dt>Speed</dt>
            <dd className="mono">{machine.rpm} rpm</dd>
          </div>
          <div>
            <dt>Health change</dt>
            <dd className="mono">{machine.healthDelta > 0 ? '+' : ''}{machine.healthDelta} pt</dd>
          </div>
        </dl>

        <MetricChart title="Temperature" data={series} dataKey="temperature" color="#2ee6c7" unit="°C" height={160} />
        <MetricChart title="Vibration" data={series} dataKey="vibration" color="#4aa3ff" unit="mm/s" height={160} />
        <MetricChart title="Rotational speed" data={series} dataKey="rpm" color="#f5b942" unit="rpm" height={160} />
      </aside>
    </>
  )
}
