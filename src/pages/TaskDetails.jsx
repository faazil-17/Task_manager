import { useEffect } from 'react'
import { Outlet, useParams, Link } from 'react-router-dom'
import Button from 'react-bootstrap/Button'


export default function TaskDetails() {
const { id } = useParams()


useEffect(() => {
console.log(`TaskDetails mounted for task ${id}`)
return () => console.log(`TaskDetails unmounted for task ${id}`)
}, [id])


return (
<div className="d-flex flex-column gap-3">
<div className="d-flex justify-content-between align-items-center">
<h3 className="mb-0">Task #{id}</h3>
<Button as={Link} to={`/tasks/${id}/edit`} variant="secondary">Edit</Button>
</div>
<Outlet />
<div>
<Button as={Link} to="/tasks" variant="outline-primary">Back to list</Button>
</div>
</div>
)
}