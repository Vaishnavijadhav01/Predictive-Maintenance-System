import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { defaultSettings, useDashboard } from '../context/DashboardContext'

export default function Settings() {
  const { settings, updateSettings, plantMachines } = useDashboard()
  const [draft, setDraft] = useState(settings)

  useEffect(() => {
    setDraft(settings)
  }, [settings])

  const tempHits = plantMachines.filter((machine) => machine.temperature >= draft.tempThreshold).length
  const vibrationHits = plantMachines.filter((machine) => machine.vibration >= draft.vibrationThreshold).length
  const saved = JSON.stringify(draft) === JSON.stringify(settings)

  function setField(key, value) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">System</p>
          <h1>Settings</h1>
          <p className="lede">
            Display name, shift, notification coverage, and the sensor thresholds used by the detail view and sensor page. Changes stay in this browser session.
          </p>
        </div>
      </header>

      <form
        className="card settings-card"
        onSubmit={(event) => {
          event.preventDefault()
          updateSettings(draft)
          toast.success('Settings saved for this session')
        }}
      >
        <div className="form-grid">
          <label className="field">
            Display name
            <input
              type="text"
              value={draft.displayName}
              maxLength={40}
              onChange={(event) => setField('displayName', event.target.value)}
            />
          </label>
          <label className="field">
            Shift
            <select value={draft.shift} onChange={(event) => setField('shift', event.target.value)}>
              <option>Day</option>
              <option>Swing</option>
              <option>Night</option>
            </select>
          </label>
        </div>

        <label className="field">
          Temperature threshold · {draft.tempThreshold}°C
          <input
            type="range"
            min="40"
            max="120"
            step="1"
            value={draft.tempThreshold}
            onChange={(event) => setField('tempThreshold', Number(event.target.value))}
          />
        </label>
        <label className="field">
          Vibration threshold · {draft.vibrationThreshold.toFixed(1)} mm/s
          <input
            type="range"
            min="1"
            max="12"
            step="0.1"
            value={draft.vibrationThreshold}
            onChange={(event) => setField('vibrationThreshold', Number(event.target.value))}
          />
        </label>

        <fieldset className="notify">
          <legend>Notification badge includes</legend>
          <label className="switch">
            Critical alerts
            <input type="checkbox" checked={draft.notifyCritical} onChange={(event) => setField('notifyCritical', event.target.checked)} />
          </label>
          <label className="switch">
            Warning alerts
            <input type="checkbox" checked={draft.notifyWarning} onChange={(event) => setField('notifyWarning', event.target.checked)} />
          </label>
          <label className="switch">
            Information alerts
            <input type="checkbox" checked={draft.notifyInfo} onChange={(event) => setField('notifyInfo', event.target.checked)} />
          </label>
        </fieldset>

        <p className="callout">
          With these draft thresholds, {tempHits} machine{tempHits === 1 ? '' : 's'} exceed temperature and {vibrationHits} exceed vibration in the selected plant.
          The badge and detail callouts use the saved values.
        </p>

        <div className="pred-actions">
          <button type="submit" className="btn btn-primary" disabled={saved || !draft.displayName.trim()}>
            Save settings
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              updateSettings(defaultSettings)
              toast.success('Defaults restored')
            }}
          >
            Restore defaults
          </button>
        </div>
      </form>
    </>
  )
}
