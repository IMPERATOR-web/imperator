import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import * as api from '../services/housesApi'

const HousesContext = createContext(null)

export function HousesProvider({ children }) {
  const [houses, setHouses] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  const load = useCallback(async () => {
    setStatus('loading')
    try {
      setHouses(await api.getHouses())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // Every action resolves to true on success and false on failure, so the UI can show an error.
  const attempt = async (fn) => {
    try {
      await fn()
      return true
    } catch {
      return false
    }
  }

  const value = {
    houses,
    status,
    reload: load,
    addHouse: (data) =>
      attempt(async () => {
        const created = await api.createHouse(data)
        setHouses((list) => [...list, created])
      }),
    editHouse: (id, data) =>
      attempt(async () => {
        const updated = await api.updateHouse(id, data)
        setHouses((list) => list.map((h) => (h.id === id ? updated : h)))
      }),
    removeHouse: (id) =>
      attempt(async () => {
        await api.deleteHouse(id)
        setHouses((list) => list.filter((h) => h.id !== id))
      }),
  }

  return <HousesContext.Provider value={value}>{children}</HousesContext.Provider>
}

export const useHouses = () => useContext(HousesContext)
