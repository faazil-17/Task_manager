import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/global.scss'
import App from './App'
import { AuthProvider } from './state/AuthContext'
import { TaskProvider } from './state/TaskContext'
import { ThemeProvider } from './state/ThemeContext'


ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
<BrowserRouter>
<ThemeProvider>
<AuthProvider>
<TaskProvider>
<App />
</TaskProvider>
</AuthProvider>
</ThemeProvider>
</BrowserRouter>
</React.StrictMode>
)