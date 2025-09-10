import { createContext, useContext, useEffect, useState } from 'react'


const ThemeContext = createContext()
const THEME_KEY = 'tm_theme'


export function ThemeProvider({ children }) {
const [theme, setTheme] = useState('light')
useEffect(() => {
const saved = localStorage.getItem(THEME_KEY) || 'light'
setTheme(saved)
document.documentElement.setAttribute('data-theme', saved)
}, [])
useEffect(() => {
localStorage.setItem(THEME_KEY, theme)
document.documentElement.setAttribute('data-theme', theme)
}, [theme])
const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'))
return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}
export const useTheme = () => useContext(ThemeContext)