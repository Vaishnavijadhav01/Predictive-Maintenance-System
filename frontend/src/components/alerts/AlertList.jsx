import toast from 'react-hot-toast'
import { Check, Clock, Gauge, Info, Search, Siren } from 'lucide-react'
import { formatTimestamp, severityLabel, toneForSeverity } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'
import EmptyState from '../common/EmptyState'
import StatusPill from '../common/StatusPill'

const icons = { critical: Siren, warning: Gauge, info: Info }

export default function AlertList({ alerts, compact = false }) {
  const { acknowledgeAlert, openMachine, search, setSearch } = useDashboard()
  const rows = compact ? alerts.slice(0, 4) : alerts

  if (rows.length === 0) {
    return (
      <EmptyState
        icon={Search}
        title="No alerts in this view"
        action={
          search.trim() ? (
            <button type="button" className="btn btn-primary" onClick={() => setSearch('')}>
              Clear search
            </button>
          ) : null
        }
      >
        Critical, warning, and information events for the current plant will show here.
      </EmptyState>
    )
  }

  return (
    <>
    <div className="card alert-list">
      {rows.map((alert) => {
        const Icon = icons[alert.severity]
        return (
          <article key={alert.id} className={`alert sev-${alert.severity}${alert.acknowledged ? ' acked' : ''}`}>
            <div className="alert-sev">
              <Icon size={16} />
              <StatusPill tone={toneForSeverity(alert.severity)}>{severityLabel(alert.severity)}</StatusPill>
            </div>
            <div>
              <button type="button" className="linkish" onClick={() => openMachine(alert.machineId)}>
                <strong>{alert.machineId}</strong>
                <span>{alert.machineName}</span>
              </button>
              <h3>{alert.title}</h3>
              <p>{alert.description}</p>
              <p className="action-line">
                <strong>Recommended action.</strong> {alert.action}
              </p>
            </div>
            <div className="alert-side">
              <p className="mono">
                <Clock size={13} /> {formatTimestamp(alert.timestamp)}
              </p>
              <p className="muted">{alert.id}</p>
              <button
                type="button"
                className="btn"
                disabled={alert.acknowledged}
                onClick={() => {
                  acknowledgeAlert(alert.id)
                  toast.success(`${alert.id} acknowledged`)
                }}
              >
                <Check size={14} />
                {alert.acknowledged ? 'Acknowledged' : 'Acknowledge'}
              </button>
            </div>
          </article>
        )
      })}
    </div>
      {compact && alerts.length > rows.length && (
        <p className="more-note">{alerts.length - rows.length} more on the alert desk.</p>
      )}
    </>
  )
}
