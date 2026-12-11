import { timeRanges } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'

export default function TimeRange() {
  const { timeRange, setTimeRange } = useDashboard()

  return (
    <div className="range" role="group" aria-label="Time range">
      {timeRanges.map((range) => (
        <button
          key={range.id}
          type="button"
          className={timeRange === range.id ? 'active' : ''}
          aria-pressed={timeRange === range.id}
          onClick={() => setTimeRange(range.id)}
        >
          {range.label}
        </button>
      ))}
    </div>
  )
}
