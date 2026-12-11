import { Link } from 'react-router-dom'
import { plantName } from '../data/mockData'
import { useDashboard } from '../context/DashboardContext'
import KpiGrid from '../components/kpi/KpiGrid'
import SensorCharts from '../components/charts/SensorCharts'
import PredictionList from '../components/predictions/PredictionList'
import MachineTable from '../components/machines/MachineTable'
import AlertList from '../components/alerts/AlertList'

export default function Overview() {
  const { plantId, visibleMachines, visibleAlerts } = useDashboard()

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Operations</p>
          <h1>Plant overview</h1>
          <p className="lede">
            Live condition, failure risk, and maintenance actions for {plantName(plantId)}. Scores use the latest recorded hour from the on-site model.
          </p>
        </div>
      </header>

      <KpiGrid machines={visibleMachines} alerts={visibleAlerts} />
      <SensorCharts machines={visibleMachines} />

      <section className="split">
        <div className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">Model</p>
              <h2>AI failure prediction</h2>
              <p className="muted">Highest failure probabilities, remaining life, and the recommended intervention.</p>
            </div>
            <Link className="btn" to="/predictions">Open predictions</Link>
          </div>
          <PredictionList machines={visibleMachines} limit={3} />
        </div>
        <div className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">Response</p>
              <h2>Maintenance alerts</h2>
            </div>
            <Link className="btn" to="/alerts">Alert desk</Link>
          </div>
          <AlertList alerts={visibleAlerts} compact />
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Assets</p>
            <h2>Machine fleet</h2>
          </div>
          <Link className="btn" to="/machines">All machines</Link>
        </div>
        <MachineTable machines={visibleMachines} />
      </section>
    </>
  )
}
