import Navbar from 'react-bootstrap/Navbar'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Button from 'react-bootstrap/Button'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext'
import { useTheme } from '../state/ThemeContext'


export default function AppNavbar() {
const { isAuthenticated, logout } = useAuth()
const { theme, toggleTheme } = useTheme()
const nav = useNavigate()


const handleLogout = () => {
logout()
nav('/login')
}


return (
<Navbar bg="primary" data-bs-theme="dark" expand="md" className="shadow-sm">
<Container>
<Navbar.Brand as={Link} to="/">TaskManager</Navbar.Brand>
<Navbar.Toggle aria-controls="tm-nav" />
<Navbar.Collapse id="tm-nav">
<Nav className="me-auto">
<Nav.Link as={NavLink} to="/">Home</Nav.Link>
{isAuthenticated && <Nav.Link as={NavLink} to="/tasks">Tasks</Nav.Link>}
</Nav>
<div className="d-flex gap-2">
<Button variant={theme === 'dark' ? 'light' : 'outline-light'} onClick={toggleTheme}>
{theme === 'dark' ? 'Light' : 'Dark'} Mode
</Button>
{isAuthenticated ? (
<Button variant="outline-light" onClick={handleLogout}>Logout</Button>
) : (
<>
<Button as={Link} to="/login" variant="outline-light">Login</Button>
<Button as={Link} to="/signup" variant="light">Sign Up</Button>
</>
)}
</div>
</Navbar.Collapse>
</Container>
</Navbar>
)
}