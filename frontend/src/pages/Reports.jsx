import toast from 'react-hot-toast'
import { ClipboardList, Download } from 'lucide-react'
import { downloadCsv, formatTimestamp, plantName } from '../data/mockData'
import { useDashboard } from '../context/DashboardContext'

export default function Reports() {
  const { visibleMachines, visibleAlerts, plantId, plantMachines, workOrders, openMachine } = useDashboard()
  const plantIds = new Set(plantMachines.map((machine) => machine.id))
  const orders = workOrders.filter((order) => plantIds.has(order.machineId))
  const average = visibleMachines.length
    ? Math.round(visibleMachines.reduce((sum, machine) => sum + machine.health, 0) / visibleMachines.length)
    : 0
  const critical = visibleMachines.filter((machine) => machine.status === 'Critical')
  const exposed = visibleMachines.filter((machine) => machine.risk === 'High' || machine.risk === 'Critical')
  const exposedLife = exposed.reduce((sum, machine) => sum + machine.rulHours, 0)
  const openAlerts = visibleAlerts.filter((alert) => !alert.acknowledged)
  const closedAlerts = visibleAlerts.filter((alert) => alert.acknowledged)

  const summary = [
    `Predictive maintenance report · ${plantName(plantId)}`,
    `Assets in view: ${visibleMachines.length}`,
    `Average health: ${average}`,
    `Critical assets: ${critical.map((machine) => machine.id).join(', ') || 'none'}`,
    `High or critical remaining life: ${exposedLife} hours`,
    `Open alerts: ${openAlerts.length}`,
    `Acknowledged alerts: ${closedAlerts.length}`,
    `Work orders this session: ${orders.map((order) => order.id).join(', ') || 'none'}`,
  ].join('\n')

  function exportFleet() {
    const rows = [
      ['Machine ID', 'Machine Name', 'Plant', 'Temperature', 'Vibration', 'Machine Health', 'Failure Risk', 'Failure Probability', 'Remaining Useful Life', 'Status'],
      ...visibleMachines.map((machine) => [
        machine.id,
        machine.name,
        plantName(machine.plant),
        machine.temperature,
        machine.vibration,
        machine.health,
        machine.risk,
        machine.failureProbability,
        machine.rulHours,
        machine.status,
      ]),
    ]
    downloadCsv(`fleet-health-${plantId}.csv`, rows)
    toast.success('Fleet health CSV downloaded')
  }

  function exportAlerts() {
    const rows = [
      ['Alert ID', 'Severity', 'Machine ID', 'Machine Name', 'Description', 'Timestamp', 'Recommended Action', 'Acknowledged'],
      ...visibleAlerts.map((alert) => [
        alert.id,
        alert.severity,
        alert.machineId,
        alert.machineName,
        alert.description,
        formatTimestamp(alert.timestamp),
        alert.action,
        alert.acknowledged ? 'yes' : 'no',
      ]),
    ]
    downloadCsv(`maintenance-alerts-${plantId}.csv`, rows)
    toast.success('Alert log CSV downloaded')
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary)
      toast.success('Report summary copied')
    } catch {
      toast.error('Clipboard is unavailable in this browser')
    }
  }

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Records</p>
          <h1>Reports</h1>
          <p className="lede">
            Figures follow the plant selector and the current search. Exports use the assets and alerts currently in view.
          </p>
        </div>
        <div className="pred-actions">
          <button type="button" className="btn btn-primary" onClick={exportFleet}>
            <Download size={15} /> Fleet CSV
          </button>
          <button type="button" className="btn" onClick={exportAlerts}>
            <Download size={15} /> Alert CSV
          </button>
          <button type="button" className="btn" onClick={copySummary}>
            <ClipboardList size={15} /> Copy summary
          </button>
        </div>
      </header>

      <section className="report-grid">
        <article className="card report-card">
          <h2>Executive summary</h2>
          <p>
            Fleet health across {plantName(plantId)} is {average}%. {critical.length} asset{critical.length === 1 ? ' is' : 's are'} critical.
            High and critical assets still carry {exposedLife} combined hours of remaining useful life.
          </p>
        </article>
        <article className="card report-card">
          <h2>Alert response</h2>
          <p>
            {openAlerts.length} alert{openAlerts.length === 1 ? '' : 's'} remain open and {closedAlerts.length} have been acknowledged in this session.
          </p>
        </article>
        <article className="card report-card">
          <h2>Work orders</h2>
          {orders.length === 0 ? (
            <p>No work orders have been raised this session. Schedule one from Failure Predictions or a machine detail view.</p>
          ) : (
            <ul className="work-list">
              {orders.map((order) => (
                <li key={order.id}>
                  <strong className="mono">{order.id}</strong>
                  <span>{order.machineId} · {order.machineName}</span>
                  <small>{formatTimestamp(order.createdAt)}</small>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Risk register</h2>
            <p className="muted">Critical assets in the current view.</p>
          </div>
        </div>
        {critical.length === 0 ? (
          <p className="callout ok">No critical assets in this view.</p>
        ) : (
          <div className="card breach-list">
            {critical.map((machine) => (
              <p key={machine.id}>
                <button type="button" className="linkish" onClick={() => openMachine(machine.id)}>
                  <strong className="mono">{machine.id}</strong>
                  <span>{machine.name}</span>
                </button>
                {' '}· {machine.failureProbability}% failure probability · {machine.rulHours} h remaining. {machine.recommendation}
              </p>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
