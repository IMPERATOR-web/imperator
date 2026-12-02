import { createContext, useContext, useState } from 'react'

// SHA-256 of the admin password (default: "imperator2026").
// To change it, run:  node -e "console.log(require('crypto').createHash('sha256').update('NEW_PASSWORD').digest('hex'))"
// and paste the result here (or set VITE_ADMIN_PASSWORD_HASH in .env).
// NOTE: this is a static site, so this only keeps ordinary visitors out of the admin pages.
const PASSWORD_HASH =
  import.meta.env.VITE_ADMIN_PASSWORD_HASH || 'e33960bd4d5ad00e265a0df24276297affb7acff5cc5f34a6cb95eccf1fd63e0'

const KEY = 'trident.admin'
const AuthContext = createContext(null)

async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem(KEY) === '1')

  const login = async (password) => {
    const ok = (await sha256(password)) === PASSWORD_HASH
    if (ok) {
      sessionStorage.setItem(KEY, '1')
      setIsAdmin(true)
    }
    return ok
  }

  const logout = () => {
    sessionStorage.removeItem(KEY)
    setIsAdmin(false)
  }

  return <AuthContext.Provider value={{ isAdmin, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
