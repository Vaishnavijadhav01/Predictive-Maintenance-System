import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { BellRing, Building, ChevronDown, Factory, Menu, Search, UserRound, X } from 'lucide-react'
import { formatTimestamp, severityLabel, toneForSeverity } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'
import StatusPill from '../common/StatusPill'

export default function Topbar() {
  const navigate = useNavigate()
  const {
    plants,
    plantId,
    setPlantId,
    search,
    setSearch,
    visibleMachines,
    notificationsOpen,
    setNotificationsOpen,
    profileOpen,
    setProfileOpen,
    sidebarOpen,
    setSidebarOpen,
    plantAlerts,
    acknowledgeAlert,
    acknowledgeAll,
    unreadCount,
    openMachine,
    closeMachine,
    settings,
    onDuty,
    setOnDuty,
  } = useDashboard()

  const [now, setNow] = useState(() => new Date())
  const [searchFocus, setSearchFocus] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    function onKey(event) {
      if (event.key !== 'Escape') return
      setNotificationsOpen(false)
      setProfileOpen(false)
      setSearchFocus(false)
      closeMachine()
      setSidebarOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [closeMachine, setNotificationsOpen, setProfileOpen, setSidebarOpen])

  const clock = new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(now)

  const suggestions = search.trim() ? visibleMachines.slice(0, 6) : []
  const openAlerts = plantAlerts.filter((alert) => !alert.acknowledged)

  function toggleNotifications() {
    setNotificationsOpen((open) => !open)
    setProfileOpen(false)
  }

  function toggleProfile() {
    setProfileOpen((open) => !open)
    setNotificationsOpen(false)
  }

  return (
    <header className="topbar">
      <div className="brand">
        <button
          type="button"
          className="icon-btn menu-btn"
          aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <span className="brand-mark" aria-hidden="true">
          <Factory size={18} />
        </span>
        <div>
          <strong>Predictive Maintenance System</strong>
          <p>AI fleet monitoring</p>
        </div>
      </div>

      <div className="topbar-tools">
        <div className={`live${onDuty ? '' : ' paused'}`} data-on={onDuty}>
          <span className="live-dot" />
          {onDuty ? 'Live' : 'Paused'}
          <time>{clock} IST</time>
        </div>

        <div className="search">
          <Search size={16} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => window.setTimeout(() => setSearchFocus(false), 160)}
            placeholder="Search machines, risk, alerts"
            aria-label="Search machines"
          />
          {search && (
            <button type="button" className="clear-search" aria-label="Clear search" onClick={() => setSearch('')}>
              <X size={14} />
            </button>
          )}
          {searchFocus && search.trim() && (
            <ul className="suggest" role="listbox">
              {suggestions.length === 0 && <li className="suggest-empty">No machines match “{search.trim()}”.</li>}
              {suggestions.map((machine) => (
                <li key={machine.id}>
                  <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => openMachine(machine.id)}>
                    <strong>{machine.id}</strong>
                    <span>{machine.name}</span>
                    <em>{machine.risk}</em>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <label className="plant">
          <Building size={16} />
          <select value={plantId} aria-label="Plant selector" onChange={(event) => setPlantId(event.target.value)}>
            <option value="all">All plants</option>
            {plants.map((plant) => (
              <option key={plant.id} value={plant.id}>
                {plant.name}
              </option>
            ))}
          </select>
        </label>

        <div className="popover">
          <button
            type="button"
            className="icon-btn"
            aria-label={`Notifications, ${unreadCount} open`}
            aria-expanded={notificationsOpen}
            onClick={toggleNotifications}
          >
            <BellRing size={18} />
            {unreadCount > 0 && <span className="badge-count">{unreadCount}</span>}
          </button>
          {notificationsOpen && (
            <div className="menu notif-menu card" role="dialog" aria-label="Notifications">
              <div className="menu-head">
                <strong>Maintenance alerts</strong>
                <button
                  type="button"
                  className="text-btn"
                  disabled={openAlerts.length === 0}
                  onClick={() => {
                    acknowledgeAll(openAlerts.map((alert) => alert.id))
                    toast.success('Open alerts acknowledged')
                  }}
                >
                  Acknowledge all
                </button>
              </div>
              <ul className="menu-list">
                {plantAlerts.slice(0, 5).map((alert) => (
                  <li key={alert.id}>
                    <button
                      type="button"
                      className="menu-item"
                      onClick={() => {
                        openMachine(alert.machineId)
                        navigate('/alerts')
                      }}
                    >
                      <StatusPill tone={toneForSeverity(alert.severity)}>{severityLabel(alert.severity)}</StatusPill>
                      <span>
                        <strong>{alert.machineId}</strong> · {alert.title}
                        <small>{formatTimestamp(alert.timestamp)}{alert.acknowledged ? ' · Acknowledged' : ''}</small>
                      </span>
                    </button>
                    {!alert.acknowledged && (
                      <button
                        type="button"
                        className="text-btn"
                        onClick={() => {
                          acknowledgeAlert(alert.id)
                          toast.success(`${alert.id} acknowledged`)
                        }}
                      >
                        Acknowledge
                      </button>
                    )}
                  </li>
                ))}
                {plantAlerts.length === 0 && <li className="suggest-empty">No alerts for this plant.</li>}
              </ul>
              <button
                type="button"
                className="menu-foot"
                onClick={() => {
                  setNotificationsOpen(false)
                  navigate('/alerts')
                }}
              >
                Open alert desk
              </button>
            </div>
          )}
        </div>

        <div className="popover">
          <button type="button" className="profile-btn" aria-expanded={profileOpen} onClick={toggleProfile}>
            <span className="avatar">
              <UserRound size={16} />
            </span>
            <span className="profile-copy">
              <strong>{settings.displayName}</strong>
              <small>{onDuty ? `${settings.shift} shift` : 'Off duty'}</small>
            </span>
            <ChevronDown size={14} />
          </button>
          {profileOpen && (
            <div className="menu card" role="menu">
              <div className="menu-head">
                <strong>{settings.displayName}</strong>
                <StatusPill tone={onDuty ? 'good' : 'warn'}>{onDuty ? 'On duty' : 'Off duty'}</StatusPill>
              </div>
              <p className="menu-note">{settings.shift} shift · Control room</p>
              <button
                type="button"
                className="menu-foot"
                onClick={() => {
                  setProfileOpen(false)
                  navigate('/settings')
                }}
              >
                Profile and settings
              </button>
              <button
                type="button"
                className="menu-foot"
                onClick={() => {
                  setOnDuty((duty) => !duty)
                  setProfileOpen(false)
                  toast.success(onDuty ? 'Live monitoring paused' : 'Live monitoring resumed')
                }}
              >
                {onDuty ? 'Pause live monitoring' : 'Resume live monitoring'}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
