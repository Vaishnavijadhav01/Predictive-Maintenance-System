import { plantName } from '../data/mockData'
import { useDashboard } from '../context/DashboardContext'
import SensorCharts from '../components/charts/SensorCharts'
import TimeRange from '../components/common/TimeRange'

export default function Sensors() {
  const { plantMachines, visibleMachines, plantId, sensorMachineId, setSensorMachineId, settings, search, setSearch } = useDashboard()
  const selected = sensorMachineId === 'fleet' ? null : plantMachines.find((machine) => machine.id === sensorMachineId) ?? null
  const source = selected ? [selected] : visibleMachines
  const breaches = source.filter(
    (machine) => machine.temperature >= settings.tempThreshold || machine.vibration >= settings.vibrationThreshold,
  )

  const temperature = source.length ? source.reduce((sum, machine) => sum + machine.temperature, 0) / source.length : 0
  const vibration = source.length ? source.reduce((sum, machine) => sum + machine.vibration, 0) / source.length : 0
  const rpm = source.length ? Math.round(source.reduce((sum, machine) => sum + machine.rpm, 0) / source.length) : 0

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Condition</p>
          <h1>Sensor monitoring</h1>
          <p className="lede">
            Temperature, vibration, and rotational speed for {plantName(plantId)}. The latest point on each chart matches the current reading.
          </p>
        </div>
        <TimeRange />
      </header>

      <div className="sensor-tools">
        <label className="field">
          Asset trace
          <select value={selected ? selected.id : 'fleet'} aria-label="Sensor asset" onChange={(event) => setSensorMachineId(event.target.value)}>
            <option value="fleet">Fleet average</option>
            {plantMachines.map((machine) => (
              <option key={machine.id} value={machine.id}>
                {machine.id} · {machine.name}
              </option>
            ))}
          </select>
        </label>
        {search.trim() && !selected && (
          <button type="button" className="btn" onClick={() => setSearch('')}>
            Clear search
          </button>
        )}
      </div>

      <div className="reading-grid">
        <article className="card reading">
          <span>Temperature</span>
          <strong className="mono">{source.length ? temperature.toFixed(1) : '—'} °C</strong>
        </article>
        <article className="card reading">
          <span>Vibration</span>
          <strong className="mono">{source.length ? vibration.toFixed(1) : '—'} mm/s</strong>
        </article>
        <article className="card reading">
          <span>Rotational speed</span>
          <strong className="mono">{source.length ? rpm : '—'} rpm</strong>
        </article>
      </div>

      {source.length > 0 && breaches.length === 0 && (
        <p className="callout ok">All channels in this view are inside {settings.tempThreshold}°C and {settings.vibrationThreshold} mm/s.</p>
      )}
      {breaches.length > 0 && (
        <div className="card breach-list">
          {breaches.map((machine) => (
            <p key={machine.id}>
              <strong className="mono">{machine.id}</strong> {machine.name}: {machine.temperature.toFixed(1)}°C, {machine.vibration.toFixed(1)} mm/s.
            </p>
          ))}
        </div>
      )}

      <SensorCharts machines={source} height={300} showRange={false} />
    </>
  )
}
