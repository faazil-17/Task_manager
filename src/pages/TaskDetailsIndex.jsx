import Alert from 'react-bootstrap/Alert'
import { useParams } from 'react-router-dom'
import { useTasks } from '../state/TaskContext'


export default function TaskDetailsIndex() {
const { id } = useParams()
const { state } = useTasks()
const task = state.tasks.find(t => String(t.id) === String(id))


if (!task) return <Alert variant="warning">Task not found.</Alert>


return (
<div>
<p className="mb-2"><strong>Title:</strong> {task.title}</p>
<p className="mb-0"><strong>Status:</strong> {task.completed ? 'Completed' : 'Active'}</p>
</div>
)
}