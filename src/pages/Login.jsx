import { useState } from 'react'
import { useNavigate, Link, Navigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'


export default function Login() {
const nav = useNavigate()
const { login, isAuthenticated } = useAuth()
const [form, setForm] = useState({ email: '', password: '' })
const [error, setError] = useState('')


if (isAuthenticated) return <Navigate to="/tasks" replace />


const onSubmit = e => {
e.preventDefault()
setError('')
try {
login(form)
nav('/tasks')
} catch (err) {
setError(err.message)
}
}


return (
<Card className="shadow-sm maxw-500 mx-auto">
<Card.Body>
<h3 className="mb-3">Login</h3>
<Form onSubmit={onSubmit}>
<Form.Group className="mb-3">
<Form.Label>Email</Form.Label>
<Form.Control type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
</Form.Group>
<Form.Group className="mb-3">
<Form.Label>Password</Form.Label>
<Form.Control type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
</Form.Group>
{error && <div className="text-danger mb-2">{error}</div>}
<div className="d-flex justify-content-between align-items-center">
<Button type="submit">Login</Button>
<small>No account? <Link to="/signup">Sign up</Link></small>
</div>
</Form>
</Card.Body>
</Card>
)
}