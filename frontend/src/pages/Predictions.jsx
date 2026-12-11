import { useState } from 'react'
import { plantName } from '../data/mockData'
import { useDashboard } from '../context/DashboardContext'
import PredictionList from '../components/predictions/PredictionList'
import RiskCharts from '../components/charts/RiskCharts'

const risks = ['All', 'Low', 'Medium', 'High', 'Critical']

export default function Predictions() {
  const { visibleMachines, plantId } = useDashboard()
  const [risk, setRisk] = useState('All')
  const shown = risk === 'All' ? visibleMachines : visibleMachines.filter((machine) => machine.risk === risk)

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Model</p>
          <h1>Failure predictions</h1>
          <p className="lede">
            Failure probability, risk band, and remaining useful life for {plantName(plantId)}. Recommendations come from the latest scored hour.
          </p>
        </div>
      </header>

      <div className="chips" role="group" aria-label="Risk filter">
        {risks.map((item) => {
          const count = item === 'All' ? visibleMachines.length : visibleMachines.filter((machine) => machine.risk === item).length
          return (
            <button key={item} type="button" className={`chip${risk === item ? ' active' : ''}`} aria-pressed={risk === item} onClick={() => setRisk(item)}>
              {item} · {count}
            </button>
          )
        })}
      </div>

      <RiskCharts machines={shown} />

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Maintenance recommendations</h2>
            <p className="muted">Schedule a work order to record the intervention in this session.</p>
          </div>
        </div>
        <PredictionList machines={shown} />
      </section>
    </>
  )
}
