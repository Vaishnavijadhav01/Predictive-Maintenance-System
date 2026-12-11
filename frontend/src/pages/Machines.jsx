import { useState } from 'react'
import { plantName } from '../data/mockData'
import { useDashboard } from '../context/DashboardContext'
import MachineTable from '../components/machines/MachineTable'

const statuses = ['All', 'Healthy', 'Watch', 'At Risk', 'Critical']

export default function Machines() {
  const { visibleMachines, plantId } = useDashboard()
  const [status, setStatus] = useState('All')
  const rows = status === 'All' ? visibleMachines : visibleMachines.filter((machine) => machine.status === status)

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Assets</p>
          <h1>Machines</h1>
          <p className="lede">
            {rows.length} of {visibleMachines.length} assets at {plantName(plantId)}. Select a row for the failure score, remaining life, and sensor history.
          </p>
        </div>
      </header>
      <div className="chips" role="group" aria-label="Status filter">
        {statuses.map((item) => {
          const count = item === 'All' ? visibleMachines.length : visibleMachines.filter((machine) => machine.status === item).length
          return (
            <button key={item} type="button" className={`chip${status === item ? ' active' : ''}`} aria-pressed={status === item} onClick={() => setStatus(item)}>
              {item} · {count}
            </button>
          )
        })}
      </div>
      <MachineTable machines={rows} />
    </>
  )
}
