import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTasks } from '../state/TaskContext'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'


export default function TaskEdit() {
const { id } = useParams()
const nav = useNavigate()
const { state, dispatch } = useTasks()
const task = state.tasks.find(t => String(t.id) === String(id))
const [title, setTitle] = useState(task?.title || '')


if (!task) return <div>Task not found.</div>


const onSubmit = e => {
e.preventDefault()
dispatch({ type: 'UPDATE_TASK', payload: { id: task.id, title } })
nav(`/tasks/${id}`)
}


return (
<Form onSubmit={onSubmit} className="maxw-600">
<Form.Group className="mb-3">
<Form.Label>Title</Form.Label>
<Form.Control value={title} onChange={e => setTitle(e.target.value)} required />
</Form.Group>
<div className="d-flex gap-2">
<Button type="submit">Save</Button>
<Button variant="outline-secondary" onClick={() => nav(-1)}>Cancel</Button>
</div>
</Form>
)
}
