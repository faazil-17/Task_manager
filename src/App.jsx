import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Container from 'react-bootstrap/Container'
import AppNavbar from './components/AppNavbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Tasks from './pages/Tasks'
import TaskDetails from './pages/TaskDetails'
import TaskDetailsIndex from './pages/TaskDetailsIndex'
import TaskEdit from './pages/TaskEdit'
import { useAuth } from './state/AuthContext'


function Layout() {
return (
<>
<AppNavbar />
<Container className="py-4"><Outlet /></Container>
</>
)
}


function PrivateRoute() {
const { isAuthenticated } = useAuth()
return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}


export default function App() {
return (
<Routes>
<Route path="/" element={<Layout />}>
<Route index element={<Home />} />


{/* Public routes */}
<Route path="login" element={<Login />} />
<Route path="signup" element={<Signup />} />


{/* Private routes */}
<Route element={<PrivateRoute />}>
<Route path="tasks" element={<Tasks />} />
<Route path="tasks/:id" element={<TaskDetails />}>
<Route index element={<TaskDetailsIndex />} />
<Route path="edit" element={<TaskEdit />} />
</Route>
</Route>


{/* Fallback */}
<Route path="*" element={<Navigate to="/" replace />} />
</Route>
</Routes>
)
}