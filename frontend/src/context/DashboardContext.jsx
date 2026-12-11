
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import axios from 'axios'

import {
  alerts as alertSeed,
  plants,
  severityLabel,
} from '../data/mockData'

export const defaultSettings = {
  displayName: 'Reliability Lead',
  shift: 'Night',
  tempThreshold: 85,
  vibrationThreshold: 6.5,
  notifyCritical: true,
  notifyWarning: true,
  notifyInfo: false,
}

const API_URL = 'http://localhost:8080/api'

const DashboardContext = createContext(null)

function mapMachine(item) {
  const risk = item.failureRisk || 'Low'

  const type = item.machineName?.split(' ')[0] || 'Machine'

  return {
    id: item.machineCode,
    databaseId: item.id,
    name: item.machineName,
    type,
    plant: item.plant || 'pune',
    zone: item.plant || 'Production',
    temperature: Number(item.temperature || 0),
    vibration: Number(item.vibration || 0),
    rpm: Number(item.rotationalSpeed || 0),
    health: Number(item.healthScore ?? 0),
    healthDelta: 0,
    risk,
    failureProbability:
      risk === 'Critical' ? 90 :
      risk === 'High' ? 70 :
      risk === 'Medium' ? 40 : 10,
    rulHours: null,
    status: item.status || 'Healthy',
    lastService: 'Not recorded',
    recommendation:
      'Demo recommendation: inspect the machine according to its current sensor readings and maintenance status.',
  }
}

export function DashboardProvider({ children }) {
  const [machines, setMachines] = useState([])
  const [loadingMachines, setLoadingMachines] = useState(true)
  const [apiError, setApiError] = useState('')

  const [plantId, setPlantIdState] = useState('all')
  const [search, setSearch] = useState('')
  const [timeRange, setTimeRange] = useState('24h')
  const [selectedMachineId, setSelectedMachineId] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [sensorMachineId, setSensorMachineId] = useState('fleet')
  const [acknowledgedIds, setAcknowledgedIds] = useState([])
  const [workOrders, setWorkOrders] = useState([])
  const [settings, setSettings] = useState(defaultSettings)
  const [onDuty, setOnDuty] = useState(true)

  const fetchMachines = useCallback(async () => {
    try {
      setLoadingMachines(true)
      setApiError('')

      const response = await axios.get(`${API_URL}/machines`)

      setMachines(response.data.map(mapMachine))
    } catch (error) {
      console.error('Machine API error:', error)
      setApiError(
        'Unable to connect to the backend. Make sure Spring Boot is running on port 8080.'
      )
    } finally {
      setLoadingMachines(false)
    }
  }, [])

  useEffect(() => {
    fetchMachines()
  }, [fetchMachines])

  const setPlantId = useCallback((nextPlant) => {
    setPlantIdState(nextPlant)
    setSensorMachineId('fleet')

    setSelectedMachineId((current) => {
      if (!current || nextPlant === 'all') return current

      const machine = machines.find((item) => item.id === current)

      return machine && machine.plant !== nextPlant ? null : current
    })
  }, [machines])

  const openMachine = useCallback((machineId) => {
    setSelectedMachineId(machineId)
    setNotificationsOpen(false)
    setProfileOpen(false)
  }, [])

  const closeMachine = useCallback(() => {
    setSelectedMachineId(null)
  }, [])

  const updateSettings = useCallback((next) => {
    setSettings(next)
  }, [])

  const acknowledgeAlert = useCallback((alertId) => {
    setAcknowledgedIds((current) =>
      current.includes(alertId) ? current : [...current, alertId]
    )
  }, [])

  const acknowledgeAll = useCallback((ids) => {
    setAcknowledgedIds((current) =>
      Array.from(new Set([...current, ...ids]))
    )
  }, [])

  const scheduleWorkOrder = useCallback((machineId) => {
    const machine = machines.find((item) => item.id === machineId)

    if (!machine) return null

    if (workOrders.some((order) => order.machineId === machineId)) {
      return null
    }

    const order = {
      id: `WO-${1841 + workOrders.length}`,
      machineId,
      machineName: machine.name,
      action: machine.recommendation,
      createdAt: new Date().toISOString(),
    }

    setWorkOrders((current) =>
      current.some((item) => item.machineId === machineId)
        ? current
        : [order, ...current]
    )

    return order
  }, [machines, workOrders])

  const plantMachines = useMemo(
    () => machines.filter(
      (machine) =>
        plantId === 'all' || machine.plant === plantId
    ),
    [machines, plantId]
  )

  const visibleMachines = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return plantMachines

    return plantMachines.filter((machine) =>
      [
        machine.id,
        machine.name,
        machine.type,
        machine.zone,
        machine.status,
        machine.risk,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query)
    )
  }, [plantMachines, search])

  const acknowledged = useMemo(
    () => new Set(acknowledgedIds),
    [acknowledgedIds]
  )

  const plantAlerts = useMemo(() => {
    const ids = new Set(plantMachines.map((machine) => machine.id))

    return alertSeed
      .filter((alert) => ids.has(alert.machineId))
      .map((alert) => {
        const machine = machines.find(
          (item) => item.id === alert.machineId
        )

        return {
          ...alert,
          machineName: machine?.name ?? alert.machineId,
          acknowledged: acknowledged.has(alert.id),
        }
      })
      .sort(
        (a, b) =>
          new Date(b.timestamp) - new Date(a.timestamp)
      )
  }, [acknowledged, plantMachines, machines])

  const visibleAlerts = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return plantAlerts

    return plantAlerts.filter((alert) =>
      [
        alert.id,
        alert.machineId,
        alert.machineName,
        alert.title,
        alert.description,
        alert.severity,
        severityLabel(alert.severity),
      ]
        .join(' ')
        .toLowerCase()
        .includes(query)
    )
  }, [plantAlerts, search])

  const unreadCount = plantAlerts.filter((alert) => {
    if (alert.acknowledged) return false
    if (alert.severity === 'critical') return settings.notifyCritical
    if (alert.severity === 'warning') return settings.notifyWarning
    return settings.notifyInfo
  }).length

  const selectedMachine =
    machines.find((machine) => machine.id === selectedMachineId) ?? null

  const selectedInPlant =
    selectedMachine &&
    plantMachines.some((machine) => machine.id === selectedMachine.id)

  const value = useMemo(
    () => ({
      plants,
      plantId,
      setPlantId,
      search,
      setSearch,
      timeRange,
      setTimeRange,
      sidebarOpen,
      setSidebarOpen,
      notificationsOpen,
      setNotificationsOpen,
      profileOpen,
      setProfileOpen,
      sensorMachineId,
      setSensorMachineId,
      plantMachines,
      visibleMachines,
      plantAlerts,
      visibleAlerts,
      unreadCount,
      acknowledgeAlert,
      acknowledgeAll,
      workOrders,
      scheduleWorkOrder,
      settings,
      updateSettings,
      onDuty,
      setOnDuty,
      selectedMachine: selectedInPlant ? selectedMachine : null,
      openMachine,
      closeMachine,
      loadingMachines,
      apiError,
      refreshMachines: fetchMachines,
    }),
    [
      plantId,
      setPlantId,
      search,
      timeRange,
      sidebarOpen,
      notificationsOpen,
      profileOpen,
      sensorMachineId,
      plantMachines,
      visibleMachines,
      plantAlerts,
      visibleAlerts,
      unreadCount,
      acknowledgeAlert,
      acknowledgeAll,
      workOrders,
      scheduleWorkOrder,
      settings,
      updateSettings,
      onDuty,
      selectedMachine,
      selectedInPlant,
      openMachine,
      closeMachine,
      loadingMachines,
      apiError,
      fetchMachines,
    ]
  )

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)

  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }

  return context
}
