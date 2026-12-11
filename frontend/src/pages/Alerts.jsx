import { useState } from 'react'
import toast from 'react-hot-toast'
import { plantName } from '../data/mockData'
import { useDashboard } from '../context/DashboardContext'
import AlertList from '../components/alerts/AlertList'

const severities = [
  { id: 'all', label: 'All' },
  { id: 'critical', label: 'Critical' },
  { id: 'warning', label: 'Warning' },
  { id: 'info', label: 'Information' },
]

export default function Alerts() {
  const { visibleAlerts, plantId, acknowledgeAll } = useDashboard()
  const [severity, setSeverity] = useState('all')
  const [openOnly, setOpenOnly] = useState(false)
  const rows = visibleAlerts.filter((alert) => {
    const severityOk = severity === 'all' || alert.severity === severity
    const openOk = !openOnly || !alert.acknowledged
    return severityOk && openOk
  })
  const openIds = rows.filter((alert) => !alert.acknowledged).map((alert) => alert.id)

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Response</p>
          <h1>Maintenance alerts</h1>
          <p className="lede">
            {rows.length} events at {plantName(plantId)}. Each card names the machine, the condition, the time, and the recommended action.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          disabled={openIds.length === 0}
          onClick={() => {
            acknowledgeAll(openIds)
            toast.success('Visible alerts acknowledged')
          }}
        >
          Acknowledge visible
        </button>
      </header>

      <div className="chips" role="group" aria-label="Alert severity">
        {severities.map((item) => {
          const count = visibleAlerts.filter((alert) => item.id === 'all' || alert.severity === item.id).length
          return (
            <button key={item.id} type="button" className={`chip${severity === item.id ? ' active' : ''}`} aria-pressed={severity === item.id} onClick={() => setSeverity(item.id)}>
              {item.label} · {count}
            </button>
          )
        })}
        <button type="button" className={`chip${openOnly ? ' active' : ''}`} aria-pressed={openOnly} onClick={() => setOpenOnly((value) => !value)}>
          Open only
        </button>
      </div>

      <AlertList alerts={rows} />
    </>
  )
}
