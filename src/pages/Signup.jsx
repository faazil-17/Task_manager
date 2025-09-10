import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../state/AuthContext'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'


export default function Signup() {
const nav = useNavigate()
const { signup } = useAuth()
const [form, setForm] = useState({ name: '', email: '', password: '' })
const [error, setError] = useState('')


const onSubmit = e => {
e.preventDefault()
setError('')
try {
signup(form)
nav('/login')
} catch (err) {
setError(err.message)
}
}


return (
<Card className="shadow-sm maxw-500 mx-auto">
<Card.Body>
<h3 className="mb-3">Create account</h3>
<Form onSubmit={onSubmit}>
<Form.Group className="mb-3">
<Form.Label>Name</Form.Label>
<Form.Control value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
</Form.Group>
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
<Button type="submit">Sign Up</Button>
<small>Have an account? <Link to="/login">Login</Link></small>
</div>
</Form>
</Card.Body>
</Card>
)
}