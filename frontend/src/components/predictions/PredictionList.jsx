import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Search, Wrench } from 'lucide-react'
import { RISK_COLORS, toneForRisk } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'
import EmptyState from '../common/EmptyState'
import StatusPill from '../common/StatusPill'

export default function PredictionList({ machines, limit }) {
  const { scheduleWorkOrder, workOrders, openMachine, search, setSearch } = useDashboard()
  const ranked = [...machines].sort((a, b) => b.failureProbability - a.failureProbability)
  const rows = typeof limit === 'number' ? ranked.slice(0, limit) : ranked

  if (rows.length === 0) {
    return (
      <EmptyState
        icon={Search}
        title="No failure scores in this view"
        action={
          search.trim() ? (
            <button type="button" className="btn btn-primary" onClick={() => setSearch('')}>
              Clear search
            </button>
          ) : null
        }
      >
        Change the plant, risk filter, or search to bring assets back into the model view.
      </EmptyState>
    )
  }

  return (
    <>
    <div className="pred-grid">
      {rows.map((machine) => {
        const openOrder = workOrders.find((order) => order.machineId === machine.id)
        return (
          <article key={machine.id} className="card pred-card">
            <header className="pred-head">
              <button type="button" className="linkish" onClick={() => openMachine(machine.id)}>
                <strong>{machine.id}</strong>
                <span>{machine.name}</span>
              </button>
              <StatusPill tone={toneForRisk(machine.risk)}>{machine.risk}</StatusPill>
            </header>
            <div className="pred-metrics">
              <p>
                <span>Failure probability</span>
                <strong className="mono">{machine.failureProbability}%</strong>
              </p>
              <p>
                <span>Remaining useful life</span>
                <strong className="mono">{machine.rulHours} h</strong>
              </p>
            </div>
            <span className="bar" aria-hidden="true">
              <span style={{ width: `${machine.failureProbability}%`, background: RISK_COLORS[machine.risk] }} />
            </span>
            <p className="rec">{machine.recommendation}</p>
            <div className="pred-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={Boolean(openOrder)}
                onClick={() => {
                  const order = scheduleWorkOrder(machine.id)
                  if (order) toast.success(`Work order ${order.id} created for ${machine.id}`)
                }}
              >
                <Wrench size={15} />
                {openOrder ? openOrder.id : 'Schedule maintenance'}
              </button>
              <button type="button" className="btn" onClick={() => openMachine(machine.id)}>
                Machine detail
              </button>
            </div>
          </article>
        )
      })}
      </div>
      {typeof limit === 'number' && ranked.length > limit && (
        <Link className="text-link" to="/predictions">
          View all {ranked.length} scored assets
        </Link>
      )}
    </>
  )
}
