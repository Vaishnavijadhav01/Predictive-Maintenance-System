import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useDashboard } from '../../context/DashboardContext'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import MachineDetail from '../machines/MachineDetail'

export default function DashboardLayout() {
  const { sidebarOpen, setSidebarOpen, selectedMachine, notificationsOpen, profileOpen, setNotificationsOpen, setProfileOpen, onDuty } = useDashboard()

  useEffect(() => {
    function onPointer(event) {
      if (!notificationsOpen && !profileOpen) return
      if (event.target.closest('.popover') || event.target.closest('.menu')) return
      setNotificationsOpen(false)
      setProfileOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [notificationsOpen, profileOpen, setNotificationsOpen, setProfileOpen])

  return (
    <div className="shell">
      <Sidebar />
      {sidebarOpen && (
        <button type="button" className="backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />
      )}
      <div className="workspace">
        <Topbar />
        {!onDuty && (
          <div className="banner" role="status">
            Live monitoring is paused. Historical traces, alerts, and records stay available.
          </div>
        )}
        <main className="page">
          <Outlet />
        </main>
      </div>
      {selectedMachine && <MachineDetail machine={selectedMachine} />}
    </div>
  )
}
