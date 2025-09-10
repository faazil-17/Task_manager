import { createContext, useContext, useEffect, useState } from 'react'


const AuthContext = createContext()


const USERS_KEY = 'tm_users'
const AUTH_KEY = 'tm_auth'


export function AuthProvider({ children }) {
const [isAuthenticated, setIsAuthenticated] = useState(false)
const [user, setUser] = useState(null)


// Re-validate auth from localStorage on reload
useEffect(() => {
const auth = JSON.parse(localStorage.getItem(AUTH_KEY) || 'false')
const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
const current = users.find(u => u.loggedIn)
setIsAuthenticated(!!auth)
setUser(current || null)
}, [])


const signup = ({ name, email, password }) => {
const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
if (users.some(u => u.email === email)) throw new Error('Email already registered')
const newUser = { id: crypto.randomUUID(), name, email, password, loggedIn: false }
localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]))
return true
}


const login = ({ email, password }) => {
const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
const match = users.find(u => u.email === email && u.password === password)
if (!match) throw new Error('Invalid credentials')
const updated = users.map(u => ({ ...u, loggedIn: u.email === email }))
localStorage.setItem(USERS_KEY, JSON.stringify(updated))
localStorage.setItem(AUTH_KEY, JSON.stringify(true))
setUser({ ...match, loggedIn: true })
setIsAuthenticated(true)
}


const logout = () => {
const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]').map(u => ({ ...u, loggedIn: false }))
localStorage.setItem(USERS_KEY, JSON.stringify(users))
localStorage.setItem(AUTH_KEY, JSON.stringify(false))
setUser(null)
setIsAuthenticated(false)
}


return (
<AuthContext.Provider value={{ isAuthenticated, user, signup, login, logout }}>
{children}
</AuthContext.Provider>
)
}


export const useAuth = () => useContext(AuthContext)