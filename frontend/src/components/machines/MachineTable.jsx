import { useMemo, useState } from 'react'
import { toneForRisk, toneForStatus } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'
import EmptyState from '../common/EmptyState'
import StatusPill from '../common/StatusPill'
import { Search } from 'lucide-react'

const columns = [
  { key: 'id', label: 'Machine ID' },
  { key: 'name', label: 'Machine Name' },
  { key: 'temperature', label: 'Temperature' },
  { key: 'vibration', label: 'Vibration' },
  { key: 'health', label: 'Machine Health' },
  { key: 'risk', label: 'Failure Risk' },
  { key: 'rulHours', label: 'Remaining Useful Life' },
  { key: 'status', label: 'Status' },
]

function healthColor(health) {
  if (health >= 80) return 'var(--good)'
  if (health >= 60) return 'var(--warn)'
  return 'var(--bad)'
}

export default function MachineTable({ machines }) {
  const { openMachine, selectedMachine, search, setSearch } = useDashboard()
  const [sort, setSort] = useState({ key: 'health', dir: 'asc' })

  const rows = useMemo(() => {
    const copy = [...machines]
    copy.sort((a, b) => {
      const left = a[sort.key]
      const right = b[sort.key]
      const base = typeof left === 'number' ? left - right : String(left).localeCompare(String(right))
      return sort.dir === 'asc' ? base : -base
    })
    return copy
  }, [machines, sort])

  function toggleSort(key) {
    setSort((current) => (current.key === key ? { key, dir: current.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: key === 'name' || key === 'id' || key === 'risk' || key === 'status' ? 'asc' : 'desc' }))
  }

  if (rows.length === 0) {
    return (
      <EmptyState
        icon={Search}
        title="No machines match this view"
        action={
          search.trim() ? (
            <button type="button" className="btn btn-primary" onClick={() => setSearch('')}>
              Clear search
            </button>
          ) : null
        }
      >
        Adjust the plant, status filter, or search text.
      </EmptyState>
    )
  }

  return (
    <div className="table-wrap card">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" aria-sort={sort.key === column.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                <button type="button" onClick={() => toggleSort(column.key)}>
                  {column.label}
                  {sort.key === column.key ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : ''}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((machine) => (
            <tr
              key={machine.id}
              className={selectedMachine?.id === machine.id ? 'selected' : ''}
              tabIndex={0}
              onClick={() => openMachine(machine.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  openMachine(machine.id)
                }
              }}
            >
              <td className="mono">{machine.id}</td>
              <td>
                <strong>{machine.name}</strong>
                <small>{machine.type} · {machine.zone}</small>
              </td>
              <td className="mono">{machine.temperature.toFixed(1)} °C</td>
              <td className="mono">{machine.vibration.toFixed(1)} mm/s</td>
              <td>
                <div className="health-cell">
                  <span className="mono">{machine.health}</span>
                  <span className="bar">
                    <span style={{ width: `${machine.health}%`, background: healthColor(machine.health) }} />
                  </span>
                </div>
              </td>
              <td>
                <StatusPill tone={toneForRisk(machine.risk)}>{machine.risk}</StatusPill>
              </td>
              <td className={`mono${machine.rulHours < 100 ? ' tone-bad' : ''}`}>{machine.rulHours} h</td>
              <td>
                <StatusPill tone={toneForStatus(machine.status)}>{machine.status}</StatusPill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
