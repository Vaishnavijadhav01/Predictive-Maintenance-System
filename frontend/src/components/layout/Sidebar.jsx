import { NavLink } from 'react-router-dom'
import { Activity, BellRing, BrainCircuit, Cpu, Factory, FileChartColumn, LayoutDashboard, Settings } from 'lucide-react'
import { plantName } from '../../data/mockData'
import { useDashboard } from '../../context/DashboardContext'

const groups = [
  {
    label: 'Monitor',
    items: [
      { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
      { to: '/machines', label: 'Machines / Assets', icon: Cpu },
      { to: '/sensors', label: 'Sensor Monitoring', icon: Activity },
      { to: '/predictions', label: 'Failure Predictions', icon: BrainCircuit },
      { to: '/alerts', label: 'Maintenance Alerts', icon: BellRing },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/reports', label: 'Reports', icon: FileChartColumn },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
]

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, plantId, visibleMachines } = useDashboard()

  return (
    <aside className={`sidebar${sidebarOpen ? ' open' : ''}`}>
      <div className="side-brand">
        <span className="brand-mark" aria-hidden="true">
          <Factory size={18} />
        </span>
        <div>
          <strong>Control room</strong>
          <p>Fleet navigation</p>
        </div>
      </div>

      <nav className="side-nav" aria-label="Primary">
        {groups.map((group) => (
          <div key={group.label} className="nav-group">
            <p className="nav-label">{group.label}</p>
            {group.items.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="side-foot">
        <strong>{plantName(plantId)}</strong>
        <p>{visibleMachines.length} assets in view</p>
        <p>Edge model · session data</p>
      </div>
    </aside>
  )
}
